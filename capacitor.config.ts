import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.douloud.app',
  appName: 'Douloud',
  webDir: 'dist',
  android: {
    backgroundColor: '#144a63',
    allowMixedContent: true,
  },
};

export default config;
