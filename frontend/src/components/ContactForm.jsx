import { useState } from "react";
import axios from "axios";

const isValidEmail = (value) => /\S+@\S+\.\S+/.test(value);

export default function ContactForm({ onAdd, apiBase = "", onError }) {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState("");

  const validate = (payload) => {
    const nextErrors = {};
    if (!payload.name.trim()) nextErrors.name = "Name is required";
    if (!payload.phone.trim()) nextErrors.phone = "Phone is required";
    if (!payload.email.trim()) nextErrors.email = "Email is required";
    else if (!isValidEmail(payload.email)) nextErrors.email = "Enter a valid email";
    return nextErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);
    setSuccess("");

    if (Object.keys(nextErrors).length) return;

    try {
      setSubmitting(true);
      const res = await axios.post(`${apiBase}/api/contacts`, form);
      onAdd(res.data);
      setSuccess("Saved successfully");
      setForm({ name: "", email: "", phone: "", message: "" });
    } catch (_err) {
      onError?.("Could not save contact. Please retry.");
    } finally {
      setSubmitting(false);
    }
  };

  const isFormValid = () => {
    const nextErrors = validate(form);
    return Object.keys(nextErrors).length === 0;
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <div className="field">
        <label>Name *</label>
        <input
          name="name"
          placeholder="e.g. Sagar Kharat"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          autoComplete="name"
        />
        {errors.name && <p className="error">{errors.name}</p>}
      </div>

      <div className="field two-col">
        <div>
          <label>Email *</label>
          <input
            name="email"
            type="email"
            placeholder="abc@gmail.com"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            autoComplete="email"
          />
          {errors.email && <p className="error">{errors.email}</p>}
        </div>
        <div>
          <label>Phone *</label>
          <input
            name="phone"
            placeholder=""
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            autoComplete="tel"
          />
          {errors.phone && <p className="error">{errors.phone}</p>}
        </div>
      </div>

      <div className="field">
        <label>Message (optional)</label>
        <textarea
          name="message"
          placeholder="What should we know?"
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          rows={4}
        />
      </div>

      <div className="form-actions">
        <button type="submit" disabled={submitting || !isFormValid()}>
          {submitting ? "Saving..." : "Submit"}
        </button>
        {success && <span className="success-text">{success}</span>}
      </div>
    </form>
  );
}
