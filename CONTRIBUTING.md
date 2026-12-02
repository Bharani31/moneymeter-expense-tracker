# Contributing

Thank you for helping improve MoneyMeter. Keep changes within the documented product scope and preserve the Android-first, local-data design.

## Local workflow

1. Install Node.js 22.12 or newer and Android Studio if working on Android.
2. Run `npm ci` from the repository root.
3. Use `npm run dev` for the browser preview.
4. Use `npm run build` to create the production web bundle.
5. For Android, run `npm run android:sync`, open the `android` folder in Android Studio, and build/run on an emulator or device.

## Code organization

- Keep financial types and shared formatting in `src/data.ts`.
- Keep browser persistence behavior in `src/store.ts`.
- Keep Drive API and platform authorization adaptation in `src/drive.ts` and the Android plugin.
- Keep workbook serialization in `src/excel.ts`.
- Keep page composition and current UI interactions in `src/App.tsx`; shared settings are in `src/SettingsPanel.tsx`.
- Keep Android-only behavior in the Capacitor Android project.

## Product boundaries

- Expense entry stays manual. Do not add bank integrations, automatic payment capture, receipt scanning, or OCR without an approved requirements change.
- Keep new installs free of demo financial records.
- Do not add backend services or cloud data storage without explicit approval.
- Keep Drive backup and restore user-initiated and request only the Drive scope needed for the backup file.
- Preserve the separation between income, expenses, and derived savings.

## Secrets and signing files

Never commit OAuth client secrets, upload keystores, signing passwords, `google-services.json`, or user backup files. OAuth client IDs are configured locally for the browser preview; do not add personal credentials to source files. See [Google Drive setup](docs/google-drive.md) and [release guidance](docs/release.md).

## Validation

There is no project-level automated test suite configured yet. For a UI change, at minimum run `npm run build` and check the affected flow in the browser. For Android changes, run the relevant Gradle build from Android Studio or the command line and check on an emulator/device.
