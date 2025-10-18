// src/pages/Contact.jsx
import React, { useState, useEffect } from "react";

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB

export default function Contact({ onSubmit }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    details: "",
    attachment: null, // File object
  });
  const [previewUrl, setPreviewUrl] = useState(null); // for image preview
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    // cleanup preview URL when attachment changes/unmount
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((s) => ({ ...s, [name]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0] ?? null;

    // revoke previous preview
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
      setPreviewUrl(null);
    }

    if (!file) {
      setForm((s) => ({ ...s, attachment: null }));
      setErrors((prev) => ({ ...prev, attachment: undefined }));
      return;
    }

    // Validate type
    const isPdf = file.type === "application/pdf";
    const isImage = file.type.startsWith("image/");
    if (!isPdf && !isImage) {
      setForm((s) => ({ ...s, attachment: null }));
      setErrors((prev) => ({ ...prev, attachment: "Only PDF or image files are allowed." }));
      e.target.value = "";
      return;
    }

    // Validate size
    if (file.size > MAX_FILE_SIZE) {
      setForm((s) => ({ ...s, attachment: null }));
      setErrors((prev) => ({ ...prev, attachment: "File is too large. Max 5 MB allowed." }));
      e.target.value = "";
      return;
    }

    // All good
    setForm((s) => ({ ...s, attachment: file }));
    setErrors((prev) => ({ ...prev, attachment: undefined }));

    if (isImage) {
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
    }
  };

  const removeAttachment = () => {
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
      setPreviewUrl(null);
    }
    // Clear file input value (if you have a ref, you can clear it; here we rely on re-render)
    setForm((s) => ({ ...s, attachment: null }));
    setErrors((prev) => ({ ...prev, attachment: undefined }));
  };

  const validate = () => {
    const err = {};
    if (!form.name.trim()) err.name = "Name is required.";
    if (!form.email.trim()) err.email = "Email is required.";
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) err.email = "Enter a valid email.";
    if (!form.details.trim()) err.details = "Please tell us more (a short line is fine).";

    // attachment validation (optional) — ensure existing errors propagate
    if (form.attachment) {
      const file = form.attachment;
      const isPdf = file.type === "application/pdf";
      const isImage = file.type.startsWith("image/");
      if (!isPdf && !isImage) err.attachment = "Only PDF or image files are allowed.";
      if (file.size > MAX_FILE_SIZE) err.attachment = "File is too large. Max 5 MB allowed.";
    }

    return err;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccess(false);

    const v = validate();
    setErrors(v);
    if (Object.keys(v).length) return;

    setSubmitting(true);
    try {
      // Build payload. If you want to send files, use FormData in your real backend call.
      const payload = {
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        details: form.details.trim(),
        submittedAt: new Date().toISOString(),
        // attachment is passed as File object (backend should accept multipart/form-data)
        attachment: form.attachment ?? null,
      };

      if (typeof onSubmit === "function") {
        // Pass the File object along — caller can handle FormData or other logic.
        await onSubmit(payload);
      } else {
        // Mock submit - replace with fetch()/axios.post() to your backend.
        // Example backend usage:
        // const fd = new FormData();
        // fd.append('name', payload.name);
        // ...
        // if (payload.attachment) fd.append('attachment', payload.attachment);
        // await fetch('/api/contact', { method: 'POST', body: fd });
        await new Promise((r) => setTimeout(r, 700));

        // Log minimal info for dev
        // eslint-disable-next-line no-console
        console.log("Contact submitted:", {
          ...payload,
          attachment: payload.attachment ? { name: payload.attachment.name, size: payload.attachment.size } : null,
        });
      }

      setSuccess(true);
      setForm({
        name: "",
        email: "",
        phone: "",
        details: "",
        attachment: null,
      });
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
        setPreviewUrl(null);
      }
      setErrors({});
    } catch (err) {
      // eslint-disable-next-line no-console
      console.error("Contact submit failed:", err);
      setErrors({ submit: "Something went wrong. Please try again later." });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="mt-16 min-h-screen bg-gray-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white rounded-lg shadow p-6 sm:p-8">
          <h1 className="text-2xl sm:text-3xl font-semibold">Design With Us</h1>
          {success && (
            <div className="mt-4 p-3 bg-green-50 border border-green-200 text-green-800 rounded">
              Thanks — we received your message. We will get back to you shortly.
            </div>
          )}

          {errors.submit && (
            <div className="mt-4 p-3 bg-red-50 border border-red-200 text-red-800 rounded">
              {errors.submit}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  className={`mt-1 block w-full rounded-md border px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-300 ${
                    errors.name ? "border-red-400" : "border-gray-200"
                  }`}
                />
                {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className={`mt-1 block w-full rounded-md border px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-300 ${
                    errors.email ? "border-red-400" : "border-gray-200"
                  }`}
                />
                {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
              </div>
            </div>

            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-gray-700">
                Phone 
              </label>
              <input
                id="phone"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="+91 98xxxxxxxx"
                className="mt-1 block w-full rounded-md border border-gray-200 px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
              />
            </div>

            {/* Attachment */}
            <div>
              <label htmlFor="attachment" className="block text-sm font-medium text-gray-700">
                Attachment 
              </label>
              <div className="mt-1 flex items-center gap-4">
                <input
                  id="attachment"
                  name="attachment"
                  type="file"
                  accept="image/*,application/pdf"
                  onChange={handleFileChange}
                  className="text-sm"
                />
                {form.attachment && (
                  <div className="flex items-center gap-3">
                    {previewUrl ? (
                      <img
                        src={previewUrl}
                        alt="attachment preview"
                        className="w-20 h-20 object-cover rounded-md border"
                      />
                    ) : (
                      <div className="text-sm text-gray-700">
                        <div className="font-medium">{form.attachment.name}</div>
                        <div className="text-xs text-gray-500">
                          {(form.attachment.size / 1024 / 1024).toFixed(2)} MB
                        </div>
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={removeAttachment}
                      className="px-3 py-1 rounded-md bg-red-50 text-red-600 border border-red-100 text-sm"
                    >
                      Remove
                    </button>
                  </div>
                )}
              </div>
              {errors.attachment && <p className="mt-1 text-xs text-red-600">{errors.attachment}</p>}
              <p className="mt-2 text-xs text-gray-500">
                Accepted: images (jpeg/png/gif) or PDF. Max size: 5 MB.
              </p>
            </div>

            <div>
              <label htmlFor="details" className="block text-sm font-medium text-gray-700">
                Tell us more
              </label>
              <textarea
                id="details"
                name="details"
                rows={5}
                value={form.details}
                onChange={handleChange}
                placeholder="A sentence or two helps — what's the issue and what would you like us to do?"
                className={`mt-1 block w-full rounded-md border px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-300 ${
                  errors.details ? "border-red-400" : "border-gray-200"
                }`}
              />
              {errors.details && <p className="mt-1 text-xs text-red-600">{errors.details}</p>}
            </div>

            <div className="flex items-center justify-between gap-4">
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md disabled:opacity-60"
              >
                {submitting ? "Sending..." : "Send Message"}
              </button>

              <button
                type="button"
                onClick={() => {
                  setForm({ name: "", email: "", phone: "", details: "", attachment: null });
                  if (previewUrl) {
                    URL.revokeObjectURL(previewUrl);
                    setPreviewUrl(null);
                  }
                  setErrors({});
                  setSuccess(false);
                }}
                className="text-sm text-gray-600 underline"
              >
                Reset
              </button>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
}
