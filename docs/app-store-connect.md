# App Store Connect - Field Sheet

Everything to paste into https://appstoreconnect.apple.com/apps for Flag That 1.0.
Fields are in the order App Store Connect shows them. Character counts are
checked against Apple's limits.

Anything marked **YOU** needs your own info.

---

## 1. Create the app (Apps -> "+" -> New App)

| Field | Value |
| --- | --- |
| Platforms | iOS |
| Name | `Flag That: Flag Quiz` (20/30) |
| Primary language | English (U.S.) |
| Bundle ID | `com.flagsareus.app` |
| SKU | `flagthat-ios-001` (any unique string, never shown to users) |
| User access | Full Access |

If the bundle ID is not in the dropdown, register it first at
developer.apple.com -> Certificates, IDs & Profiles -> Identifiers -> "+" ->
App IDs -> App. Turn on **Associated Domains** (needed for the `flagthat.app`
links) and **Push Notifications** (daily reminder). Or run
`eas build -p ios` once and let EAS create it.

After creating the app, copy the numeric **Apple ID** from
App Information. That goes in `eas.json` as `ascAppId`.

---

## 2. App Information

| Field | Value |
| --- | --- |
| Subtitle | `Learn every flag in the world` (29/30) |
| Category | Games |
| Subcategories | Trivia, Family ("Educational" is not offered under Games) |
| Secondary category | Education |
| Content rights | "No, it does not contain, show, or access third-party content" |
| Age rating | See section 5 |

---

## 3. Pricing and Availability

| Field | Value |
| --- | --- |
| Price | Free (USD 0) |
| Availability | All countries or regions |
| Tax category | App Store software (default) |

---

## 4. App Privacy

**Privacy Policy URL:** `https://flagthat.app/privacy`

**Data collection:** choose **"Yes, we collect data from this app."** Then declare
exactly these two, and nothing else:

| Data type | Linked to the user? | Used for tracking? | Purpose |
| --- | --- | --- | --- |
| Contact Info > **Name** | No | No | App Functionality |
| User Content > **Gameplay Content** | No | No | App Functionality |

Why:
- Solo play never touches a server. Progress lives in AsyncStorage on the device.
- Live games with friends send a made-up name (an animal and a number, never
  typed) and the player's answers, scores and times to the room (Supabase). Nothing is saved once the
  game ends.
- Challenges save the round, the sender's made-up name and result under a
  six-letter code, and each friend's made-up name and result when they play it.
  Anyone with the link sees everyone's names and scores. Deleted after a year.
- The Daily leaderboard saves a Daily Challenge score when the player finishes the
  round, under a name the app makes up (an animal and a number). Post Daily scores in
  Settings turns that off; then a score is saved only on Post my score. Deleted after 30 days.
- There are no accounts, so none of it is tied to who the player is, and
  Reset all data in Settings deletes all of it from the server.
- This matches the privacy manifest in `app.json` and `public/privacy.html`.
- Vercel Analytics only runs on the web build. No ads, no ad SDKs.

The label will read **"Data Not Linked to You: Contact Info, User Content."**

---

## 5. Age Rating

Answer **None** / **No** to every question:

| Question | Answer |
| --- | --- |
| Violence (cartoon, realistic, prolonged) | None |
| Sexual content or nudity | None |
| Profanity or crude humor | None |
| Alcohol, tobacco, drugs | None |
| Mature or suggestive themes | None |
| Horror or fear themes | None |
| Medical or treatment info | None |
| Simulated gambling | None |
| Contests | None |
| Unrestricted web access | No |
| User-generated content | No (see note) |
| Messaging or chat | No |
| Loot boxes / in-app purchases | No |
| Parental controls / age assurance | No |
| Made for Kids | No (opting in adds strict ad and link rules for little benefit) |

Result: **4+**

Note on user-generated content: players never type anything another player
sees. Live rooms, challenges and the Daily leaderboard all use names the app makes up
(an animal and a number). There is no chat and nothing is listed publicly, so
"No" fits. The host of a live room can still remove a player or lock the room.
---

## 6. Version 1.0 - Prepare for Submission

### Promotional Text (158/170)

```
Play live with friends: share a PIN and everyone answers the same flags at once. Plus a new Daily Challenge every day and an atlas that fills in as you learn.
```

### Description

```
How many flags do you really know?

Flag That is a calm, good-looking flag quiz covering every country in the world. Play a two-minute round, keep a daily streak, or take on your friends live.

Play
- Quick Play: ten flags from your weakest region, one tap away.
- Daily Challenge: the same flags for everyone, once a day.
- Classic Quiz: Easy, Medium or Hard. Pick from the options, or type the answer.
- More games: Timed Quiz, Flag Puzzle, Neighbors, Flag Impostor, Capital Quiz, GeoFacts and Name them all.

Play with friends
- Live: share a PIN and everyone plays the same round at once. Set the time per question and how many questions, and watch the standings as you go.
- Challenge: play a round, then send the exact same round to a friend to beat.

Learn as you go
- Miss one and Flag That shows your pick next to the right answer, so the difference sticks.
- GeoFacts answers come with each country's flag.
- Your atlas fills in on a world map as you learn each country.

Track your progress
- Day streaks and accuracy.
- See which countries you know, are still learning, or haven't met yet.
- A log of every challenge you sent and how your friends did.

Built to respect you
- No account needed. Solo play stays on your device.
- Flag games work offline.
- Light and dark mode.
- English, French, Spanish, German, Portuguese and Chinese.

Great for travelers, geography fans, students and anyone who has ever mixed up Chad and Romania.
```

### Keywords (99/100)

```
geography,country,countries,trivia,world,capitals,map,learn,daily,multiplayer,friends,atlas,borders
```

"flag" and "quiz" are left out on purpose: they are already in the app name,
and Apple indexes the name, so repeating them wastes space.

### URLs

| Field | Value |
| --- | --- |
| Support URL | `https://flagthat.app/support` |
| Marketing URL | `https://flagthat.app` |

### Version

| Field | Value |
| --- | --- |
| Version | `1.0.1` (matches `app.json`) |
| Copyright | `2026 JBI` |

### Screenshots

Upload from `screenshots/ios/`, ten per size (the most App Store Connect takes),
in file order: Home, Choose your game, a right answer, Where am I?, Name them
all, Describe it, a live game, More flags with the US states, the Atlas,
GeoFacts. Taken from the web build in dark mode, with a seeded atlas and a
12 day streak. The website's App Store badge is hidden on the Home shot.
Describe it is drawn on its side on a phone, as the app draws it.

To retake them: `npm run build:web`, then `node scripts/store-screenshots.mjs`
(needs Playwright with Chromium, Pillow and a connection, since the live shot
opens a real room). Pass folder names, then shot names, to retake only some:
`node scripts/store-screenshots.mjs iphone,ipad home,games`.

`screenshots/ios-promo/` holds the same ten as promotional pictures: each
capture in a device frame under one short line, same sizes and file names.
Upload one set or the other. `node scripts/store-promo.mjs` rebuilds them from
the plain captures; the lines are in `LINES` at the top of that script.

| Display | Folder | Pixels | Required |
| --- | --- | --- | --- |
| iPhone 6.9" | `iphone` | 1290 x 2796 | Yes |
| iPhone 6.5" | `iphone-6.5` | 1242 x 2688 | Optional once 6.9" is in |
| iPhone 6.3" | `iphone-6.3` | 1206 x 2622 | Optional |
| iPhone 6.1" | `iphone-6.1` | 1179 x 2556 | Optional |
| iPhone Duo outer / inner | `iphone-duo-outer`, `iphone-duo-inner` | 1398 x 2034, 2007 x 2853 | Optional for now |
| iPad 13" | `ipad` | 2048 x 2732 | Yes, because `supportsTablet: true` |

### App Review Information

| Field | Value |
| --- | --- |
| Sign-in required | No (uncheck) |
| Contact first/last name | **YOU** |
| Phone | **YOU** |
| Email | `beynon.julie@gmail.com` |

**Notes for the reviewer.** This is also the reply sent to App Review's
"Guideline 2.1 - Information Needed" request for 1.0. Paste it into both the
reply and this Notes field, and attach a screen recording. Record it on an
iPhone running the latest iOS, starting at launch. Show:
- Quick Play
- two other games
- a challenge link
- a live lobby
- Atlas and a country page
- Settings > Reset all data

```
1. Screen recording: attached, recorded on [iPhone model], iOS [version], starting from launch.

2. Purpose and audience: Flag That is a geography quiz game for anyone, from kids to adults, who wants to learn the world's flags, capitals and countries. It turns studying into short rounds and tracks which flags you know, so you can practise the ones you miss. Modes include Classic Quiz, Timed Quiz, Daily Challenge, Flag Puzzle, Flag Impostor, Neighbours, Capitals, Name them all and GeoFacts, plus an atlas to study each country.

3. Setup: No account or login. Open the app and tap Quick Play, or Pick a game to choose a mode. Everything works offline except the optional features in item 4.

Live play with friends needs two players. To try it on one device:
- Games > Classic Quiz > Questions. Under Play, pick With friends and tap Create game.
- Open the Invite link (https://flagthat.app/l/ plus the PIN) in Safari on any device or computer.
- Back in the app, tap Start. Everyone answers the same flags at once.

Challenges: finish any solo round and tap Challenge or Copy link on Results. The link opens the same round for a friend, and both see each other's scores.

4. External services:
- Supabase (database and realtime) for three optional features: live games with friends, challenge links and the Daily Challenge board. Solo play sends nothing, except a finished Daily Challenge score (which Settings can turn off).
- flagcdn.com as a backup source for flag images. Flags are bundled in the app, so this is rarely used.
There are no analytics, ads, AI services or payment processors. Notifications are local only.

User content: none. Players never type a name or any text that others see. Live games, challenges and the Daily board all show a name the app makes up (an animal and a number, such as Otter 42). There is no chat, no messaging and no public profiles. In a live game the host can remove any player and lock the room. There are no accounts, and Settings > Reset all data deletes everything this device saved on the server. Contact: support@flagthat.app.

5. Regional differences: None. The app works the same in all regions. It is available in English, French, Spanish, German, Portuguese (Brazil) and Chinese.

6. Third-party material: National flags are public domain. Map outlines come from Natural Earth, also public domain. City locations (Where am I?) come from GeoNames under CC BY 4.0, credited in the Terms. No other third-party material.

7. In-App Purchases: None. The app is free with no in-app purchases and no ads.

Notifications are optional. The app only asks for permission if the player turns on the daily reminder in Settings, or accepts the one-time reminder offer after a good round.
```

### Build

Pick the build uploaded by `eas submit` (see section 7). It shows up a few
minutes after upload, once processing finishes.

### Release

Choose **Manually release this version** for the first launch, so you control
the day it goes live.

---

## 7. Build and upload

One-time setup in the repo, once you have the two IDs:

1. `npx eas-cli login`
2. `extra.eas.projectId` in `app.json` is already set (done)
3. In `eas.json` -> `submit.production.ios` set:
   - `appleTeamId`: `3F3D6DY5HC` (done)
   - `ascAppId`: `6825856540` (done)
4. `public/.well-known/apple-app-site-association` already uses Team ID
   `3F3D6DY5HC` (done). It goes live when this is merged and the site redeploys.

Then:

```
npx eas-cli build -p ios --profile production
npx eas-cli submit -p ios --profile production --latest
```

Install from TestFlight and run through every mode on a real phone before
pressing **Add for Review**.

---

## 8. Before you press Submit

- [ ] https://flagthat.app/privacy loads and describes live games, challenges and the Daily leaderboard
- [ ] https://flagthat.app/support loads, and `support@flagthat.app` actually receives mail **YOU**
- [ ] https://flagthat.app/.well-known/apple-app-site-association returns JSON with Team ID `3F3D6DY5HC`
- [ ] TestFlight build: one live game between two real phones (one on mobile data), and one solo round in each game
- [ ] Privacy label published (Name and Gameplay Content, not linked, no tracking)
- [ ] Age rating done
- [ ] Screenshots uploaded for iPhone 6.9" and iPad 13" (others optional)
- [ ] Build selected; export compliance is already answered in `app.json` (no non-exempt encryption)

---

## 9. Later: Android

Android is parked for 1.0 (Android players use the web app). The full steps
(account, the 12-tester closed test, store listing, Data safety, app links)
are in `docs/google-play.md`.

## Account note

The Apple developer account is an Individual one, so the App Store seller shows
the enrollee's legal name. The app can move to an Organization account later
with App Store Connect's App Transfer, once the company is enrolled.
