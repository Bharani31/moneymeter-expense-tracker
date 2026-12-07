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

## Production access for all Google accounts

The current OAuth project is configured as **External / Testing**, so only explicitly listed test users can authorize it. Moving beyond testing requires public production branding and URLs. Google requires a publicly accessible application homepage and privacy policy on a verified domain the app owner controls; include a Terms of Service link on the homepage as well. A GitHub repository URL by itself does not establish ownership of a domain.

Draft pages are in [`site/`](../site/index.html), [`site/privacy.html`](../site/privacy.html), and [`site/terms.html`](../site/terms.html). They are not published or legally reviewed. Before release, the owner must provide and verify a domain, host these pages at stable HTTPS URLs, confirm the contact and policy text, add the domain in Google Auth Platform Branding, and complete any requested brand verification. In Data Access, declare only the `drive.file` scope used by the app.

Google recommends a separate Cloud project for production rather than reusing the testing project. Create production Android OAuth clients for the certificate that will sign the distributed APK or Play App Signing build; the debug certificate is for debug builds only.

### Current free-only decision (2026-12-08)

The owner currently does not want to purchase a custom domain. Keep the existing OAuth project in **External / Testing** and add each intended family or friend account as a test user. This lets the known group use Google Drive backup while the app remains in Testing, subject to Google's testing limits and any consent warnings. It does not provide public access to arbitrary Google accounts.

Google's public production flow still requires a homepage and privacy policy on a domain the app owner can verify, as described above. Free web hosting can serve these pages, but hosting does not give the owner a verified domain. Do not publish the draft pages or switch to production until the owner has chosen the publication/domain route and reviewed the policy text.

If adding test users becomes inconvenient, a manual backup-file export/import flow could be evaluated as a separate feature. That would not be Google Drive sign-in or Drive backup, and is not the current implementation.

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

