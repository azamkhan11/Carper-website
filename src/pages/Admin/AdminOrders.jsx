import React, { useEffect, useMemo, useState } from "react";
import { fetchCustomers } from "../../../src/api/mockApi";


/**
 * Enhanced Orders page
 * - Handles sync/async fetchOrders
 * - loading / error / empty states
 * - view modal
 * - update status (optimistic, placeholder for real API)
 * - client-side pagination + export CSV
 */

const formatPrice = (n) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(
    n ?? 0
  );

const formatDate = (s) => {
  if (!s) return "—";
  const d = new Date(s);
  if (Number.isNaN(d.getTime())) return String(s);
  return d.toLocaleString();
};

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const [viewing, setViewing] = useState(null);
  const [busyId, setBusyId] = useState(null);

  // load orders (supports sync or Promise)
  useEffect(() => {
    let mounted = true;
    (async () => {
      setLoading(true);
      setError("");
      try {
        let data = fetchOrders();
        if (data && typeof data.then === "function") data = await data;
        if (!Array.isArray(data)) data = [];
        if (!mounted) return;
        setOrders(data);
      } catch (err) {
        console.error("Failed to load orders:", err);
        if (!mounted) return;
        setError(String(err) || "Failed to load orders");
        setOrders([]);
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => (mounted = false);
  }, []);

  // derived: pagination
  const total = orders.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  useEffect(() => {
    if (page > totalPages) setPage(totalPages);
    if (page < 1) setPage(1);
  }, [page, totalPages]);

  const visible = useMemo(() => {
    const start = (page - 1) * pageSize;
    return orders.slice(start, start + pageSize);
  }, [orders, page, pageSize]);

  // crude status update (optimistic). Replace with real API call.
  const updateStatus = async (id, nextStatus) => {
    if (!confirm(`Change status to "${nextStatus}"?`)) return;
    setBusyId(id);
    try {
      // placeholder for real API: await api.updateOrderStatus(id, nextStatus)
      setOrders((list) =>
        list.map((o) => (o.id === id ? { ...o, status: nextStatus } : o))
      );
    } catch (err) {
      console.error("Failed to update status:", err);
      alert("Failed to update order status.");
    } finally {
      setBusyId(null);
    }
  };

  const exportCSV = () => {
    const rows = visible.map((o) => ({
      id: o.id,
      customer: o.customer,
      total: o.total,
      status: o.status,
      date: o.date,
    }));
    if (rows.length === 0) {
      alert("No rows to export on this page");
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
    a.download = `orders_page_${page}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  if (loading)
    return (
      <div className="p-6">
        <h3 className="font-semibold mb-4">Orders</h3>
        <div className="bg-white p-6 rounded shadow-sm text-center text-gray-500">
          Loading orders…
        </div>
      </div>
    );

  if (error)
    return (
      <div className="p-6">
        <h3 className="font-semibold mb-4">Orders</h3>
        <div className="bg-white p-6 rounded shadow-sm text-center text-red-600">
          <div>{error}</div>
          <button
            onClick={() => window.location.reload()}
            className="mt-3 px-3 py-2 border rounded"
          >
            Retry
          </button>
        </div>
      </div>
    );

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-semibold text-lg">Orders</h3>
          <div className="text-sm text-gray-500">
            Recent orders & management actions
          </div>
        </div>

        <div className="flex items-center gap-3">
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
            </select>
          </div>

          <button onClick={exportCSV} className="px-3 py-2 border rounded">
            Export page
          </button>
        </div>
      </div>

      <div className="bg-white p-4 rounded shadow-sm overflow-x-auto">
        {orders.length === 0 ? (
          <div className="py-8 text-center text-gray-400">No orders found.</div>
        ) : (
          <>
            <table className="min-w-full text-sm">
              <thead className="text-left text-gray-500">
                <tr>
                  <th className="py-2">Order ID</th>
                  <th>Customer</th>
                  <th>Total</th>
                  <th>Status</th>
                  <th>Date</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {visible.map((o) => (
                  <tr key={o.id} className="border-t hover:bg-gray-50">
                    <td className="py-3 text-xs text-gray-600">{o.id}</td>
                    <td>
                      <div className="font-medium">{o.customer}</div>
                      <div className="text-xs text-gray-400">
                        {o.email || ""}
                      </div>
                    </td>
                    <td>{formatPrice(o.total)}</td>
                    <td className="capitalize">{o.status}</td>
                    <td>{formatDate(o.date)}</td>
                    <td>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setViewing(o)}
                          className="text-sm px-3 py-1 rounded bg-indigo-600 text-white"
                        >
                          View
                        </button>
                        <button
                          onClick={() =>
                            updateStatus(
                              o.id,
                              o.status === "pending" ? "shipped" : "delivered"
                            )
                          }
                          disabled={busyId === o.id}
                          className="text-sm px-3 py-1 rounded bg-amber-400 text-gray-800"
                        >
                          {busyId === o.id ? "..." : "Update Status"}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* pagination */}
            <div className="mt-4 flex items-center justify-between">
              <div className="text-sm text-gray-600">
                Showing {(page - 1) * pageSize + 1}–
                {Math.min(page * pageSize, total)} of {total}
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="px-2 py-1 border rounded"
                >
                  Prev
                </button>

                <div className="px-2 text-sm">
                  {page} / {totalPages}
                </div>

                <button
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                  className="px-2 py-1 border rounded"
                >
                  Next
                </button>
              </div>
            </div>
          </>
        )}
      </div>

      {/* View modal */}
      {viewing && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-2xl bg-white rounded shadow-lg p-6">
            <div className="flex items-start justify-between">
              <h3 className="text-lg font-semibold">Order — {viewing.id}</h3>
              <button
                onClick={() => setViewing(null)}
                className="text-gray-500"
              >
                Close
              </button>
            </div>

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <div className="text-xs text-gray-500">Customer</div>
                <div className="font-medium">{viewing.customer}</div>
                <div className="text-xs text-gray-500 mt-2">Email</div>
                <div className="font-medium">{viewing.email || "—"}</div>
              </div>

              <div>
                <div className="text-xs text-gray-500">Total</div>
                <div className="font-medium">{formatPrice(viewing.total)}</div>
                <div className="text-xs text-gray-500 mt-2">Status</div>
                <div className="font-medium capitalize">{viewing.status}</div>
              </div>

              <div className="sm:col-span-2">
                <div className="text-xs text-gray-500">Items</div>
                <ul className="mt-2 space-y-2">
                  {(viewing.items || []).map((it, i) => (
                    <li key={i} className="border rounded p-2">
                      <div className="font-medium">{it.name}</div>
                      <div className="text-xs text-gray-600">
                        {it.qty} × {formatPrice(it.price)} ={" "}
                        {formatPrice(it.qty * it.price)}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="text-xs text-gray-500">Placed</div>
                <div className="font-medium">{formatDate(viewing.date)}</div>
              </div>

              <div>
                <div className="text-xs text-gray-500">Shipping</div>
                <div>
                  {(viewing.shipping && viewing.shipping.address) || "—"}
                </div>
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-2">
              <button
                onClick={() => setViewing(null)}
                className="px-3 py-2 border rounded"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
