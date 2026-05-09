import { useState } from "react";
import { SEOHead } from "@/components/SEOHead";
import { supabase } from "@/lib/supabase";
import { CheckCircle, Loader2, CalendarDays, MapPin, Briefcase, MessageSquare, User, Mail } from "lucide-react";

const SERVICES = [
  "Residential Cleaning",
  "Commercial Cleaning",
  "Deep Cleaning",
  "End of Lease Cleaning",
  "Carpet Cleaning",
  "Tile & Grout Cleaning",
  "Window Cleaning",
  "Pressure Washing",
  "Solar Panel Cleaning",
];

const AREAS = [
  "Rome",
  "Florence",
  "Bologna",
  "Venice",
  "Verona",
  "Pisa",
  "Padua",
  "Siena",
  "Ravenna",
  "Lucca",
  "Monza",
  "Bergamo",
  "Milan",
  "Modena",
  "Brescia",
  "Perugia",
  "Catania",
  "Williamstown",
  "Turin",
  "Bari",
  "Other",
];

interface FormState {
  name: string;
  email: string;
  service: string;
  message: string;
  area: string;
  preferred_date: string;
  preferred_time: string;
}

const INITIAL: FormState = {
  name: "",
  email: "",
  service: "",
  message: "",
  area: "",
  preferred_date: "",
  preferred_time: "",
};

export default function InstantQuote() {
  const [form, setForm] = useState<FormState>(INITIAL);
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState("");

  const set = (field: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [field]: e.target.value }));

  function validate(): boolean {
    const e: Partial<FormState> = {};
    if (!form.name.trim() || form.name.trim().length < 2) e.name = "Please enter your full name.";
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Please enter a valid email.";
    if (!form.service) e.service = "Please select a service.";
    if (!form.area) e.area = "Please select your area.";
    if (!form.message.trim() || form.message.trim().length < 10) e.message = "Please describe your cleaning needs (min 10 characters).";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    setServerError("");
    try {
      const { error } = await supabase.from("get_quotes").insert([{
        name: form.name.trim(),
        email: form.email.trim(),
        service: form.service,
        message: form.message.trim(),
        area: form.area,
        preferred_date: form.preferred_date || null,
        preferred_time: form.preferred_time || null,
        status: "new",
      }]);
      if (error) throw error;
      setSubmitted(true);
    } catch (err: unknown) {
      setServerError("Something went wrong. Please try again or call us directly.");
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center px-4">
        <div className="max-w-md w-full text-center py-20">
          <div className="w-20 h-20 rounded-full bg-[#F0FAF6] flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-[#1F7A63]" />
          </div>
          <h1 className="text-[2rem] font-extrabold text-[#1F7A63] mb-3">Quote Request Received!</h1>
          <p className="text-[#5a7090] leading-relaxed mb-8">
            Thank you, <strong className="text-[#1F7A63]">{form.name}</strong>! We'll review your request and get back to you within 1 hour during business hours.
          </p>
          <button
            onClick={() => { setForm(INITIAL); setSubmitted(false); }}
            className="inline-flex items-center justify-center bg-[#1F7A63] text-white font-bold text-[0.95rem] px-8 py-3 transition-all duration-300"
            style={{ borderRadius: "20px 5px 20px 5px" }}
          >
            Submit Another Quote
          </button>
        </div>
      </div>
    );
  }

  const fieldBase = "w-full px-4 py-3 rounded-xl border text-[0.95rem] text-[#1F7A63] placeholder:text-[#9aadbc] outline-none transition-all duration-200 focus:ring-2";
  const fieldStyle = (err?: string) =>
    `${fieldBase} ${err ? "border-red-400 focus:ring-red-200 bg-red-50/30" : "border-[rgba(31,61,43,0.18)] focus:ring-[rgba(31,61,43,0.15)] bg-white"}`;

  return (
    <div className="min-h-screen bg-[#F0FAF6]">
      <SEOHead
        title="Get a Free Quote | Italia Clean Professional Cleaning Italy"
        description="Request a free cleaning quote from Italia Clean. Tell us about your needs and we'll get back to you within 1 hour."
        canonical="https://www.freshpluscleaning.com.au/get-quote"
        type="website"
      />

      {/* Hero */}
      <div className="bg-[#1F7A63] pt-32 pb-16 px-4 text-center">
        <span className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[0.72rem] font-bold uppercase tracking-wider mb-5"
          style={{ background: "rgba(200,169,106,0.18)", border: "1px solid rgba(200,169,106,0.4)", color: "#FFC857" }}>
          Free, No-Obligation
        </span>
        <h1 className="text-white font-extrabold mb-3" style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}>
          Get Your Free Quote
        </h1>
        <p className="text-white/70 max-w-xl mx-auto text-[1rem] leading-relaxed">
          Fill in the form below and our team will respond within 1 hour during business hours with a tailored quote.
        </p>
      </div>

      {/* Form card */}
      <div className="max-w-2xl mx-auto px-4 -mt-8 pb-20">
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-[24px] shadow-[0_12px_50px_rgba(0,0,0,0.1)] border border-[rgba(31,61,43,0.07)] p-8 md:p-12"
          noValidate
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

            {/* Name */}
            <div className="sm:col-span-1">
              <label className="block text-[0.8rem] font-bold text-[#1F7A63] mb-1.5 uppercase tracking-wide">
                <User className="inline w-3.5 h-3.5 mr-1 -mt-0.5" /> Full Name *
              </label>
              <input
                type="text"
                placeholder="Jane Smith"
                value={form.name}
                onChange={set("name")}
                className={fieldStyle(errors.name)}
              />
              {errors.name && <p className="mt-1.5 text-[0.78rem] text-red-500">{errors.name}</p>}
            </div>

            {/* Email */}
            <div className="sm:col-span-1">
              <label className="block text-[0.8rem] font-bold text-[#1F7A63] mb-1.5 uppercase tracking-wide">
                <Mail className="inline w-3.5 h-3.5 mr-1 -mt-0.5" /> Email Address *
              </label>
              <input
                type="email"
                placeholder="jane@example.com"
                value={form.email}
                onChange={set("email")}
                className={fieldStyle(errors.email)}
              />
              {errors.email && <p className="mt-1.5 text-[0.78rem] text-red-500">{errors.email}</p>}
            </div>

            {/* Service */}
            <div className="sm:col-span-1">
              <label className="block text-[0.8rem] font-bold text-[#1F7A63] mb-1.5 uppercase tracking-wide">
                <Briefcase className="inline w-3.5 h-3.5 mr-1 -mt-0.5" /> Service Required *
              </label>
              <select
                value={form.service}
                onChange={set("service")}
                className={fieldStyle(errors.service)}
              >
                <option value="">Select a service…</option>
                {SERVICES.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
              {errors.service && <p className="mt-1.5 text-[0.78rem] text-red-500">{errors.service}</p>}
            </div>

            {/* Area */}
            <div className="sm:col-span-1">
              <label className="block text-[0.8rem] font-bold text-[#1F7A63] mb-1.5 uppercase tracking-wide">
                <MapPin className="inline w-3.5 h-3.5 mr-1 -mt-0.5" /> Service Area *
              </label>
              <select
                value={form.area}
                onChange={set("area")}
                className={fieldStyle(errors.area)}
              >
                <option value="">Select your suburb…</option>
                {AREAS.map((a) => <option key={a} value={a}>{a}</option>)}
              </select>
              {errors.area && <p className="mt-1.5 text-[0.78rem] text-red-500">{errors.area}</p>}
            </div>

            {/* Date */}
            <div className="sm:col-span-1">
              <label className="block text-[0.8rem] font-bold text-[#1F7A63] mb-1.5 uppercase tracking-wide">
                <CalendarDays className="inline w-3.5 h-3.5 mr-1 -mt-0.5" /> Preferred Date
              </label>
              <input
                type="date"
                value={form.preferred_date}
                onChange={set("preferred_date")}
                min={new Date().toISOString().split("T")[0]}
                className={fieldStyle()}
              />
            </div>

            {/* Time */}
            <div className="sm:col-span-1">
              <label className="block text-[0.8rem] font-bold text-[#1F7A63] mb-1.5 uppercase tracking-wide">
                Preferred Time
              </label>
              <select
                value={form.preferred_time}
                onChange={set("preferred_time")}
                className={fieldStyle()}
              >
                <option value="">Any time</option>
                <option value="Morning (7am–12pm)">Morning (7am–12pm)</option>
                <option value="Afternoon (12pm–5pm)">Afternoon (12pm–5pm)</option>
                <option value="Evening (5pm–8pm)">Evening (5pm–8pm)</option>
              </select>
            </div>

            {/* Message */}
            <div className="sm:col-span-2">
              <label className="block text-[0.8rem] font-bold text-[#1F7A63] mb-1.5 uppercase tracking-wide">
                <MessageSquare className="inline w-3.5 h-3.5 mr-1 -mt-0.5" /> Describe Your Needs *
              </label>
              <textarea
                rows={5}
                placeholder="e.g. 3-bedroom home, move-out clean, oven included…"
                value={form.message}
                onChange={set("message")}
                className={`${fieldStyle(errors.message)} resize-none`}
              />
              {errors.message && <p className="mt-1.5 text-[0.78rem] text-red-500">{errors.message}</p>}
            </div>
          </div>

          {serverError && (
            <p className="mt-5 text-[0.85rem] text-red-600 bg-red-50 rounded-lg px-4 py-3 border border-red-200">{serverError}</p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="mt-8 w-full flex items-center justify-center gap-2.5 bg-[#1F7A63] text-white font-bold text-[1rem] py-4 transition-all duration-300 disabled:opacity-60"
            style={{ borderRadius: "20px 5px 20px 5px" }}
            onMouseEnter={(e) => { if (!submitting) { e.currentTarget.style.background = "#FFC857"; e.currentTarget.style.color = "#1F7A63"; e.currentTarget.style.borderRadius = "5px 20px 5px 20px"; } }}
            onMouseLeave={(e) => { e.currentTarget.style.background = "#1F7A63"; e.currentTarget.style.color = "#ffffff"; e.currentTarget.style.borderRadius = "20px 5px 20px 5px"; }}
          >
            {submitting ? <><Loader2 className="w-5 h-5 animate-spin" /> Sending…</> : "Request My Free Quote"}
          </button>

          <p className="text-center text-[0.78rem] text-[#9aadbc] mt-4">
            No payment required. We'll reply within 1 hour (7am–7pm, 7 days).
          </p>
        </form>
      </div>
    </div>
  );
}
