
const form = document.getElementById("expenseForm");
const expenseList = document.getElementById("expenseList");
const totalDisplay = document.getElementById("total");

// Add Expense
form.addEventListener("submit", async function(event) {

    event.preventDefault();

    const expense = {
        date: document.getElementById("date").value,
        category: document.getElementById("category").value,
        description: document.getElementById("description").value,
        amount: document.getElementById("amount").value
    };

    const response = await fetch("/add-expense", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(expense)
    });

    if (response.ok) {
        form.reset();
        loadExpenses();
    }
});

// View Expenses
async function loadExpenses() {

    const response = await fetch("/get-expenses");
    const data = await response.json();

    expenseList.innerHTML = "";

    data.expenses.forEach(function(expense, index) {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${expense.date}</td>
            <td>${expense.category}</td>
            <td>${expense.description}</td>
            <td>₹${Number(expense.amount).toFixed(2)}</td>
            <td>
                <button onclick="deleteExpense(${index})">
                    Delete
                </button>
            </td>
        `;

        expenseList.appendChild(row);
    });

    totalDisplay.innerText = data.total.toFixed(2);
}

// Delete Expense
async function deleteExpense(index) {

    const response = await fetch("/delete-expense/" + index, {
        method: "DELETE"
    });

    if (response.ok) {
        loadExpenses();
    }
}

// Load expenses when page opens
loadExpenses();
