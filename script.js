
// Store all transactions
let transactions = [];

// Save transactions in browser storage
function saveTransactions() {
    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );
}

// Display all transactions in the table
function displayTransactions() {
    const table = document.getElementById("transactionTable");

    table.innerHTML = "";

    transactions.forEach(function(transaction, index) {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${index + 1}</td>
            <td>${transaction.date}</td>
            <td>${transaction.type}</td>
            <td>${transaction.category}</td>
            <td>₹${Number(transaction.amount).toFixed(2)}</td>
            <td></td>
        `;

        // Create Delete button
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", function() {
            deleteTransaction(transaction.id);
        });

        row.cells[5].appendChild(deleteButton);

        table.appendChild(row);
    });
}

// Calculate income, expenses and balance
function calculateBalance() {
    let totalIncome = 0;
    let totalExpense = 0;

    transactions.forEach(function(transaction) {
        const amount = Number(transaction.amount);

        if (transaction.type === "Income") {
            totalIncome += amount;
        } else {
            totalExpense += amount;
        }
    });

    const balance = totalIncome - totalExpense;

    document.querySelectorAll("#totalIncome").forEach(function(element) {
        element.textContent = "₹" + totalIncome.toFixed(2);
    });

    document.querySelectorAll("#totalExpense").forEach(function(element) {
        element.textContent = "₹" + totalExpense.toFixed(2);
    });

    document.querySelectorAll("#balance").forEach(function(element) {
        element.textContent = "₹" + balance.toFixed(2);
    });
}

// Calculate category-wise expense totals
function calculateCategoryTotals() {
    const categoryTotals = {};

    transactions.forEach(function(transaction) {
        if (transaction.type === "Expense") {
            const category = transaction.category;

            if (!categoryTotals[category]) {
                categoryTotals[category] = 0;
            }

            categoryTotals[category] += Number(transaction.amount);
        }
    });

    const categoryTable = document.getElementById("categorySummary");

    if (!categoryTable) {
        console.error("Category summary table was not found in HTML.");
        return;
    }

    categoryTable.innerHTML = "";

    for (let category in categoryTotals) {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${category}</td>
            <td>₹${categoryTotals[category].toFixed(2)}</td>
        `;

        categoryTable.appendChild(row);
    }
}

// Delete a transaction
function deleteTransaction(id) {
    transactions = transactions.filter(function(transaction) {
        return String(transaction.id) !== String(id);
    });

    saveTransactions();
    displayTransactions();
    calculateBalance();
    calculateCategoryTotals();
}

// Add a new transaction
document.getElementById("transactionForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const amount = Number(document.getElementById("amount").value);
    const date = document.getElementById("date").value;
    const category = document.getElementById("category").value;

    const selectedType = document.querySelector('input[name="type"]:checked');

    // Validate amount
    if (!amount || amount <= 0) {
        alert("Please enter a valid amount.");
        return;
    }

    // Validate date
    if (!date) {
        alert("Please select a date.");
        return;
    }

    // Validate category
    if (!category.trim()) {
        alert("Please enter a category.");
        return;
    }

    if (!selectedType) {
        alert("Please select Income or Expense.");
        return;
    }

    const transaction = {
        id: Date.now(),
        type: selectedType.value,
        amount: amount,
        date: date,
        category: category.trim()
    };

    transactions.push(transaction);

    saveTransactions();
    displayTransactions();
    calculateBalance();
    calculateCategoryTotals();

    document.getElementById("transactionForm").reset();
});

// Load sample transactions from expenses.json
function loadExpenses() {
    fetch("expenses.json")
        .then(function(response) {
            if (!response.ok) {
                throw new Error("Could not load expenses.json");
            }

            return response.json();
        })
        .then(function(data) {
            transactions = data.map(function(item) {
                return {
                    id: item.id || Date.now() + Math.random(),
                    type: item.type,
                    amount: Number(item.amount),
                    date: item.date,
                    category: item.category
                };
            });

            saveTransactions();
            displayTransactions();
            calculateBalance();
            calculateCategoryTotals();
        })
        .catch(function(error) {
            console.error("Error loading sample expenses:", error);
            alert("Unable to load sample expenses. Check expenses.json.");
        });
}

// Load Sample Expenses button
document.getElementById("loadSamples").addEventListener("click", function() {
    loadExpenses();
});

// Load saved transactions when the page opens
const savedTransactions = localStorage.getItem("transactions");

if (savedTransactions) {
    try {
        transactions = JSON.parse(savedTransactions);

        displayTransactions();
        calculateBalance();
        calculateCategoryTotals();
    } catch (error) {
        console.error("Error reading saved transactions:", error);
        transactions = [];
        loadExpenses();
    }
} else {
    loadExpenses();
}
