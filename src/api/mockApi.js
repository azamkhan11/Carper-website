/* src/api/mockApi.js
   Simple mock API for local development.
   Keep only one fetchOrders export (no duplicates).
*/

export function fetchProducts() {
  return [
    { id: "P001", name: "Running Shoes", price: 59.99, stock: 120 },
    { id: "P002", name: "Denim Jacket", price: 89.5, stock: 34 },
    { id: "P003", name: "Wireless Headphones", price: 129.0, stock: 12 },
  ];
}

export function fetchOrders() {
  // single authoritative list of orders
  return [
    {
      id: "ORD001",
      customer: "John Doe",
      email: "john@example.com",
      total: 2500,
      status: "pending",
      date: "2025-10-02",
      items: [
        { name: "T-Shirt", qty: 2, price: 500 },
        { name: "Shoes", qty: 1, price: 1500 },
      ],
      shipping: { address: "123 Main St, Delhi" },
    },
    {
      id: "ORD002",
      customer: "Jane Smith",
      email: "jane@example.com",
      total: 1800,
      status: "shipped",
      date: "2025-10-01",
      items: [{ name: "Rug", qty: 1, price: 1800 }],
      shipping: { address: "456 Park Ave, Mumbai" },
    },
    {
      id: "O1001",
      customer: "Rohit",
      total: 129.99,
      status: "Delivered",
      date: "2025-09-28",
    },
    {
      id: "O1002",
      customer: "Anita",
      total: 59.99,
      status: "Processing",
      date: "2025-09-30",
    },
    {
      id: "O1003",
      customer: "Sameer",
      total: 199.0,
      status: "Cancelled",
      date: "2025-09-29",
    },
  ];
}

export function fetchCustomers() {
  return [
    { id: "U001", name: "Rohit", email: "rohit@example.com", role: "customer" },
    { id: "U002", name: "Anita", email: "anita@example.com", role: "customer" },
    { id: "U003", name: "Admin", email: "admin@example.com", role: "admin" },
  ];
}

export async function fetchProductsAsync() {
  return new Promise((res) => setTimeout(() => res(fetchProducts()), 300));
}

export async function fetchOrdersAsync() {
  return new Promise((res) => setTimeout(() => res(fetchOrders()), 300));
}

export async function createProduct(payload) {
  return new Promise((res) =>
    setTimeout(
      () =>
        res({ ok: true, id: "P" + Math.floor(Math.random() * 9000 + 1000) }),
      500
    )
  );
}
