import React, { useState } from "react";
import { useAuth } from "../context/AuthProvider";
import { useToast } from "../context/ToastProvider";

const Contact = () => {
  const { user } = useAuth();
  const toast = useToast();

  const [formData, setFormData] = useState({
    name: user ? `${user.firstName || ""} ${user.lastName || ""}`.trim() : "",
    email: user?.email || "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    toast.success("Message sent!");
  };

  return (
    <div className="max-w-2xl space-y-8">
      <section className="rounded-2xl bg-gradient-to-br from-indigo-500/15 via-violet-500/10 to-transparent border border-white/10 p-6 sm:p-8 backdrop-blur-xl">
        <p className="text-xs font-semibold uppercase tracking-wider text-indigo-400 mb-2">
          Contact
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
          Send a Message
        </h1>
        {user && (
          <p className="text-sm text-zinc-300 mt-1.5">
            Submitting as{" "}
            <span className="text-white font-medium">
              {user.firstName} {user.lastName}
            </span>{" "}
            ({user.email})
          </p>
        )}
      </section>

      <section className="bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-2xl p-6 sm:p-8">
        {submitted ? (
          <div className="py-6 space-y-3">
            <h2 className="text-lg font-semibold text-white">Message Sent</h2>
            <p className="text-sm text-zinc-400">
              Thank you, {formData.name}. Your message has been recorded for{" "}
              <span className="text-indigo-300">{formData.email}</span>.
            </p>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setFormData((prev) => ({ ...prev, subject: "", message: "" }));
              }}
              className="mt-2 px-4 py-2 rounded-lg bg-indigo-500/15 border border-indigo-500/30 hover:bg-indigo-500/25 text-xs font-medium text-indigo-300 transition-colors"
            >
              Send another message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-medium text-zinc-400 mb-1.5"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full bg-[#09090f]/80 border border-white/10 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none rounded-xl px-3.5 py-2.5 text-sm text-white transition-colors"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-medium text-zinc-400 mb-1.5"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full bg-[#09090f]/80 border border-white/10 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none rounded-xl px-3.5 py-2.5 text-sm text-white transition-colors"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="block text-xs font-medium text-zinc-400 mb-1.5"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                name="subject"
                placeholder="Subject"
                value={formData.subject}
                onChange={handleChange}
                required
                className="w-full bg-[#09090f]/80 border border-white/10 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none rounded-xl px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-xs font-medium text-zinc-400 mb-1.5"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                placeholder="Write your message..."
                value={formData.message}
                onChange={handleChange}
                required
                className="w-full bg-[#09090f]/80 border border-white/10 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none rounded-xl px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 resize-none transition-colors"
              />
            </div>

            <button
              type="submit"
              className="bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white text-sm font-medium px-5 py-2.5 rounded-xl shadow-lg shadow-indigo-500/20 transition-all"
            >
              Send Message
            </button>
          </form>
        )}
      </section>
    </div>
  );
};

export default Contact;
