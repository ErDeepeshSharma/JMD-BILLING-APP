const db = require("../config/db");

exports.getDashboardData = (req, res) => {
  db.query(
    "SELECT COUNT(*) AS totalCustomers FROM customers",
    (err1, customerResult) => {
      if (err1) return res.status(500).json(err1);

      db.query(
        "SELECT COUNT(*) AS totalProducts FROM products",
        (err2, productResult) => {
          if (err2) return res.status(500).json(err2);

          db.query(
            "SELECT COUNT(*) AS totalInvoices FROM invoices",
            (err3, invoiceResult) => {
              if (err3) return res.status(500).json(err3);

              db.query(
                `SELECT IFNULL(SUM(total_amount), 0) AS todaySales
                 FROM invoices
                 WHERE DATE(created_at) = CURDATE()`,
                (err4, todaySalesResult) => {
                  if (err4) return res.status(500).json(err4);

                  db.query(
                    `SELECT IFNULL(SUM(total_amount), 0) AS monthlySales
                     FROM invoices
                     WHERE MONTH(created_at) = MONTH(CURDATE())
                     AND YEAR(created_at) = YEAR(CURDATE())`,
                    (err5, monthlySalesResult) => {
                      if (err5) return res.status(500).json(err5);

                      db.query(
                        `SELECT IFNULL(SUM(amount), 0) AS totalExpenses
                         FROM expenses`,
                        (err6, expenseResult) => {
                          if (err6) return res.status(500).json(err6);

                          db.query(
                            `SELECT 
                              invoices.invoice_no,
                              invoices.total_amount,
                              invoices.created_at,
                              customers.name AS customer_name
                            FROM invoices
                            JOIN customers ON invoices.customer_id = customers.id
                            ORDER BY invoices.id DESC
                            LIMIT 5`,
                            (err7, recentInvoices) => {
                              if (err7) return res.status(500).json(err7);

                              db.query(
                                `SELECT name, stock
                                 FROM products
                                 WHERE stock <= 5
                                 ORDER BY stock ASC
                                 LIMIT 5`,
                                (err8, lowStockProducts) => {
                                  if (err8) return res.status(500).json(err8);

                                  const monthlySales =
                                    Number(monthlySalesResult[0].monthlySales);

                                  const totalExpenses =
                                    Number(expenseResult[0].totalExpenses);

                                  res.json({
                                    totalCustomers: customerResult[0].totalCustomers,
                                    totalProducts: productResult[0].totalProducts,
                                    totalInvoices: invoiceResult[0].totalInvoices,
                                    todaySales: todaySalesResult[0].todaySales,
                                    monthlySales,
                                    totalExpenses,
                                    netProfit: monthlySales - totalExpenses,
                                    recentInvoices,
                                    lowStockProducts,
                                  });
                                }
                              );
                            }
                          );
                        }
                      );
                    }
                  );
                }
              );
            }
          );
        }
      );
    }
  );
};