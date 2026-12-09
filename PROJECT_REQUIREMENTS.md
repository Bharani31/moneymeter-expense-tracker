# Personal Expense Tracker — Project Requirements

## 1. Product Scope

The product is a personal expense tracker for recording and reviewing expenses. The immediate delivery is a UI/UX prototype for review. Complete the browser prototype before beginning a later development phase.

## 2. Target Platform and Architecture

- Android mobile application is the primary target.
- Design for Android screen sizes, touch interactions, and mobile navigation.
- Keep the prototype responsive and available as a browser-based preview during development.
- Structure the application in modular layers so platform-specific presentation can be added for Android and future iOS support can reuse domain and data logic without a complete rewrite. Keep UI, business rules, and persistence concerns separated behind clear interfaces.
- Do not begin backend development or mobile packaging until the browser prototype has been reviewed and the next phase is approved.

## 3. Themes and Accessibility

- Provide complete Light Mode and Dark Mode experiences.
- Detect the device system theme for the initial default.
- Provide a theme toggle in Settings and remember the user's selection for later sessions.
- Apply consistent theme-aware colors, typography, charts, cards, navigation, and forms throughout the prototype.
- Maintain suitable contrast and readable text in both themes.

## 4. Expense Entry and Management

- Expense entry is manual only.
- Each expense supports:
  - Amount
  - Expense category
  - Date
  - Merchant, shop, or place name
  - Payment method: Cash, UPI, Debit Card, or Credit Card
  - Optional description
- Provide a quick-add interface that minimizes the steps needed to record an expense.
- Support manual transaction management in the prototype, including creating, viewing, editing, and deleting expenses.
- Do not implement receipt image scanning, OCR, automatic transaction extraction, bank account integrations, or automatic payment tracking.

## 5. Prototype Requirements

- Build a responsive browser preview with functional navigation.
- Format all entered amounts as Indian Rupees (INR, ₹). Do not prepopulate mock income, expense, budget, or recurring records; start with empty user data and clear empty states.
- Make dashboard totals and other displayed calculations update dynamically from the transaction data.
- Support switching the displayed month and update month-dependent figures and transactions accordingly.
- Implement both Light Mode and Dark Mode, including saved theme preference.
- Persist prototype data locally in the browser so transactions and the selected theme remain available after reloads.
- Persist every user-entered record locally in browser storage and preserve it across reloads. Remove legacy prototype demo records when migrating existing local data, while retaining user-created records.
- Allow exporting the selected month's expenses to a Microsoft Excel-compatible `.xlsx` workbook.
- Support optional backup and restore to the user's own Google Drive using browser-based OAuth. Keep Drive access user-initiated and avoid backend services; configure the app with an OAuth web client ID and request the narrow file access needed for the backup file.
- Keep implementation modular and Android-ready, following the architecture direction in Section 2.
- Keep the work within the UI/UX prototype phase until the user reviews the screens and behavior and approves the next phase.

### 5.1 Income Management

- Provide a separate Income Management module in the prototype.
- Support recording monthly salary and additional income, including bonuses, incentives, freelance income, and other sources.
- Allow users to add, edit, and delete income records.
- Keep salary records and additional income records separately identifiable.
- Start without sample salary or additional income records; show a clear empty state until the user enters income.

### 5.2 Monthly Financial Summary

For the selected month, display:

- Total Salary
- Additional Income
- Total Income
- Total Expenses
- Remaining Balance
- Savings

Calculate the summary as follows:

- Total Income = Salary + Additional Income.
- Remaining Balance = Total Income - Total Expenses.
- Savings is a derived display of the remaining balance, not a separate income or expense transaction. Do not add it to income, expenses, or remaining balance, and do not double-count it.
- Income records must not be included in expense totals.

All summary figures must respond to changes in the selected month and locally persisted prototype records.

### 5.3 Category Management

- Include default expense categories in the prototype, such as Food, Transport, Housing, Utilities, Shopping, Health, and Entertainment.
- Allow users to create, edit, and delete custom expense categories.
- Display category-wise spending and track the total spent in each category for the selected month.
- Show zero category totals until the user records expenses.

### 5.4 Merchant and Place Tracking

- Require a shop, merchant, or place name for every expense, as specified in Section 4.
- Allow transaction search by merchant or place name.
- Show top spending merchants in monthly analytics, calculated from the selected month's expense records.
- Search and merchant rankings must use only user-entered expenses and show an empty state when none exist.

### 5.5 Analytics

Provide selected-month analytics for:

- Monthly income versus expenses.
- Category-wise expense distribution.
- Daily spending trends.
- Month-over-month expense comparison.
- Savings trends over time.
- Top spending categories and merchants.

Analytics must derive only from user-entered income, expense, category, and merchant records, and update when records or the selected month change. Show useful empty states when there is insufficient history for comparisons and trends.

### 5.6 Budget Management

- Allow users to create and manage an overall monthly budget and category-specific monthly budgets.
- Show the amount spent against each allocated budget for the selected month.
- Display a warning when spending approaches or exceeds a budget limit. Make the approach threshold clear in the interface and use the same rule consistently.
- Start without sample budgets. Demonstrate budget status using only budgets and expenses entered by the user.

### 5.7 Recurring Expenses

- Support manually configured recurring expense reminders or records for items such as rent, subscriptions, and bills.
- Allow the user to review and confirm before a recurring reminder creates an expense transaction. Never create duplicate expense transactions automatically or without user confirmation.
- Start without sample recurring schedules; show an empty state until the user creates reminders.

### 5.8 Prototype Data and Scope for Added Features

- Demonstrate income, categories, merchants, analytics, budgets, and recurring expense flows through user-entered data. Do not add financial demo records.
- Keep these additions within the locally persisted UI/UX prototype described in this document. They do not authorize backend development, mobile packaging, or a full application implementation.
- Complete and present the updated requirements for review before beginning the broader application implementation or any next development phase.

## 6. Explicitly Deferred Work

- Backend services and remote data storage.
- Android app packaging or release builds.
- iOS app packaging or release builds.
- Any automated or integrated transaction capture described in Section 4.

## 7. Review Gate

Complete the browser prototype and present it for user review. Do not start backend development or mobile packaging before that review and explicit approval to proceed.

## 8. Current Project Status (2026-12-02)

- The browser prototype was completed and reviewed; the user subsequently approved Android packaging. The project now includes a Capacitor Android shell and a debug APK build path.
- Google Drive backup/restore remains user-initiated and backend-free. Browser preview uses Web OAuth; Android uses native Google authorization.
- No backend services or remote app database have been started.
- A Play Store upload is not complete. It requires an owner-controlled upload key, a signed app bundle, Play App Signing setup, and the corresponding Android OAuth certificate fingerprint for the Play-signed app.
- Requirements in Sections 1–7 remain the product baseline. The mobile-packaging hold in Section 7 was satisfied by the later explicit user approval to begin Android packaging.

## 9. Approved MoneyMeter Updates (2026-12-07)

These user-approved updates extend the product baseline above. They remain within the existing local-first application scope and introduce no backend services.

### 9.1 Monthly savings target

- Let the user set a distinct savings target for each month.
- Store targets locally and include them in local backup and restore.
- Present the target separately from income and expenses. It is not an income or expense transaction and must never be added to those totals.
- Dashboard and analytics remain expense-focused; detailed income and salary information belongs in Income Management.

### 9.2 Fixed monthly salary

- In Income Management, let users enable or disable a fixed salary and set its monthly amount.
- On the first app open in each calendar month, beginning with the month the setting is enabled, add one salary income record dated on that month's first day. Opening the app on a later day in the month must still add it.
- Use a unique per-month record key to prevent duplicate salary entries. Name each record with the month and final two year digits, for example `December_26_Salary`.
- Store the fixed salary setting locally and in the user's own backup. No server-side scheduler is used.

### 9.3 Mobile navigation and quick-add behavior

- The Android-oriented bottom navigation contains Home, Income, Add Bill, History, and Fixed Expenses.
- Add Bill keeps its existing manual expense-entry behavior. Closing its popup (including the Android X button) returns to the page that was already open.
- Keep Analytics, Categories, Budgets, and Settings reachable from Home through a Manage area. Fixed Expenses replaces More in the bottom navigation.
- Keep a mobile hamburger navigation drawer available, with Settings and the other application destinations accessible from it.

### 9.4 Category customization

- Users can edit the title and color of built-in and custom expense categories.
- Renaming a category updates linked expenses, budgets, recurring reminders, and fixed expenses.
- Built-in categories cannot be deleted. Deleting a custom category moves linked items to Other and removes its category budget.

### 9.5 Fixed expenses

- Add a Fixed Expenses destination for monthly obligations and this month's payable list, including payee, amount, due day, category, and payment method.
- Support EMI and Non-EMI. EMI requires a positive whole-number term in months and appears only for that term; Non-EMI continues monthly until disabled.
- A user must confirm a payment before one normal expense record is created. Use a per-item/per-month identifier to block duplicate payment records. Never create paid expense records automatically.
- Keep existing manually configured recurring reminders available in the Fixed Expenses section and preserve their confirmation-before-expense behavior.
- Persist fixed expense plans and payment records locally and include plans in Drive backup and restore.

### 9.6 Prototype implementation boundary

- Continue to keep all user-entered data on-device in browser/local app storage. Keep implementation modular and compatible with the existing Android wrapper.
- The approved code changes may be built into the existing Android debug APK. This does not add backend services, transaction integrations, or Play Store release/signing readiness.

### 9.7 Dashboard and income page refinements

- Remove only the Home cards named “Expenses recorded” and “Places paid”. Keep “Spent this month” and “Top category” on Home. On Income, retain the monthly savings amount card; salary and additional income remain represented in the monthly income banner and income records.
- Restyle the monthly income banner as a premium, theme-compatible card and leave a clear gap after the month selector.
- Show fixed salary configuration as a compact status row after setup. Let users expand it to edit the amount and monthly auto-add setting.

## 10. Approved MoneyMeter Updates (2026-12-08)

These approved updates extend the existing local-first app requirements. They do not introduce a backend or change the Android-first platform and browser-preview decisions.

### 10.1 Monthly savings deduction

- Let the user set a monthly savings amount for each month.
- Subtract that amount once when calculating available balance: `Available balance = Total Income - Recorded Expenses - Monthly Savings Amount`.
- Keep savings displayed as a separately identified outflow. Do not create a duplicate purchase expense transaction or subtract the savings amount twice.
- Save the amount locally and include it in backup and restore. Keep the selected month's value when the user switches months.

### 10.2 Partial fixed-expense payments

- Allow the user to record either full payment or partial payment for a fixed expense.
- For each payment, capture the amount and payment date. Add only the amount paid as a normal expense transaction.
- Keep the fixed expense outstanding until its recorded payments for that month reach the scheduled amount. Prevent overpayment and duplicate payment submissions.
- The payment dialog must show the scheduled amount, paid-to-date amount, outstanding amount, and a history listing each payment date and amount.
- Persist payment history locally, include it in Drive backup/restore, and migrate existing full-payment expense records into the history when possible.

### 10.3 Fixed-expense persistence

- Persist configured fixed-expense plans across app closure/restart and app updates. Preserve existing transactions and fixed plans during data migration.
- Store plan and payment history together in the app's local state snapshot while continuing to read legacy local-storage keys. Do not clear app storage as part of an update.

### 10.4 Mobile bottom navigation

- Order the Android bottom navigation as **Home, Fixed expenses, Add Bill, Income, History**.
- Keep all other destinations available through the existing navigation drawer.

### 10.5 Income page summary

- Show the selected month's available balance as the main amount in the primary Income card, with a matching balance label.
- Preserve the month selector, monthly summary action, salary/additional-income breakdown, income management, and salary settings.
- Remove the `Total salary` and `Remaining balance` secondary cards from the Income summary grid. Keep the monthly savings amount card.

## 11. Approved MoneyMeter Update (2026-12-09)

### 11.1 Savings card layout

- Make the monthly savings amount secondary card span the full available row on mobile and wider layouts.
- Use the available horizontal space to present the savings label, short helper text, and amount with clear visual hierarchy in both themes.

### 11.2 Excel export on Android

- Keep monthly expense export available in the browser preview using a normal `.xlsx` download.
- In the Android app, save the workbook to the user's Downloads folder under `Downloads/MoneyMeter`.
- Report success only after Android confirms the file was saved. Show a completion notification that opens the exported workbook when a compatible viewer is installed.
- If Android notification permission is denied, still save the workbook and clearly tell the user where to find it.

### 11.3 Unified transaction history

- Show both expense and income records for the selected month in History.
- Distinguish income from expenses through their existing positive/negative amount styling and transaction type labels.
- Search expense records by merchant/place or category, and income records by source name or source type. Keep existing edit and delete actions functional for both record types.
- Keep the Excel export limited to expenses; do not include income in the expense workbook.

### 11.4 Android update signing

- Build direct-install Android updates with the established local signing key used by the existing installation, and increase `versionCode` for each update.
- Never distribute an APK signed by an ephemeral GitHub Actions debug key as an update. Keep the signing key local unless the owner explicitly configures a secure signing workflow.
- Preserve app-private local data by keeping the application ID stable and signing updates with the same key.

## 12. MoneyMeter 1.3.1 Follow-up (2026-12-09)

- Default new manually entered income records to **Additional**; the user can still choose **Salary** explicitly.
- During one-time migration of older local state and older Drive backups, keep auto-added fixed salary records as Salary and move other legacy Salary-typed records to Additional. Preserve amounts, dates, sources, descriptions, and record IDs; let the user edit a record's type afterward.
- Keep Salary and Additional totals calculated only from each income record's type. The monthly income total remains their sum, and available balance continues to subtract expenses and savings once.
- Make the monthly savings card span the full row with a CSS selector strong enough to override mobile last-card layout rules.

