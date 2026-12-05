export type CharacterId = 'girl' | 'boy';

export const CHARACTER_IMAGES: Record<CharacterId, string> = {
  girl: '/assets/aistudio/image_0b620855.png',
  boy: '/assets/aistudio/image_a8e8cadb.png',
};

const cutoutCache = new Map<CharacterId, string>();
const inflightCache = new Map<CharacterId, Promise<string>>();

/**
 * Loads the character portrait and removes its studio background (white for girl,
 * neutral gray gradient for boy) using a fast border flood-fill with soft edge feathering,
 * then crops tightly to the character bounding box.
 */
export function getCharacterCutout(character: CharacterId): Promise<string> {
  const cached = cutoutCache.get(character);
  if (cached) return Promise.resolve(cached);

  const pending = inflightCache.get(character);
  if (pending) return pending;

  const src = CHARACTER_IMAGES[character];
  const promise = new Promise<string>((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const size = 512;
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        if (!ctx) {
          resolve(src);
          return;
        }

        ctx.drawImage(img, 0, 0, size, size);
        const imageData = ctx.getImageData(0, 0, size, size);
        const data = imageData.data;
        const total = size * size;
        const bgMask = new Uint8Array(total);
        const queue = new Int32Array(total);
        let head = 0;
        let tail = 0;

        const lumAt = (idx: number) => {
          const p = idx * 4;
          return 0.299 * data[p] + 0.587 * data[p + 1] + 0.114 * data[p + 2];
        };

        const chromaAt = (idx: number) => {
          const p = idx * 4;
          const r = data[p];
          const g = data[p + 1];
          const b = data[p + 2];
          return Math.max(r, g, b) - Math.min(r, g, b);
        };

        const isSeedBg = (idx: number) => {
          const p = idx * 4;
          const r = data[p];
          const g = data[p + 1];
          const b = data[p + 2];
          const chroma = Math.max(r, g, b) - Math.min(r, g, b);
          if (character === 'girl') {
            return r >= 232 && g >= 232 && b >= 232 && chroma <= 24;
          }
          // Boy has a neutral gray studio backdrop
          return chroma <= 20 && lumAt(idx) <= 228;
        };

        const enqueue = (idx: number) => {
          if (bgMask[idx]) return;
          bgMask[idx] = 1;
          queue[tail++] = idx;
        };

        // Seed flood-fill from all four outer borders
        for (let x = 0; x < size; x++) {
          const topIdx = x;
          const botIdx = (size - 1) * size + x;
          if (isSeedBg(topIdx)) enqueue(topIdx);
          if (isSeedBg(botIdx)) enqueue(botIdx);
        }
        for (let y = 1; y < size - 1; y++) {
          const leftIdx = y * size;
          const rightIdx = y * size + (size - 1);
          if (isSeedBg(leftIdx)) enqueue(leftIdx);
          if (isSeedBg(rightIdx)) enqueue(rightIdx);
        }

        // 4-connected BFS flood fill across exterior background
        while (head < tail) {
          const curr = queue[head++];
          const cx = curr % size;
          const cy = (curr - cx) / size;
          const currLum = lumAt(curr);

          const neighbors = [
            cx > 0 ? curr - 1 : -1,
            cx < size - 1 ? curr + 1 : -1,
            cy > 0 ? curr - size : -1,
            cy < size - 1 ? curr + size : -1,
          ];

          for (let n = 0; n < 4; n++) {
            const next = neighbors[n];
            if (next < 0 || bgMask[next]) continue;

            if (character === 'girl') {
              const p = next * 4;
              const r = data[p];
              const g = data[p + 1];
              const b = data[p + 2];
              const chroma = Math.max(r, g, b) - Math.min(r, g, b);
              if (r >= 228 && g >= 228 && b >= 228 && chroma <= 26) {
                enqueue(next);
              }
            } else {
              const nextChroma = chromaAt(next);
              const nextLum = lumAt(next);
              // Stay on smooth neutral gray background and avoid bright white shoe soles
              if (nextChroma <= 20 && nextLum <= 226 && Math.abs(nextLum - currLum) <= 18) {
                enqueue(next);
              }
            }
          }
        }

        // Clear exterior background pixels
        for (let idx = 0; idx < total; idx++) {
          if (bgMask[idx]) {
            data[idx * 4 + 3] = 0;
          }
        }

        // Soft 2-pixel anti-aliased edge feathering to remove residual bright/gray halo
        for (let pass = 0; pass < 2; pass++) {
          const toFeather: number[] = [];
          for (let y = 1; y < size - 1; y++) {
            for (let x = 1; x < size - 1; x++) {
              const idx = y * size + x;
              const alpha = data[idx * 4 + 3];
              if (alpha === 0) continue;

              const touchesBg =
                data[(idx - 1) * 4 + 3] === 0 ||
                data[(idx + 1) * 4 + 3] === 0 ||
                data[(idx - size) * 4 + 3] === 0 ||
                data[(idx + size) * 4 + 3] === 0;

              if (!touchesBg) continue;

              const chroma = chromaAt(idx);
              const lum = lumAt(idx);

              if (character === 'girl' && lum > 190 && chroma < 38) {
                toFeather.push(idx);
              } else if (character === 'boy' && chroma <= 24 && lum < 224) {
                toFeather.push(idx);
              }
            }
          }

          for (const idx of toFeather) {
            const p = idx * 4;
            if (pass === 0) {
              data[p + 3] = Math.round(data[p + 3] * 0.28);
            } else {
              data[p + 3] = Math.round(data[p + 3] * 0.62);
            }
          }
        }

        ctx.putImageData(imageData, 0, 0);

        // Find tight bounding box of visible pixels
        let minX = size;
        let minY = size;
        let maxX = 0;
        let maxY = 0;
        for (let y = 0; y < size; y++) {
          for (let x = 0; x < size; x++) {
            if (data[(y * size + x) * 4 + 3] > 28) {
              if (x < minX) minX = x;
              if (x > maxX) maxX = x;
              if (y < minY) minY = y;
              if (y > maxY) maxY = y;
            }
          }
        }

        if (maxX <= minX || maxY <= minY) {
          resolve(src);
          return;
        }

        const pad = 6;
        const sx = Math.max(0, minX - pad);
        const sy = Math.max(0, minY - pad);
        const sw = Math.min(size - sx, maxX - minX + pad * 2);
        const sh = Math.min(size - sy, maxY - minY + pad * 2);

        const cropped = document.createElement('canvas');
        cropped.width = sw;
        cropped.height = sh;
        const cctx = cropped.getContext('2d');
        if (!cctx) {
          resolve(src);
          return;
        }
        cctx.drawImage(canvas, sx, sy, sw, sh, 0, 0, sw, sh);
        const resultUrl = cropped.toDataURL('image/png');
        cutoutCache.set(character, resultUrl);
        resolve(resultUrl);
      } catch {
        resolve(src);
      }
    };
    img.onerror = () => resolve(src);
    img.src = src;
  });

  inflightCache.set(character, promise);
  return promise;
}
