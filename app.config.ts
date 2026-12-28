import type { ExpoConfig, ConfigContext } from 'expo/config';
import brand from './brand.json';

type Plugins = NonNullable<ExpoConfig['plugins']>;

/** The daily reminder's icon on Android takes the brand colour. */
const withBrandColor = (plugins: Plugins): Plugins => plugins.map((plugin) =>
  Array.isArray(plugin) && plugin[0] === 'expo-notifications'
    ? ['expo-notifications', { ...plugin[1], color: brand.accent }]
    : plugin);

// app.json holds the static config. Anything that depends on the brand
// colour is filled in here from brand.json, so the colour lives in one place.
export default ({ config }: ConfigContext): ExpoConfig => ({
  ...config,
  name: config.name ?? 'flagthat',
  slug: config.slug ?? 'flagsareus',
  plugins: withBrandColor(config.plugins ?? []),
  android: {
    ...config.android,
    adaptiveIcon: {
      ...config.android?.adaptiveIcon,
      backgroundColor: brand.accent,
    },
  },
});
