import { useState } from "react";
import SectionTitle from "./SectionTitle";

const emptyForm = { name: "", email: "", message: "" };

const validate = ({ name, email, message }) => {
  const errors = {};
  if (name.trim().length < 2) errors.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Please enter a valid email.";
  if (message.trim().length < 10) errors.message = "Message must be at least 10 characters.";
  return errors;
};

export default function Contact({ socials }) {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSent(false);
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length === 0) {
      setSent(true);
      setForm(emptyForm);
    }
  };

  return (
    <section id="contact" className="mx-auto max-w-6xl px-5 py-24">
      <SectionTitle label="Chapter IV" title="Contact" subtitle="Leave a trace." />

      <div className="grid gap-8 md:grid-cols-2">
        <form onSubmit={handleSubmit} noValidate className="card flex flex-col gap-4">
          <div>
            <label htmlFor="name" className="mb-1 block text-sm text-muted">
              Name
            </label>
            <input id="name" name="name" type="text" value={form.name} onChange={handleChange} className="field" />
            {errors.name && <p className="mt-1 text-sm text-ember">{errors.name}</p>}
          </div>

          <div>
            <label htmlFor="email" className="mb-1 block text-sm text-muted">
              Email
            </label>
            <input id="email" name="email" type="email" value={form.email} onChange={handleChange} className="field" />
            {errors.email && <p className="mt-1 text-sm text-ember">{errors.email}</p>}
          </div>

          <div>
            <label htmlFor="message" className="mb-1 block text-sm text-muted">
              Message
            </label>
            <textarea id="message" name="message" rows="5" value={form.message} onChange={handleChange} className="field" />
            {errors.message && <p className="mt-1 text-sm text-ember">{errors.message}</p>}
          </div>

          <button type="submit" className="btn self-start">
            Send Message
          </button>

          {sent && (
            <p className="text-neon" role="status">
              Thank you! Your message was received.
            </p>
          )}
        </form>

        <div className="card">
          <h3 className="mb-4 text-2xl text-amber">Find me online</h3>
          <ul className="space-y-4">
            {socials.map(({ id, label, value, href }) => (
              <li key={id}>
                <span className="block text-xs uppercase tracking-[0.3em] text-muted">{label}</span>
                <a href={href} target="_blank" rel="noreferrer" className="text-neon hover:text-ember">
                  {value}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}