# Development setup

## Prerequisites

- Node.js 22.12 or newer and npm. Node.js 24 was used for the current build.
- Git for source control.
- Android Studio with Android SDK Platform 37 for Android work.
- A Google account and Google Cloud project only if you want to try Drive backup/restore.

## Browser preview

From the repository root:

```bash
npm ci
npm run dev
```

Vite prints the preview URL. Use port 5175 when that origin is already registered in the Google OAuth web client:

```bash
npm run dev -- --port 5175
```

If you change the port, add the new origin (scheme, host, and port) to the Google Cloud web OAuth client before testing Google Drive.

## Build the web bundle

```bash
npm run build
```

The compiled app is written to `dist/`. It is generated output and is excluded from Git.

## Android Studio

```bash
npm run android:sync
npm run android:open
```

`android:sync` builds the web layer, copies it into the Android project, and updates Capacitor plugin metadata. Open the Android project and run it on an emulator or connected device. The app ID is `com.moneymeter.app`; the visible app name is MoneyMeter.

To build a debug APK from PowerShell:

```powershell
Set-Location android
.\gradlew.bat assembleDebug
```

The APK output is `android/app/build/outputs/apk/debug/app-debug.apk`. Build output, copied browser assets, Gradle caches, and machine-local SDK paths are not source files and are ignored.

## Local data behavior

New browser profiles and new Android installs start with no income, expenses, budgets, or recurring reminders. Default categories are available. Data does not transfer between the browser and Android automatically. Restore a Drive backup only when you want to replace local data with that backup; the app asks for confirmation first.

## Troubleshooting

- **Blank browser page:** confirm the Vite server is running and open the exact URL printed by Vite.
- **Drive OAuth origin error:** register the exact browser origin, including port, in the web OAuth client.
- **Android cannot find SDK/JDK:** open the Android project through Android Studio and allow its Gradle sync to use the configured SDK and bundled JDK.
- **Android Drive authorization fails after changing signature:** add the signing certificate SHA-1 for the installed build to an Android OAuth client in Google Cloud.
- **Android app still shows an older UI:** run `npm run android:sync`, rebuild/reinstall the app, and clear only the app data if intentionally resetting its local records.

