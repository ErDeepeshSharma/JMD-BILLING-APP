const db = require("../config/db");

exports.createInvoice = (req, res) => {
  const { customer_id, total_amount, items } = req.body;

  if (!customer_id) {
    return res.status(400).json({
      message: "Customer is required"
    });
  }

  if (!items || items.length === 0) {
    return res.status(400).json({
      message: "Invoice items are required"
    });
  }

  const customerCode = String(customer_id).padStart(2, "0");

  db.query(
    "SELECT MAX(bill_no) AS lastBill FROM invoices WHERE customer_id = ?",
    [customer_id],
    (err, result) => {

      if (err) {
        console.log("SELECT ERROR:", err);
        return res.status(500).json(err);
      }

      const lastBill = result[0].lastBill || 0;
      const nextBill = lastBill + 1;

      const year = new Date()
        .getFullYear()
        .toString()
        .slice(-2);

      const invoiceNo =
        `JMD/${year}/${customerCode}-${String(nextBill).padStart(3, "0")}`;

      db.query(
        `INSERT INTO invoices
        (invoice_no, customer_id, bill_no, total_amount)
        VALUES (?, ?, ?, ?)`,
        [
          invoiceNo,
          customer_id,
          nextBill,
          total_amount
        ],
        (err2, result2) => {

          if (err2) {
            console.log("INVOICE INSERT ERROR:", err2);
            return res.status(500).json(err2);
          }

          const invoiceId = result2.insertId;

          let pendingItems = items.length;

          items.forEach((item) => {

            const amount =
              Number(item.quantity) *
              Number(item.rate);

  db.query(
  `INSERT INTO invoice_items
  (
    invoice_id,
    product_id,
    description,
    quantity,
    rate,
    amount
  )
  VALUES (?, ?, ?, ?, ?, ?)`,
  [
    invoiceId,
    item.product_id || null,
    item.description,
    item.quantity,
    item.rate,
    amount
  ],
  (err3) => {
    if (err3) {
      console.log("ITEM INSERT ERROR:", err3);
      return res.status(500).json(err3);
    }

    // Stock reduce only if product selected
    if (item.product_id) {
      db.query(
        `UPDATE products
         SET stock = stock - ?
         WHERE id = ?`,
        [item.quantity, item.product_id],
        (err4) => {
          if (err4) {
            console.log("STOCK UPDATE ERROR:", err4);
            return res.status(500).json(err4);
          }

          pendingItems--;

          if (pendingItems === 0) {
            res.json({
              success: true,
              invoice_no: invoiceNo,
            });
          }
        }
      );
    } else {
      pendingItems--;

      if (pendingItems === 0) {
        res.json({
          success: true,
          invoice_no: invoiceNo,
        });
      }
    }
  }
);

          });

        }
      );

    }
  );
};
exports.getInvoices = (req, res) => {
  const sql = `
    SELECT
      invoices.id,
      invoices.invoice_no,
      invoices.total_amount,
      invoices.created_at,
      customers.name AS customer_name
    FROM invoices
    JOIN customers
      ON invoices.customer_id = customers.id
    ORDER BY invoices.id DESC
  `;
  db.query(sql, (err, result) => {
    if (err) {
      console.log(err);
      return res.status(500).json(err);
    }

    res.json(result);
  });
};
exports.getInvoiceById = (req, res) => {
  const invoiceId = req.params.id;

  const invoiceQuery = `
    SELECT
      invoices.*,
      customers.name,
      customers.address,
      customers.phone
    FROM invoices
    JOIN customers
      ON invoices.customer_id = customers.id
    WHERE invoices.id = ?
  `;

  db.query(
    invoiceQuery,
    [invoiceId],
    (err, invoiceResult) => {
      if (err) {
        return res.status(500).json(err);
      }

      if (invoiceResult.length === 0) {
        return res
          .status(404)
          .json({ message: "Invoice not found" });
      }

      const itemQuery = `
        SELECT *
        FROM invoice_items
        WHERE invoice_id = ?
      `;

      db.query(
        itemQuery,
        [invoiceId],
        (err2, itemResult) => {
          if (err2) {
            return res.status(500).json(err2);
          }

          res.json({
            invoice: invoiceResult[0],
            items: itemResult,
          });
        }
      );
    }
  );
};
exports.deleteInvoice = (req, res) => {
  const { id } = req.params;

  db.query(
    "SELECT product_id, quantity FROM invoice_items WHERE invoice_id = ?",
    [id],
    (err, items) => {
      if (err) {
        return res.status(500).json(err);
      }

      let productItems = items.filter(
        (item) => item.product_id !== null
      );

      const restoreStock = (callback) => {
        if (productItems.length === 0) {
          return callback();
        }

        let pending = productItems.length;

        productItems.forEach((item) => {
          db.query(
            `UPDATE products
             SET stock = stock + ?
             WHERE id = ?`,
            [item.quantity, item.product_id],
            (err2) => {
              if (err2) {
                return res.status(500).json(err2);
              }

              pending--;

              if (pending === 0) {
                callback();
              }
            }
          );
        });
      };

      restoreStock(() => {
        db.query(
          "DELETE FROM invoice_items WHERE invoice_id = ?",
          [id],
          (err3) => {
            if (err3) {
              return res.status(500).json(err3);
            }

            db.query(
              "DELETE FROM invoices WHERE id = ?",
              [id],
              (err4) => {
                if (err4) {
                  return res.status(500).json(err4);
                }

                res.json({
                  success: true,
                  message: "Invoice deleted and stock restored",
                });
              }
            );
          }
        );
      });
    }
  );
};