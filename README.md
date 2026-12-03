# Campus Events — Lab 15 (Research: Expo Services & Expo Update)

This repository builds on Lab 14's **Campus Events** app and adds **Expo Update** (`expo-updates`) configuration, an `/about` screen displaying runtime and update metadata, and research on **Expo Services** (formerly EAS).

---

## Expo Services

### 1.1 The services

Pricing page read on: **2026-12-03**

| Service | Older name | Problem it solves | Where you use it | Free plan |
| --- | --- | --- | --- | --- |
| **Expo Build** | EAS Build | Compiles Android and iOS native binaries in the cloud so developers do not need local Xcode or Android Studio toolchains. | `eas build`, `eas.json`, Builds tab on `expo.dev` | 15 Android + 15 iOS builds/month (low-priority queue, 45 min timeout) |
| **Expo Submit** | EAS Submit | Uploads finished app binaries to the Google Play Store and Apple App Store without manual portal uploads. | `eas submit`, `eas.json`, Submissions tab on `expo.dev` | Included |
| **Expo Update** | EAS Update | Delivers JavaScript and asset updates over the air to installed apps without waiting for a new store build. | `eas update`, `app.json`, `eas.json`, Updates tab on `expo.dev` | Up to 1,000 MAUs, 100 GiB bandwidth, 20 GiB storage |
| **Expo Workflows** | EAS Workflows | Automates CI/CD pipelines for building, testing, and publishing updates instead of running steps by hand. | `eas workflow:run`, `.eas/workflows/*.yml`, Workflows tab on `expo.dev` | 60 minutes/month |
| **Expo Hosting** | EAS Hosting | Deploys Expo Router web apps and API routes to a global edge host without managing separate servers. | `eas deploy`, `app.json`, Hosting tab on `expo.dev` | Included (standard free limits) |
| **Expo Observe** | EAS Observe | Monitors production app startup times, navigation performance, network traces, and crashes in real time. | `eas observe:*`, `expo-observe` in code, Observe tab on `expo.dev` | Included |
| **Expo Insights** | EAS Insights | Aggregates trends across app usage, CI workflow runs, and Maestro end-to-end tests in one place. | `eas workflow:insights`, Insights tab on `expo.dev` | Included |
| **Expo Metadata** | EAS Metadata | Syncs app store descriptions, keywords, and localized listings from version-controlled files instead of web forms. | `eas metadata:push` / `pull`, `store.config.json` | Included (not separately metered on pricing page) |
| **Expo Simulators** | EAS Simulator | Runs on-demand cloud Android emulators and iOS simulators for testing builds without local device hardware. | `eas simulator`, `expo.dev` dashboard | Not included (paid plans only) |

Documentation used:
- <https://docs.expo.dev/eas-to-expo/>
- <https://docs.expo.dev/eas/>
- <https://docs.expo.dev/build/introduction/>
- <https://docs.expo.dev/deploy/submit-to-app-stores/>
- <https://docs.expo.dev/eas-update/introduction/>
- <https://docs.expo.dev/eas/workflows/introduction/>
- <https://docs.expo.dev/eas/hosting/introduction/>
- <https://docs.expo.dev/eas/observe/introduction/>
- <https://docs.expo.dev/eas-insights/introduction/>
- <https://docs.expo.dev/eas/metadata/>
- <https://docs.expo.dev/eas/simulators/introduction/>
- <https://expo.dev/pricing>

---

### 1.2 Campus Events examples

1. **Expo Update:** When the *Career Fair* (`e2`) moves from *Main Hall* to *Auditorium B* on the morning of the event, Expo Update pushes the updated `src/events.ts` bundle directly to students' installed apps without rebuilding or resubmitting to the store.
2. **Expo Workflows:** A workflow in `.eas/workflows/` automatically runs `eas update` to the `preview` channel whenever a new commit is pushed to `main`, keeping testers' Campus Events builds in sync.
3. **Expo Observe:** When students tap deep links like `campusevents://events/e2?register=1`, Expo Observe tracks cold-start latency and catches any runtime errors on the event detail screen in production.
4. **Expo Hosting:** Deploying the Expo Router web build of Campus Events lets students without the Android app view the event list and `events/[id]` pages in their browser on `expo.app`.

Documentation used:
- <https://docs.expo.dev/eas-update/introduction/>
- <https://docs.expo.dev/eas/workflows/introduction/>
- <https://docs.expo.dev/eas/observe/introduction/>
- <https://docs.expo.dev/eas/hosting/introduction/>

---

### 1.3 The `eas` name

After the renaming from *EAS* to *Expo Services*, the CLI tool and commands (`eas-cli`, `eas build`, `eas update`, `eas submit`), the configuration file (`eas.json`), workflow directory (`.eas/workflows/`), and `EAS_*` environment variables all still carry the `eas` name. A tutorial written for *EAS Build* still works today because Expo kept the `eas` CLI commands and `eas.json` schema backwards-compatible.

Documentation used:
- <https://docs.expo.dev/eas-to-expo/>
- <https://docs.expo.dev/eas/>

---

### 1.4 Submitting Campus Events to Google Play

**What must exist before the first `eas submit`:**
- A paid Google Play Developer account.
- The Campus Events app manually created in the Google Play Console (`org.daust.campusevents`).
- A Google Service Account JSON key with Play Console release permissions uploaded to your Expo project credentials (`eas credentials --platform android` or the Expo dashboard).
- A built Android App Bundle (`.aab`) produced by `eas build`.

**What `eas submit` does:**
- Authenticates with Google Play using the service account key and uploads the `.aab` binary to the selected track (such as `internal`).

**What `eas submit` does not do (still required in Play Console):**
- It does not create the initial app entry in Google Play Console.
- It does not fill out store listing metadata, screenshots, content rating, or data safety declarations, nor does it promote/roll out the release to production.

Documentation used:
- <https://docs.expo.dev/deploy/submit-to-app-stores/>
- <https://docs.expo.dev/submit/android/>

---

### 1.5 Update or new build?

**Three changes an Expo Update can deliver (JS/assets layer only):**
1. Fixing a typo in the list header title (`Campus Events · Update 1`) — only JavaScript UI code changes; the native binary is unchanged.
2. Adding or editing an event in `src/events.ts` — event data lives in the JavaScript bundle, not in native code.
3. Updating the `/about` screen layout or styles in `src/app/about.tsx` — React Native views and stylesheets are evaluated in JavaScript.

**Three changes that require a new Expo Build (native layer changes):**
1. Installing a new native package (such as `expo-camera` or `expo-updates` for the first time) — native Kotlin/Swift modules must be compiled into the APK/AAB.
2. Changing `scheme` (`campusevents`) or `android.intentFilters` in `app.json` — these are written into `AndroidManifest.xml` at build time.
3. Changing the Android `package` name (`org.daust.campusevents`) or app icon — both are baked into the compiled native Android project.

Documentation used:
- <https://docs.expo.dev/eas-update/introduction/>
- <https://docs.expo.dev/eas-update/runtime-versions/>
- <https://docs.expo.dev/build/introduction/>

---

## Part 2 — Expo Update on Campus Events

### Runtime version

In `app.json`, `runtimeVersion` is configured using the **`appVersion` policy** (`{ "policy": "appVersion" }`), which sets the runtime version equal to `expo.version` (`"1.0.0"`). Because the runtime version is a contract between the native binary and JS updates, if you installed a package containing new native code and published an OTA update **without** creating a new build, the update would either be rejected by older builds (if `runtimeVersion` changed) or crash at runtime when the JS bundle calls native modules missing from the installed binary.

### Setup Notes

Before running `eas build --profile preview --platform android`:
1. Log in to Expo (`eas login`) and link the project (`eas init`), which replaces `REPLACE_WITH_EAS_PROJECT_ID` in `app.json` with your real EAS project ID.
2. Run the single preview build: `eas build --profile preview --platform android`.
3. Install the APK on your Android device or emulator and verify the checks below.

### Verify on a Device

| Check | Expected | Status |
| --- | --- | --- |
| Open the preview build, development server stopped | The app opens: it does not need your computer | Pending device test |
| About screen, before any update | Updates enabled, channel `preview`, the runtime version, `Running the code embedded in the build` | Pending device test |
| Publish Update 1, then close and reopen the app (up to twice) | Title `Campus Events · Update 1`; the About screen shows an id and a date | Pending device test |
| Publish Update 2, close and reopen | Title `Campus Evnts · Update 2` | Pending device test |
| Go back (`eas update:rollback`), close and reopen | Title `Campus Events · Update 1` again; the About screen shows a **new** id | Pending device test |
| Count your builds of Campus Events on the Expo dashboard | One build for this lab | Pending device test |

### Screenshots (to attach after device verification)

- About screen before any update (`Running the code embedded in the build`)
- About screen after Update 1 (showing `Update ID` and `Created at`)
- About screen after rolling back Update 2 to Update 1 (showing a new `Update ID`)
- Expo dashboard `preview` branch update history showing Update 1, Update 2, and the rollback
