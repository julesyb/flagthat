// Puts the whole iOS build on one minimum iOS version.
// - the app target (Xcode project) and the Podfile platform
// - every CocoaPods target, some of which ship resource bundles set to
//   iOS 9-13 that newer Xcode rejects ("supported range is 15.0 to ...")
// Everything must match: Xcode refuses an app target older than the
// modules it imports ("compiling for iOS 15.1, but module 'Expo' has a
// minimum deployment target of iOS 16.0"). Target comes from app.json.
const {
  withDangerousMod,
  withPodfileProperties,
  withXcodeProject,
} = require('expo/config-plugins');
const fs = require('fs');
const path = require('path');

const MARKER = '# flagthat: pods deployment target';

function withPodfilePlatform(config, target) {
  return withPodfileProperties(config, (cfg) => {
    cfg.modResults['ios.deploymentTarget'] = target;
    return cfg;
  });
}

function withAppTarget(config, target) {
  return withXcodeProject(config, (cfg) => {
    const configs = cfg.modResults.pbxXCBuildConfigurationSection();
    for (const key of Object.keys(configs)) {
      const settings = configs[key].buildSettings;
      if (settings && settings.IPHONEOS_DEPLOYMENT_TARGET !== undefined) {
        settings.IPHONEOS_DEPLOYMENT_TARGET = target;
      }
    }
    return cfg;
  });
}

function withPodTargets(config, target) {
  return withDangerousMod(config, [
    'ios',
    (cfg) => {
      const podfile = path.join(cfg.modRequest.platformProjectRoot, 'Podfile');
      let contents = fs.readFileSync(podfile, 'utf8');
      if (contents.includes(MARKER)) return cfg;
      const snippet = [
        `    ${MARKER}`,
        '    installer.pods_project.targets.each do |t|',
        '      t.build_configurations.each do |bc|',
        `        if bc.build_settings['IPHONEOS_DEPLOYMENT_TARGET'].to_f < ${parseFloat(target)}`,
        `          bc.build_settings['IPHONEOS_DEPLOYMENT_TARGET'] = '${target}'`,
        '        end',
        '      end',
        '    end',
      ].join('\n');
      // Insert at the end of the post_install block so it runs after
      // react_native_post_install and nothing resets it.
      const start = contents.indexOf('post_install do |installer|');
      const end = start === -1 ? -1 : contents.indexOf('\n  end', start);
      if (end === -1) {
        throw new Error('withPodsDeploymentTarget: post_install block not found in Podfile');
      }
      contents = `${contents.slice(0, end)}\n${snippet}${contents.slice(end)}`;
      fs.writeFileSync(podfile, contents);
      return cfg;
    },
  ]);
}

module.exports = function withPodsDeploymentTarget(config, { target = '16.4' } = {}) {
  config = withPodfilePlatform(config, target);
  config = withAppTarget(config, target);
  return withPodTargets(config, target);
};
