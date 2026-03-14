import { useState } from "react";
import { motion } from "framer-motion";
import PageLayout from "@/components/PageLayout";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <PageLayout>
      <section className="mx-auto max-w-5xl px-6 py-[12vh]">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1] }}
        >
          <span className="font-mono-meta text-primary">Contact</span>
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08, ease: [0.19, 1, 0.22, 1] }}
          className="mt-4 text-[clamp(2rem,5vw,3.5rem)] font-bold leading-[1.1] tracking-tight text-foreground"
        >
          Get in Touch
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.16, ease: [0.19, 1, 0.22, 1] }}
          className="mt-4 max-w-[50ch] text-base leading-relaxed text-muted-foreground"
        >
          Have a project in mind or want to discuss opportunities? Send me a message.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.24, ease: [0.19, 1, 0.22, 1] }}
          className="mt-12 grid grid-cols-1 gap-12 md:grid-cols-12"
        >
          {/* Contact Info */}
          <div className="col-span-3 space-y-6">
            {[
              {
                label: "Email",
                value: "eeshanflp10@gmail.com",
                href: "mailto:eeshanflp10@gmail.com",
                isLink: true,
              },
              {
                label: "Phone",
                value: "+1 (716) 305-9242",
                href: "tel:+17163059242",
                isLink: true,
              },
              { label: "Location", value: "Open to Relocation", href: "", isLink: false },
            ].map((item) => (
              <div key={item.label} className="card-surface rounded-lg border border-border p-4">
                <h3 className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                  {item.label}
                </h3>
                {item.isLink ? (
                  <a
                    href={item.href}
                    className="mt-1.5 block text-sm text-foreground transition-colors hover:text-primary"
                  >
                    {item.value}
                  </a>
                ) : (
                  <p className="mt-1.5 text-sm text-foreground">{item.value}</p>
                )}
              </div>
            ))}
          </div>

          {/* Form */}
          <div className="col-span-9">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                className="card-surface rounded-lg border border-accent/30 bg-accent/5 p-8"
              >
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-accent/10">
                  <span className="text-lg text-accent">✓</span>
                </div>
                <h3 className="text-xl font-semibold tracking-tight text-foreground">
                  Message sent!
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Thank you for reaching out. I'll get back to you shortly.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setForm({ name: "", email: "", message: "" });
                  }}
                  className="mt-6 rounded-md border border-border bg-card px-4 py-2 font-mono text-xs uppercase tracking-widest text-foreground transition-all duration-200 hover:border-primary hover:text-primary"
                >
                  Send another
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {[
                  { id: "name", label: "Name", type: "text", placeholder: "Your name" },
                  { id: "email", label: "Email", type: "email", placeholder: "you@example.com" },
                ].map((field) => (
                  <div key={field.id}>
                    <label
                      htmlFor={field.id}
                      className="mb-2 block font-mono text-[10px] uppercase tracking-widest text-muted-foreground"
                    >
                      {field.label}
                    </label>
                    <input
                      id={field.id}
                      name={field.id}
                      type={field.type}
                      required
                      value={form[field.id as keyof typeof form]}
                      onChange={handleChange}
                      className="w-full rounded-lg border border-border bg-card px-4 py-3 text-sm text-foreground outline-none transition-all duration-200 focus:border-primary focus:shadow-sm"
                      style={{ boxShadow: "var(--shadow-card)" }}
                      placeholder={field.placeholder}
                    />
                  </div>
                ))}
                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block font-mono text-[10px] uppercase tracking-widest text-muted-foreground"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={6}
                    value={form.message}
                    onChange={handleChange}
                    className="w-full resize-none rounded-lg border border-border bg-card px-4 py-3 text-sm text-foreground outline-none transition-all duration-200 focus:border-primary focus:shadow-sm"
                    style={{ boxShadow: "var(--shadow-card)" }}
                    placeholder="Tell me about your project or opportunity..."
                  />
                </div>
                <button
                  type="submit"
                  className="rounded-lg bg-foreground px-8 py-3 font-mono text-xs uppercase tracking-widest text-background transition-all duration-300 hover:bg-primary hover:shadow-lg"
                >
                  Send Message →
                </button>
              </form>
            )}
          </div>
        </motion.div>
      </section>
    </PageLayout>
  );
};

export default Contact;
