let expenses = JSON.parse(localStorage.getItem("expenses")) || [];
let chart;

// Load data on page load
window.onload = function () {
    displayExpenses(expenses);
    updateTotal(expenses);
    updateChart();
};

function addExpense() {
    let amount = Number(document.getElementById("amount").value);
    let category = document.getElementById("category").value;
    let description = document.getElementById("description").value;

    if (amount <= 0 || description === "") {
        alert("Please enter valid amount and description");
        return;
    }

    expenses.push({ amount, category, description });

    saveData();
    displayExpenses(expenses);
    updateTotal(expenses);
    updateChart();

    document.getElementById("amount").value = "";
    document.getElementById("description").value = "";
}

function displayExpenses(list) {
    let ul = document.getElementById("expenseList");
    ul.innerHTML = "";

    list.forEach((exp, index) => {
        let li = document.createElement("li");
        li.textContent = `${exp.category} - ₹${exp.amount} - ${exp.description}`;

        let btn = document.createElement("button");
        btn.textContent = "Delete";
        btn.onclick = () => deleteExpense(index);

        li.appendChild(btn);
        ul.appendChild(li);
    });
}

function deleteExpense(index) {
    expenses.splice(index, 1);
    saveData();
    displayExpenses(expenses);
    updateTotal(expenses);
    updateChart();
}

function updateTotal(list) {
    let total = list.reduce((sum, e) => sum + e.amount, 0);
    document.getElementById("total").textContent = total;
}

function filterExpenses() {
    let selected = document.getElementById("filter").value;

    if (selected === "All") {
        displayExpenses(expenses);
        updateTotal(expenses);
    } else {
        let filtered = expenses.filter(e => e.category === selected);
        displayExpenses(filtered);
        updateTotal(filtered);
    }
}

function saveData() {
    localStorage.setItem("expenses", JSON.stringify(expenses));
}

/* -------- CHART LOGIC -------- */

function updateChart() {
    let categoryTotals = {};

    expenses.forEach(exp => {
        categoryTotals[exp.category] =
            (categoryTotals[exp.category] || 0) + exp.amount;
    });

    let labels = Object.keys(categoryTotals);
    let data = Object.values(categoryTotals);

    let ctx = document.getElementById("expenseChart");

    if (chart) chart.destroy();

    chart = new Chart(ctx, {
        type: "pie",
        data: {
            labels: labels,
            datasets: [{
                data: data,
                backgroundColor: [
                    "#4f46e5", "#22c55e", "#f97316",
                    "#ef4444", "#06b6d4", "#a855f7"
                ]
            }]
        }
    });
}
