import { useEffect, useState } from "react";
import api from "../api/axios";

function InvoiceHistory() {
  const [invoices, setInvoices] = useState([]);

  const [invoiceSearch, setInvoiceSearch] = useState("");
  const [customerSearch, setCustomerSearch] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  useEffect(() => {
    api
      .get("/invoices")
      .then((res) => setInvoices(res.data))
      .catch((err) => console.log(err));
  }, []);

  const filteredInvoices = invoices.filter((invoice) => {
    const invoiceMatch = invoice.invoice_no
      .toLowerCase()
      .includes(invoiceSearch.toLowerCase());

    const customerMatch = invoice.customer_name
      .toLowerCase()
      .includes(customerSearch.toLowerCase());

    const invoiceDate = new Date(invoice.created_at);

    const fromMatch =
      !fromDate || invoiceDate >= new Date(fromDate);

    const toMatch =
      !toDate || invoiceDate <= new Date(toDate);

    return invoiceMatch && customerMatch && fromMatch && toMatch;
  });

  const filteredTotal = filteredInvoices.reduce(
    (sum, inv) => sum + Number(inv.total_amount),
    0
  );

  const viewInvoice = async (invoiceId) => {
    try {
      const res = await api.get(
        `/invoices/${invoiceId}`
      );

      localStorage.setItem(
        "invoiceData",
        JSON.stringify({
          invoiceNo: res.data.invoice.invoice_no,
           invoiceDate: res.data.invoice.created_at,
          customer: res.data.invoice.name,
          customerAddress: res.data.invoice.address,
          customerPhone: res.data.invoice.phone,

          items: res.data.items.map((item) => ({
            product_name: item.description,
            quantity: item.quantity,
            price: item.rate,
            amount: item.amount,
          })),

          totalAmount: res.data.invoice.total_amount,
        })
      );

      window.open("/invoice-print", "_blank");
    } catch (error) {
      console.log(error);
      alert("Unable to load invoice");
    }
  };

  const deleteInvoice = async (invoiceId) => {
    const ok = window.confirm("Delete this invoice?");

    if (!ok) return;

    await api.delete(
      `/invoices/${invoiceId}`
    );

    setInvoices(invoices.filter((i) => i.id !== invoiceId));
  };

  const clearFilters = () => {
    setInvoiceSearch("");
    setCustomerSearch("");
    setFromDate("");
    setToDate("");
  };

  return (
    <div>
      <h1 className="page-title">Invoice History</h1>

      <div className="card">
        <h2>Search & Filter</h2>

        <input
          className="input"
          type="text"
          placeholder="Invoice No"
          value={invoiceSearch}
          onChange={(e) => setInvoiceSearch(e.target.value)}
        />

        <input
          className="input"
          type="text"
          placeholder="Customer Name"
          value={customerSearch}
          onChange={(e) => setCustomerSearch(e.target.value)}
        />

        <label style={{ marginLeft: "10px" }}>
          From:
        </label>

        <input
          className="input"
          type="date"
          value={fromDate}
          onChange={(e) => setFromDate(e.target.value)}
        />

        <label style={{ marginLeft: "10px" }}>
          To:
        </label>

        <input
          className="input"
          type="date"
          value={toDate}
          onChange={(e) => setToDate(e.target.value)}
        />

        <button
          className="btn"
          onClick={clearFilters}
        >
          Clear
        </button>
      </div>

      <div className="card">
        <h2>Invoices</h2>

        <h3>
          Filtered Total: ₹{filteredTotal}
        </h3>

        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Invoice No</th>
              <th>Customer</th>
              <th>Amount</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredInvoices.map((invoice) => (
              <tr key={invoice.id}>
                <td>{invoice.id}</td>
                <td>{invoice.invoice_no}</td>
                <td>{invoice.customer_name}</td>
                <td>₹{invoice.total_amount}</td>

                <td>
                  <button
                    className="btn btn-success"
                    onClick={() => viewInvoice(invoice.id)}
                  >
                    View / Print
                  </button>

                  <button
                    className="btn btn-danger"
                    style={{ marginLeft: "10px" }}
                    onClick={() => deleteInvoice(invoice.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredInvoices.length === 0 && (
          <p>No invoices found.</p>
        )}
      </div>
    </div>
  );
}

export default InvoiceHistory;