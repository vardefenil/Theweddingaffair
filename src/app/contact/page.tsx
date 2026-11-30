"use client";

import { useState, useEffect } from "react";
import { Mail, Phone, MapPin, ArrowRight, CheckCircle, AlertCircle, MessageCircle } from "lucide-react";
import { InstagramIcon } from "@/components/icons/InstagramIcon";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { LenisProvider } from "@/components/LenisProvider";
import { CustomCursor } from "@/components/CustomCursor";
import { PageHero } from "@/components/PageHero";
import { ASSETS } from "@/lib/assets";

const EVENT_TYPES = [
  "Complete Wedding (Photography & Film)",
  "Wedding Photography Only",
  "Cinematic Wedding Film Only",
  "Pre-Wedding / Destination Shoot",
  "Engagement / Ring Ceremony",
  "Palace / Destination Wedding",
];

const BUDGET_RANGES = [
  "₹1,50,000 – ₹3,00,000",
  "₹3,00,000 – ₹6,00,000",
  "₹6,00,000 – ₹10,00,000",
  "₹10,00,000+",
  "Flexible / Prefer to discuss",
];

type FormState = "idle" | "submitting" | "success" | "error";

export default function ContactPage() {
  const [formState, setFormState] = useState<FormState>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    weddingDate: "",
    location: "",
    eventType: "",
    budget: "",
    message: "",
  });

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const typeParam = params.get("type");
    const destParam = params.get("dest");
    const collectionParam = params.get("collection");

    if (!typeParam && !destParam && !collectionParam) return;
    const timer = setTimeout(() => {
      setForm((prev) => ({
        ...prev,
        eventType: typeParam || prev.eventType,
        location: destParam || prev.location,
        message: collectionParam
          ? `Interested in ${collectionParam}. ` + prev.message
          : prev.message,
      }));
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  const buildInquiryText = () => {
    return [
      `New Commission Inquiry — The Wedding Affairs`,
      `Name: ${form.fullName}`,
      `Email: ${form.email}`,
      `Phone: ${form.phone}`,
      form.weddingDate ? `Date: ${form.weddingDate}` : null,
      form.location ? `Location: ${form.location}` : null,
      `Event Type: ${form.eventType}`,
      form.budget ? `Estimated Budget: ${form.budget}` : null,
      `Story & Vision: ${form.message}`,
    ]
      .filter(Boolean)
      .join("\n");
  };

  const getWhatsAppUrl = () => {
    return `https://wa.me/919898609560?text=${encodeURIComponent(buildInquiryText())}`;
  };

  const getMailtoUrl = () => {
    const subject = encodeURIComponent(`Wedding Inquiry from ${form.fullName} — ${form.eventType}`);
    const body = encodeURIComponent(buildInquiryText());
    return `mailto:theweddingaffairr@gmail.com?subject=${subject}&body=${body}`;
  };

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!form.fullName.trim()) errs.fullName = "Please provide your name.";
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/))
      errs.email = "Please provide a valid email.";
    if (!form.phone.trim()) errs.phone = "Please provide your phone number.";
    if (!form.eventType) errs.eventType = "Please select your event type.";
    if (!form.message.trim()) errs.message = "Please tell us a little about your wedding.";
    return errs;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setFormState("submitting");
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        setFormState("error");
        return;
      }
      setFormState("success");
    } catch {
      setFormState("error");
    }
  };

  const inputClass = (field: string) =>
    `w-full bg-transparent border-b py-3 text-sm font-light text-[#191815] placeholder-[#9E9990] outline-none transition-colors focus:border-[#A58A5C] ${
      errors[field] ? "border-red-400" : "border-[#191815]/20"
    }`;

  return (
    <LenisProvider>
      <CustomCursor />
      <div className="site-wrapper">
        <Navbar />
        <main className="w-full bg-[#F5F2EB]">
          <PageHero
            label="Inquire"
            title="Let's Talk About Your Day"
            subtitle="We accept a limited number of commissions each year to ensure personal, unhurried dedication."
            backgroundImage={ASSETS.heroOriginal}
          />

          <section className="py-20 md:py-32 max-w-[1440px] mx-auto px-6 md:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
              {/* Left: Contact Info */}
              <div className="lg:col-span-5">
                <span className="text-[10px] uppercase tracking-[0.35em] text-[#A58A5C] font-sans font-medium block mb-3">
                  Get in Touch
                </span>
                <h2
                  className="section-title text-[#191815] mb-6"
                  style={{ fontFamily: "var(--font-cormorant)" }}
                >
                  Begin Your <span className="italic font-normal text-[#A58A5C]">Story</span>
                </h2>
                <div className="w-10 h-[1px] bg-[#A58A5C] mb-8" />

                <p className="font-sans text-sm text-[#6B6760] font-light leading-relaxed mb-10">
                  Whether you are planning a grand royal palace wedding in Rajasthan,
                  an intimate gathering in Ahmedabad, or a coastal celebration in Europe,
                  we would love to hear your vision.
                </p>

                <div className="space-y-6 font-sans">
                  <a
                    href="mailto:theweddingaffairr@gmail.com"
                    className="flex items-start gap-4 text-sm text-[#191815] hover:text-[#A58A5C] transition-colors group"
                  >
                    <div className="w-10 h-10 rounded-full border border-[#191815]/15 flex items-center justify-center shrink-0 group-hover:border-[#A58A5C]">
                      <Mail size={16} className="text-[#A58A5C]" />
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-wider text-[#6B6760]">Email</p>
                      <p className="font-light">theweddingaffairr@gmail.com</p>
                    </div>
                  </a>

                  <a
                    href="tel:+919898609560"
                    className="flex items-start gap-4 text-sm text-[#191815] hover:text-[#A58A5C] transition-colors group"
                  >
                    <div className="w-10 h-10 rounded-full border border-[#191815]/15 flex items-center justify-center shrink-0 group-hover:border-[#A58A5C]">
                      <Phone size={16} className="text-[#A58A5C]" />
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-wider text-[#6B6760]">Phone / WhatsApp</p>
                      <p className="font-light">+91 98986 09560</p>
                    </div>
                  </a>

                  <div className="flex items-start gap-4 text-sm text-[#191815]">
                    <div className="w-10 h-10 rounded-full border border-[#191815]/15 flex items-center justify-center shrink-0">
                      <MapPin size={16} className="text-[#A58A5C]" />
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-wider text-[#6B6760]">Studio</p>
                      <p className="font-light">Ahmedabad, Gujarat · Available Worldwide</p>
                    </div>
                  </div>

                  <a
                    href="https://www.instagram.com/theweddingaffair.co/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-4 text-sm text-[#191815] hover:text-[#A58A5C] transition-colors group"
                  >
                    <div className="w-10 h-10 rounded-full border border-[#191815]/15 flex items-center justify-center shrink-0 group-hover:border-[#A58A5C]">
                      <InstagramIcon size={16} className="text-[#A58A5C]" />
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-wider text-[#6B6760]">Instagram</p>
                      <p className="font-light">@theweddingaffair.co</p>
                    </div>
                  </a>
                </div>
              </div>

              {/* Right: The Luxury Form */}
              <div className="lg:col-span-7 bg-[#EAE5DC] p-8 sm:p-12 border border-[#191815]/10 shadow-sm">
                {formState === "success" ? (
                  <div className="text-center py-12">
                    <CheckCircle size={52} className="text-[#A58A5C] mx-auto mb-6" strokeWidth={1.2} />
                    <h3
                      className="font-serif text-3xl sm:text-4xl font-light text-[#191815] mb-4"
                      style={{ fontFamily: "var(--font-cormorant)" }}
                    >
                      Your Inquiry Is Ready.
                    </h3>
                    <p className="font-sans text-sm text-[#6B6760] font-light max-w-md mx-auto leading-relaxed mb-8">
                      Send your celebration details directly to our studio via WhatsApp or Email for the fastest response from our creative director.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                      <a
                        href={getWhatsAppUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-gold w-full sm:w-auto"
                      >
                        <MessageCircle size={15} />
                        <span>Send via WhatsApp</span>
                      </a>
                      <a
                        href={getMailtoUrl()}
                        className="btn-outline-dark w-full sm:w-auto"
                      >
                        <Mail size={15} />
                        <span>Send via Email</span>
                      </a>
                    </div>
                    <button
                      type="button"
                      onClick={() => setFormState("idle")}
                      className="mt-8 text-[11px] uppercase tracking-[0.2em] text-[#6B6760] hover:text-[#191815] underline cursor-pointer"
                    >
                      Edit Inquiry Details
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-8">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                      <div>
                        <label className="text-[10px] uppercase tracking-[0.2em] text-[#6B6760] font-sans block mb-1">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          name="fullName"
                          value={form.fullName}
                          onChange={handleChange}
                          placeholder="e.g. Radhika Sharma"
                          className={inputClass("fullName")}
                        />
                        {errors.fullName && (
                          <p className="text-xs text-red-500 mt-1 font-sans">{errors.fullName}</p>
                        )}
                      </div>

                      <div>
                        <label className="text-[10px] uppercase tracking-[0.2em] text-[#6B6760] font-sans block mb-1">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={form.email}
                          onChange={handleChange}
                          placeholder="e.g. radhika@example.com"
                          className={inputClass("email")}
                        />
                        {errors.email && (
                          <p className="text-xs text-red-500 mt-1 font-sans">{errors.email}</p>
                        )}
                      </div>

                      <div>
                        <label className="text-[10px] uppercase tracking-[0.2em] text-[#6B6760] font-sans block mb-1">
                          Phone / WhatsApp *
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={form.phone}
                          onChange={handleChange}
                          placeholder="+91 98986 09560"
                          className={inputClass("phone")}
                        />
                        {errors.phone && (
                          <p className="text-xs text-red-500 mt-1 font-sans">{errors.phone}</p>
                        )}
                      </div>

                      <div>
                        <label className="text-[10px] uppercase tracking-[0.2em] text-[#6B6760] font-sans block mb-1">
                          Wedding Date
                        </label>
                        <input
                          type="date"
                          name="weddingDate"
                          value={form.weddingDate}
                          onChange={handleChange}
                          className={inputClass("weddingDate")}
                        />
                      </div>

                      <div>
                        <label className="text-[10px] uppercase tracking-[0.2em] text-[#6B6760] font-sans block mb-1">
                          Wedding Location
                        </label>
                        <input
                          type="text"
                          name="location"
                          value={form.location}
                          onChange={handleChange}
                          placeholder="e.g. Udaipur, Ahmedabad, Goa"
                          className={inputClass("location")}
                        />
                      </div>

                      <div>
                        <label className="text-[10px] uppercase tracking-[0.2em] text-[#6B6760] font-sans block mb-1">
                          Type of Event *
                        </label>
                        <select
                          name="eventType"
                          value={form.eventType}
                          onChange={handleChange}
                          className={inputClass("eventType")}
                        >
                          <option value="">Select Event Type</option>
                          {EVENT_TYPES.map((t) => (
                            <option key={t} value={t}>
                              {t}
                            </option>
                          ))}
                        </select>
                        {errors.eventType && (
                          <p className="text-xs text-red-500 mt-1 font-sans">{errors.eventType}</p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label className="text-[10px] uppercase tracking-[0.2em] text-[#6B6760] font-sans block mb-1">
                        Estimated Budget (Optional)
                      </label>
                      <select
                        name="budget"
                        value={form.budget}
                        onChange={handleChange}
                        className={inputClass("budget")}
                      >
                        <option value="">Select Approximate Range</option>
                        {BUDGET_RANGES.map((b) => (
                          <option key={b} value={b}>
                            {b}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="text-[10px] uppercase tracking-[0.2em] text-[#6B6760] font-sans block mb-1">
                        Tell Us About Your Love Story & Vision *
                      </label>
                      <textarea
                        name="message"
                        rows={4}
                        value={form.message}
                        onChange={handleChange}
                        placeholder="Share the vibe of your celebration, your venues, ceremonies, or anything close to your heart..."
                        className={inputClass("message")}
                      />
                      {errors.message && (
                        <p className="text-xs text-red-500 mt-1 font-sans">{errors.message}</p>
                      )}
                    </div>

                    {formState === "error" && (
                      <div className="flex items-center gap-2 text-red-500 text-xs">
                        <AlertCircle size={16} />
                        Something went wrong. Please reach out via email or phone directly.
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={formState === "submitting"}
                      className="btn-gold w-full py-4 text-xs tracking-[0.25em]"
                    >
                      {formState === "submitting" ? (
                        <span>Sending Details...</span>
                      ) : (
                        <span className="flex items-center justify-center gap-2">
                          Let&apos;s Talk About Your Day
                          <ArrowRight size={14} />
                        </span>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </LenisProvider>
  );
}
