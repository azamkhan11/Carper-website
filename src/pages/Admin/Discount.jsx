import React, { useEffect, useState } from "react";
import { mockApi as productsApi } from "./Products";


/**
 * AdminDiscountsPage.jsx
 * Single-file admin discounts manager
 * - Tailwind UI
 * - localStorage-backed mock API (separate key from products)
 * - List, Add, Edit, Delete, Toggle active
 * - Simple search
 *
 * Usage:
 * - Place in src/pages/AdminDiscountsPage.jsx
 * - Add route: <Route path="discounts" element={<AdminDiscountsPage/>} />
 */

const STORAGE_KEY = "admin.discounts.v1";
const delay = (ms) => new Promise((res) => setTimeout(res, ms));

const seed = () => [
  { id: "d_1", code: "WELCOME10", type: "percentage", value: 10, uses: 1000, used: 12, active: true, starts: null, ends: null, description: "10% off on first order" },
  { id: "d_2", code: "FLAT200", type: "fixed", value: 200, uses: 500, used: 45, active: true, starts: null, ends: null, description: "₹200 off on orders above ₹1500" },
];

function readStore() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(seed()));
      return seed();
    }
    return JSON.parse(raw);
  } catch (err) {
    console.error("readStore error", err);
    return seed();
  }
}
function writeStore(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

const api = {
  async fetchDiscounts() {
    await delay(250);
    return readStore();
  },
  async addDiscount(d) {
    await delay(200);
    const data = readStore();
    const id = `d_${Date.now()}`;
    const np = { id, used: 0, ...d };
    data.unshift(np);
    writeStore(data);
    return np;
  },
  async updateDiscount(id, changes) {
    await delay(200);
    const data = readStore();
    const idx = data.findIndex((it) => it.id === id);
    if (idx === -1) throw new Error("Not found");
    data[idx] = { ...data[idx], ...changes };
    writeStore(data);
    return data[idx];
  },
  async deleteDiscount(id) {
    await delay(150);
    let data = readStore();
    data = data.filter((it) => it.id !== id);
    writeStore(data);
    return true;
  },
};

const defaultForm = () => ({ code: "", type: "percentage", value: "", uses: "", starts: "", ends: "", description: "" });
const validate = (f) => {
  const err = {};
  if (!f.code || f.code.trim().length < 3) err.code = "Code required (min 3 chars)";
  if (f.type === "percentage") {
    const v = Number(f.value);
    if (Number.isNaN(v) || v <= 0 || v > 100) err.value = "Enter percent (1-100)";
  } else {
    const v = Number(f.value);
    if (Number.isNaN(v) || v <= 0) err.value = "Enter a valid amount";
  }
  if (f.uses && Number.isNaN(Number(f.uses))) err.uses = "Enter a number";
  return err;
};

export default function AdminDiscountsPage() {
  const [discounts, setDiscounts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  // modal state
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(defaultForm());
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    let m = true;
    (async () => {
      try {
        const data = await api.fetchDiscounts();
        if (!m) return;
        setDiscounts(data || []);
      } catch (err) {
        console.error(err);
        if (!m) return;
        setDiscounts([]);
      } finally {
        if (m) setLoading(false);
      }
    })();
    return () => (m = false);
  }, []);

  const openAdd = () => {
    setForm(defaultForm());
    setErrors({});
    setIsAddOpen(true);
  };
  const openEdit = (d) => {
    setEditing(d);
    setForm({ code: d.code, type: d.type, value: d.value, uses: d.uses || "", starts: d.starts || "", ends: d.ends || "", description: d.description || "" });
    setErrors({});
    setIsEditOpen(true);
  };
  const close = () => {
    setIsAddOpen(false);
    setIsEditOpen(false);
    setEditing(null);
    setForm(defaultForm());
    setErrors({});
  };

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const submitAdd = async (e) => {
    e.preventDefault();
    const err = validate(form);
    if (Object.keys(err).length) return setErrors(err);
    setSaving(true);
    try {
      const created = await api.addDiscount({ code: form.code.trim().toUpperCase(), type: form.type, value: Number(form.value), uses: form.uses ? Number(form.uses) : null, starts: form.starts || null, ends: form.ends || null, description: form.description });
      setDiscounts((d) => [created, ...d]);
      close();
    } catch (err) {
      console.error(err);
      setErrors({ general: "Failed to create" });
    } finally {
      setSaving(false);
    }
  };

  const submitEdit = async (e) => {
    e.preventDefault();
    if (!editing) return;
    const err = validate(form);
    if (Object.keys(err).length) return setErrors(err);
    setSaving(true);
    try {
      const updated = await api.updateDiscount(editing.id, { code: form.code.trim().toUpperCase(), type: form.type, value: Number(form.value), uses: form.uses ? Number(form.uses) : null, starts: form.starts || null, ends: form.ends || null, description: form.description });
      setDiscounts((d) => d.map((it) => (it.id === updated.id ? updated : it)));
      close();
    } catch (err) {
      console.error(err);
      setErrors({ general: "Failed to update" });
    } finally {
      setSaving(false);
    }
  };

  const confirmDelete = (id) => setDeletingId(id);
  const cancelDelete = () => setDeletingId(null);
  const doDelete = async () => {
    if (!deletingId) return;
    try {
      await api.deleteDiscount(deletingId);
      setDiscounts((d) => d.filter((it) => it.id !== deletingId));
      setDeletingId(null);
    } catch (err) {
      console.error(err);
    }
  };

  const toggleActive = async (d) => {
    try {
      const updated = await api.updateDiscount(d.id, { active: !d.active });
      setDiscounts((arr) => arr.map((it) => (it.id === updated.id ? updated : it)));
    } catch (err) {
      console.error(err);
    }
  };

  const filtered = discounts.filter((d) => d.code.toLowerCase().includes(search.toLowerCase()) || (d.description || "").toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="p-6">
      <header className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Discounts</h1>
          <p className="text-sm text-gray-500">Create and manage coupon codes and discounts.</p>
        </div>
        <div className="flex items-center gap-3">
          <input placeholder="Search codes or description" value={search} onChange={(e) => setSearch(e.target.value)} className="border px-3 py-2 rounded" />
          <button onClick={openAdd} className="px-4 py-2 bg-green-600 text-white rounded">New Discount</button>
        </div>
      </header>

      <div className="bg-white p-4 rounded shadow-sm">
        {loading ? (
          <div className="text-center py-8 text-gray-500">Loading…</div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-8 text-gray-400">No discounts found.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm divide-y divide-gray-200">
              <thead className="text-left text-gray-500">
                <tr>
                  <th className="py-2">Code</th>
                  <th>Type</th>
                  <th>Value</th>
                  <th>Uses</th>
                  <th>Active</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((d) => (
                  <tr key={d.id} className="border-t hover:bg-gray-50">
                    <td className="py-3 font-medium">{d.code}</td>
                    <td className="capitalize">{d.type}</td>
                    <td>{d.type === "percentage" ? `${d.value}%` : `₹${d.value}`}</td>
                    <td>{d.used}/{d.uses || "∞"}</td>
                    <td>
                      <label className="inline-flex items-center gap-2 cursor-pointer">
                        <input type="checkbox" checked={!!d.active} onChange={() => toggleActive(d)} />
                        <span className="text-xs">{d.active ? "Active" : "Inactive"}</span>
                      </label>
                    </td>
                    <td>
                      <div className="flex items-center gap-2">
                        <button onClick={() => openEdit(d)} className="px-2 py-1 text-sm rounded bg-yellow-400 text-gray-800">Edit</button>
                        <button onClick={() => confirmDelete(d.id)} className="px-2 py-1 text-sm rounded bg-red-500 text-white">Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Add Modal */}
      {isAddOpen && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-xl bg-white rounded shadow-lg p-6">
            <h3 className="text-lg font-semibold mb-3">Create Discount</h3>
            <form onSubmit={submitAdd}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm">Code</label>
                  <input name="code" value={form.code} onChange={handleChange} className="mt-1 w-full border px-3 py-2 rounded" />
                  {errors.code && <div className="text-xs text-red-500 mt-1">{errors.code}</div>}
                </div>

                <div>
                  <label className="block text-sm">Type</label>
                  <select name="type" value={form.type} onChange={handleChange} className="mt-1 w-full border px-3 py-2 rounded">
                    <option value="percentage">Percentage</option>
                    <option value="fixed">Fixed amount</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm">Value</label>
                  <input name="value" value={form.value} onChange={handleChange} className="mt-1 w-full border px-3 py-2 rounded" />
                  {errors.value && <div className="text-xs text-red-500 mt-1">{errors.value}</div>}
                </div>

                <div>
                  <label className="block text-sm">Max uses (leave blank for unlimited)</label>
                  <input name="uses" value={form.uses} onChange={handleChange} className="mt-1 w-full border px-3 py-2 rounded" />
                  {errors.uses && <div className="text-xs text-red-500 mt-1">{errors.uses}</div>}
                </div>

                <div>
                  <label className="block text-sm">Starts</label>
                  <input type="date" name="starts" value={form.starts} onChange={handleChange} className="mt-1 w-full border px-3 py-2 rounded" />
                </div>

                <div>
                  <label className="block text-sm">Ends</label>
                  <input type="date" name="ends" value={form.ends} onChange={handleChange} className="mt-1 w-full border px-3 py-2 rounded" />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-sm">Description</label>
                  <input name="description" value={form.description} onChange={handleChange} className="mt-1 w-full border px-3 py-2 rounded" />
                </div>
              </div>

              {errors.general && <div className="text-sm text-red-500 mt-3">{errors.general}</div>}

              <div className="mt-4 flex justify-end gap-2">
                <button type="button" onClick={close} className="px-3 py-2 rounded border">Cancel</button>
                <button type="submit" disabled={saving} className="px-4 py-2 bg-green-600 text-white rounded">{saving ? "Saving..." : "Create"}</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {isEditOpen && editing && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-xl bg-white rounded shadow-lg p-6">
            <h3 className="text-lg font-semibold mb-3">Edit Discount</h3>
            <form onSubmit={submitEdit}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm">Code</label>
                  <input name="code" value={form.code} onChange={handleChange} className="mt-1 w-full border px-3 py-2 rounded" />
                  {errors.code && <div className="text-xs text-red-500 mt-1">{errors.code}</div>}
                </div>

                <div>
                  <label className="block text-sm">Type</label>
                  <select name="type" value={form.type} onChange={handleChange} className="mt-1 w-full border px-3 py-2 rounded">
                    <option value="percentage">Percentage</option>
                    <option value="fixed">Fixed amount</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm">Value</label>
                  <input name="value" value={form.value} onChange={handleChange} className="mt-1 w-full border px-3 py-2 rounded" />
                  {errors.value && <div className="text-xs text-red-500 mt-1">{errors.value}</div>}
                </div>

                <div>
                  <label className="block text-sm">Max uses (leave blank for unlimited)</label>
                  <input name="uses" value={form.uses} onChange={handleChange} className="mt-1 w-full border px-3 py-2 rounded" />
                  {errors.uses && <div className="text-xs text-red-500 mt-1">{errors.uses}</div>}
                </div>

                <div>
                  <label className="block text-sm">Starts</label>
                  <input type="date" name="starts" value={form.starts} onChange={handleChange} className="mt-1 w-full border px-3 py-2 rounded" />
                </div>

                <div>
                  <label className="block text-sm">Ends</label>
                  <input type="date" name="ends" value={form.ends} onChange={handleChange} className="mt-1 w-full border px-3 py-2 rounded" />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-sm">Description</label>
                  <input name="description" value={form.description} onChange={handleChange} className="mt-1 w-full border px-3 py-2 rounded" />
                </div>
              </div>

              {errors.general && <div className="text-sm text-red-500 mt-3">{errors.general}</div>}

              <div className="mt-4 flex justify-end gap-2">
                <button type="button" onClick={close} className="px-3 py-2 rounded border">Cancel</button>
                <button type="submit" disabled={saving} className="px-4 py-2 bg-yellow-400 text-gray-800 rounded">{saving ? "Saving..." : "Save changes"}</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete confirm */}
      {deletingId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-md bg-white rounded shadow-lg p-6">
            <h3 className="text-lg font-semibold mb-2">Delete discount?</h3>
            <p className="text-sm text-gray-600">This will permanently remove the discount code.</p>
            <div className="mt-4 flex justify-end gap-2">
              <button onClick={cancelDelete} className="px-3 py-2 rounded border">Cancel</button>
              <button onClick={doDelete} className="px-4 py-2 bg-red-600 text-white rounded">Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
