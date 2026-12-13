import { useState } from "react";
import SectionTitle from "./SectionTitle";
import Icon, { InstagramIcon } from "./Icon";

const emptyForm = { name: "", email: "", message: "" };

// The form fields are stored in an array so we can render them with map.
const fields = [
  { id: "name", label: "Name", type: "text" },
  { id: "email", label: "Email", type: "email" },
  { id: "message", label: "Message", type: "textarea" },
];

// validate checks every field and returns an object with the error messages.
function validate({ name, email, message }) {
  const errors = {};
  if (!name.trim()) errors.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Please enter a valid email.";
  if (message.trim().length < 10) errors.message = "Your message should be at least 10 characters.";
  return errors;
}

// Contact has a validated form, the social logos, and my two emails.
export default function Contact({ socials }) {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  // The emails are shown as text, and everything else is shown as a logo.
  const logos = socials.filter((s) => !s.mail);
  const emails = socials.filter((s) => s.mail);

  // Each input updates its own key in the form object.
  const handleChange = (e) => {
    setForm({ ...form, [e.target.id]: e.target.value });
    setSent(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length === 0) {
      // Nothing is sent anywhere yet, so we only show a thank-you message.
      setSent(true);
      setForm(emptyForm);
    }
  };

  return (
    <section id="contact" className="px-5 py-28">
      <div className="mx-auto max-w-6xl">
        <SectionTitle label="Chapter IV" title="Contact" sub="Leave a trace." />

        <div className="grid gap-8 md:grid-cols-2">
          <form onSubmit={handleSubmit} noValidate className="card space-y-4">
            {fields.map(({ id, label, type }) => (
              <div key={id}>
                <label htmlFor={id} className="mb-1 block text-sm text-muted">
                  {label}
                </label>
                {type === "textarea" ? (
                  <textarea id={id} rows="5" className="field" value={form[id]} onChange={handleChange} />
                ) : (
                  <input id={id} type={type} className="field" value={form[id]} onChange={handleChange} />
                )}
                {errors[id] && <p className="mt-1 text-sm text-ember">{errors[id]}</p>}
              </div>
            ))}
            <button type="submit" className="btn">
              Send Message
            </button>
            {sent && <p className="text-sm text-neon">Thank you! Your message is ready to send.</p>}
          </form>

          <div className="card">
            <h3 className="mb-5 text-2xl text-amber">Find me online</h3>

            <ul className="flex flex-wrap gap-6">
              {logos.map(({ id, label, href, srcs }) => (
                <li key={id}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    title={label}
                    className="block transition hover:-translate-y-1"
                  >
                    {label === "Instagram" ? (
                      <InstagramIcon className="h-11 w-11" />
                    ) : (
                      <Icon srcs={srcs} name={label} className="h-11 w-11" />
                    )}
                  </a>
                </li>
              ))}
            </ul>

            <ul className="mt-8 space-y-4 border-t border-line pt-6">
              {emails.map(({ id, label, href, value }) => (
                <li key={id}>
                  <span className="block text-xs uppercase tracking-widest text-muted">{label}</span>
                  <a href={href} className="break-all text-ink transition hover:text-neon">
                    {value}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}