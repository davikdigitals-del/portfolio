"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";
import { Mail, MapPin, Send, ExternalLink } from "lucide-react";

const socialLinks = [
  {
    name: "TikTok",
    url: "https://www.tiktok.com/@ajibolagbengajoseph",
    color: "from-black to-gray-800",
    hoverColor: "hover:from-gray-800 hover:to-black",
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.73a4.85 4.85 0 0 1-1.01-.04z" />
      </svg>
    ),
  },
  {
    name: "YouTube",
    url: "https://www.youtube.com/@AjibolaGbengaJoseph1",
    color: "from-red-600 to-red-700",
    hoverColor: "hover:from-red-700 hover:to-red-800",
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    url: "https://www.instagram.com/gbengajosephajibola?evlk=MXFjNHc4MGM2M3J2aA==",
    color: "from-fuchsia-500 to-pink-500",
    hoverColor: "hover:from-fuchsia-600 hover:to-pink-600",
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4c0 3.2-2.6 5.8-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8C2 4.6 4.6 2 7.8 2zm0 2C5.7 4 4 5.7 4 7.8v8.4c0 2.1 1.7 3.8 3.8 3.8h8.4c2.1 0 3.8-1.7 3.8-3.8V7.8c0-2.1-1.7-3.8-3.8-3.8H7.8zm4.2 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm5.25-3.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5z" />
      </svg>
    ),
  },
  {
    name: "Facebook",
    url: "https://www.facebook.com/share/1GG3VuLrwd/",
    color: "from-blue-600 to-blue-700",
    hoverColor: "hover:from-blue-700 hover:to-blue-800",
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.093 10.125 24v-8.437H7.078v-3.49h3.047V9.41c0-3.026 1.792-4.698 4.533-4.698 1.312 0 2.686.235 2.686.235V7.9h-1.513c-1.491 0-1.956.93-1.956 1.885v2.288h3.328l-.532 3.49h-2.796V24C19.612 23.093 24 18.1 24 12.073z" />
      </svg>
    ),
  },
  {
    name: "Google My Business",
    url: "https://share.google/aXjcfG6DMAOnPqXk4",
    color: "from-blue-500 to-green-500",
    hoverColor: "hover:from-blue-600 hover:to-green-600",
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/gbengajosephajibola/",
    color: "from-blue-600 to-blue-700",
    hoverColor: "hover:from-blue-700 hover:to-blue-800",
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
];

const serviceOptions = [
  "Website Design",
  "Website Development",
  "E-Commerce",
  "Landing Pages",
  "Web Applications",
  "Website Maintenance",
  "Google Ads Management",
];

const goalOptions = [
  "Generate more leads or enquiries",
  "Increase online sales",
  "Get more calls or bookings",
  "Improve website conversions",
  "Reach local customers",
  "Build brand awareness",
];

const googleAdsPackages = [
  { name: "Flight Starter", price: "$199/month", detail: "For small businesses starting with Google Ads." },
  { name: "Business Flight", price: "$399/month", detail: "For growing businesses looking for consistent enquiries." },
  { name: "Business Flight Pro", price: "$699/month", detail: "For established businesses ready to scale campaigns." },
  { name: "Help me choose", price: "", detail: "I would like advice on the best fit for my goals." },
];

export default function Contact() {
  const [formData, setFormData] = useState<{
    name: string;
    email: string;
    services: string[];
    goals: string[];
    googleAdsPackage: string;
    timeline: string;
    message: string;
  }>({
    name: "",
    email: "",
    services: [],
    goals: [],
    googleAdsPackage: "",
    timeline: "Flexible",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("sending");

    try {
      const res = await fetch("https://formsubmit.co/ajax/davikdigitals@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          services: formData.services.join(", ") || "Not selected",
          goals: formData.goals.join(", ") || "Not selected",
          googleAdsPackage: formData.services.includes("Google Ads Management")
            ? formData.googleAdsPackage || "Not selected"
            : "Not applicable",
          timeline: formData.timeline,
          message: formData.message,
          _subject: `New message from ${formData.name} — Portfolio`,
          _captcha: "false",
        }),
      });

      if (res.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", services: [], goals: [], googleAdsPackage: "", timeline: "Flexible", message: "" });
        setTimeout(() => setStatus("idle"), 4000);
      } else {
        setStatus("error");
        setTimeout(() => setStatus("idle"), 4000);
      }
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 4000);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const toggleSelection = (field: "services" | "goals", value: string) => {
    setFormData((current) => {
      const isSelected = current[field].includes(value);
      return {
        ...current,
        [field]: isSelected
          ? current[field].filter((item) => item !== value)
          : [...current[field], value],
        ...(field === "services" && value === "Google Ads Management" && isSelected
          ? { googleAdsPackage: "" }
          : {}),
      };
    });
  };

  return (
    <div className="pt-20">
      {/* Header */}
      <section className="relative py-24 overflow-hidden bg-gradient-to-br from-blue-50 to-cyan-50">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full blur-3xl opacity-20 animate-blob" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full blur-3xl opacity-10 animate-blob" style={{ animationDelay: "2s" }} />
        <div className="container-custom text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-bold gradient-text mb-4">Get in Touch</h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto">
            Have a project in mind? Let's discuss how I can help bring your vision to life.
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-20">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">

            {/* Contact Form */}
            <div className="glass-card">
              <h2 className="text-2xl font-bold mb-6 text-slate-900">Send a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-2">Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-400 focus:border-transparent outline-none transition bg-white/60 backdrop-blur-sm"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-400 focus:border-transparent outline-none transition bg-white/60 backdrop-blur-sm"
                    placeholder="your@email.com"
                  />
                </div>
                <fieldset>
                  <legend className="mb-3 text-sm font-medium text-slate-700">Which services are you interested in? <span className="font-normal text-slate-500">Choose all that apply</span></legend>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {serviceOptions.map((service) => (
                      <label key={service} className="flex cursor-pointer items-start gap-3 rounded-lg border border-slate-200 bg-white/40 px-3 py-3 text-sm text-slate-700 transition hover:border-blue-300 hover:bg-white/70">
                        <input
                          type="checkbox"
                          checked={formData.services.includes(service)}
                          onChange={() => toggleSelection("services", service)}
                          className="mt-0.5 h-4 w-4 shrink-0 accent-blue-600"
                        />
                        <span>{service}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>
                {formData.services.includes("Google Ads Management") && (
                  <fieldset>
                    <legend className="mb-3 text-sm font-medium text-slate-700">Choose a Google Ads package <span className="font-normal text-slate-500">Optional</span></legend>
                    <div className="space-y-2">
                      {googleAdsPackages.map((packageOption) => (
                        <label key={packageOption.name} className="flex cursor-pointer items-start gap-3 rounded-lg border border-slate-200 bg-white/40 px-3 py-3 text-sm text-slate-700 transition hover:border-blue-300 hover:bg-white/70">
                          <input
                            type="radio"
                            name="googleAdsPackage"
                            value={packageOption.name}
                            checked={formData.googleAdsPackage === packageOption.name}
                            onChange={(e) => setFormData({ ...formData, googleAdsPackage: e.target.value })}
                            className="mt-0.5 h-4 w-4 shrink-0 accent-blue-600"
                          />
                          <span>
                            <span className="block font-semibold text-slate-900">
                              {packageOption.name}{packageOption.price ? ` · ${packageOption.price}` : ""}
                            </span>
                            <span className="mt-1 block text-slate-600">{packageOption.detail}</span>
                          </span>
                        </label>
                      ))}
                    </div>
                    <Link href="/services/google-ads/packages" className="mt-3 inline-flex text-sm font-semibold text-blue-700 underline decoration-blue-300 underline-offset-4 hover:text-blue-900">
                      Compare package features and ad budgets
                    </Link>
                  </fieldset>
                )}
                <fieldset>
                  <legend className="mb-3 text-sm font-medium text-slate-700">What would you like to achieve? <span className="font-normal text-slate-500">Choose all that apply</span></legend>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {goalOptions.map((goal) => (
                      <label key={goal} className="flex cursor-pointer items-start gap-3 rounded-lg border border-slate-200 bg-white/40 px-3 py-3 text-sm text-slate-700 transition hover:border-blue-300 hover:bg-white/70">
                        <input
                          type="checkbox"
                          checked={formData.goals.includes(goal)}
                          onChange={() => toggleSelection("goals", goal)}
                          className="mt-0.5 h-4 w-4 shrink-0 accent-blue-600"
                        />
                        <span>{goal}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>
                <div>
                  <label htmlFor="timeline" className="mb-2 block text-sm font-medium text-slate-700">When would you like to get started?</label>
                  <select
                    id="timeline"
                    name="timeline"
                    value={formData.timeline}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-slate-200 bg-white/60 px-4 py-3 outline-none transition focus:border-transparent focus:ring-2 focus:ring-blue-400"
                  >
                    <option>As soon as possible</option>
                    <option>Within a month</option>
                    <option>In 1-3 months</option>
                    <option>Flexible</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-2">Project details</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-400 focus:border-transparent outline-none transition resize-none bg-white/60 backdrop-blur-sm"
                    placeholder="Tell me about your business, what you need, and any important details..."
                  />
                </div>
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold py-3 px-6 rounded-xl flex items-center justify-center gap-2 hover:from-blue-600 hover:to-cyan-600 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl hover:-translate-y-0.5"
                >
                  {status === "sending" ? (
                    <span className="flex items-center gap-2">
                      <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                      </svg>
                      Sending...
                    </span>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      Send Message
                    </>
                  )}
                </button>
                {status === "success" && (
                  <div className="bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-xl text-center font-medium">
                    ✓ Thank you! I'll get back to you soon.
                  </div>
                )}
                {status === "error" && (
                  <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-xl text-center font-medium">
                    ✗ Something went wrong. Please try emailing me directly.
                  </div>
                )}
              </form>
            </div>

            {/* Contact Info + Socials */}
            <div className="space-y-6">

              {/* Direct contact */}
              <div className="glass-card">
                <h2 className="text-2xl font-bold mb-6 text-slate-900">Contact Details</h2>
                <div className="space-y-4">
                  <a href="mailto:gbengajosephajibola@gmail.com" className="flex items-center gap-4 group">
                    <div className="bg-gradient-to-r from-blue-500 to-cyan-500 p-3 rounded-xl shadow-md group-hover:scale-110 transition-transform">
                      <Mail className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 font-medium">Email</p>
                      <p className="text-sm md:text-base text-slate-800 font-semibold group-hover:text-blue-600 transition-colors">
                        gbengajosephajibola@gmail.com
                      </p>
                    </div>
                  </a>
                  <div className="flex items-center gap-4">
                    <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-3 rounded-xl shadow-md">
                      <MapPin className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 font-medium">Location</p>
                      <p className="text-sm md:text-base text-slate-800 font-semibold">Nigeria</p>
                      <p className="text-xs text-slate-500">Available worldwide for remote projects</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Social Media */}
              <div className="glass-card">
                <h2 className="text-xl font-bold mb-5 text-slate-900">Find Me On</h2>
                <div className="grid grid-cols-2 gap-3">
                  {socialLinks.map((social, i) => (
                    <a
                      key={i}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex items-center gap-3 bg-gradient-to-r ${social.color} text-white px-4 py-3 rounded-xl font-semibold text-sm hover:scale-105 hover:shadow-lg transition-all duration-300`}
                    >
                      {social.icon}
                      <span className="truncate">{social.name}</span>
                      <ExternalLink className="w-3 h-3 ml-auto flex-shrink-0 opacity-70" />
                    </a>
                  ))}
                </div>
              </div>

              {/* Quick Info */}
              <div className="glass-card bg-gradient-to-br from-blue-50 to-cyan-50">
                <h3 className="text-lg font-bold mb-3 text-slate-900">Why Work With Me</h3>
                <div className="space-y-2">
                  {[
                    "Free initial consultation",
                    "Fast response (usually within 24 hours)",
                    "Flexible payment options",
                    "Worldwide availability",
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm text-slate-700">
                      <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex-shrink-0" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
