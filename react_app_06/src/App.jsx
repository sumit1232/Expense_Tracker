import { useState } from "react";

function App() {
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [expenses, setExpenses] = useState([]);

  const handleAddExpense = () => {
    if (!amount || !description) return;

    const newExpense = {
      id: Date.now(),
      amount: parseFloat(amount),
      description,
    };

    setExpenses([...expenses, newExpense]);
    setAmount("");
    setDescription("");
  };

  const handleDelete = (id) => {
    setExpenses(expenses.filter((exp) => exp.id !== id));
  };

  const total = expenses.reduce((acc, exp) => acc + exp.amount, 0);

  return (
    <div className="min-h-screen flex flex-col items-center bg-gray-100 p-6">
      <h1 className="text-4xl font-bold text-indigo-700 mb-6">Expense Tracker</h1>

      <div className="flex flex-col md:flex-row gap-4 mb-6 w-full max-w-md">
        <input
          type="text"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />
        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />
        <button
          onClick={handleAddExpense}
          className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-500 transition"
        >
          Add
        </button>
      </div>

      <ul className="w-full max-w-md space-y-2 mb-6">
        {expenses.map((exp) => (
          <li
            key={exp.id}
            className="flex justify-between items-center bg-white p-3 rounded-lg shadow"
          >
            <span>
              {exp.description}: ${exp.amount.toFixed(2)}
            </span>
            <button
              onClick={() => handleDelete(exp.id)}
              className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-400 transition"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>

      <div className="bg-white p-4 rounded-lg shadow w-full max-w-md text-center">
        <h2 className="text-2xl font-bold">Total Expense: ${total.toFixed(2)}</h2>
      </div>
    </div>
  );
}

export default App;
