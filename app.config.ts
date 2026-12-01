import type { ExpoConfig, ConfigContext } from 'expo/config';
import brand from './brand.json';

// app.json holds the static config. Anything that depends on the brand
// colour is filled in here from brand.json, so the colour lives in one place.
export default ({ config }: ConfigContext): ExpoConfig => ({
  ...config,
  name: config.name ?? 'Flag That',
  slug: config.slug ?? 'flagsareus',
  android: {
    ...config.android,
    adaptiveIcon: {
      ...config.android?.adaptiveIcon,
      backgroundColor: brand.accent,
    },
  },
});
