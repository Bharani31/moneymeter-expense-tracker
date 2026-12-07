# Data model and calculations

## Records

`RecordItem` is a discriminated union:

- **Expense**: `id`, `kind`, `amount`, `category`, ISO date, `merchant`, `method`, and optional `description`.
- **Income**: `id`, `kind`, `amount`, `sourceType` (`Salary` or `Additional`), `source`, ISO date, and optional `description`.

Income and expenses are not mixed in calculations even though they share the record collection. Supported expense payment methods are Cash, UPI, Debit Card, and Credit Card.

## Supporting entities

- **Category**: name, display color, icon, and an optional custom marker. Default categories are seeded; financial activity is not.
- **Budget**: ID, month (`YYYY-MM`), category (`Overall` or a category name), and allocated amount.
- **Recurring reminder**: ID, title, amount, category, merchant, frequency, next reminder date, and payment method. A reminder is not itself a posted expense.
- **Fixed expense**: ID, bill title, monthly amount, category, payee, due day, payment method, plan type (`EMI` or `Non-EMI`), start month, enabled flag, and (for EMI) a positive whole-number duration in months. Monthly payments become ordinary expenses only after user confirmation.
- **Monthly savings target**: selected `YYYY-MM` and a user-entered target amount. This is a goal, not an income/expense transaction or balance calculation.
- **Fixed salary setting**: enabled flag and monthly amount. A stable `fixed-salary-YYYY-MM` income ID prevents a second automatic salary record in the same month.
- **Theme**: `system`, `light`, or `dark`.

## Month filtering and totals

Records are included in a selected month when their ISO date starts with that month’s `YYYY-MM` value. Summary calculations are:

```text
totalSalary       = sum(salary income)
additionalIncome  = sum(additional income)
totalIncome       = totalSalary + additionalIncome
totalExpenses     = sum(expense records)
remainingBalance  = totalIncome - totalExpenses
savings           = remainingBalance (display only)
savingsTarget     = user-entered goal for selected month (separate)
```

Savings is never an extra income or expense row. It is not added a second time to remaining balance.

## Local storage

The state adapter stores JSON values in browser/WebView localStorage using the existing `rupee-*` key prefix. This prefix is retained so local data from earlier versions can remain accessible. The app filters known legacy demo IDs at load time. A fresh profile begins with empty user financial data and default categories.

Google Drive backups serialize records, categories, budgets, recurring reminders, fixed expense plans, monthly savings targets, fixed salary settings, and selected theme to `moneymeter-backup.json` in a visible `MoneyMeter Backups` folder. Older backups without the newer optional fields remain loadable through defaults. Restoring replaces current state only after the user confirms in the UI.

