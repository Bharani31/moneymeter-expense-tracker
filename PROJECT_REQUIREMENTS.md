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
