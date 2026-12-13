// useState stores the form values, the errors and the success message.
import { useState } from "react";
import SectionTitle from "./SectionTitle";
import Icon, { MailIcon } from "./Icon";

// This is what the form looks like when it is empty.
const emptyForm = { name: "", email: "", message: "" };

// This function checks the form and returns an object of error messages.
const validate = ({ name, email, message }) => {
  const errors = {};
  // The name must have at least 2 letters.
  if (name.trim().length < 2) errors.name = "Please enter your name.";
  // The email must look like something@something.something.
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Please enter a valid email.";
  // The message must have at least 10 characters.
  if (message.trim().length < 10) errors.message = "Message must be at least 10 characters.";
  return errors;
};

// Contact receives the socials array as a prop from App.
export default function Contact({ socials }) {
  // The form state holds everything the user typed.
  const [form, setForm] = useState(emptyForm);
  // The errors state holds the validation messages.
  const [errors, setErrors] = useState({});
  // The sent state is true after a successful submit.
  const [sent, setSent] = useState(false);

  // One change handler works for all three inputs, because it uses the input's name.
  const handleChange = (e) => {
    const { name, value } = e.target;
    // Hide the success message as soon as the user starts typing again.
    setSent(false);
    // Copy the old form with the spread operator, and replace only the field that changed.
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  // This runs when the user presses Send Message.
  const handleSubmit = (e) => {
    // Stop the browser from reloading the page.
    e.preventDefault();
    // Check the form and save any errors.
    const found = validate(form);
    setErrors(found);
    // If there are no errors, show the success message and clear the form.
    if (Object.keys(found).length === 0) {
      setSent(true);
      setForm(emptyForm);
    }
  };

  return (
    <section id="contact" className="mx-auto max-w-6xl px-5 py-24">
      <SectionTitle label="Chapter IV" title="Contact" subtitle="Leave a trace." />

      <div className="grid gap-8 md:grid-cols-2">
        {/* noValidate turns off the browser's own checks so our validation is used instead. */}
        <form onSubmit={handleSubmit} noValidate className="card flex flex-col gap-4">
          <div>
            <label htmlFor="name" className="mb-1 block text-sm text-muted">
              Name
            </label>
            {/* These inputs are controlled: the value comes from state and typing updates the state. */}
            <input id="name" name="name" type="text" value={form.name} onChange={handleChange} className="field" />
            {/* The error message only shows if there is an error for this field. */}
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

          {/* The thank you message only appears after a successful submit. */}
          {sent && (
            <p className="text-neon" role="status">
              Thank you! Your message was received.
            </p>
          )}
        </form>

        <div className="card">
          <h3 className="mb-4 text-2xl text-amber">Find me online</h3>
          <ul className="grid grid-cols-3 gap-5 sm:grid-cols-4">
            {/* One icon link is made for every contact in the socials array. */}
            {socials.map(({ id, label, href, srcs, mail }) => {
              // Links that start with http open in a new tab, and the others stay on the page.
              const external = href.startsWith("http");
              return (
                <li key={id}>
                  <a
                    href={href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noreferrer" : undefined}
                    aria-label={label}
                    title={label}
                    className="flex h-14 w-14 items-center justify-center rounded bg-white/90 p-2 transition hover:-translate-y-1 hover:shadow-[0_0_14px_var(--neon)]"
                  >
                    {/* Email buttons use the envelope icon, and the others use their logo image. */}
                    {mail ? <MailIcon className="h-9 w-9" /> : <Icon srcs={srcs} name={label} className="h-9 w-9" />}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}