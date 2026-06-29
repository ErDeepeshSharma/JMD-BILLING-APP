import { useEffect, useState } from "react";
import api from "../api/axios";

function Expenses() {
  const [expenses, setExpenses] = useState([]);

  const [form, setForm] = useState({
    title: "",
    category: "",
    amount: "",
    expense_date: "",
    note: "",
  });

  const loadExpenses = () => {
    api
  .get("/expenses")
      .then((res) => setExpenses(res.data))
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    loadExpenses();
  }, []);

  const saveExpense = async (e) => {
    e.preventDefault();

    await api.post(
  "/expenses",
  form
);

    setForm({
      title: "",
      category: "",
      amount: "",
      expense_date: "",
      note: "",
    });

    loadExpenses();
  };

  const deleteExpense = async (id) => {
    if (!window.confirm("Delete this expense?")) return;

    await await api.delete(
  `/expenses/${id}`
);

    loadExpenses();
  };

  const totalExpense = expenses.reduce(
    (sum, exp) => sum + Number(exp.amount),
    0
  );

  return (
    <div>
      <h1 className="page-title">Expenses</h1>

      <div className="card">
        <h2>Add Expense</h2>

        <form onSubmit={saveExpense}>
          <input
            className="input"
            placeholder="Expense Title"
            value={form.title}
            onChange={(e) =>
              setForm({
                ...form,
                title: e.target.value,
              })
            }
          />

          <select
            className="input"
            value={form.category}
            onChange={(e) =>
              setForm({
                ...form,
                category: e.target.value,
              })
            }
          >
            <option value="">Select Category</option>
            <option value="Rent">Rent</option>
            <option value="Electricity">Electricity</option>
            <option value="Internet">Internet</option>
            <option value="Salary">Salary</option>
            <option value="Repair">Repair</option>
            <option value="Other">Other</option>
          </select>

          <input
            className="input"
            type="number"
            placeholder="Amount"
            value={form.amount}
            onChange={(e) =>
              setForm({
                ...form,
                amount: e.target.value,
              })
            }
          />

          <input
            className="input"
            type="date"
            value={form.expense_date}
            onChange={(e) =>
              setForm({
                ...form,
                expense_date: e.target.value,
              })
            }
          />

          <textarea
            className="input"
            placeholder="Note"
            value={form.note}
            onChange={(e) =>
              setForm({
                ...form,
                note: e.target.value,
              })
            }
            style={{ width: "96%" }}
          />

          <br />

          <button className="btn btn-primary">
            Add Expense
          </button>
        </form>
      </div>

      <div className="card">
        <h2>Expense List</h2>

        <h3>Total Expense: ₹{totalExpense}</h3>

        <table className="table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Category</th>
              <th>Amount</th>
              <th>Date</th>
              <th>Note</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {expenses.map((exp) => (
              <tr key={exp.id}>
                <td>{exp.title}</td>
                <td>{exp.category}</td>
                <td>₹{exp.amount}</td>
                <td>
                  {new Date(
                    exp.expense_date
                  ).toLocaleDateString("en-IN")}
                </td>
                <td>{exp.note}</td>
                <td>
                  <button
                    className="btn btn-danger"
                    onClick={() =>
                      deleteExpense(exp.id)
                    }
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {expenses.length === 0 && (
          <p>No expenses found.</p>
        )}
      </div>
    </div>
  );
}

export default Expenses;