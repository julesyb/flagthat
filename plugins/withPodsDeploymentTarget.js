// Raises every CocoaPods target to the app's minimum iOS version.
// Some pods ship resource-bundle targets set to iOS 9-13, which newer
// Xcode versions reject ("supported range is 15.0 to ...").
const { withDangerousMod } = require('expo/config-plugins');
const fs = require('fs');
const path = require('path');

const MARKER = '# flagthat: pods deployment target';

module.exports = function withPodsDeploymentTarget(config, { target = '16.0' } = {}) {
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
};
