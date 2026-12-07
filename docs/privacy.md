# Data and privacy behavior

This document describes the current prototype implementation. It is not a legal privacy policy or a security audit.

## Data stored locally

MoneyMeter stores user-entered income, expenses, categories, budgets, recurring reminders, theme choice, and browser Web OAuth client ID in localStorage. Browser data is scoped to the browser profile and origin. Android app data is scoped to the installed app's WebView storage. These stores are separate, and uninstalling or clearing app/browser data can remove local records.

MoneyMeter does not encrypt these localStorage records itself. Use a device screen lock and protect access to the device/browser profile.

## Google Drive

Drive access is optional and user-initiated. The app uses the `drive.file` scope for the backup file it creates. It does not implement background backup, telemetry upload, a MoneyMeter server, or bank account integrations. The user must approve account access through Google's authorization flow.

The Web OAuth client ID is a public identifier, not a secret. Never put client secrets, upload keystores, or signing passwords in the browser code or Git repository.

## Excel export

The monthly expense workbook is generated in the browser/WebView and downloaded or shared by the device/browser flow. The user controls where the exported file is saved.

## Data minimization and scope

Expense collection is manual. MoneyMeter does not scan receipts, run OCR, extract transactions automatically, track payments, or connect to banks. Recurring schedules remain reminders until the user confirms a separate expense entry.

