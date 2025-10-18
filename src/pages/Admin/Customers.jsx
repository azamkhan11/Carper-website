// src/pages/Admin/Customers.jsx
import React, { useEffect, useMemo, useState } from "react";
import { fetchCustomers } from "../../api/mockApi";

/**
 * Enhanced admin Customers page
 *
 * Features:
 * - loading / error handling
 * - search + sort
 * - pagination & page size
 * - view modal
 * - delete (tries api.deleteCustomer if available; falls back to local remove)
 * - export CSV of currently visible rows
 *
 * Assumes: fetchCustomers may be sync or async (returns array or Promise).
 * Optional: mockApi.deleteCustomer(id) — if present it'll be used.
 */

function formatDate(d) {
  if (!d) return "—";
  const dt = new Date(d);
  if (Number.isNaN(dt.getTime())) return String(d);
  return dt.toLocaleString();
}

function roleBadge(role) {
  const base = "px-2 py-0.5 rounded text-xs font-medium";
  switch ((role || "").toLowerCase()) {
    case "admin":
      return <span className={`${base} bg-indigo-100 text-indigo-800`}>Admin</span>;
    case "seller":
      return <span className={`${base} bg-amber-100 text-amber-800`}>Seller</span>;
    default:
      return <span className={`${base} bg-gray-100 text-gray-800`}>Customer</span>;
  }
}

export default function Customers() {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // UI state
  const [search, setSearch] = useState("");
  const [sortKey, setSortKey] = useState("name"); // name | email | createdAt
  const [sortDir, setSortDir] = useState("asc"); // asc | desc
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  // view/delete modal
  const [viewing, setViewing] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [busy, setBusy] = useState(false);

  // load customers
  const load = async () => {
    setLoading(true);
    setError("");
    try {
      let data = fetchCustomers();
      if (data && typeof data.then === "function") data = await data;
      if (!Array.isArray(data)) data = [];
      setCustomers(data);
    } catch (err) {
      console.error("Failed to load customers:", err);
      setError(String(err) || "Failed to load customers");
      setCustomers([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        let data = fetchCustomers();
        if (data && typeof data.then === "function") data = await data;
        if (!mounted) return;
        setCustomers(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error(err);
        if (!mounted) return;
        setError("Failed to load customers");
        setCustomers([]);
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => (mounted = false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // derived: filtered + sorted
  const processed = useMemo(() => {
    const q = search.trim().toLowerCase();
    let arr = customers.slice();

    if (q) {
      arr = arr.filter(
        (u) =>
          (u.name || "").toLowerCase().includes(q) ||
          (u.email || "").toLowerCase().includes(q) ||
          (String(u.id) || "").toLowerCase().includes(q)
      );
    }

    arr.sort((a, b) => {
      const aVal = (a[sortKey] ?? "").toString().toLowerCase();
      const bVal = (b[sortKey] ?? "").toString().toLowerCase();
      if (aVal < bVal) return sortDir === "asc" ? -1 : 1;
      if (aVal > bVal) return sortDir === "asc" ? 1 : -1;
      return 0;
    });

    return arr;
  }, [customers, search, sortKey, sortDir]);

  // pagination
  const total = processed.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  // keep page in bounds
  useEffect(() => {
    if (page > totalPages) setPage(totalPages);
    if (page < 1) setPage(1);
  }, [page, totalPages]);

  const visible = useMemo(() => {
    const start = (page - 1) * pageSize;
    return processed.slice(start, start + pageSize);
  }, [processed, page, pageSize]);

  // delete handler: tries to call api.deleteCustomer, else removes locally
  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this customer?")) return;
    setDeletingId(id);
    setBusy(true);
    try {
      // try dynamic import of api method if exists
      let deleted = false;
      try {
        // attempt to require deleteCustomer from the same module as fetchCustomers
        // This assumes your mockApi exports deleteCustomer from the same file.
        // We don't import it at top to keep compatibility; try to call if available.
        // eslint-disable-next-line global-require
        const api = require("../../api/mockApi"); // will work in bundlers / node dev environment
        if (api && typeof api.deleteCustomer === "function") {
          await api.deleteCustomer(id);
          deleted = true;
        }
      } catch (e) {
        // ignore — not present
      }

      // fallback: remove locally
      setCustomers((prev) => prev.filter((c) => c.id !== id));
      if (!deleted) {
        console.warn("deleteCustomer not available in API — removed locally");
      }
    } catch (err) {
      console.error("Failed to delete customer:", err);
      alert("Failed to delete customer. See console for details.");
    } finally {
      setDeletingId(null);
      setBusy(false);
    }
  };

  // view modal
  const openView = (customer) => setViewing(customer);
  const closeView = () => setViewing(null);

  // export CSV (exports currently processed list or visible list — choose behavior)
  const exportCSV = (useVisible = false) => {
    const rows = (useVisible ? visible : processed).map((c) => ({
      id: c.id,
      name: c.name,
      email: c.email,
      role: c.role,
      createdAt: c.createdAt ?? "",
    }));
    if (rows.length === 0) {
      alert("No rows to export");
      return;
    }
    const csv = [
      Object.keys(rows[0]).join(","),
      ...rows.map((r) =>
        Object.values(r)
          .map((v) => {
            if (v == null) return "";
            const s = String(v).replace(/"/g, '""');
            return `"${s}"`;
          })
          .join(",")
      ),
    ].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `customers_${useVisible ? "page" : "all"}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  // small helpers
  const toggleSort = (key) => {
    if (sortKey === key) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else {
      setSortKey(key);
      setSortDir("asc");
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold">Customers</h3>
          <p className="text-sm text-gray-500">Manage users, view details, export or remove accounts.</p>
        </div>

        <div className="flex items-center gap-3">
          <input
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Search by name, email or id"
            className="border px-3 py-2 rounded"
          />
          <button onClick={() => load()} className="px-3 py-2 border rounded">
            Retry
          </button>
          <div className="flex items-center gap-2">
            <button onClick={() => exportCSV(false)} className="px-3 py-2 bg-indigo-600 text-white rounded">
              Export all
            </button>
            <button onClick={() => exportCSV(true)} className="px-3 py-2 border rounded">
              Export page
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white p-4 rounded shadow-sm overflow-x-auto">
        {loading ? (
          // skeleton rows
          <div className="space-y-2">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-8 bg-gray-100 rounded animate-pulse" />
            ))}
          </div>
        ) : error ? (
          <div className="text-red-600 p-4">
            <div>{error}</div>
            <button onClick={load} className="mt-2 px-3 py-2 border rounded">
              Retry
            </button>
          </div>
        ) : customers.length === 0 ? (
          <div className="py-8 text-center text-gray-500">No customers found.</div>
        ) : (
          <>
            <table className="min-w-full text-sm">
              <thead className="text-left text-gray-500">
                <tr>
                  <th className="py-2">User ID</th>
                  <th className="cursor-pointer" onClick={() => toggleSort("name")}>
                    Name {sortKey === "name" ? (sortDir === "asc" ? "▲" : "▼") : ""}
                  </th>
                  <th className="cursor-pointer" onClick={() => toggleSort("email")}>
                    Email {sortKey === "email" ? (sortDir === "asc" ? "▲" : "▼") : ""}
                  </th>
                  <th>Role</th>
                  <th className="cursor-pointer" onClick={() => toggleSort("createdAt")}>
                    Joined {sortKey === "createdAt" ? (sortDir === "asc" ? "▲" : "▼") : ""}
                  </th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {visible.map((u) => (
                  <tr key={u.id} className="border-t hover:bg-gray-50">
                    <td className="py-3 w-36 text-xs text-gray-600">{u.id}</td>
                    <td>
                      <div className="font-medium">{u.name}</div>
                      <div className="text-xs text-gray-400">{u.phone || ""}</div>
                    </td>
                    <td>{u.email}</td>
                    <td>{roleBadge(u.role)}</td>
                    <td className="text-sm text-gray-600">{formatDate(u.createdAt)}</td>
                    <td>
                      <div className="flex items-center gap-2">
                        <button onClick={() => openView(u)} className="px-2 py-1 rounded bg-blue-600 text-white text-xs">
                          View
                        </button>
                        <button
                          onClick={() => handleDelete(u.id)}
                          disabled={busy}
                          className="px-2 py-1 rounded bg-red-500 text-white text-xs"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

                {/* if page empty */}
                {visible.length === 0 && (
                  <tr>
                    <td colSpan={6} className="py-6 text-center text-gray-400">
                      No results on this page.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>

            {/* pagination controls */}
            <div className="mt-4 flex items-center justify-between">
              <div className="text-sm text-gray-600">
                Showing {(page - 1) * pageSize + 1}–{Math.min(page * pageSize, total)} of {total}
              </div>

              <div className="flex items-center gap-2">
                <label className="text-sm">Page size:</label>
                <select
                  value={pageSize}
                  onChange={(e) => {
                    setPageSize(Number(e.target.value));
                    setPage(1);
                  }}
                  className="border px-2 py-1 rounded"
                >
                  <option value={5}>5</option>
                  <option value={10}>10</option>
                  <option value={20}>20</option>
                  <option value={50}>50</option>
                </select>

                <button onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1} className="px-2 py-1 border rounded">
                  Prev
                </button>
                <div className="px-2 text-sm">
                  {page} / {totalPages}
                </div>
                <button onClick={() => setPage((p) => Math.min(totalPages, p + 1))} disabled={page === totalPages} className="px-2 py-1 border rounded">
                  Next
                </button>
              </div>
            </div>
          </>
        )}
      </div>

      {/* View Modal */}
      {viewing && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-lg bg-white rounded shadow-lg p-6">
            <div className="flex items-start justify-between">
              <h3 className="text-lg font-semibold">Customer — {viewing.name}</h3>
              <button onClick={closeView} className="text-gray-500">Close</button>
            </div>

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <div className="text-xs text-gray-500">User ID</div>
                <div className="font-medium">{viewing.id}</div>
              </div>

              <div>
                <div className="text-xs text-gray-500">Email</div>
                <div className="font-medium">{viewing.email}</div>
              </div>

              <div>
                <div className="text-xs text-gray-500">Phone</div>
                <div>{viewing.phone || "—"}</div>
              </div>

              <div>
                <div className="text-xs text-gray-500">Role</div>
                <div>{roleBadge(viewing.role)}</div>
              </div>

              <div className="sm:col-span-2">
                <div className="text-xs text-gray-500">Address</div>
                <div>{(viewing.address && viewing.address.join ? viewing.address.join(", ") : viewing.address) || "—"}</div>
              </div>

              <div>
                <div className="text-xs text-gray-500">Joined</div>
                <div>{formatDate(viewing.createdAt)}</div>
              </div>

              <div>
                <div className="text-xs text-gray-500">Notes</div>
                <div>{viewing.notes || "—"}</div>
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-2">
              <button onClick={() => { closeView(); }} className="px-3 py-2 border rounded">Close</button>
              <button onClick={() => { closeView(); handleDelete(viewing.id); }} className="px-3 py-2 bg-red-600 text-white rounded">Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
