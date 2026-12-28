// Keeps the Android app upright on phones, as Info.plist does for iPhone.
// It can't be the top-level `orientation` in app.json: that would also
// overrule the iPad's own setting. Android 16 and later ignore this on
// tablets and unfolded phones, so those still turn freely there.
const { AndroidConfig, withAndroidManifest } = require('expo/config-plugins');

module.exports = function withAndroidPortrait(config) {
  return withAndroidManifest(config, (cfg) => {
    const activity = AndroidConfig.Manifest.getMainActivityOrThrow(cfg.modResults);
    activity.$['android:screenOrientation'] = 'portrait';
    return cfg;
  });
};
