/**
 * Maps every emoji token in the curriculum & UI to a locally bundled
 * glossy 3D illustration (Microsoft Fluent Emoji 3D, MIT license)
 * stored under /assets/icons/*.png.
 */
const EMOJI_TO_SLUG: Record<string, string> = {
  // Family
  '👩': 'mother',
  '👨': 'father',
  '👧': 'sister',
  '👦': 'brother',
  '👶': 'baby',
  '👵': 'grandmother',
  '👴': 'grandfather',

  // School
  '📕': 'book',
  '🖊': 'pen',
  '✏': 'pencil',
  '📏': 'ruler',
  '🎒': 'schoolbag',
  '✂': 'scissors',
  '🖍': 'crayons',
  '📓': 'notebook',

  // Home
  '🏠': 'house',
  '🏢': 'flat',
  '🛏': 'bed',
  '🛁': 'bath',
  '🚪': 'door',
  '🪟': 'window',
  '🪑': 'chair',
  '🛋': 'sofa',
  '🕰': 'clock',
  '📺': 'tv',

  // Toys
  '⚽': 'ball',
  '🧸': 'teddy',
  '🚗': 'car',
  '🪁': 'kite',
  '🚲': 'bike',
  '🤖': 'robot',
  '✈': 'plane',
  '🚂': 'train',
  '🪀': 'yoyo',
  '🧩': 'puzzle',

  // Pets
  '🐱': 'cat',
  '🐶': 'dog',
  '🐟': 'fish',
  '🐦': 'bird',
  '🐰': 'rabbit',
  '🐢': 'turtle',
  '🐹': 'hamster',
  '🦜': 'parrot',

  // Party
  '🎂': 'cake',
  '🎈': 'balloon',
  '🎁': 'present',
  '🕯': 'candle',
  '🍬': 'sweets',
  '🧃': 'juice',
  '🍕': 'pizza',
  '🎵': 'music',

  // Stories, first words, landmarks & park
  '💨': 'wind',
  '🍰': 'slice',
  '😋': 'yummy',
  '⏰': 'alarm',
  '🧼': 'soap',
  '💧': 'droplet',
  '🥛': 'milk',
  '🍞': 'bread',
  '🏫': 'school',
  '🤍': 'white_heart',
  '💤': 'zzz',
  '📅': 'calendar',
  '🌳': 'tree',
  '😄': 'happy',
  '🌧': 'rain',
  '☀': 'sun',
  '🌈': 'rainbow',
  '🛹': 'skateboard',
  '⛰': 'mountain',
  '💥': 'boom',
  '🤝': 'handshake',
  '😊': 'smile',
  '🍎': 'apple',
  '🥚': 'egg',
  '🍦': 'ice_cream',
  '🦁': 'lion',
  '🍊': 'orange',
  '👸': 'princess',
  '☂': 'umbrella',
  '🚐': 'van',
  '📦': 'box',
  '🦓': 'zebra',
  '🪺': 'nest',
  '🎡': 'ferris_wheel',
  '🎪': 'circus_tent',
  '🏆': 'trophy',
  '⭐': 'star',
  '✨': 'sparkles',
  '🎙': 'microphone',
  '🎤': 'microphone',
  '🐭': 'mouse',
  '☁': 'cloud',
  '🐮': 'cow',
  '👄': 'mouth',
  '🐑': 'sheep',
  '🌙': 'moon',
  '🐝': 'bee',
  '🧀': 'cheese',
};

function stripVariation(token: string): string {
  return token.replace(/\uFE0F/g, '');
}

export function getIconUrl(emoji: string): string | null {
  const slug = EMOJI_TO_SLUG[stripVariation(emoji)];
  return slug ? `/assets/icons/${slug}.png?v=2` : null;
}

export function splitVisualTokens(raw: string): string[] {
  return Array.from(
    raw.matchAll(/\p{Extended_Pictographic}(?:\uFE0F|\u200D\p{Extended_Pictographic}\uFE0F?)*/gu)
  ).map((m) => m[0]);
}
