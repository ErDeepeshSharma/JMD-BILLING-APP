import { useEffect, useState } from "react";
import api from "../api/axios";

function Invoice() {
  const [customers, setCustomers] = useState([]);
  const [products, setProducts] = useState([]);

  const [customerId, setCustomerId] = useState("");
  const [invoiceNo, setInvoiceNo] = useState("");

  const [items, setItems] = useState([
    {
      product_id: "",
      description: "",
      quantity: 1,
      rate: 0,
    },
  ]);

  useEffect(() => {
    api
      .get("/customers")
      .then((res) => setCustomers(res.data))
      .catch((err) => console.log(err));

    api
      .get("/products")
      .then((res) => setProducts(res.data))
      .catch((err) => console.log(err));
  }, []);

  const addRow = () => {
    setItems([
      ...items,
      {
        product_id: "",
        description: "",
        quantity: 1,
        rate: 0,
      },
    ]);
  };

  const removeRow = (index) => {
    if (items.length === 1) return;

    const newItems = items.filter(
      (_, i) => i !== index
    );

    setItems(newItems);
  };

  const totalAmount = items.reduce(
    (total, item) =>
      total +
      Number(item.quantity) *
        Number(item.rate),
    0
  );

  const generateInvoice = async () => {
    if (!customerId) {
      alert("Please select customer");
      return;
    }

    if (
      items.some(
        (item) =>
          !item.description ||
          Number(item.quantity) <= 0 ||
          Number(item.rate) <= 0
      )
    ) {
      alert("Please fill all item details properly");
      return;
    }

    try {
      const res = await api.post(
        "/invoices",
        {
          customer_id: customerId,
          total_amount: totalAmount,
          items: items,
        }
      );

      setInvoiceNo(res.data.invoice_no);

      const selectedCustomer = customers.find(
        (c) => c.id == customerId
      );

      localStorage.setItem(
        "invoiceData",
        JSON.stringify({
          invoiceNo: res.data.invoice_no,
          invoiceDate: new Date(),
          customer: selectedCustomer?.name || "",
          customerPhone:
            selectedCustomer?.phone || "",
          customerAddress:
            selectedCustomer?.address || "",
          items: items.map((item) => ({
            product_name: item.description,
            quantity: item.quantity,
            price: item.rate,
            amount:
              Number(item.quantity) *
              Number(item.rate),
          })),
          totalAmount,
        })
      );

      window.open("/invoice-print", "_blank");
    } catch (error) {
      console.log(error);

      if (error.response) {
        console.log(error.response.data);
        alert(
          error.response.data.message ||
            "Failed to generate invoice"
        );
      } else {
        alert("Failed to generate invoice");
      }
    }
  };

  return (
    <div>
      <h1 className="page-title">
        Create Invoice
      </h1>

      <div className="card">
        <h2>Customer Details</h2>

        <select
          className="input"
          value={customerId}
          onChange={(e) =>
            setCustomerId(e.target.value)
          }
        >
          <option value="">
            Select Customer
          </option>

          {customers.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name} - {c.phone}
            </option>
          ))}
        </select>
      </div>

      <div className="card">
        <h2>Invoice Items</h2>

        <table className="table">
          <thead>
            <tr>
              <th>Product</th>
              <th>Description</th>
              <th>Qty</th>
              <th>Rate</th>
              <th>Amount</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {items.map((item, index) => (
              <tr key={index}>
                <td>
                  <select
                    className="input"
                    value={item.product_id}
                    onChange={(e) => {
                      const selectedProduct =
                        products.find(
                          (p) =>
                            p.id ==
                            e.target.value
                        );

                      const newItems = [
                        ...items,
                      ];

                      newItems[index].product_id =
                        e.target.value;

                      if (selectedProduct) {
                        newItems[index].description =
                          selectedProduct.name;

                        newItems[index].rate =
                          selectedProduct.price;
                      }

                      setItems(newItems);
                    }}
                  >
                    <option value="">
                      Manual Item
                    </option>

                    {products.map((p) => (
                      <option
                        key={p.id}
                        value={p.id}
                      >
                        {p.name} - Stock:{" "}
                        {p.stock}
                      </option>
                    ))}
                  </select>
                </td>

                <td>
                  <input
                    className="input"
                    type="text"
                    placeholder="Item Description"
                    value={item.description}
                    onChange={(e) => {
                      const newItems = [
                        ...items,
                      ];
                      newItems[
                        index
                      ].description =
                        e.target.value;
                      setItems(newItems);
                    }}
                  />
                </td>

                <td>
                  <input
                    className="input"
                    type="number"
                    min="1"
                    value={item.quantity}
                    onChange={(e) => {
                      const newItems = [
                        ...items,
                      ];
                      newItems[
                        index
                      ].quantity =
                        e.target.value;
                      setItems(newItems);
                    }}
                    style={{ width: "70px" }}
                  />
                </td>

                <td>
                  <input
                    className="input"
                    type="number"
                    value={item.rate}
                    onChange={(e) => {
                      const newItems = [
                        ...items,
                      ];
                      newItems[index].rate =
                        e.target.value;
                      setItems(newItems);
                    }}
                    style={{ width: "100px" }}
                  />
                </td>

                <td>
                  ₹
                  {Number(item.quantity) *
                    Number(item.rate)}
                </td>

                <td>
                  <button
                    className="btn btn-danger"
                    onClick={() =>
                      removeRow(index)
                    }
                    type="button"
                  >
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <br />

        <button
          className="btn btn-success"
          onClick={addRow}
          type="button"
        >
          + Add Row
        </button>
      </div>

      <div className="card">
        <h2
          style={{
            textAlign: "right",
          }}
        >
          Total Amount: ₹{totalAmount}
        </h2>

        <button
          className="btn btn-primary"
          onClick={generateInvoice}
        >
          Generate Invoice
        </button>
      </div>

      {invoiceNo && (
        <div className="card">
          <h3>
            Invoice No: {invoiceNo}
          </h3>
        </div>
      )}
    </div>
  );
}

export default Invoice;