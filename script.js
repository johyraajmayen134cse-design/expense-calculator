
let expenses = [];


function addExpense() {

    
    let amount = document.getElementById("amount").value;

    
    if (amount === "" || isNaN(amount)) {
        alert("Please enter a valid number");
        return;
    }

    expenses.push(Number(amount));

    
    let totalExpense = expenses.reduce(function (sum, value) {
        return sum + value;
    }, 0);

    
    document.getElementById("total").innerText = totalExpense;

    
    document.getElementById("amount").value = "";
}
