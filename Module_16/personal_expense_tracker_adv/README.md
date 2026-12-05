# 💰 Personal Expense Tracker

A simple, responsive web application to manage your daily income and expenses.
Built with **pure HTML, CSS, and JavaScript** — no frameworks, no build step.

## Features

### Core
- **Dashboard** — Total Income, Total Expenses, and Current Balance update automatically with every add/delete.
- **Add Transaction** — Form with Title, Amount, Type (Income/Expense), Category (Food, Shopping, Salary, Transport, Housing, Health, Entertainment, Utilities, Other), and Date.
- **Transaction History** — All transactions listed in a clean table with Title, Amount, Category, Type, and Date.
- **Delete Transaction** — Delete any transaction; dashboard totals update instantly. A confirmation dialog prevents accidental deletion.
- **Filter Transactions** — Filter by All / Income / Expenses.
- **Data Persistence** — Transactions are saved to `localStorage`, so they survive page refreshes and browser restarts.
- **Responsive Design** — Works on desktop, tablet, and mobile.

### Validation & UX
- All form fields are validated (no empty fields, no invalid or non-positive amounts).
- Inline error messages under each invalid field.
- Empty-state message when there are no transactions.
- Success toast after adding, updating, or deleting a transaction.

### Bonus Features
- **Edit Transaction** — modify any existing transaction inline via the form.
- **Search** — filter transactions by title in real time.
- **Confirmation dialog** — before every deletion (Cancel / Delete).
- **Monthly Summary** — shows the last 6 months of income vs. expenses.

## How to Run

**Option 1 — Open directly**
1. Download/clone the project folder.
2. Double-click `index.html` to open it in your browser. That's it.

**Option 2 — Local server (recommended)**
```bash
cd expense-tracker
python -m http.server 8000
```
Then visit `http://localhost:8000` in your browser.

## Project Structure

```
expense-tracker/
├── index.html   # Page layout and structure
├── style.css    # Styling, responsive breakpoints
├── script.js    # Application logic and localStorage handling
└── README.md    # This file
```

## How It Works

- All transactions are stored as an array of objects:
  `{ id, title, amount, type, category, date }`.
- Every change is written to `localStorage` under the key
  `expenseTracker.transactions` and re-rendered to the page.
- The dashboard is computed by reducing the array over income/expense types.
- Monthly summaries are grouped by `YYYY-MM` date keys.
