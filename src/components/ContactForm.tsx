"use client";

import { useState, type FormEvent } from "react";
import { CheckCircleIcon } from "./Icons";

export function ContactForm() {
  const [activeTab, setActiveTab] = useState<"enquiry" | "career">("enquiry");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [organisation, setOrganisation] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setFeedback("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: activeTab,
          name,
          email,
          organisation,
          subject,
          message,
          website,
        }),
      });

      const data = (await response.json()) as { message?: string; error?: string; referenceId?: string };
      if (!response.ok) {
        setStatus("error");
        setFeedback(data.error || "Unable to submit your request. Please check your details.");
        return;
      }

      setStatus("success");
      setFeedback(`${data.message} (Ref: ${data.referenceId || "TGF-WEB"})`);
      setName("");
      setEmail("");
      setOrganisation("");
      setSubject("");
      setMessage("");
    } catch {
      setStatus("error");
      setFeedback("Network error while submitting. Please try again.");
    }
  }

  return (
    <div className="rounded-2xl border border-border-subtle bg-surface p-6 sm:p-8 shadow-sm">
      <div className="flex flex-wrap gap-2 border-b border-border-subtle pb-4">
        <button
          type="button"
          onClick={() => {
            setActiveTab("enquiry");
            setStatus("idle");
            setFeedback("");
          }}
          className={`rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
            activeTab === "enquiry"
              ? "bg-brand-primary text-white"
              : "bg-surface-muted text-foreground hover:bg-border-subtle/70"
          }`}
        >
          General Enquiries
        </button>
        <button
          type="button"
          onClick={() => {
            setActiveTab("career");
            setStatus("idle");
            setFeedback("");
          }}
          className={`rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
            activeTab === "career"
              ? "bg-brand-primary text-white"
              : "bg-surface-muted text-foreground hover:bg-border-subtle/70"
          }`}
        >
          Career &amp; Volunteering
        </button>
      </div>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
        {/* Honeypot anti-spam field */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="website-field">Website</label>
          <input
            id="website-field"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-name" className="block text-sm font-medium text-brand-primary">
              Full Name <span className="text-red-600">*</span>
            </label>
            <input
              id="contact-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Ananya Sharma"
              className="mt-1.5 w-full rounded-lg border border-border-subtle bg-background px-3.5 py-2.5 text-sm focus:border-brand-primary focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="contact-email" className="block text-sm font-medium text-brand-primary">
              Email Address <span className="text-red-600">*</span>
            </label>
            <input
              id="contact-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@organisation.org"
              className="mt-1.5 w-full rounded-lg border border-border-subtle bg-background px-3.5 py-2.5 text-sm focus:border-brand-primary focus:outline-none"
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-org" className="block text-sm font-medium text-brand-primary">
              {activeTab === "career" ? "Current Role / Background" : "Organisation / Institution"}
            </label>
            <input
              id="contact-org"
              type="text"
              value={organisation}
              onChange={(e) => setOrganisation(e.target.value)}
              placeholder={activeTab === "career" ? "e.g. MSW Graduate / Field Officer" : "e.g. Gram Panchayat / NGO / School"}
              className="mt-1.5 w-full rounded-lg border border-border-subtle bg-background px-3.5 py-2.5 text-sm focus:border-brand-primary focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="contact-subject" className="block text-sm font-medium text-brand-primary">
              {activeTab === "career" ? "Area / Role of Interest" : "Enquiry Subject"} <span className="text-red-600">*</span>
            </label>
            <input
              id="contact-subject"
              type="text"
              required
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder={
                activeTab === "career"
                  ? "e.g. Programme Coordinator — Maharashtra"
                  : "e.g. Request for Financial Literacy Workshop"
              }
              className="mt-1.5 w-full rounded-lg border border-border-subtle bg-background px-3.5 py-2.5 text-sm focus:border-brand-primary focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label htmlFor="contact-message" className="block text-sm font-medium text-brand-primary">
            {activeTab === "career" ? "Brief Statement & LinkedIn/Portfolio Link" : "Message & Details"}{" "}
            <span className="text-red-600">*</span>
          </label>
          <textarea
            id="contact-message"
            required
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={
              activeTab === "career"
                ? "Share your relevant social-sector experience, preferred location, and availability..."
                : "Tell us about your community, school, or partnership inquiry..."
            }
            className="mt-1.5 w-full rounded-lg border border-border-subtle bg-background px-3.5 py-2.5 text-sm focus:border-brand-primary focus:outline-none"
          />
        </div>

        {status === "error" && (
          <div role="alert" className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
            {feedback}
          </div>
        )}

        {status === "success" && (
          <div role="status" className="flex items-start gap-2.5 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
            <CheckCircleIcon className="h-5 w-5 shrink-0 text-emerald-700 mt-0.5" />
            <span>{feedback}</span>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <p className="text-xs text-[#526063]">
            Protected against automated spam. Never share sensitive banking passwords here.
          </p>
          <button
            type="submit"
            disabled={status === "submitting"}
            className="rounded-lg bg-brand-primary px-6 py-2.5 text-sm font-semibold text-white hover:bg-brand-secondary disabled:opacity-60 transition-colors"
          >
            {status === "submitting"
              ? "Submitting..."
              : activeTab === "career"
              ? "Submit Career Interest"
              : "Send Enquiry"}
          </button>
        </div>
      </form>
    </div>
  );
}
