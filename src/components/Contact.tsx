"use client";

import React, { useRef, useState } from "react";
import {
  Check,
  Copy,
  ArrowUpRight,
  MessageSquare,
  Send,
  Linkedin,
  Github,
  Loader2,
} from "lucide-react";
import { toast } from "sonner";

export default function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showForm, setShowForm] = useState(false);

  const email = "hammadurrehmanse@gmail.com";
  const phone = "+92 334 971 1129";
  const linkedinUrl = "https://www.linkedin.com/in/hammad-ur-rehman-b36b8229b/";
  const githubUrl = "https://github.com/hammad-umt";
  const whatsappUrl = "https://wa.me/923349711129?text=Hi%20Hammad";

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      toast.success("Email copied to clipboard!");
      setTimeout(() => setCopied(false), 2500);
    } catch {
      toast.error("Could not copy email. Please copy it manually.");
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formRef.current) return;

    setIsLoading(true);

    try {
      const formData = new FormData(formRef.current);
      const payload = {
        name: String(formData.get("name") || "").trim(),
        email: String(formData.get("email") || "").trim(),
        phone: "",
        message: String(formData.get("message") || "").trim(),
      };

      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const data = await response
          .json()
          .catch(() => ({ error: "Failed to send message" }));
        throw new Error(data.error || "Failed to send message");
      }

      toast.success("Message sent successfully! I will get back to you soon.");
      formRef.current.reset();
      setShowForm(false);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Failed to send message";
      toast.error(`${msg}. You can also reach out directly via email or WhatsApp.`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <footer
      id="contact"
      className="pt-14 pb-24 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-[#0F172A] text-white"
    >
      <div className="max-w-3xl mx-auto space-y-7 sm:space-y-8">
        <div className="space-y-3">
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
            Let us work together on quality.
          </h2>
          <p className="text-slate-400 text-base sm:text-lg leading-relaxed max-w-xl">
            Open to connecting on QA engineering, mobile testing, and new opportunities. Send me a message and I will get back to you.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <a
            href={`mailto:${email}`}
            className="flex-1 min-w-0 px-4 py-3.5 sm:px-5 sm:py-4 rounded-xl bg-white text-slate-900 font-semibold text-sm sm:text-base text-center hover:bg-slate-100 transition-colors shadow-sm break-all sm:break-normal"
          >
            {email}
          </a>
          <button
            type="button"
            onClick={handleCopyEmail}
            className="px-5 py-3.5 sm:py-4 rounded-xl bg-slate-800 hover:bg-slate-700 active:scale-[0.98] text-slate-200 border border-slate-700 text-sm font-medium transition-all flex items-center justify-center gap-2 cursor-pointer shrink-0"
            title="Copy Email"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-emerald-400" />
                Copied
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 text-slate-400" />
                Copy
              </>
            )}
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <a
            href={linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group py-3.5 px-5 rounded-xl border border-slate-600 hover:border-blue-400 text-white font-semibold text-sm text-center transition-all flex items-center justify-center gap-2 hover:bg-white/5 sm:hover:-translate-y-0.5 cursor-pointer"
          >
            <Linkedin className="w-4 h-4 text-blue-400" />
            LinkedIn
            <ArrowUpRight className="w-4 h-4 opacity-70 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group py-3.5 px-5 rounded-xl border border-slate-600 hover:border-white text-white font-semibold text-sm text-center transition-all flex items-center justify-center gap-2 hover:bg-white/5 sm:hover:-translate-y-0.5 cursor-pointer"
          >
            <Github className="w-4 h-4 text-slate-300" />
            GitHub
            <ArrowUpRight className="w-4 h-4 opacity-70 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="py-3.5 px-5 rounded-xl border border-slate-600 hover:border-emerald-500 text-white font-semibold text-sm text-center transition-all flex items-center justify-center gap-2 hover:bg-emerald-950/20 sm:hover:-translate-y-0.5 cursor-pointer"
          >
            <MessageSquare className="w-4 h-4 text-emerald-400" />
            WhatsApp
          </a>
        </div>

        <div className="pt-1">
          {!showForm ? (
            <button
              type="button"
              onClick={() => setShowForm(true)}
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-blue-400 hover:text-blue-300 transition-colors py-2 cursor-pointer"
            >
              <MessageSquare className="w-4 h-4" />
              Need to drop a direct message? Open quick contact form
            </button>
          ) : (
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="mt-4 p-4 sm:p-6 rounded-2xl bg-slate-800/80 border border-slate-700 space-y-4 animate-slide-down"
            >
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold text-white">Quick Message Form</h4>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="text-xs text-slate-400 hover:text-white cursor-pointer py-1 px-2"
                >
                  Cancel
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-slate-300 mb-1">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    required
                    placeholder="e.g. Alex"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-base sm:text-sm focus:outline-hidden focus:border-blue-500 transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-xs font-medium text-slate-300 mb-1">
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    required
                    placeholder="name@company.com"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-base sm:text-sm focus:outline-hidden focus:border-blue-500 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-medium text-slate-300 mb-1">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={3}
                  placeholder="Hi Hammad, I saw your QA portfolio and would like to connect..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-base sm:text-sm focus:outline-hidden focus:border-blue-500 resize-none transition-colors"
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 active:scale-[0.99] text-white font-semibold text-sm transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Send Message
                  </>
                )}
              </button>
            </form>
          )}
        </div>

        <div className="pt-6 border-t border-slate-800 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p>
            <a href={`tel:${phone.replace(/\s+/g, "")}`} className="hover:text-white transition-colors">
              {phone}
            </a>{" "}
            · Lahore, Pakistan
          </p>
          <p>© 2026 Hammad Ur Rehman</p>
        </div>
      </div>
    </footer>
  );
}
