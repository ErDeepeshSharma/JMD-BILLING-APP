const db = require("../config/db");

exports.getExpenses = (req, res) => {
  const sql = `
    SELECT *
    FROM expenses
    ORDER BY expense_date DESC, id DESC
  `;

  db.query(sql, (err, result) => {
    if (err) return res.status(500).json(err);

    res.json(result);
  });
};

exports.createExpense = (req, res) => {
  const {
    title,
    category,
    amount,
    expense_date,
    note,
  } = req.body;

  if (!title || !amount || !expense_date) {
    return res.status(400).json({
      message: "Title, amount and date are required",
    });
  }

  const sql = `
    INSERT INTO expenses
    (title, category, amount, expense_date, note)
    VALUES (?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [
      title,
      category,
      amount,
      expense_date,
      note,
    ],
    (err) => {
      if (err) return res.status(500).json(err);

      res.json({
        success: true,
        message: "Expense added",
      });
    }
  );
};

exports.deleteExpense = (req, res) => {
  const { id } = req.params;

  db.query(
    "DELETE FROM expenses WHERE id = ?",
    [id],
    (err) => {
      if (err) return res.status(500).json(err);

      res.json({
        success: true,
        message: "Expense deleted",
      });
    }
  );
};