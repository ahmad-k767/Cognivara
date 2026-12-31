
"use client";

import { useState } from "react";

export default function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState("AI-Powered Website");
  const [message, setMessage] = useState("");

  const businessEmail = "craftyHands247@gmail.com";
  const whatsappNumber = "923151390762";

  function getInquiry() {
    return `Cognivara Project Inquiry

Customer Name: ${name}
Customer Email: ${email}
Service Required: ${service}

Project Details:
${message}

Thank you for contacting Cognivara. We'll review your inquiry and get back to you soon.`;
  }

  function sendWhatsApp() {
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(getInquiry())}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  function sendEmail() {
    const subject = encodeURIComponent(`Cognivara Project Inquiry - ${service}`);
    const body = encodeURIComponent(getInquiry());
    window.location.href = `mailto:${businessEmail}?subject=${subject}&body=${body}`;
  }

  const inputStyle =
    "w-full rounded-xl border border-white/10 bg-[#0D1120] px-4 py-4 text-white outline-none transition placeholder:text-gray-300 focus:border-violet-400";

  return (
    <section
      id="contact"
      className="scroll-mt-24 border-t border-white/10 bg-[#080B16] px-6 py-24 lg:px-10 lg:py-28"
    >
      <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2 lg:gap-20">

        {/* Contact Information */}
        <div>
          <p className="text-sm font-semibold tracking-[0.2em] text-violet-400">
            LET'S CONNECT
          </p>

          <h2 className="mt-6 text-4xl font-semibold leading-tight sm:text-5xl">
            Let's build something intelligent.
          </h2>

          <p className="mt-6 max-w-lg leading-8 text-gray-400">
            Have a business idea or project in mind?
            Tell us what you need. Let's explore how intelligent
            technology can help your business.
          </p>

          <div className="mt-10 space-y-6">
            <a
              href={`mailto:${businessEmail}`}
              className="flex items-center gap-4 text-gray-300 transition hover:text-violet-300"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-500/10 text-xl text-violet-300">
                ✉
              </span>
              <span>
                <span className="block text-sm text-gray-300">Email</span>
                <span>{businessEmail}</span>
              </span>
            </a>

            <a
              href={`https://wa.me/${whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 text-gray-300 transition hover:text-green-400"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-500/10 text-xl text-green-400">
                ☎
              </span>
              <span>
                <span className="block text-sm text-gray-300">WhatsApp</span>
                <span>+92 315 1390762</span>
              </span>
            </a>

            <a
              href="https://www.instagram.com/craftyhands247/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 text-gray-300 transition hover:text-pink-400"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-pink-500/10 text-xl text-pink-400">
                ◎
              </span>
              <span>
                <span className="block text-sm text-gray-300">Instagram</span>
                <span>@craftyhands247</span>
              </span>
            </a>
          </div>
        </div>

        {/* Inquiry Form */}
        <div className="rounded-3xl border border-white/10 bg-[#0D1120] p-6 sm:p-9">
          <h3 className="text-2xl font-semibold">Tell us about your project</h3>

          <p className="mt-2 text-sm text-gray-400">
            Complete the form and choose how to send your inquiry.
          </p>

          <form
            className="mt-8 space-y-5"
            onSubmit={(event) => event.preventDefault()}
          >
            <div>
              <label htmlFor="customer-name" className="mb-2 block text-sm text-gray-300">
                Your Name
              </label>
              <input
                id="customer-name"
                type="text"
                required
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Enter your name"
                className={inputStyle}
              />
            </div>

            <div>
              <label htmlFor="customer-email" className="mb-2 block text-sm text-gray-300">
                Email Address
              </label>
              <input
                id="customer-email"
                type="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@example.com"
                className={inputStyle}
              />
            </div>

            <div>
              <label htmlFor="service" className="mb-2 block text-sm text-gray-300">
                Service Required
              </label>
              <select
                id="service"
                value={service}
                onChange={(event) => setService(event.target.value)}
                className={inputStyle}
              >
                <option>AI-Powered Website</option>
                <option>AI Customer Support Assistant</option>
                <option>Business Automation</option>
                <option>Custom Digital Solution</option>
                <option>Other Inquiry</option>
              </select>
            </div>

            <div>
              <label htmlFor="project-message" className="mb-2 block text-sm text-gray-300">
                Project Details
              </label>
              <textarea
                id="project-message"
                required
                rows={5}
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder="Tell us about your project..."
                className={inputStyle}
              />
            </div>

            <button
              type="button"
              onClick={sendWhatsApp}
              disabled={!name.trim() || !email.trim() || !message.trim()}
              className="w-full rounded-xl bg-green-600 px-6 py-4 font-semibold text-white transition hover:bg-green-500 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Send Inquiry via WhatsApp ↗
            </button>

            <button
              type="button"
              onClick={sendEmail}
              disabled={!name.trim() || !email.trim() || !message.trim()}
              className="w-full rounded-xl border border-violet-400/40 px-6 py-4 font-semibold text-white transition hover:bg-violet-500/10 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Send Inquiry via Email ↗
            </button>

            <p className="text-center text-xs leading-6 text-gray-300">
              Thank you for contacting Cognivara. We'll review your inquiry
              and get back to you soon.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
