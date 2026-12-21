# MoneyMeter

MoneyMeter is an Android-first personal finance tracker with a responsive browser preview. The current project records income and expenses manually, calculates monthly summaries, and stores user-entered data locally. It has no application backend.

The browser prototype was reviewed and Android packaging was later approved. This repository contains the React/Vite client and its Capacitor Android project. A Play Store release is not included: release signing requires an upload key owned and safely retained by the app owner.

**Current release: MoneyMeter 1.4.0** ([download APK](https://github.com/Bharani31/moneymeter-expense-tracker/releases/tag/v1.4.0)) (`versionCode` 6, `versionName` `1.4.0`). Category cards open a complete, all-month payment history with totals, payment count, dates, merchant/place, amounts, and payment methods. See the [changelog](CHANGELOG.md), [1.4.0 release notes](docs/updates-2026-12-21-v1.4.0.md), earlier [1.3.1 update notes](docs/updates-2026-12-09-v1.3.1.md), and [project requirements](PROJECT_REQUIREMENTS.md). The direct-install APK is built with the established local signing key so it can update existing installations and preserve local data. GitHub Actions validates source builds but does not sign APKs with the owner's local key.

## Features

- Expense-focused dashboard with month navigation, expense totals, category breakdown, and recent expenses.
- Manual expenses with amount, category, date, merchant/place, payment method, and optional description.
- Salary and additional-income records with add, edit, and delete flows.
- Optional fixed monthly salary entry and a monthly savings deduction that reduces available balance.
- Transaction search, category management, monthly and category budgets, and recurring expense reminders.
- Fixed monthly obligations with EMI/non-EMI schedules, full or partial payment recording, outstanding amounts, and payment history.
- Android monthly expense export saved in Downloads, with a completion notification and tap-to-open action.
- Unified monthly History for income and expense records, including search by merchant, category, or income source.
- Mobile hamburger drawer for all destinations, including Settings; Home and Income summaries follow the approved reduced-card layouts.
- Monthly analytics for income versus expenses, category distribution, daily spending, remaining balance, and top merchants/categories.
- Light, dark, and system themes.
- Local persistence in browser storage or Android WebView storage.
- User-initiated Google Drive backup and restore, plus monthly `.xlsx` expense export.
- Android launcher icon and native Google authorization bridge.

New installs start without financial demo transactions, income, budgets, or recurring records. Default expense categories are provided.

## Technology

- React 19, TypeScript, and Vite 8 for the UI and browser preview.
- Capacitor 9 for Android packaging and a future iOS-capable project structure.
- A small Java Capacitor plugin uses Google Play services authorization for Android Drive access.
- `fflate` creates Excel-compatible `.xlsx` files in the browser.
- No backend, cloud database, bank connection, receipt scanning, OCR, or automatic transaction capture.

## Quick start

Requirements: Node.js 22.12 or newer (Node.js 24 was used for the current build) and npm.

```bash
npm ci
npm run dev
```

Vite prints the local preview URL, normally `http://localhost:5173`. To use the existing Google OAuth preview origin on port 5175:

```bash
npm run dev -- --port 5175
```

Create a production web bundle with:

```bash
npm run build
```

See [Development](docs/development.md) for the Android workflow and [Google Drive setup](docs/google-drive.md) for OAuth configuration.

See the [8 December 2026 update note](docs/updates-2026-12-08.md) for the detailed current behavior and product decisions.

## Public website drafts

The `site/` directory contains draft MoneyMeter homepage, privacy policy, and terms pages for future Google OAuth production setup. The policy pages need owner review before publication. Google requires an externally available homepage and privacy policy on a domain the app owner can verify; the repository URL alone is not a substitute. See [Google Drive setup](docs/google-drive.md).

## Android development

Install Android Studio with Android SDK Platform 37, then run:

```bash
npm run android:sync
npm run android:open
```

Open the `android` project in Android Studio, select an emulator or connected device, and click **Run**. To build a local debug APK from PowerShell:

```powershell
Set-Location android
.\gradlew.bat assembleDebug
```

The debug APK is written to `android/app/build/outputs/apk/debug/app-debug.apk`. Versioned APKs are published as assets on the [GitHub Releases](https://github.com/Bharani31/moneymeter-expense-tracker/releases) page after the tagged build succeeds. These APKs are for local installation and review; they are not Play Store uploads.

## Documentation

- [Architecture and data flow](docs/architecture.md)
- [Development setup](docs/development.md)
- [Data model and calculations](docs/data-model.md)
- [Google Drive backup and restore](docs/google-drive.md)
- [Privacy and local data](docs/privacy.md)
- [Android release and Play Console](docs/release.md)
- [Project requirements](PROJECT_REQUIREMENTS.md)
- [Contribution guide](CONTRIBUTING.md)

## Current limitations

- iOS packaging and iOS Google authorization are not implemented.
- Browser storage and Android app storage are separate. Use the manual Drive backup/restore flow to transfer data between them.
- Google Drive is user-initiated; there is no automatic backup or sync.
- The Play Store upload bundle must be signed with the owner's upload key. The Android OAuth configuration must also include the Play App Signing certificate SHA-1 for the installed Play version.
- No automated application test suite or npm test script is configured yet.
- No open-source license has been selected. Unless a license is added, do not assume the code is licensed for reuse.
# Approved product behavior (2026-12-07)

- Android-oriented navigation: Home, Income, Add Bill, History, and Fixed Expenses. Analytics, Categories, Budgets, and Settings are reachable from Home's Manage area.
- Home emphasizes spending. Income, fixed salary, and monthly savings targets are managed in Income Management.
- Fixed salary entries are added once per month on first app open, dated on day one, when the user enables and configures the feature.
- Fixed expenses support EMI/non-EMI plans and require the user to confirm each payment before creating an expense.
- Default category names and colors are editable; renames update linked records and plans.
- New settings and records are stored locally and included in the existing user-initiated Google Drive backup state.


