import { useState, useEffect } from "react";
import api from "../api/axios";

function Customers() {
  const [customerCode, setCustomerCode] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [customers, setCustomers] = useState([]);
const [search, setSearch] = useState("");
  
  const loadNextCode = () => {
  api.get("/customers/next-code")
    .then((res) => setCustomerCode(res.data.nextCode))
    .catch((err) => console.log(err));
};
  const loadCustomers = () => {
    api.get("/customers")
      .then((res) => setCustomers(res.data))
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    loadCustomers();
  loadNextCode();
  }, []);

  const saveCustomer = async () => {
    try {
      if (editingId) {
        await api.put(
          `/customers/${editingId}`,
          {
            customer_code: customerCode,
            name,
            phone,
            address,
          }
        );

        alert("Customer Updated");
      } else {
        await api.post("/customers",
          {
            customer_code: customerCode,
            name,
            phone,
            address,
          }
        );

        alert("Customer Added");
      }

      setEditingId(null);
      loadNextCode();
      setName("");
      setPhone("");
      setAddress("");

      loadCustomers();
    } catch (err) {
      console.log(err);
    }
  };

  const editCustomer = (c) => {
    setEditingId(c.id);
    setCustomerCode(c.customer_code);
    setName(c.name);
    setPhone(c.phone);
    setAddress(c.address);
  };

  const deleteCustomer = async (id) => {
    if (!window.confirm("Delete this customer?")) return;

    try {
  await api.delete(`/customers/${id}`
  );

  loadCustomers();
} catch (err) {
  alert(
    err.response?.data?.message ||
      "Unable to delete customer"
  );
}

    loadCustomers();
  };
const filteredCustomers = customers.filter((c) =>
  `${c.customer_code || ""} ${c.name || ""} ${c.phone || ""} ${c.address || ""}`
    .toLowerCase()
    .includes(search.toLowerCase())
);
  return (
    <div>
      <h1 className="page-title">Customers</h1>

      <div className="card">
        <h2>
          {editingId
            ? "Edit Customer"
            : "Add Customer"}
        </h2>

        <div>
          <input
            className="input"
            placeholder="Customer Code"
            value={customerCode}
            onChange={(e) =>
              setCustomerCode(e.target.value)
            }
          />

          <input
            className="input"
            placeholder="Customer Name"
            value={name}
            onChange={(e) =>
              setName(e.target.value)
            }
          />

          <input
            className="input"
            placeholder="Phone Number"
            value={phone}
            onChange={(e) =>
              setPhone(e.target.value)
            }
          />
        </div>

        <textarea
          className="input"
          placeholder="Address"
          value={address}
          rows="3"
          style={{ width: "96%" }}
          onChange={(e) =>
            setAddress(e.target.value)
          }
        />

        <br />

        <button
          className="btn btn-primary"
          onClick={saveCustomer}
        >
          {editingId
            ? "Update Customer"
            : "Save Customer"}
        </button>

        {editingId && (
          <button
            className="btn"
            style={{ marginLeft: "10px" }}
            onClick={() => {
              setEditingId(null);
              setCustomerCode("");
              setName("");
              setPhone("");
              setAddress("");
            }}
          >
            Cancel
          </button>
        )}
      </div>

      <div className="card">
        <h2>Customers List</h2>
<input
  className="input"
  placeholder="Search customer..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
  style={{ width: "96%", marginBottom: "15px" }}
/>
        <table className="table">
          <thead>
            <tr>
              <th>Code</th>
              <th>Name</th>
              <th>Phone</th>
              <th>Address</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredCustomers.map((c) => (
              <tr key={c.id}>
                <td>{c.customer_code}</td>
                <td>{c.name}</td>
                <td>{c.phone}</td>
                <td>{c.address}</td>

                <td>
                  <button
                    className="btn btn-success"
                    onClick={() => editCustomer(c)}
                  >
                    Edit
                  </button>

                  <button
                    className="btn btn-danger"
                    style={{ marginLeft: "10px" }}
                    onClick={() =>
                      deleteCustomer(c.id)
                    }
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredCustomers.length === 0 && (
          <p>No customers found.</p>
        )}
      </div>
    </div>
  );
}

export default Customers;