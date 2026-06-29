const db = require("../config/db");

// Get all customers
exports.getCustomers = (req, res) => {
  db.query(
    "SELECT * FROM customers",
    (err, result) => {
      if (err) {
        return res.status(500).json(err);
      }

      res.json(result);
    }
  );
};

// Create customer
exports.createCustomer = (req, res) => {
  const {
    customer_code,
    name,
    phone,
    address,
  } = req.body;

  db.query(
    `INSERT INTO customers
    (customer_code, name, phone, address)
    VALUES (?, ?, ?, ?)`,
    [
      customer_code,
      name,
      phone,
      address,
    ],
    (err, result) => {
      if (err) {
        return res.status(500).json(err);
      }

      res.json({
        success: true,
      });
    }
  );
};
exports.updateCustomer = (req, res) => {
  const { id } = req.params;

  const {
    customer_code,
    name,
    phone,
    address,
  } = req.body;

  db.query(
    `UPDATE customers
     SET customer_code = ?,
         name = ?,
         phone = ?,
         address = ?
     WHERE id = ?`,
    [
      customer_code,
      name,
      phone,
      address,
      id,
    ],
    (err, result) => {
      if (err) {
        return res.status(500).json(err);
      }

      res.json({
        success: true,
      });
    }
  );
};
exports.deleteCustomer = (req, res) => {
  const { id } = req.params;

  db.query(
    "DELETE FROM customers WHERE id = ?",
    [id],
    (err, result) => {
      if (err) {
        return res.status(500).json(err);
      }

      res.json({
        success: true,
      });
    }
  );
};
exports.getNextCustomerCode = (req, res) => {
  db.query(
    `SELECT MAX(CAST(customer_code AS UNSIGNED)) AS lastCode
     FROM customers`,
    (err, result) => {
      if (err) return res.status(500).json(err);

      const lastCode = result[0].lastCode || 0;
      const nextCode = String(lastCode + 1).padStart(2, "0");

      res.json({
        nextCode,
      });
    }
  );
};