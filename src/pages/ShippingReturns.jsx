import React from "react";

const ShippingReturns = () => {
  return (
    <div className="mt-10 max-w-4xl mx-auto px-4 py-12 text-gray-800">
      <h1 className="text-4xl font-bold mb-8 text-center">Shipping & Returns</h1>

      {/* Shipping Information */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-4">Shipping Information</h2>
        <p className="mb-4">
          We proudly offer worldwide shipping on all our carpet collections. Orders are processed
          within 2-3 business days. Once dispatched, you will receive a tracking number via email.
        </p>
        <ul className="list-disc ml-6 space-y-2">
          <li>Domestic shipping (India): 4–7 business days</li>
          <li>International shipping: 7–15 business days depending on location</li>
          <li>Free shipping on orders above ₹10,000</li>
        </ul>
      </section>

      {/* Return Policy */}
      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-4">Return & Exchange Policy</h2>
        <p className="mb-4">
          We want you to love your carpet. If you are not completely satisfied with your purchase,
          we offer a 7-day return policy from the date of delivery.
        </p>
        <ul className="list-disc ml-6 space-y-2">
          <li>Carpet must be in unused condition with original packaging</li>
          <li>Return shipping charges are the responsibility of the customer</li>
          <li>Custom or made-to-order carpets are non-returnable</li>
        </ul>
        <p className="mt-4">
          To initiate a return, please email us at{" "}
          <a href="mailto:support@rugsera.com" className="text-blue-600 underline">
            support@yourcarpetstore.com
          </a>{" "}
          with your order details.
        </p>
      </section>

      {/* Additional Note */}
      <section>
        <h2 className="text-2xl font-semibold mb-4">Damaged or Defective Items</h2>
        <p>
          If your carpet arrives damaged or defective, please contact us within 48 hours of
          delivery. Send clear photos of the issue and we’ll assist you with a replacement or full
          refund.
        </p>
      </section>
    </div>
  );
};

export default ShippingReturns;
