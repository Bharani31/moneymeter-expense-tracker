# Architecture and data flow

## Overview

MoneyMeter uses a React/TypeScript interface that runs in a browser and inside the Capacitor Android WebView. Capacitor keeps the existing UI reusable while allowing Android-only services to be added through native plugins. The shared web layer is a foundation for future iOS work; iOS packaging and native authorization still need implementation.

```text
React UI (browser or Android WebView)
        │
        ├── local state and browser/WebView localStorage
        ├── Excel workbook generation (fflate)
        └── Drive adapter
              ├── Web: Google Identity Services OAuth + Drive REST API
              └── Android: Capacitor bridge → Google Play services AuthorizationClient

Android shell: Capacitor BridgeActivity + GoogleDriveAuthPlugin (Java)
Backend: none
```

## Source map

| Path | Responsibility |
| --- | --- |
| `src/App.tsx` | Main page layout, navigation, forms, month selection, derived totals, and UI actions. |
| `src/data.ts` | Expense, income, category, budget, recurring, and fixed expense types; default categories; INR/date formatting. |
| `src/store.ts` | Loads and saves app state, savings targets, and fixed salary preferences through localStorage and removes known legacy demo record IDs during migration. |
| `src/SettingsPanel.tsx` | Theme preference and platform-specific Drive backup/restore settings. |
| `src/drive.ts` | Gets a Drive access token and reads/writes the MoneyMeter JSON backup through Drive REST. |
| `src/excel.ts` | Creates and downloads an `.xlsx` workbook for the selected month. |
| `src/MoneyMeterLogo.tsx` | Shared in-app MoneyMeter icon. |
| `src/styles.css`, `src/overrides.css`, `src/backup.css` | Responsive layout, theme styles, and form/backup presentation. |
| `capacitor.config.ts` | Capacitor app identity (`com.moneymeter.app`) and web build directory. |
| `android/app/src/main/java/com/moneymeter/app/GoogleDriveAuthPlugin.java` | Android-only user authorization for the `drive.file` scope. |
| `android/app/src/main/java/com/moneymeter/app/MainActivity.java` | Registers the custom native plugin with Capacitor. |
| `android/app/build.gradle` | Android application ID, SDK/dependency setup, and release build type. |

## State and persistence

The UI stores income and expenses in a shared `RecordItem` collection distinguished by `kind`. Categories, budgets, recurring schedules, fixed expense plans, monthly savings targets, fixed salary preferences, and theme are separate values. The current browser/WebView adapter uses localStorage; there is no remote database or account sync.

The existing `rupee-*` storage key prefix is retained for compatibility with data entered during earlier project iterations. `loadState` filters known demo IDs so old seeded prototype rows are not loaded as user records. New installs receive empty financial record, budget, and recurring lists, plus the default category list.

Browser localStorage is scoped to the browser profile and origin. Android WebView storage is separate and scoped to the installed app. Drive backup is the manual transfer path between environments.

## Financial calculations

- Total salary = salary records dated in the selected month.
- Additional income = additional income records dated in the selected month.
- Total income = salary + additional income.
- Total expenses = expense records dated in the selected month.
- Remaining balance = total income − total expenses.
- Savings is a display of the remaining balance; it is not stored as another record or added to totals.
- A user-entered monthly savings target is stored separately as a goal and does not change income, expenses, or remaining balance.
- When fixed salary is enabled, the app checks locally on open and creates at most one salary income record for the current month, dated on day one. No backend scheduler is involved.
- Fixed expense plans only create an expense transaction after the user confirms payment. A stable per-plan/per-month ID prevents duplicate entries; EMI plans expire after their configured whole-number month count.

Charts and rankings are derived from locally stored user records and the selected month. Budget spending compares selected-month expenses against matching overall or category budget limits. The UI warns at 80% and at/over the limit.

## Platform boundary

The browser adapter remains the development preview. On Android, Capacitor supplies the WebView and `GoogleDriveAuthPlugin` supplies native Google authorization. The Android plugin is registered in `MainActivity` and returns a short-lived access token to the web layer for the requested Drive operation. iOS will need its own native authorization adapter before Drive support can be called cross-platform.

