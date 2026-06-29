import { useEffect, useState } from "react";
import api from "../api/axios";

function Products() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");

  const [editingId, setEditingId] =
    useState(null);

  const [form, setForm] = useState({
    name: "",
    price: "",
    stock: "",
  });

  const loadProducts = async () => {
    try {
      const res = await api.get(
        "/products"
      );

      setProducts(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const saveProduct = async (e) => {
    e.preventDefault();

    try {
      if (editingId) {
        await api.put(
          `/products/${editingId}`,
          form
        );

        alert("Product Updated");
      } else {
        await api.post(
          "/products",
          form
        );

        alert("Product Added");
      }

      setEditingId(null);

      setForm({
        name: "",
        price: "",
        stock: "",
      });

      loadProducts();
    } catch (err) {
      console.log(err);
    }
  };

  const editProduct = (product) => {
    setEditingId(product.id);

    setForm({
      name: product.name,
      price: product.price,
      stock: product.stock,
    });
  };

  const deleteProduct = async (id) => {
    const ok = window.confirm(
      "Delete Product?"
    );

    if (!ok) return;

    try {
      await api.delete(
        `/products/${id}`
      );

      loadProducts();
    } catch (err) {
      console.log(err);
    }
  };

  const cancelEdit = () => {
    setEditingId(null);

    setForm({
      name: "",
      price: "",
      stock: "",
    });
  };
  const filteredProducts = products.filter((product) =>
  product.name.toLowerCase().includes(search.toLowerCase())
);

  return (
    <div>
      <h1 className="page-title">Products</h1>

      <div className="card">
        <h2>
          {editingId
            ? "Edit Product"
            : "Add Product"}
        </h2>
          
        <form onSubmit={saveProduct}>
          <input
            className="input"
            type="text"
            placeholder="Product Name"
            value={form.name}
            onChange={(e) =>
              setForm({
                ...form,
                name: e.target.value,
              })
            }
          />

          <input
            className="input"
            type="number"
            placeholder="Price"
            value={form.price}
            onChange={(e) =>
              setForm({
                ...form,
                price: e.target.value,
              })
            }
          />

          <input
            className="input"
            type="number"
            placeholder="Stock"
            value={form.stock}
            onChange={(e) =>
              setForm({
                ...form,
                stock: e.target.value,
              })
            }
          />

          <button
            className="btn btn-primary"
            type="submit"
          >
            {editingId
              ? "Update Product"
              : "Add Product"}
          </button>

          {editingId && (
            <button
              type="button"
              className="btn"
              style={{
                marginLeft: "10px",
              }}
              onClick={cancelEdit}
            >
              Cancel
            </button>
          )}
        </form>
      </div>

      <div className="card">
        <h2>Products List</h2>
<input
  className="input"
  type="text"
  placeholder="Search Product"
  value={search}
  onChange={(e) => setSearch(e.target.value)}
  style={{ width: "300px", marginBottom: "15px" }}
/>
        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredProducts.map((product) => (
              <tr key={product.id}>
                <td>{product.id}</td>
                <td>{product.name}</td>
                <td>₹{product.price}</td>
                <td>{product.stock}</td>

                <td>
                  <button
                    className="btn btn-success"
                    onClick={() =>
                      editProduct(product)
                    }
                  >
                    Edit
                  </button>

                  <button
                    type="button"
                    className="btn btn-danger"
                    style={{
                      marginLeft: "10px",
                    }}
                    onClick={() =>
                      deleteProduct(product.id)
                    }
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {products.length === 0 && (
          <p>No products found.</p>
        )}
      </div>
    </div>
  );
}

export default Products;