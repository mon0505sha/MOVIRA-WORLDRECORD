import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.movira.folkacademy',
  appName: 'Movira',
  webDir: 'dist',
  server: {
    androidScheme: 'https',
    hostname: 'movira.academy',
  },
  android: {
    backgroundColor: '#FCF8F4',
    allowMixedContent: true,
  },
};

export default config;
