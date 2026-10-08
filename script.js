// ============================================
// SpendWise - Week 7: Interactive Dashboard
// ============================================

// ---------- DATA ----------

// Array of category objects (used to build the cards)
const categories = [
  { name: "Food", icon: "🍔" },
  { name: "Transport", icon: "🚌" },
  { name: "Rent", icon: "🏠" },
  { name: "Entertainment", icon: "🎬" },
  { name: "Savings", icon: "🏦" },
  { name: "Utilities", icon: "💡" }
];

// Array of expense records (each record is an object)
let expenses = [
  { id: 1, name: "Groceries", amount: 45.0, category: "Food", date: "2026-11-20" },
  { id: 2, name: "Bus fare", amount: 5.5, category: "Transport", date: "2026-11-21" },
  { id: 3, name: "Monthly rent", amount: 300.0, category: "Rent", date: "2026-11-01" },
  { id: 4, name: "Movie ticket", amount: 12.0, category: "Entertainment", date: "2026-11-22" }
];

let nextId = 5;        // used to give each new expense a unique id
let monthlyBudget = 0; // set by the user

// ---------- GRAB PAGE ELEMENTS ----------

const budgetForm = document.getElementById("budget-form");
const budgetInput = document.getElementById("budget-input");

const statBudget = document.getElementById("stat-budget");
const statSpent = document.getElementById("stat-spent");
const statRemaining = document.getElementById("stat-remaining");
const statTop = document.getElementById("stat-top");
const statusMessage = document.getElementById("status-message");

const cardsContainer = document.getElementById("category-cards");

const expenseForm = document.getElementById("expense-form");
const nameInput = document.getElementById("expense-name");
const amountInput = document.getElementById("expense-amount");
const categorySelect = document.getElementById("expense-category");
const formMessage = document.getElementById("form-message");

const emptyMessage = document.getElementById("empty-message");
const tableWrapper = document.getElementById("table-wrapper");
const expenseBody = document.getElementById("expense-body");

// ---------- HELPER FUNCTIONS ----------

function formatMoney(amount) {
  return "$" + amount.toFixed(2);
}

// LOOP: add up every expense in the array
function calculateTotalExpenses() {
  let total = 0;
  for (const expense of expenses) {
    total += expense.amount;
  }
  return total;
}

// LOOP: add up expenses for one category
function calculateCategoryTotal(categoryName) {
  let total = 0;
  for (const expense of expenses) {
    if (expense.category === categoryName) {
      total += expense.amount;
    }
  }
  return total;
}

// LOOP: count the expenses in one category
function countCategoryExpenses(categoryName) {
  let count = 0;
  for (const expense of expenses) {
    if (expense.category === categoryName) {
      count++;
    }
  }
  return count;
}

// LOOP: find the category with the highest spending
function getTopCategory() {
  let topName = "None";
  let topTotal = 0;

  for (const category of categories) {
    const total = calculateCategoryTotal(category.name);
    if (total > topTotal) {
      topTotal = total;
      topName = category.name;
    }
  }
  return topName;
}

function calculateRemainingBalance(budget, totalSpent) {
  return budget - totalSpent;
}

function calculatePercentSpent(budget, totalSpent) {
  if (budget <= 0) {
    return 0;
  }
  return (totalSpent / budget) * 100;
}

// CONDITIONALS: decide what feedback to give the user
function getBudgetStatus(budget, totalSpent) {
  if (budget <= 0) {
    return { message: "Set a budget to get started.", level: "neutral" };
  }

  const remaining = calculateRemainingBalance(budget, totalSpent);
  const percent = calculatePercentSpent(budget, totalSpent);

  if (remaining < 0) {
    return {
      message: "Over budget! You have overspent by " + formatMoney(Math.abs(remaining)) + ".",
      level: "danger"
    };
  } else if (percent >= 90) {
    return {
      message: "Warning: you have used " + percent.toFixed(0) + "% of your budget. Be careful!",
      level: "warning"
    };
  } else if (percent >= 70) {
    return {
      message: "Heads up: you have used " + percent.toFixed(0) + "% of your budget.",
      level: "warning"
    };
  } else {
    return {
      message: "You're doing great! Only " + percent.toFixed(0) + "% of your budget used.",
      level: "good"
    };
  }
}

// ---------- DOM UPDATE FUNCTIONS ----------

function renderStats() {
  const totalSpent = calculateTotalExpenses();
  const remaining = calculateRemainingBalance(monthlyBudget, totalSpent);

  statBudget.textContent = formatMoney(monthlyBudget);
  statSpent.textContent = formatMoney(totalSpent);
  statRemaining.textContent = formatMoney(remaining);
  statTop.textContent = getTopCategory();

  // Update the status message and its color
  const status = getBudgetStatus(monthlyBudget, totalSpent);
  statusMessage.textContent = status.message;
  statusMessage.className = "status status-" + status.level;
}

function renderCards() {
  const totalSpent = calculateTotalExpenses();
  cardsContainer.innerHTML = "";

  // LOOP: build one card per category
  for (const category of categories) {
    const total = calculateCategoryTotal(category.name);
    const count = countCategoryExpenses(category.name);
    const share = totalSpent > 0 ? (total / totalSpent) * 100 : 0;

    const card = document.createElement("article");
    card.className = "card";
    card.tabIndex = 0;

    const countText = count === 1 ? "1 expense" : count + " expenses";

    card.innerHTML =
      '<div class="card-top">' +
        "<h3>" + category.name + "</h3>" +
        '<span class="card-icon">' + category.icon + "</span>" +
      "</div>" +
      '<p class="card-amount">' + formatMoney(total) + "</p>" +
      '<p class="card-meta">' + countText + " · " + share.toFixed(0) + "% of spending</p>";

    cardsContainer.appendChild(card);
  }
}

function makeCell(text) {
  const cell = document.createElement("td");
  cell.textContent = text; // textContent keeps user input safe
  return cell;
}

function renderTable() {
  expenseBody.innerHTML = "";

  // CONDITIONAL: show a message if there are no expenses
  if (expenses.length === 0) {
    emptyMessage.hidden = false;
    tableWrapper.hidden = true;
    return;
  }

  emptyMessage.hidden = true;
  tableWrapper.hidden = false;

  // LOOP: build one table row per expense
  for (const expense of expenses) {
    const row = document.createElement("tr");

    row.appendChild(makeCell(expense.name));
    row.appendChild(makeCell(formatMoney(expense.amount)));
    row.appendChild(makeCell(expense.category));
    row.appendChild(makeCell(expense.date));

    const actionCell = document.createElement("td");
    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "delete-btn";
    deleteBtn.textContent = "Delete";
    deleteBtn.dataset.id = expense.id;
    deleteBtn.setAttribute("aria-label", "Delete " + expense.name);
    actionCell.appendChild(deleteBtn);
    row.appendChild(actionCell);

    expenseBody.appendChild(row);
  }
}

// Redraw everything on the page from the data
function renderAll() {
  renderStats();
  renderCards();
  renderTable();
}

function showFormMessage(text, type) {
  formMessage.textContent = text;
  formMessage.className = "form-message " + type;
}

// ---------- EVENT LISTENERS ----------

// 1. Set the budget
budgetForm.addEventListener("submit", function (event) {
  event.preventDefault(); // stop the page from reloading

  const value = Number(budgetInput.value);

  if (budgetInput.value === "" || isNaN(value) || value <= 0) {
    statusMessage.textContent = "Please enter a valid budget greater than 0.";
    statusMessage.className = "status status-danger";
    return;
  }

  monthlyBudget = value;
  budgetInput.value = "";
  renderAll();
});

// 2. Add a new expense
expenseForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = nameInput.value.trim();
  const amount = Number(amountInput.value);
  const category = categorySelect.value;

  // CONDITIONALS: validate the input
  if (name === "") {
    showFormMessage("Please enter an expense name.", "error");
    return;
  }

  if (amountInput.value === "" || isNaN(amount) || amount <= 0) {
    showFormMessage("Please enter an amount greater than 0.", "error");
    return;
  }

  // Add a new record to the array
  const newExpense = {
    id: nextId,
    name: name,
    amount: amount,
    category: category,
    date: new Date().toISOString().slice(0, 10)
  };
  nextId++;
  expenses.push(newExpense);

  expenseForm.reset();
  showFormMessage("Expense added!", "success");
  renderAll();
});

// 3. Delete an expense (one listener handles all Delete buttons)
expenseBody.addEventListener("click", function (event) {
  if (event.target.classList.contains("delete-btn")) {
    const idToDelete = Number(event.target.dataset.id);
    expenses = expenses.filter(function (expense) {
      return expense.id !== idToDelete;
    });
    showFormMessage("Expense deleted.", "success");
    renderAll();
  }
});

// ---------- START THE APP ----------
renderAll();
console.log("SpendWise loaded with " + expenses.length + " sample expenses.");