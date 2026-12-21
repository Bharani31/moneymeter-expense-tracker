# Android release and Google Play

## Development APK versus Play upload

The debug APK is for local installation and review. New Play Store apps should be uploaded as a **signed Android App Bundle (`.aab`)**; Google Play uses that bundle to generate device-specific APKs. An unsigned release bundle is not a Play upload artifact.

## Create a signed upload bundle

1. Open the `android` project in Android Studio.
2. Select **Build → Generate Signed Bundle / APK**.
3. Choose **Android App Bundle**.
4. Select **Create new** to create an upload keystore, or choose an existing one that you control.
5. Keep the keystore and passwords outside source control, back them up securely, and retain them for future updates. Do not send passwords or keystore files through chat.
6. Select the `release` build variant and finish the wizard.
7. Confirm Android Studio reports a signed bundle; upload that `.aab` to the appropriate Play Console track.

The Gradle release build configuration enables code shrinking. Review the generated bundle on a test track before production release. Increment `versionCode` for every uploaded update.

## Play App Signing and Google Drive

Use Play App Signing for distribution. After the first upload and Play Console setup, locate the **App signing key certificate SHA-1** under Play Console's app integrity/signing area. Add an Android OAuth client for `com.moneymeter.app` with that SHA-1 in the same Google Cloud project that has Drive API enabled. The debug OAuth client does not authorize a Play-signed installation.

For testing a locally signed bundle, the upload-key SHA-1 may also need an Android OAuth client. The OAuth identity is matched to the certificate of the installed app, so keep debug, upload, and Play signing fingerprints distinct in your setup notes.

## Release values in this project

- Application ID: `com.moneymeter.app`
- Display name: `MoneyMeter`
- Minimum SDK: 26
- Compile SDK: 37
- Target SDK: 37
- Current version: `versionCode 6`, `versionName 1.4.0` (MoneyMeter 1.4.0; category payment history)

## Versioned GitHub APK

The established direct-install signing key is this computer's Android debug keystore at `%USERPROFILE%\\.android\\debug.keystore`. Build distributable direct-install APKs on this same computer with Android Studio or the Gradle wrapper, and keep the keystore intact. Do not publish a GitHub Actions APK built with its temporary runner key; Android will reject it as an update to installations signed with the local key. The CI workflow only validates the build and does not attach APKs to releases. A Play release requires a separate owner-controlled upload key and a signed Android App Bundle.

Confirm the current Play Console target API policy and complete the store listing, privacy policy, Data safety, content rating, and developer account requirements before publishing. Those Play Console tasks are outside this repository's current build setup.

## Signing files

Keystores and passwords are owner-controlled credentials. The repository ignores common signing file extensions and the local SDK configuration. Never commit a release key, credential properties file, OAuth token, or backup file.
