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
```

Savings is never an extra income or expense row. It is not added a second time to remaining balance.

## Local storage

The state adapter stores JSON values in browser/WebView localStorage using the existing `rupee-*` key prefix. This prefix is retained so local data from earlier versions can remain accessible. The app filters known legacy demo IDs at load time. A fresh profile begins with empty user financial data and default categories.

Google Drive backups serialize the application state and selected theme to `moneymeter-backup.json` in a visible `MoneyMeter Backups` folder. Restoring replaces current state only after the user confirms in the UI.
