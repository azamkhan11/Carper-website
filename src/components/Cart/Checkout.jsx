import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const initialAddress = {
  firstName: "",
  lastName: "",
  address: "",
  city: "",
  postalCode: "",
  country: "",
  phone: "",
};

const Checkout = () => {
  const navigate = useNavigate(); // keep if you want to navigate after submit
  const [shippingAddress, setShippingAddress] = useState(initialAddress);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setShippingAddress((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // simple validation example
    if (!shippingAddress.firstName || !shippingAddress.lastName) {
      alert("Please fill first & last name");
      return;
    }
    // TODO: submit to server or store in context
    console.log("Shipping address:", shippingAddress);

    // optionally navigate to a confirmation / payment page
    // navigate("/payment");
  };

  return (
    <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-7xl mx-auto py-10 px-6 tracking-tighter">
      {/* Left Section */}
      <div className="bg-white rounded-lg p-6">
        <h2 className="text-2xl uppercase mb-6">Checkout</h2>
        <form onSubmit={handleSubmit}>
          <h3 className="text-lg mb-4">Contact Details</h3>
          <div className="mb-4">
            <label className="block text-gray-700">Email</label>
            <input
              type="email"
              value="user@example.com"
              className="w-full p-2 border rounded bg-gray-100"
              disabled
            />
          </div>

          <h3 className="text-lg mb-4">Delivery</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-gray-700">First Name</label>
              <input
                name="firstName"
                type="text"
                value={shippingAddress.firstName}
                onChange={handleChange}
                className="w-full p-2 border rounded"
                required
              />
            </div>

            <div>
              <label className="block text-gray-700">Last Name</label>
              <input
                name="lastName"
                type="text"
                value={shippingAddress.lastName}
                onChange={handleChange}
                className="w-full p-2 border rounded"
                required
              />
            </div>
          </div>

          <div className="mb-4">
            <label className="block text-gray-700">Address</label>
            <input
              name="address"
              type="text"
              value={shippingAddress.address}
              onChange={handleChange}
              className="w-full p-2 border rounded"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div>
              <label className="block text-gray-700">City</label>
              <input
                name="city"
                type="text"
                value={shippingAddress.city}
                onChange={handleChange}
                className="w-full p-2 border rounded"
              />
            </div>
            <div>
              <label className="block text-gray-700">Postal Code</label>
              <input
                name="postalCode"
                type="text"
                value={shippingAddress.postalCode}
                onChange={handleChange}
                className="w-full p-2 border rounded"
              />
            </div>
            <div>
              <label className="block text-gray-700">Country</label>
              <input
                name="country"
                type="text"
                value={shippingAddress.country}
                onChange={handleChange}
                className="w-full p-2 border rounded"
              />
            </div>
          </div>

          <div className="mb-6">
            <label className="block text-gray-700">Phone</label>
            <input
              name="phone"
              type="tel"
              value={shippingAddress.phone}
              onChange={handleChange}
              className="w-full p-2 border rounded"
            />
          </div>

          <button
            type="submit"
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Continue
          </button>
        </form>
      </div>

      {/* Right Section (order summary stub) */}
      <div className="bg-white rounded-lg p-6">
        <h3 className="text-lg mb-4">Order Summary</h3>
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <img
              src="https://picsum.photos/100?random=1"
              alt="product"
              className="w-20 h-20 object-cover rounded"
            />
            <div>
              <div className="font-medium">Carpet (4ft x 6ft)</div>
              <div className="text-sm text-gray-500">Color: Red</div>
              <div className="text-sm font-medium mt-1">₹10,000</div>
            </div>
          </div>

          <div className="flex justify-between border-t pt-4 font-semibold">
            <span>Total</span>
            <span>₹20,000</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
