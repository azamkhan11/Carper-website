import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

// -------------------- Mock API (localStorage-backed) --------------------
const STORAGE_KEY = "admin.products.v1";

const delay = (ms) => new Promise((res) => setTimeout(res, ms));

const defaultSeed = () => [
  { id: "p_1", name: "Basic T-Shirt", price: 399, stock: 120, sku: "TS-001" },
  { id: "p_2", name: "Sneakers", price: 2499, stock: 45, sku: "SN-023" },
  { id: "p_3", name: "Coffee Mug", price: 249, stock: 300, sku: "MG-101" },
];

function readStore() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultSeed()));
      return defaultSeed();
    }
    return JSON.parse(raw);
  } catch (err) {
    console.error("Failed read store", err);
    return defaultSeed();
  }
}

function writeStore(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export const mockApi = {
  async fetchProducts() {
    await delay(400);
    return readStore();
  },
  async addProduct(product) {
    await delay(250);
    const data = readStore();
    const id = `p_${Date.now()}`;
    const newProduct = { id, ...product };
    data.unshift(newProduct);
    writeStore(data);
    return newProduct;
  },
  async updateProduct(id, changes) {
    await delay(250);
    const data = readStore();
    const idx = data.findIndex((p) => p.id === id);
    if (idx === -1) throw new Error("Product not found");
    data[idx] = { ...data[idx], ...changes };
    writeStore(data);
    return data[idx];
  },
  async deleteProduct(id) {
    await delay(200);
    let data = readStore();
    data = data.filter((p) => p.id !== id);
    writeStore(data);
    return true;
  },
};

// -------------------- Utilities --------------------
const formatPrice = (price) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(price);

// simple form validator
const validateProduct = ({ name, price, stock, sku }) => {
  const errors = {};
  if (!name || name.trim().length < 2) errors.name = "Name is required (min 2 chars)";
  if (price == null || Number.isNaN(Number(price))) errors.price = "Valid price required";
  if (stock == null || Number.isNaN(Number(stock))) errors.stock = "Valid stock required";
  if (!sku || sku.trim().length < 2) errors.sku = "SKU is required";
  return errors;
};

// -------------------- Page Component --------------------
export default function AdminProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // modal state
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  // form state
  const initialForm = { name: "", price: "", stock: "", sku: "" };
  const [form, setForm] = useState(initialForm);
  const [formErrors, setFormErrors] = useState({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const data = await mockApi.fetchProducts();
        if (!mounted) return;
        setProducts(data || []);
      } catch (err) {
        console.error(err);
        if (!mounted) return;
        setError("Failed to load products");
        setProducts([]);
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => (mounted = false);
  }, []);

  // handlers
  const openAdd = () => {
    setForm(initialForm);
    setFormErrors({});
    setIsAddOpen(true);
  };
  const openEdit = (product) => {
    setEditingProduct(product);
    setForm({ name: product.name, price: product.price, stock: product.stock, sku: product.sku });
    setFormErrors({});
    setIsEditOpen(true);
  };

  const closeModals = () => {
    setIsAddOpen(false);
    setIsEditOpen(false);
    setEditingProduct(null);
    setFormErrors({});
    setForm(initialForm);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    const errs = validateProduct(form);
    if (Object.keys(errs).length) return setFormErrors(errs);
    setSaving(true);
    try {
      const created = await mockApi.addProduct({ name: form.name.trim(), price: Number(form.price), stock: Number(form.stock), sku: form.sku.trim() });
      setProducts((p) => [created, ...p]);
      closeModals();
    } catch (err) {
      console.error(err);
      setFormErrors({ general: "Failed to add product" });
    } finally {
      setSaving(false);
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    if (!editingProduct) return;
    const errs = validateProduct(form);
    if (Object.keys(errs).length) return setFormErrors(errs);
    setSaving(true);
    try {
      const updated = await mockApi.updateProduct(editingProduct.id, { name: form.name.trim(), price: Number(form.price), stock: Number(form.stock), sku: form.sku.trim() });
      setProducts((p) => p.map((it) => (it.id === updated.id ? updated : it)));
      closeModals();
    } catch (err) {
      console.error(err);
      setFormErrors({ general: "Failed to update product" });
    } finally {
      setSaving(false);
    }
  };

  const confirmDelete = (id) => setDeletingId(id);
  const cancelDelete = () => setDeletingId(null);

  const handleDelete = async () => {
    if (!deletingId) return;
    try {
      await mockApi.deleteProduct(deletingId);
      setProducts((p) => p.filter((it) => it.id !== deletingId));
      setDeletingId(null);
    } catch (err) {
      console.error(err);
      setError("Failed to delete product");
    }
  };

  return (
    <div className="p-6">
      <header className="flex items-start justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Products</h1>
          <p className="text-sm text-gray-500">Manage your product catalog — add, edit or remove products.</p>
        </div>
        <div className="flex items-center gap-3">
          <Link to="/admin" className="text-sm text-gray-600 underline hidden sm:inline">Back to Dashboard</Link>
          <button onClick={openAdd} className="px-4 py-2 bg-green-600 text-white rounded shadow">Add Product</button>
        </div>
      </header>

      <main>
        <div className="bg-white p-4 rounded shadow-sm">
          {loading ? (
            <div className="text-center py-8 text-gray-500">Loading products…</div>
          ) : error ? (
            <div className="text-center py-8 text-red-500">{error}</div>
          ) : products.length === 0 ? (
            <div className="text-center py-8 text-gray-400">
              No products found.
              <div className="mt-3">
                <button onClick={openAdd} className="px-3 py-2 bg-blue-600 text-white rounded">Add your first product</button>
              </div>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full text-sm divide-y divide-gray-200">
                <thead className="text-left text-gray-500">
                  <tr>
                    <th className="py-2">Product ID</th>
                    <th>Name</th>
                    <th>SKU</th>
                    <th>Price</th>
                    <th>Stock</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((p) => (
                    <tr key={p.id} className="border-t hover:bg-gray-50">
                      <td className="py-3 w-28">{p.id}</td>
                      <td>{p.name}</td>
                      <td>{p.sku}</td>
                      <td>{formatPrice(p.price)}</td>
                      <td>{p.stock}</td>
                      <td className="py-2">
                        <div className="flex items-center gap-2">
                          <button onClick={() => openEdit(p)} className="text-sm px-3 py-1 rounded bg-yellow-400 text-gray-800">Edit</button>
                          <button onClick={() => confirmDelete(p.id)} className="text-sm px-3 py-1 rounded bg-red-500 text-white">Delete</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>

      {/* Add Modal */}
      {isAddOpen && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-lg bg-white rounded shadow-lg p-6">
            <h3 className="text-lg font-semibold mb-3">Add Product</h3>
            <form onSubmit={handleAdd}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm">Name</label>
                  <input name="name" value={form.name} onChange={handleChange} className="mt-1 w-full border px-3 py-2 rounded" />
                  {formErrors.name && <div className="text-xs text-red-500 mt-1">{formErrors.name}</div>}
                </div>
                <div>
                  <label className="block text-sm">SKU</label>
                  <input name="sku" value={form.sku} onChange={handleChange} className="mt-1 w-full border px-3 py-2 rounded" />
                  {formErrors.sku && <div className="text-xs text-red-500 mt-1">{formErrors.sku}</div>}
                </div>
                <div>
                  <label className="block text-sm">Price (INR)</label>
                  <input name="price" value={form.price} onChange={handleChange} className="mt-1 w-full border px-3 py-2 rounded" />
                  {formErrors.price && <div className="text-xs text-red-500 mt-1">{formErrors.price}</div>}
                </div>
                <div>
                  <label className="block text-sm">Stock</label>
                  <input name="stock" value={form.stock} onChange={handleChange} className="mt-1 w-full border px-3 py-2 rounded" />
                  {formErrors.stock && <div className="text-xs text-red-500 mt-1">{formErrors.stock}</div>}
                </div>
              </div>

              {formErrors.general && <div className="text-sm text-red-500 mt-3">{formErrors.general}</div>}

              <div className="mt-4 flex justify-end gap-2">
                <button type="button" onClick={closeModals} className="px-3 py-2 rounded border">Cancel</button>
                <button type="submit" disabled={saving} className="px-4 py-2 bg-green-600 text-white rounded">{saving ? "Saving..." : "Add product"}</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {isEditOpen && editingProduct && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-lg bg-white rounded shadow-lg p-6">
            <h3 className="text-lg font-semibold mb-3">Edit Product</h3>
            <form onSubmit={handleUpdate}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm">Name</label>
                  <input name="name" value={form.name} onChange={handleChange} className="mt-1 w-full border px-3 py-2 rounded" />
                  {formErrors.name && <div className="text-xs text-red-500 mt-1">{formErrors.name}</div>}
                </div>
                <div>
                  <label className="block text-sm">SKU</label>
                  <input name="sku" value={form.sku} onChange={handleChange} className="mt-1 w-full border px-3 py-2 rounded" />
                  {formErrors.sku && <div className="text-xs text-red-500 mt-1">{formErrors.sku}</div>}
                </div>
                <div>
                  <label className="block text-sm">Price (INR)</label>
                  <input name="price" value={form.price} onChange={handleChange} className="mt-1 w-full border px-3 py-2 rounded" />
                  {formErrors.price && <div className="text-xs text-red-500 mt-1">{formErrors.price}</div>}
                </div>
                <div>
                  <label className="block text-sm">Stock</label>
                  <input name="stock" value={form.stock} onChange={handleChange} className="mt-1 w-full border px-3 py-2 rounded" />
                  {formErrors.stock && <div className="text-xs text-red-500 mt-1">{formErrors.stock}</div>}
                </div>
              </div>

              {formErrors.general && <div className="text-sm text-red-500 mt-3">{formErrors.general}</div>}

              <div className="mt-4 flex justify-end gap-2">
                <button type="button" onClick={closeModals} className="px-3 py-2 rounded border">Cancel</button>
                <button type="submit" disabled={saving} className="px-4 py-2 bg-yellow-400 text-gray-800 rounded">{saving ? "Saving..." : "Save changes"}</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation */}
      {deletingId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-md bg-white rounded shadow-lg p-6">
            <h3 className="text-lg font-semibold mb-2">Delete product?</h3>
            <p className="text-sm text-gray-600">This action cannot be undone. Are you sure you want to delete this product?</p>
            <div className="mt-4 flex justify-end gap-2">
              <button onClick={cancelDelete} className="px-3 py-2 rounded border">Cancel</button>
              <button onClick={handleDelete} className="px-4 py-2 bg-red-600 text-white rounded">Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
