# Google Drive backup and restore

MoneyMeter uses no application backend for backup. The user starts each backup or restore from Settings. The app requests the narrow `drive.file` permission and stores one JSON backup file in a visible `MoneyMeter Backups` folder in the user's Drive.

## Google Cloud project

Use one Google Cloud project for the Drive API and OAuth clients:

1. Enable the **Google Drive API**.
2. Configure the OAuth consent screen / Google Auth Platform branding, audience, and contact details. If the app remains in Testing, add the Google accounts that will test it.
3. Create a **Web application** OAuth client for the browser preview.
4. Add each exact development origin, for example `http://localhost:5175` (or the port shown by Vite), under authorized JavaScript origins.
5. Paste that Web client ID into the browser preview's Settings. It is stored in the browser's localStorage and is not a client secret.

Do not create or ship a web client secret in the browser or Android package.

## Android OAuth client

The native Android flow uses Google Play services `AuthorizationClient` through `GoogleDriveAuthPlugin`. Create an **Android** OAuth client in the same Cloud project using:

- Package: `com.moneymeter.app`
- SHA-1: the certificate that signs the installed build

The debug SHA-1 works only for a debug-signed app. A locally signed release build has its upload-key SHA-1; an app installed from Play is signed with the Play App Signing certificate. Add the relevant SHA-1 to Google Cloud after the upload and Play signing certificates are available. The Android OAuth client ID is not pasted into the app's Settings screen.

## User flow

1. Open **Settings → Backup & Restore**.
2. Tap **Back up to Google Drive** or **Restore from Drive**.
3. On first use, select a Google account and approve Drive access. Google may reuse the prior authorization on later operations.
4. Backup creates or updates `MoneyMeter Backups/moneymeter-backup.json`.
5. Restore asks for confirmation because it replaces current local data.

There is no background sync, automatic backup, bank access, or access to unrelated Drive files. Tokens are requested for an operation; the app does not run a server-side refresh-token flow.

## What is backed up

The backup contains the MoneyMeter state (income and expense records, categories, budgets, recurring reminders) and theme preference, plus format metadata and a creation timestamp. It does not contain an OAuth client secret. Keep the Drive file private to the Google account that owns it.

## Troubleshooting

- **Web origin not allowed:** include the exact `http://localhost:<port>` origin in the Web OAuth client.
- **Access blocked while testing:** add the account as a test user or change the publishing configuration after meeting Google verification requirements.
- **Android authorization error after signing:** verify package name and the installed app certificate SHA-1. Debug, upload, and Play App Signing certificates can differ.
- **Backup API errors:** verify that the Drive API is enabled in the same Cloud project and the user granted the requested Drive scope.
