// src/pages/Admin/AddProduct.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
// <-- FIXED import path (two levels up from src/pages/Admin)
import { createProduct } from "../../api/mockApi";

export default function AddProduct() {
  const [form, setForm] = useState({
    name: "",
    price: "",
    sku: "",
    stock: "",
    description: "",
    category: "",
  });
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState(null);
  const nav = useNavigate();

  function onImage(e) {
    const f = e.target.files?.[0];
    if (!f) return;
    setImage(f);
    const r = new FileReader();
    r.onload = () => setPreview(r.result);
    r.readAsDataURL(f);
  }

  function onChange(e) {
    const { name, value } = e.target;
    setForm((s) => ({ ...s, [name]: value }));
  }

  async function onSave(e) {
    e.preventDefault();
    setMessage(null);
    if (!form.name || !form.price) {
      setMessage({ type: "error", text: "Name and price required" });
      return;
    }
    setSaving(true);
    try {
      // In a real app you'd use FormData and POST to your backend (example in comments)
      // const fd = new FormData();
      // fd.append('name', form.name);
      // fd.append('price', form.price);
      // if (image) fd.append('image', image);
      // await fetch('/api/products', { method: 'POST', body: fd });
      await createProduct({ ...form, imagePreview: preview }); // mock
      setMessage({ type: "success", text: "Product created (mock)" });
      nav("/admin/products"); // or '/products' depending on your routes
    } catch (err) {
      console.error(err);
      setMessage({ type: "error", text: "Save failed" });
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="bg-white p-4 rounded shadow-sm max-w-3xl">
      <form onSubmit={onSave} className="space-y-4">
        {message && (
          <div
            className={`p-3 rounded ${
              message.type === "error" ? "bg-red-100 text-red-800" : "bg-green-100 text-green-800"
            }`}
          >
            {message.text}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-sm text-gray-600">Product name *</label>
            <input name="name" value={form.name} onChange={onChange} className="mt-1 block w-full rounded border p-2" />
          </div>

          <div>
            <label className="block text-sm text-gray-600">Price (INR) *</label>
            <input
              name="price"
              value={form.price}
              onChange={onChange}
              type="number"
              step="0.01"
              className="mt-1 block w-full rounded border p-2"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-600">Stock</label>
            <input name="stock" value={form.stock} onChange={onChange} type="number" className="mt-1 block w-full rounded border p-2" />
          </div>

          <div>
            <label className="block text-sm text-gray-600">SKU</label>
            <input name="sku" value={form.sku} onChange={onChange} className="mt-1 block w-full rounded border p-2" />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-sm text-gray-600">Category</label>
            <input name="category" value={form.category} onChange={onChange} className="mt-1 block w-full rounded border p-2" />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-sm text-gray-600">Description</label>
            <textarea name="description" value={form.description} onChange={onChange} className="mt-1 block w-full rounded border p-2" rows={4}></textarea>
          </div>

          <div>
            <label className="block text-sm text-gray-600">Image</label>
            <input type="file" accept="image/*" onChange={onImage} className="mt-1 block w-full" />
          </div>

          <div>
            <label className="block text-sm text-gray-600">Preview</label>
            <div className="mt-1 h-32 w-full border rounded flex items-center justify-center bg-gray-50 overflow-hidden">
              {preview ? <img src={preview} alt="preview" className="object-contain h-full" /> : <span className="text-xs text-gray-400">No image</span>}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button type="submit" disabled={saving} className="px-4 py-2 bg-indigo-600 text-white rounded">
            {saving ? "Saving..." : "Save product"}
          </button>
          <button type="button" onClick={() => nav("/admin/products")} className="px-4 py-2 border rounded">
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
