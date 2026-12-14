# Google Play - Step by Step

Flag That on Android: the same app as iOS (package `com.flagsareus.app`),
built by EAS. This sheet goes in order. The slow part is Google's 14-day test,
so start step 1 well before the app is finished.

---

## 1. Developer account (do this first)

1. Go to play.google.com/console and sign up with a **personal** account ($25, once).
2. Verify your identity (government ID) and a phone number. This can take a few days.
3. Verify that you can use a real Android phone: Play Console asks you to sign in
   on one with the Play Console app. Borrow one if needed.

**The 12 testers rule.** A personal account made after November 2023 can't go
public straight away. First it needs a **closed test with at least 12 testers
who stay opted in for 14 days in a row**. Then you apply for production access.

Line up 12 people with Android phones now: friends, family, a classmate group.
Each needs the Google account email they use on their phone. Ask more than 12,
because some forget to opt in.

---

## 2. Create the app

Play Console -> **Create app**:

| Field | Value |
| --- | --- |
| App name | `Flag That: Flag Quiz` |
| Default language | English (United States) |
| App or game | Game |
| Free or paid | Free |
| Declarations | Tick both (developer policies, US export laws) |

---

## 3. Build the app

On your Mac, in `~/flagthat`:

```
git pull
npx eas-cli build -p android --profile production
```

- First time only, EAS asks to make an Android keystore: say **yes** and let EAS keep it.
  That is your *upload key*. Google holds the real *app signing key* (Play App Signing).
- The build makes an `.aab` file. When it finishes, download it from the link EAS
  prints (or expo.dev -> your project -> Builds).

The first upload has to be done by hand in Play Console (step 6).
`eas submit` only works once Google has seen one build.

---

## 4. Store listing

Play Console -> **Grow users -> Store presence -> Main store listing**.

**App name (30):** `Flag That: Flag Quiz`

**Short description (80):**

```
Learn every flag in the world. Play live with friends or take the Daily.
```

**Full description:** the same text as the App Store description in
`docs/app-store-connect.md` (section 6). It fits Play's 4000 characters as is.

**Graphics:**

| Asset | Size | Where from |
| --- | --- | --- |
| App icon | 512 x 512 PNG | `public/icon-512.png` |
| Feature graphic | 1024 x 500 PNG or JPG | Needed. Ask Claude to make one from the brand |
| Phone screenshots | 2 to 8, 9:16, at least 1080 px on the short side | Pick eight from the iPhone 6.9" set in `screenshots/ios/iphone` (1290 x 2796) |
| Tablet screenshots | Optional | The iPad set in `screenshots/ios/ipad` |

**Category:** Games -> Trivia. **Tags:** Geography, Educational, Trivia.

**Contact details:** email `support@flagthat.app`, website `https://flagthat.app`.

**Privacy policy:** `https://flagthat.app/privacy`.

---

## 5. App content (the policy forms)

Play Console -> **Policy and programs -> App content**. Each one is a short form.

### Ads
No, the app has no ads.

### App access
All functionality is available without special access (no login).

### Target audience
Choose **13-15, 16-17 and 18 and over**.

Picking any age under 13 puts the app under Google's Families policy, which
adds a review of every SDK and a teacher-approved style checklist. The app is
fine for children, so younger groups can be added later. Starting at 13 keeps
the first review simple.

### Content rating (IARC questionnaire)
Category: **Game -> Trivia, quiz or word game**. Then answer **No** to everything:
violence, fear, sexuality, gambling, language, controlled substances, crude humour.

- *Can users interact or exchange content?* **No.** Live rooms show made-up
  names (an animal and a number) and scores, with no chat and no typed text.
- *Shares the user's location?* No. *Digital purchases?* No.

Expected result: **Everyone / PEGI 3**.

### Data safety
This must match `public/privacy.html` and the iOS label.

- Does the app collect or share user data? **Yes, collects.** Shares: **No.**
- All data is encrypted in transit: **Yes** (HTTPS to Supabase).
- Users can ask for their data to be deleted: **Yes**, in the app (Settings -> Reset all data).
- Account creation: **No accounts**.

Declare exactly these two types:

| Type | Collected | Shared | Optional | Processed only in memory | Purpose |
| --- | --- | --- | --- | --- | --- |
| Personal info -> **Name** | Yes | No | Yes | No | App functionality |
| App activity -> **Other actions** | Yes | No | Yes | No | App functionality |

Why: the name is the made-up board name sent with live games, challenges and
posted Daily scores. "Other actions" is the answers, scores and times sent with
them. Both are optional, since solo play never touches a server. Nothing is
linked to an identity, and the app has no ads or analytics SDK.

### Government apps, financial features, health, news
No to each.

---

## 6. Closed test (14 days)

1. Play Console -> **Test and release -> Testing -> Closed testing -> Create track**
   (or use the default "Alpha").
2. **Testers**: make an email list with your 12+ testers' Google emails.
3. **Create release** -> upload the `.aab` from step 3 -> release name `1.0.0` -> notes:
   `First test build.` -> Save -> Review -> **Start rollout**.
4. Copy the **opt-in link** from the Testers tab and send it to every tester.
   Each one taps it, presses "Become a tester", then installs from the Play Store.
5. Keep at least 12 of them opted in for **14 days**. They don't have to play every
   day, but they must not leave the test. Ask them to open it a few times and
   send you anything odd.

Google reviews the first closed release (a few hours to a few days).

---

## 7. App links (flagthat.app opens the app)

Challenge, Daily and live PIN links (`/c/`, `/r/`, `/d/`, `/l/`) open the app
on Android only once flagthat.app says the app is allowed to open them.

1. Play Console -> **Test and release -> App integrity -> App signing**.
2. Copy the **SHA-256 certificate fingerprint** under *App signing key certificate*.
   Also copy the one under *Upload key certificate* if you want EAS builds
   installed straight onto a phone to open links too.
3. On your Mac:

   ```
   node scripts/android-assetlinks.mjs <app-signing SHA-256> <upload SHA-256>
   git add public/.well-known/assetlinks.json
   git commit -m "Android app links"
   git push
   ```

   (Or paste the fingerprints to Claude and it makes the change.)
4. Once flagthat.app has deployed, check it with Google's tester:
   `https://developers.google.com/digital-asset-links/tools/generator`
   (site `flagthat.app`, package `com.flagsareus.app`, the same fingerprint).

Android checks the file when the app is installed, so reinstall the app to test.

---

## 8. Production

After 14 days with 12 testers:

1. Play Console -> **Dashboard -> Apply for production**. Google asks a few
   questions about the test (how many testers, what feedback, what you changed).
   Answer plainly.
2. Approval usually takes up to a week.
3. Then **Production -> Create release** -> pick the build from the closed test
   (or upload a new one) -> **Start rollout**. A staged rollout (20%, then 100%) is fine.

---

## 9. Later updates with one command

Once one build has gone up by hand, EAS can send the next ones:

1. Play Console -> **Setup -> API access**: create a Google Cloud service account
   with *Release manager* rights, and download its JSON key.
   Keep it **outside the repo** (for example `~/keys/flagthat-play.json`).
2. Add to `eas.json` under `submit.production`:

   ```json
   "android": {
     "serviceAccountKeyPath": "~/keys/flagthat-play.json",
     "track": "production"
   }
   ```

3. Then for each update:

   ```
   npx eas-cli build -p android --profile production
   npx eas-cli submit -p android --latest
   ```

`autoIncrement` in `eas.json` raises the version code on every build, so Play
never refuses a build for reusing a number.

---

## Checklist

- [ ] Account verified, $25 paid
- [ ] 12+ testers lined up with their Google emails
- [ ] App created, store listing filled, feature graphic uploaded
- [ ] App content forms done (ads, access, audience, rating, data safety)
- [ ] First `.aab` uploaded to Closed testing and rolled out
- [ ] Testers opted in (count them in the Testers tab)
- [ ] `assetlinks.json` committed with the Play signing SHA-256
- [ ] 14 days passed, production applied for
- [ ] Production release rolled out
- [ ] App Store and Google Play badges on flagthat.app
