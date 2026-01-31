import React, { useEffect, useState } from "react";
import "../CSS/Home.css";

function Home() {
  const [expenses, setExpenses] = useState([]);
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");

  const loadExpenses = () => {
    fetch("http://localhost:5001/expenses")
      .then((res) => res.json())
      .then((data) => setExpenses(data))
      .catch((err) => console.error("Failed to load expenses:", err));
  };

  useEffect(() => {
    loadExpenses();
  }, []);

  const addExpense = () => {
    if (!title.trim() || amount === "") return;

    fetch("http://localhost:5001/expenses", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, amount: Number(amount) }),
    })
      .then(() => {
        setTitle("");
        setAmount("");
        loadExpenses();
      })
      .catch((err) => console.error("Failed to add expense:", err));
  };

  return (
    <div className="container">
      <h1>Expense Tracker</h1>
  
      <form>
        <div className="input-group">
          <input
            type="text"
            placeholder="What did you spend on?"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <input
            type="number"
            placeholder="Amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            step="0.01"
          />
        </div>
        <button type="button" onClick={addExpense}>
          Add Expense
        </button>
      </form>
  
      <div className="expenses-list">
        <h2>Your Expenses</h2>
        
        {expenses.length === 0 ? (
          <div className="empty-state">No expenses added yet...</div>
        ) : (
          <ul>
            {expenses.map((exp) => (
              <li key={exp.id || Math.random()}>
                <span>{exp.title}</span>
                <span className="amount">${Number(exp.amount).toFixed(2)}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default Home;
