// ============================================
// SpendWise - JavaScript Foundation (Week 6)
// ============================================

console.log("SpendWise script loaded successfully!");

// ---------- FUNCTIONS ----------

// Asks the user for a number and makes sure the answer is valid.
// If the input is empty, cancelled, not a number, or negative, it returns 0.
function getNumberInput(message) {
  const answer = prompt(message);
  const amount = Number(answer);

  if (answer === null || answer.trim() === "" || isNaN(amount) || amount < 0) {
    console.warn("Invalid input for: " + message + " -> using 0 instead.");
    return 0;
  }

  return amount;
}

// Adds up all the expenses
function calculateTotalExpenses(food, transport, rent, entertainment, utilities) {
  return food + transport + rent + entertainment + utilities;
}

// Budget minus total spent
function calculateRemainingBalance(budget, totalSpent) {
  return budget - totalSpent;
}

// What percentage of the budget has been spent
function calculatePercentSpent(budget, totalSpent) {
  if (budget === 0) {
    return 0; // avoid dividing by zero
  }
  return (totalSpent / budget) * 100;
}

// Returns a message describing the budget status
function getBudgetStatus(remaining) {
  if (remaining < 0) {
    return "Over budget! You have overspent.";
  } else if (remaining === 0) {
    return "You have used your entire budget.";
  } else {
    return "Within budget. Good job!";
  }
}

// ---------- VARIABLES (data types) ----------

const appName = "SpendWise";                       // string
const currencySymbol = "$";                        // string
let userName = prompt("Welcome to SpendWise! What is your name?"); // string
if (userName === null || userName.trim() === "") {
  userName = "Friend";
}

// ---------- COLLECT USER INPUT ----------

const monthlyBudget = getNumberInput("Enter your total monthly budget:");

const foodExpense = getNumberInput("How much did you spend on Food?");
const transportExpense = getNumberInput("How much did you spend on Transport?");
const rentExpense = getNumberInput("How much did you spend on Rent?");
const entertainmentExpense = getNumberInput("How much did you spend on Entertainment?");
const utilitiesExpense = getNumberInput("How much did you spend on Utilities?");

// ---------- CALCULATIONS ----------

const totalExpenses = calculateTotalExpenses(
  foodExpense,
  transportExpense,
  rentExpense,
  entertainmentExpense,
  utilitiesExpense
);

const remainingBalance = calculateRemainingBalance(monthlyBudget, totalExpenses);
const percentSpent = calculatePercentSpent(monthlyBudget, totalExpenses);
const isOverBudget = remainingBalance < 0;          // boolean
const statusMessage = getBudgetStatus(remainingBalance);

// ---------- DISPLAY RESULTS IN THE CONSOLE ----------

console.log("=================================");
console.log(appName + " Budget Summary for " + userName);
console.log("=================================");
console.log("Monthly Budget:       " + currencySymbol + monthlyBudget.toFixed(2));
console.log("---------------------------------");
console.log("Food:                 " + currencySymbol + foodExpense.toFixed(2));
console.log("Transport:            " + currencySymbol + transportExpense.toFixed(2));
console.log("Rent:                 " + currencySymbol + rentExpense.toFixed(2));
console.log("Entertainment:        " + currencySymbol + entertainmentExpense.toFixed(2));
console.log("Utilities:            " + currencySymbol + utilitiesExpense.toFixed(2));
console.log("---------------------------------");
console.log("Total Expenses:       " + currencySymbol + totalExpenses.toFixed(2));
console.log("Remaining Balance:    " + currencySymbol + remainingBalance.toFixed(2));
console.log("Percent of Budget Spent: " + percentSpent.toFixed(1) + "%");
console.log("Over Budget?          " + isOverBudget);
console.log("Status:               " + statusMessage);
console.log("=================================");