# SpendWise

## What SpendWise does

SpendWise is a personal budgeting dashboard. It started as a static layout built with HTML and CSS (sidebar, header and category cards). This week I added a JavaScript foundation so SpendWise can process budget data: it asks the user for their monthly budget and expenses, calculates how much they have spent and how much is left, and shows the results in the browser console.

## Files

- `index.html` - dashboard structure (now links `script.js`)
- `style.css` - styling
- `script.js` - the JavaScript logic
- `README.md` - this file

## JavaScript concepts implemented

- Variables with `const` and `let`
- Data types: strings (names, currency symbol), numbers (budget and expenses) and booleans (`isOverBudget`)
- User input with `prompt()`
- Type conversion with `Number()` and input validation with `isNaN()`
- Arithmetic calculations
- Conditional logic (`if / else if / else`)
- Functions with parameters and return values
- Output with `console.log()` and `console.warn()`

## How variables are used

- `const` is used for values that do not change after being set, such as `appName`, `currencySymbol`, `monthlyBudget` and each expense.
- `let` is used for `userName` because it may be replaced with a default name ("Friend") if the user leaves the prompt empty.
- Calculated values such as `totalExpenses`, `remainingBalance` and `percentSpent` are stored in variables so they can be reused when displaying results.

## How user input is collected

The `getNumberInput()` function uses `prompt()` to ask the user for their monthly budget and five expense categories (Food, Transport, Rent, Entertainment, Utilities). `prompt()` always returns text, so the function converts it to a number with `Number()`. If the input is empty, cancelled, not a number, or negative, the function warns in the console and uses 0 instead. The user's name is also collected with a prompt.

## How calculations are performed

- Total expenses = Food + Transport + Rent + Entertainment + Utilities
- Remaining balance = monthly budget - total expenses
- Percent spent = (total expenses / budget) x 100, with a check to avoid dividing by zero
- Over budget = the remaining balance is below 0

## How functions help organize the code

Each task has its own reusable function:

- `getNumberInput()` collects and validates input
- `calculateTotalExpenses()` adds the expenses
- `calculateRemainingBalance()` subtracts expenses from the budget
- `calculatePercentSpent()` works out the percentage of budget used
- `getBudgetStatus()` returns a message based on the remaining balance

This keeps the code readable, avoids repetition, and makes each part easy to test and change.

## How to run

Open `index.html` in a browser, answer the prompts, then open the console (F12 > Console) to see the labeled budget summary.