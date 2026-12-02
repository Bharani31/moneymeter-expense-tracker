import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.moneymeter.app',
  appName: 'MoneyMeter',
  webDir: 'dist',
  android: { allowMixedContent: false }
};

export default config;
