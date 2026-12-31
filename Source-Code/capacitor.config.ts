import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.movira.academy',
  appName: 'Movira',
  webDir: 'dist',
  server: {
    androidScheme: 'https',
  },
  android: {
    backgroundColor: '#FCF8F4',
    allowMixedContent: true,
  },
};

export default config;
