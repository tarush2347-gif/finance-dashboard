let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

const ctx = document.getElementById('chart').getContext('2d');

const chart = new Chart(ctx, {
    type: 'doughnut',
    data: {
        labels: ['Food', 'Travel', 'Shopping', 'Other'],
        datasets: [{
            data: [0,0,0,0]
        }]
    }
});

function addTransaction() {
    const desc = document.getElementById('desc').value;
    const amount = parseFloat(document.getElementById('amount').value);
    const type = document.getElementById('type').value;
    const category = document.getElementById('category').value;

    if (!desc || !amount) return alert("Fill all fields");

    transactions.push({desc, amount, type, category});
    localStorage.setItem("transactions", JSON.stringify(transactions));

    updateUI();
}

function updateUI() {
    let income = 0, expense = 0;
    let categoryData = {Food:0, Travel:0, Shopping:0, Other:0};

    transactions.forEach(t => {
        if (t.type === "income") income += t.amount;
        else {
            expense += t.amount;
            categoryData[t.category] += t.amount;
        }
    });

    document.getElementById('income').innerText = income;
    document.getElementById('expense').innerText = expense;
    document.getElementById('balance').innerText = income - expense;

    chart.data.datasets[0].data = Object.values(categoryData);
    chart.update();
}

function toggleTheme() {
    document.body.classList.toggle("light");
}

updateUI();
