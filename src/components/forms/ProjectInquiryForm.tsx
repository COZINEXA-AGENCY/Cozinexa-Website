"use client";

import React, { useId, useState } from "react";
import { CheckCircle2, MessageCircle } from "lucide-react";
import { BUDGET_OPTIONS_BY_SERVICE, SITE_CONFIG } from "@/data/site";
import { SwapButton } from "@/components/ui/SwapButton";
import { trackMetaEvent } from "@/components/analytics/MetaPixel";

interface ProjectInquiryFormProps {
  variant?: "blue" | "light";
}

const COUNTRY_CODES = [
  { code: "+91", label: "IN (+91)" },
  { code: "+1", label: "US/CA (+1)" },
  { code: "+971", label: "UAE (+971)" },
  { code: "+44", label: "UK (+44)" },
  { code: "+61", label: "AU (+61)" },
];

export function ProjectInquiryForm({ variant = "blue" }: ProjectInquiryFormProps) {
  const uid = useId();
  const [name, setName] = useState("");
  const [countryCode, setCountryCode] = useState("+91");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("");
  const [budget, setBudget] = useState("");
  const [language, setLanguage] = useState("English");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(true);
  const [companyWebsite, setCompanyWebsite] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const availableBudgets = service ? BUDGET_OPTIONS_BY_SERVICE[service] ?? [] : [];
  const isBlue = variant === "blue";

  const handleServiceChange = (value: string) => {
    setService(value);
    setBudget("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!name.trim() || !phone.trim() || !service || !budget) {
      setErrorMsg("Please fill in your name, phone number, service, and budget.");
      return;
    }

    setStatus("submitting");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone: `${countryCode} ${phone}`,
          service,
          budget,
          language,
          email,
          message,
          consent,
          companyWebsite,
        }),
      });

      const data = (await res.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
      } | null;

      if (!res.ok || data?.ok === false) {
        setStatus("error");
        if (
          res.status === 400 &&
          typeof data?.error === "string" &&
          data.error.trim()
        ) {
          setErrorMsg(data.error.trim());
        } else {
          setErrorMsg(
            "Could not send automatically. You can also send directly via WhatsApp below."
          );
        }
        return;
      }

      trackMetaEvent("Lead", { content_name: service, budget });
      setStatus("success");
    } catch {
      setStatus("error");
      setErrorMsg("Could not send automatically. You can also send directly via WhatsApp below.");
    }
  };

  const whatsappPrefillUrl = `https://wa.me/91${SITE_CONFIG.phoneRaw}?text=${encodeURIComponent(
    `Hi CoziNexa! My name is ${name || "a client"}.\nService: ${service || "Not selected"}\nBudget: ${budget || "Flexible"}\nPhone: ${countryCode} ${phone}\nLanguage: ${language}\nEmail: ${email || "N/A"}\nProject Idea: ${message || "Looking to discuss a new project."}`
  )}`;

  const inputClass = isBlue
    ? "w-full border-b border-white/25 bg-transparent py-3 font-heading text-[15px] font-semibold text-white placeholder:text-white/70 outline-none focus:border-white"
    : "w-full rounded-[6px] border border-[#031be1]/15 bg-white px-4 py-3 font-heading text-[15px] font-semibold text-[#212529] placeholder:text-[#696969] outline-none focus:border-[#146ef5]";

  const selectClass = isBlue
    ? "w-full border-b border-white/25 bg-transparent py-3 font-heading text-[15px] font-semibold text-white outline-none focus:border-white [&>option]:text-[#111111]"
    : "w-full rounded-[6px] border border-[#031be1]/15 bg-white px-4 py-3 font-heading text-[15px] font-semibold text-[#212529] outline-none focus:border-[#146ef5] disabled:bg-[#e9ecef] disabled:text-[#6c757d]";

  if (status === "success") {
    return (
      <div
        className={`flex flex-col items-start justify-center rounded-2xl p-6 ${
          isBlue ? "bg-white/10 text-white" : "border border-emerald-200 bg-emerald-50 text-[#111111]"
        }`}
      >
        <CheckCircle2 className={`h-11 w-11 ${isBlue ? "text-[#28f67a]" : "text-emerald-600"}`} />
        <h3 className="mt-4 font-heading text-[26px] font-bold">
          Thank you, {name}! Your inquiry is received.
        </h3>
        <p className={`mt-2 text-[15px] ${isBlue ? "text-white/85" : "text-[#4b5563]"}`}>
          Our Jaipur team is available 24 hours and will connect with you shortly via {language}. Want an instant response right now?
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={whatsappPrefillUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackMetaEvent("Contact", { content_name: "WhatsApp Form Followup" })}
            className="inline-flex items-center gap-2 rounded-lg bg-[#25d366] px-5 py-3 font-heading text-[15px] font-bold text-white transition hover:brightness-95"
          >
            <MessageCircle className="h-4 w-4" />
            Continue on WhatsApp
          </a>
          <button
            type="button"
            onClick={() => {
              setStatus("idle");
              setName("");
              setPhone("");
              setMessage("");
            }}
            className={`cursor-pointer rounded-lg px-5 py-3 font-heading text-[14px] font-semibold ${
              isBlue ? "bg-white/15 text-white hover:bg-white/25" : "bg-white text-[#111111] border border-slate-200"
            }`}
          >
            Send Another Inquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Honeypot field hidden from real users to catch automated spam bots */}
      <input
        type="text"
        name="companyWebsite"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        value={companyWebsite}
        onChange={(e) => setCompanyWebsite(e.target.value)}
        className="hidden"
      />
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${uid}-name`} className={`mb-1 block text-[12px] font-bold uppercase tracking-wider ${isBlue ? "text-white/80" : "text-[#111111]/70"}`}>
            Full Name *
          </label>
          <input
            id={`${uid}-name`}
            name="name"
            type="text"
            autoComplete="name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor={`${uid}-phone`} className={`mb-1 block text-[12px] font-bold uppercase tracking-wider ${isBlue ? "text-white/80" : "text-[#111111]/70"}`}>
            Phone / WhatsApp No *
          </label>
          <div className="flex gap-2">
            <select
              id={`${uid}-country`}
              name="countryCode"
              autoComplete="tel-country-code"
              aria-label="Country code"
              value={countryCode}
              onChange={(e) => setCountryCode(e.target.value)}
              className={`${selectClass} w-[125px] shrink-0`}
            >
              {COUNTRY_CODES.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.label}
                </option>
              ))}
            </select>
            <input
              id={`${uid}-phone`}
              name="phone"
              type="tel"
              autoComplete="tel-national"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="96369 73572"
              className={inputClass}
            />
          </div>
        </div>

        <div>
          <label htmlFor={`${uid}-service`} className={`mb-1 block text-[12px] font-bold uppercase tracking-wider ${isBlue ? "text-white/80" : "text-[#111111]/70"}`}>
            Select Service Required *
          </label>
          <select
            id={`${uid}-service`}
            name="service"
            required
            value={service}
            onChange={(e) => handleServiceChange(e.target.value)}
            className={selectClass}
          >
            <option value="">Choose a service</option>
            {Object.keys(BUDGET_OPTIONS_BY_SERVICE).map((srv) => (
              <option key={srv} value={srv}>
                {srv}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor={`${uid}-budget`} className={`mb-1 block text-[12px] font-bold uppercase tracking-wider ${isBlue ? "text-white/80" : "text-[#111111]/70"}`}>
            Estimated Budget (INR / USD) *
          </label>
          <select
            id={`${uid}-budget`}
            name="budget"
            required
            disabled={!service}
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className={selectClass}
          >
            <option value="">
              {service ? "Select budget range" : "Select Service First *"}
            </option>
            {availableBudgets.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor={`${uid}-language`} className={`mb-1 block text-[12px] font-bold uppercase tracking-wider ${isBlue ? "text-white/80" : "text-[#111111]/70"}`}>
            Preferred Language *
          </label>
          <select
            id={`${uid}-language`}
            name="language"
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className={selectClass}
          >
            <option value="English">English</option>
            <option value="Hindi">Hindi / Hinglish</option>
          </select>
        </div>

        <div>
          <label htmlFor={`${uid}-email`} className={`mb-1 block text-[12px] font-bold uppercase tracking-wider ${isBlue ? "text-white/80" : "text-[#111111]/70"}`}>
            Email Address (Optional)
          </label>
          <input
            id={`${uid}-email`}
            name="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor={`${uid}-message`} className={`mb-1 block text-[12px] font-bold uppercase tracking-wider ${isBlue ? "text-white/80" : "text-[#111111]/70"}`}>
          Explain Your Project Idea or Features (Optional)
        </label>
        <textarea
          id={`${uid}-message`}
          name="message"
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Describe your website, app, timeline, or goals..."
          className={`${inputClass} min-h-[100px] resize-y`}
        />
      </div>

      <label htmlFor={`${uid}-consent`} className={`flex cursor-pointer items-center gap-3 text-[13px] ${isBlue ? "text-white/85" : "text-[#4b5563]"}`}>
        <input
          id={`${uid}-consent`}
          name="consent"
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="h-4 w-4 accent-[#28f67a]"
        />
        <span>
          I agree to receive project updates from CoziNexa via WhatsApp, call, or email.
        </span>
      </label>

      {errorMsg && (
        <p className={`rounded-lg px-3 py-2 text-[13px] font-semibold ${isBlue ? "bg-rose-500/20 text-white" : "bg-rose-50 text-rose-700"}`}>
          {errorMsg}
        </p>
      )}

      <div className="flex flex-wrap items-center gap-4 pt-1">
        <SwapButton
          type="submit"
          label={status === "submitting" ? "Sending..." : "Send Inquiry"}
          hoverLabel="Let's Talk →"
          variant={isBlue ? "white-green" : "yellow-dark"}
          disabled={status === "submitting"}
        />
        <a
          href={whatsappPrefillUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-2 rounded-[7px] border px-5 py-3 font-heading text-[15px] font-bold transition ${
            isBlue
              ? "border-white/30 bg-white/10 text-white hover:bg-[#25d366] hover:border-[#25d366]"
              : "border-[#031be1]/15 bg-white text-[#111111] hover:border-[#25d366] hover:bg-[#25d366] hover:text-white"
          }`}
        >
          <MessageCircle className="h-4 w-4" />
          Send on WhatsApp
        </a>
      </div>
    </form>
  );
}
