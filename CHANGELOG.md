# Changelog

Project changes are summarized here as MoneyMeter evolves from a browser prototype into an Android-first local finance tracker.

## MoneyMeter 1.4.0 update — 21 December 2026

Android `versionCode`: 6 · `versionName`: `1.4.0`.

- Category cards now open a complete payment history for the selected category across all months.
- Category history shows total paid and payment count, with each expense's merchant/place, date, amount, and payment method.
- Existing expense edit and delete actions remain available from the category history.
- Category renames continue to update linked expense records, so the payment history follows the current category name.
- See the [1.4.0 release notes](docs/updates-2026-12-21-v1.4.0.md).

## MoneyMeter 1.3.1 update — 9 December 2026

Android `versionCode`: 5 · `versionName`: `1.3.1`.

- Corrected income classification defaults: new manual income entries start as Additional, with Salary available as an explicit choice.
- Migrated legacy manual income records saved as Salary to Additional once, while keeping automatically added fixed salary records as Salary. The migration preserves all amounts and record details and also runs when restoring older backups.
- Fixed the savings card's mobile grid rule so it spans the complete row.

## MoneyMeter 1.3.0 update — 9 December 2026

Android `versionCode`: 4 · `versionName`: `1.3.0`.

- Expanded the monthly savings amount card across the full row with a clearer label, helper text, and amount layout.
- Updated History to show income and expenses together for the selected month. Search now includes merchants, categories, and income sources; edit and delete continue to work for both.
- Kept Excel exports expense-only. Browser exports download in the browser; Android saves the workbook under `Downloads/MoneyMeter` and shows a tap-to-open completion notification when notification permission is allowed.
- Built the direct-install APK using the established local Android debug signing key so existing local-key installs can update in place. The GitHub Actions workflow no longer publishes an APK signed with a temporary runner key.

## MoneyMeter 1.2.0 update — 8 December 2026

Android `versionCode`: 3 · `versionName`: `1.2.0`.

- Added partial fixed-expense payments, payment dates, outstanding-balance tracking, and a payment history in the payment dialog. Each payment creates an expense for the amount actually paid.
- Made monthly savings amount reduce the selected month's available balance once, while keeping it separate from purchase transactions and ordinary expense totals.
- Added a single local-state snapshot and legacy-key migration for fixed-expense plans and payment history. Existing full-payment records are migrated into the new history when their plans are present; backup/restore carries the new payment history.
- Reordered mobile navigation to Home, Fixed expenses, Add Bill, Income, and History.
- Changed the primary Income card to show remaining balance and removed the Total salary and Remaining balance secondary cards; kept the savings amount card and income breakdown.
- Updated the project requirements and release documentation. The GitHub Actions workflow builds a debug-signed `MoneyMeter-v1.2.0.apk` for local review, not Play Store upload.

## MoneyMeter 1.1.0 source update — 8 December 2026

Android `versionCode`: 2 · `versionName`: `1.1.0`.

This source version contains the approved application updates listed below. A tagged GitHub Actions workflow builds and attaches the matching APK to the GitHub Release. See [the detailed update note](docs/updates-2026-12-08.md).

- Restored the mobile hamburger drawer so Dashboard, Income, Add Expense, Transactions, Categories, Analytics, Budgets, Fixed Expenses, and Settings are reachable. The five-item bottom bar remains Home, Income, Add Bill, History, and Fixed.
- Refined the Home screen to focus on spending. Removed only the “Expenses recorded” and “Places paid” metric cards; retained “Spent this month” and “Top category”.
- Simplified the Income summary grid to “Total salary”, “Remaining balance”, and “Monthly savings target”. Salary and additional income remain visible in the monthly income banner and income records.
- Refined the Income banner and fixed-salary controls: the banner is theme-aware with space after the month selector, and salary setup collapses to a compact status row after saving.
- Added fixed monthly salary settings. When enabled, the app adds one salary record for the current month on the first app open in that month, even if first opened later. A per-month record ID prevents duplicates; the generated name follows `Month_YY_Salary`.
- Added monthly fixed-expense plans with EMI and Non-EMI options, payee and due details, and a payable list. EMI plans use a whole-number month term. A payment creates a normal expense only after the user confirms it, with a per-plan/per-month duplicate guard.
- Kept recurring expense reminders available alongside fixed expenses. Reminders do not create paid transactions without user confirmation.
- Enabled editing the title and color of built-in and custom categories. Category renames update linked expenses, budgets, recurring reminders, and fixed plans. Built-in categories cannot be deleted; deleting a custom category moves linked records to Other and removes its category budget.
- Added a per-month savings target as a separate goal. Savings remains a derived balance and is not counted again as income or expense.
- Preserved local-first storage for user-entered data and removed known legacy demo transactions during migration while retaining user-created records. Browser and Android app storage remain separate.
- Kept monthly Excel-compatible `.xlsx` expense export and user-initiated Google Drive backup/restore.
- Documented the Google Drive production access limitation: the current OAuth project is in External / Testing. With the owner's current preference to avoid a paid domain, continue adding intended users as OAuth test users; public access for arbitrary Google accounts remains gated by Google's domain and app verification requirements. Manual file export/import is an alternative flow, but it is not Google Drive backup.
- Android remains the primary target through Capacitor. The local debug APK is for installation and review; Play Store release still requires an owner-controlled signing key, Play App Signing setup, production OAuth configuration, and store release steps.
- Set Android `versionCode` to `2` and `versionName` to `1.1.0`; set the web project package version to `1.1.0`.
- Added tag-push and manual GitHub Actions triggers to build `MoneyMeter-v1.1.0.apk` for the `v1.1.0` release. The generated APK is debug-signed for review and is not a Play Store upload.

See [Google Drive setup](docs/google-drive.md).

## Existing application capabilities

- Responsive React/Vite browser preview with month navigation and mobile-oriented navigation.
- Manual income and expense records, transaction editing/deletion, category management, analytics, budgets, and recurring reminders.
- Light, dark, and system themes with a saved preference.
- Browser/WebView local persistence, monthly `.xlsx` export, and user-initiated Drive backup/restore.
- Capacitor Android project with native Google authorization for Drive operations.

## Deferred / not implemented

- Backend services, remote app database, and automatic cloud sync.
- iOS packaging and native iOS Google authorization.
- Google Drive access for all accounts while the OAuth project remains in Testing.
- Play Store release signing and publication.
- Bank integrations, automatic transaction capture, receipt scanning, and OCR.
