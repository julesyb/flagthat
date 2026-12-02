# App Store Submission Checklist - Flag That

Audit date: 2026-08-06. Re-verified 2026-10-20. This document tracks
everything required to ship Flag That to the Apple App Store and Google Play.
Items are grouped by whether they live in this repo (fixable in code) or in an
external console/account.

## Status summary

Upgrade (2026-12-01): Expo SDK 58 (expo 58.1.0, react-native 0.88.1). SDK 58
starts the app through a UIScene `SceneDelegate`, which the iOS 27 SDK
requires (SDK 55 builds made with the iOS 27 SDK crashed on launch). Minimum
iOS is now 16.4, the lowest SDK 58 supports. Earlier: dependencies realigned
to Expo SDK 55. `expo-av` (dropped from SDK 55) replaced with
`expo-audio`; AsyncStorage pinned back to the SDK 55 version (2.2.0); unused
`expo-sensors` and `expo-screen-orientation` removed. The `expo-audio` plugin
is set so no background-audio mode or microphone permission is added.
Screens now use `SafeAreaView` from `react-native-safe-area-context`. Game,
deep-link, stats and privacy-page fixes are listed in the pull request.
`tsc --noEmit` clean, 627/627 tests pass, web export builds. Still needed: one
real iOS and Android build on device, since none of this can be run on a
phone from CI.

Re-verification (2026-10-20): `tsc --noEmit` clean, 208/208 tests pass,
`expo export --platform web` production bundle succeeds, and expo-doctor's
duplicate-native-module check now passes (the only failing checks need Expo's
network API, which is blocked in CI). Code/build side is submission-ready; the
only open items are the external credentials, to be added once the Apple
account is approved.

The app itself is in good shape:

- TypeScript compiles clean (`tsc --noEmit`), 208 unit tests pass.
- Production web export (`expo export --platform web`) builds without errors.
- No `console.log`/`console.warn` noise, no `any`, no leftover TODOs.
- All 6 locales (en, fr, es, de, pt-BR, zh) present.
- Privacy policy (`/privacy`) and terms (`/terms`) exist and are wired into
  `vercel.json` rewrites.
- iOS privacy manifest declares no collected data, `ITSAppUsesNonExemptEncryption: false`.
- Analytics (`@vercel/analytics`) is web-only (`Platform.OS === 'web'`), so the
  native builds collect nothing - the empty `NSPrivacyCollectedDataTypes` is accurate.
- App icon is 1024x1024. Adaptive icon foreground/background/monochrome present.

What blocks submission is almost entirely account/credential setup, not code.

## Blockers - must be done before you can build or submit

### 1. EAS project not initialized (blocks all cloud builds)

`app.json` -> `extra.eas.projectId` is empty. Run `eas init` (or
`eas build:configure`) while logged in; it writes the real project ID and owner.
Without it `eas build` cannot run.

### 2. iOS submit credentials missing (`eas.json`)

Account decision (2026-10-19): enrolled as an **Individual** developer account
under Apple ID `beynon.julie@gmail.com`. The App Store seller will show the
enrollee's personal legal name, not a company. The app can be moved to an
Organization account later via App Store Connect's App Transfer once the
company (Ontario corp, D-U-N-S pending) is enrolled.

- `appleId` - set to `beynon.julie@gmail.com`. Done.
- `appleTeamId` - set to `3F3D6DY5HC`. Done.
- `ascAppId` - still empty. The numeric App Store Connect app ID, created when
  you register the app (App Store Connect -> Apps -> New App, bundle ID
  `com.flagsareus.app`); it shows under App Information after creation.

### 3. Android submit credentials missing (`eas.json`)

`submit.production.android.serviceAccountKeyPath` is empty. Create a Google
Play service account JSON key and point this at it (keep the file out of git -
it is already covered by `.gitignore` patterns, but store it outside the repo).

### 4. Deep-link verification files (Universal Links / App Links)

- Done 2026-10-22: Team ID `3F3D6DY5HC` set in `eas.json` and the AASA file.
  Previously `public/.well-known/apple-app-site-association` contained a literal
  `TEAMID` placeholder in `"TEAMID.com.flagsareus.app"`. Replace with your real
  Apple Team ID or Universal Links (the `applinks:flagthat.app` associated
  domain) will not verify. This file must be served at
  `https://flagthat.app/.well-known/apple-app-site-association` with
  `Content-Type: application/json` and no redirect.
- `public/.well-known/assetlinks.json` does **not exist**. Android App Links
  (`autoVerify: true` intent filters in `app.json`) will fail verification
  without it. Generate it after the first build with the app-signing cert
  SHA-256 fingerprint (from Play Console -> App integrity, or
  `eas credentials`). Format:

  ```json
  [{
    "relation": ["delegate_permission/common.handle_all_urls"],
    "target": {
      "namespace": "android_app",
      "package_name": "com.flagsareus.app",
      "sha256_cert_fingerprints": ["<SHA256_FROM_PLAY_APP_SIGNING>"]
    }
  }]
  ```

  Note: deep links still work via the custom `flagthat://` scheme even if
  verification is pending, so this is not a hard gate on approval - but the
  https:// links will open a browser instead of the app until it is fixed.

### 5. Apple Developer + Google Play accounts

- Apple Developer Program membership ($99/yr) active.
- Bundle ID `com.flagsareus.app` registered (EAS can create it).
- Google Play Developer account ($25 one-time), app created with package
  `com.flagsareus.app`.

## Store listing content (App Store Connect / Play Console)

None of this lives in the repo; prepare it before submission:

- App name, subtitle, promotional text, full description, keywords.
- Category (Games -> Trivia/Education) and age rating questionnaire answers.
- Screenshots: in `screenshots/ios/`, seven per size in upload order:
  `iphone` (6.9", 1290x2796, required), `iphone-6.5`, `iphone-6.3`,
  `iphone-6.1`, `iphone-duo-outer` (1398x2034), `iphone-duo-inner`
  (2007x2853) and `ipad` (13", 2048x2732, required since `supportsTablet: true`).
- Support URL and marketing URL (e.g. `https://flagthat.app`). Apple requires a
  reachable support URL.
- **Privacy nutrition label (Apple) / Data safety form (Google).** Solo play
  stores everything locally via AsyncStorage. Live games with friends save a
  display name and gameplay content (answers, scores, times): declare Name and
  Gameplay Content, not linked to the user, not used for tracking, for App
  Functionality. This matches the privacy manifest in `app.json` and
  `public/privacy.html`. Note the app requests notification permission only when the user
  enables the daily reminder.
- Confirm `flagthat.app` actually resolves and serves `/privacy` and `/terms`
  in production (Vercel) - Apple and Google both fetch the privacy URL.

## Pre-flight technical checks

- [x] `expo-constants` pin corrected from stale `~17.0.8` to `~55.0.7`
      (was resolving to a duplicate native module vs. the SDK 55 copy).
- [ ] `expo-av` (used in `src/utils/feedback.ts`) is **deprecated**. It still
      installs on SDK 55, but Expo recommends migrating to `expo-audio`. Not a
      submission blocker today; plan the migration before it is removed in a
      future SDK.
- [ ] Run `eas build -p ios --profile production` and
      `eas build -p android --profile production` and smoke-test the release
      binaries on a real device (deep links, notifications, sound/haptics,
      onboarding, each game mode).
- [ ] Verify version/build numbers. `app.json` has `version: 1.0.0`,
      iOS `buildNumber: 1`, Android `versionCode: 1`. Because `eas.json` uses
      `appVersionSource: remote` with iOS `autoIncrement: true`, EAS manages
      build numbers server-side - just confirm the remote version on first build.
- [ ] TestFlight (iOS) / internal testing track (Android) pass before promoting
      to production review.

## Notes

- `ios.deploymentTarget: 16.4` (iOS). Android uses the SDK 58 defaults for
  min and target SDK, which meet current store requirements.
- No custom native modules beyond Expo config plugins
  (`expo-screen-orientation`, `expo-notifications`), so the managed EAS build
  flow is sufficient - no bare workflow needed.
