"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";

/* ─── Animation helpers ─── */
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: "easeOut" as const },
  }),
};

const stagger = {
  visible: { transition: { staggerChildren: 0.12 } },
};

/* ─── Data ─── */
const services = [
  {
    title: "Bookkeeping & Accounts",
    desc: "Accurate, timely bookkeeping that keeps your financials clean and audit-ready — from daily transactions to monthly reconciliations.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
      </svg>
    ),
  },
  {
    title: "VAT Returns & Compliance",
    desc: "FTA-compliant VAT registration, quarterly returns, and audit support. Stay on the right side of UAE tax law — without the headache.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15a2.25 2.25 0 012.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25zM6.75 12h.008v.008H6.75V12zm0 3h.008v.008H6.75V15zm0 3h.008v.008H6.75V18z" />
      </svg>
    ),
  },
  {
    title: "Business Setup in UAE",
    desc: "End-to-end company formation — mainland, freezone, or offshore. Trade license, visa processing, and corporate bank account opening.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008z" />
      </svg>
    ),
  },
  {
    title: "Financial Consulting",
    desc: "CFO-level insights without the full-time cost. Cash flow management, budgeting, forecasting, and strategic financial planning.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
      </svg>
    ),
  },
];

const trustPoints = [
  { number: "UAE-Licensed", label: "Accountants", desc: "Certified professionals registered with the relevant UAE authorities." },
  { number: "VAT & Corporate", label: "Tax Experts", desc: "Deep expertise in FTA regulations, VAT, and the new corporate tax regime." },
  { number: "100+", label: "Businesses Served", desc: "Trusted by startups, SMEs, and established companies across Dubai." },
];

const industries = [
  { name: "Real Estate", icon: "🏢" },
  { name: "Hospitality", icon: "🏨" },
  { name: "Retail", icon: "🛍️" },
  { name: "Freezone Companies", icon: "🏗️" },
  { name: "Startups", icon: "🚀" },
];

/* ─── Components ─── */
function Navbar() {
  const [open, setOpen] = useState(false);
  const links = [
    { href: "#services", label: "Services" },
    { href: "#why-us", label: "Why Us" },
    { href: "#industries", label: "Industries" },
    { href: "#contact", label: "Contact" },
  ];
  return (
    <nav className="fixed top-0 w-full z-50 bg-[#0F1117]/90 backdrop-blur-md border-b border-[#1E2230]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16 md:h-20">
        <a href="#" className="flex items-center gap-2.5">
          <div className="w-9 h-9 bg-[#2A6B7C] rounded-lg flex items-center justify-center text-white font-bold text-lg">
            A
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-white font-bold text-lg tracking-tight">Aurum Advisory</span>
            <span className="text-[#5A6378] text-[10px] tracking-widest uppercase">Accounting & Consulting</span>
          </div>
        </a>
        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-[#8B95A8] hover:text-[#2A6B7C] transition-colors"
            >
              {l.label}
            </a>
          ))}
          <a
            href="https://wa.me/971585324519?text=Hi%2C%20I%27d%20like%20to%20book%20a%20free%20consultation"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#2A6B7C] text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-[#358A9E] transition-colors"
          >
            Book a Free Consultation
          </a>
        </div>
        <button
          className="md:hidden text-[#8B95A8]"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {open ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>
      {open && (
        <div className="md:hidden bg-[#161922] border-t border-[#1E2230] px-4 py-4 space-y-3">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block text-[#C0C8D8] hover:text-[#2A6B7C] transition-colors"
            >
              {l.label}
            </a>
          ))}
          <a
            href="https://wa.me/971585324519?text=Hi%2C%20I%27d%20like%20to%20book%20a%20free%20consultation"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="block bg-[#2A6B7C] text-white px-5 py-2.5 rounded-lg text-sm font-semibold text-center"
          >
            Book a Free Consultation
          </a>
        </div>
      )}
    </nav>
  );
}

function Hero() {
  return (
    <section className="relative min-h-screen flex items-center">
      <Image
        src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&q=80"
        alt="Dubai business district skyline"
        fill
        className="object-cover"
        priority
      />
      <div className="hero-gradient absolute inset-0" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={stagger}
          className="max-w-3xl"
        >
          <motion.div variants={fadeUp} custom={0} className="mb-5">
            <span className="text-[#2A6B7C] text-sm font-semibold tracking-[0.2em] uppercase">
              Accounting & Business Consulting · Dubai
            </span>
          </motion.div>
          <motion.h1
            variants={fadeUp}
            custom={1}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] mb-6 tracking-tight"
          >
            Numbers you can trust.{" "}
            <span className="text-[#2A6B7C]">Growth you can count on.</span>
          </motion.h1>
          <motion.p
            variants={fadeUp}
            custom={2}
            className="text-lg sm:text-xl text-[#8B95A8] mb-10 max-w-xl leading-relaxed"
          >
            From bookkeeping to VAT compliance, business setup to financial
            strategy — we handle the numbers so you can focus on building.
          </motion.p>
          <motion.div variants={fadeUp} custom={3} className="flex flex-col sm:flex-row gap-4">
            <a
              href="https://wa.me/971585324519?text=Hi%2C%20I%27d%20like%20to%20book%20a%20free%20consultation"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#2A6B7C] text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-[#358A9E] transition-all hover:shadow-lg hover:shadow-[#2A6B7C]/20 text-center"
            >
              Book a Free Consultation
            </a>
            <a
              href="#services"
              className="border border-[#2A6B7C]/40 text-[#2A6B7C] px-8 py-4 rounded-lg text-lg font-semibold hover:bg-[#2A6B7C]/10 transition-all text-center"
            >
              Our Services
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={stagger}
          className="text-center mb-16"
        >
          <motion.span
            variants={fadeUp}
            custom={0}
            className="text-[#2A6B7C] text-sm font-semibold tracking-[0.2em] uppercase"
          >
            What We Do
          </motion.span>
          <motion.h2
            variants={fadeUp}
            custom={1}
            className="text-3xl sm:text-4xl md:text-5xl font-bold mt-4 tracking-tight"
          >
            Accounting Services That Scale With You
          </motion.h2>
          <motion.p
            variants={fadeUp}
            custom={2}
            className="text-[#8B95A8] mt-4 max-w-2xl mx-auto"
          >
            Whether you&apos;re a startup filing your first VAT return or an established business
            needing CFO-level support — we&apos;ve got you covered.
          </motion.p>
        </motion.div>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={stagger}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              variants={fadeUp}
              custom={i}
              className="bg-[#161922] border border-[#1E2230] rounded-xl p-8 hover:border-[#2A6B7C]/40 transition-all group"
            >
              <div className="text-[#2A6B7C] mb-5 group-hover:text-[#358A9E] transition-colors">
                {s.icon}
              </div>
              <h3 className="text-xl font-bold mb-3 group-hover:text-[#2A6B7C] transition-colors">
                {s.title}
              </h3>
              <p className="text-[#8B95A8] text-sm leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function WhyUs() {
  return (
    <section id="why-us" className="py-24 sm:py-32 bg-[#161922]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={stagger}
          className="text-center mb-16"
        >
          <motion.span
            variants={fadeUp}
            custom={0}
            className="text-[#2A6B7C] text-sm font-semibold tracking-[0.2em] uppercase"
          >
            Why Choose Us
          </motion.span>
          <motion.h2
            variants={fadeUp}
            custom={1}
            className="text-3xl sm:text-4xl md:text-5xl font-bold mt-4 tracking-tight"
          >
            Built on Trust, Driven by Expertise
          </motion.h2>
        </motion.div>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={stagger}
          className="grid md:grid-cols-3 gap-8"
        >
          {trustPoints.map((t, i) => (
            <motion.div
              key={t.label}
              variants={fadeUp}
              custom={i}
              className="text-center p-8 border border-[#1E2230] rounded-xl hover:border-[#2A6B7C]/30 transition-all"
            >
              <div className="text-[#2A6B7C] text-4xl sm:text-5xl font-bold mb-2">{t.number}</div>
              <div className="text-white text-xl font-semibold mb-3">{t.label}</div>
              <p className="text-[#8B95A8] text-sm leading-relaxed">{t.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function Industries() {
  return (
    <section id="industries" className="py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={stagger}
          className="text-center mb-16"
        >
          <motion.span
            variants={fadeUp}
            custom={0}
            className="text-[#2A6B7C] text-sm font-semibold tracking-[0.2em] uppercase"
          >
            Industries We Serve
          </motion.span>
          <motion.h2
            variants={fadeUp}
            custom={1}
            className="text-3xl sm:text-4xl md:text-5xl font-bold mt-4 tracking-tight"
          >
            Sector-Specific Financial Expertise
          </motion.h2>
        </motion.div>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={stagger}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4"
        >
          {industries.map((ind, i) => (
            <motion.div
              key={ind.name}
              variants={fadeUp}
              custom={i}
              className="bg-[#161922] border border-[#1E2230] rounded-xl p-6 text-center hover:border-[#2A6B7C]/40 transition-all group"
            >
              <div className="text-3xl mb-3">{ind.icon}</div>
              <p className="text-sm font-semibold text-[#C0C8D8] group-hover:text-[#2A6B7C] transition-colors">
                {ind.name}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="py-24 sm:py-32 bg-[#161922]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={stagger}
          className="text-center mb-16"
        >
          <motion.span
            variants={fadeUp}
            custom={0}
            className="text-[#2A6B7C] text-sm font-semibold tracking-[0.2em] uppercase"
          >
            Get Started
          </motion.span>
          <motion.h2
            variants={fadeUp}
            custom={1}
            className="text-3xl sm:text-4xl md:text-5xl font-bold mt-4 tracking-tight"
          >
            Get Your Free Financial Health Check
          </motion.h2>
          <motion.p
            variants={fadeUp}
            custom={2}
            className="text-[#8B95A8] mt-4 max-w-xl mx-auto"
          >
            Tell us about your business and we&apos;ll give you an honest assessment —
            no strings, no jargon, just clarity.
          </motion.p>
        </motion.div>
        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Form */}
          <motion.form
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            action="https://formspree.io/f/xwkgngrb"
            method="POST"
            className="space-y-5"
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm text-[#8B95A8] mb-2">Name</label>
                <input
                  type="text"
                  name="name"
                  required
                  className="w-full bg-[#0F1117] border border-[#1E2230] rounded-lg px-4 py-3 text-white focus:border-[#2A6B7C] focus:outline-none transition-colors placeholder-[#3A4258]"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="block text-sm text-[#8B95A8] mb-2">Phone</label>
                <input
                  type="tel"
                  name="phone"
                  className="w-full bg-[#0F1117] border border-[#1E2230] rounded-lg px-4 py-3 text-white focus:border-[#2A6B7C] focus:outline-none transition-colors placeholder-[#3A4258]"
                  placeholder="+971 XX XXX XXXX"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm text-[#8B95A8] mb-2">Email</label>
              <input
                type="email"
                name="email"
                required
                className="w-full bg-[#0F1117] border border-[#1E2230] rounded-lg px-4 py-3 text-white focus:border-[#2A6B7C] focus:outline-none transition-colors placeholder-[#3A4258]"
                placeholder="you@company.com"
              />
            </div>
            <div>
              <label className="block text-sm text-[#8B95A8] mb-2">
                What do you need help with?
              </label>
              <textarea
                name="message"
                rows={4}
                required
                className="w-full bg-[#0F1117] border border-[#1E2230] rounded-lg px-4 py-3 text-white focus:border-[#2A6B7C] focus:outline-none transition-colors resize-none placeholder-[#3A4258]"
                placeholder="Tell us about your business and accounting needs..."
              />
            </div>
            <button
              type="submit"
              className="bg-[#2A6B7C] text-white px-8 py-3.5 rounded-lg font-semibold hover:bg-[#358A9E] transition-all w-full sm:w-auto"
            >
              Send Message
            </button>
          </motion.form>
          {/* Map + Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="rounded-xl overflow-hidden border border-[#1E2230] h-56">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3610.178507038092!2d55.2796!3d25.2131!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f428dbdf483cf%3A0x3079a0e29a0e0c22!2sDIFC!5e0!3m2!1sen!2sae!4v1700000000000!5m2!1sen!2sae"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Aurum Advisory - DIFC Dubai"
              />
            </div>
            <div className="space-y-4 text-[#8B95A8]">
              <div className="flex items-start gap-3">
                <svg className="w-5 h-5 text-[#2A6B7C] mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <div>
                  <p className="text-white font-semibold">Office</p>
                  <p>DIFC, Dubai, UAE</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <svg className="w-5 h-5 text-[#2A6B7C] mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <div>
                  <p className="text-white font-semibold">Email</p>
                  <p>hello@webvanguard.co</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <svg className="w-5 h-5 text-[#2A6B7C] mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                <div>
                  <p className="text-white font-semibold">WhatsApp</p>
                  <a
                    href="https://wa.me/971585324519"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#2A6B7C] transition-colors"
                  >
                    +971 58 532 4519
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-[#1E2230] py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-[#2A6B7C] rounded-lg flex items-center justify-center text-white font-bold text-base">
              A
            </div>
            <span className="text-white font-bold tracking-tight">Aurum Advisory</span>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-4 text-sm text-[#5A6378]">
            <span>DIFC, Dubai</span>
            <span className="hidden sm:inline">·</span>
            <a href="https://wa.me/971585324519" target="_blank" rel="noopener noreferrer" className="hover:text-[#2A6B7C] transition-colors">+971 58 532 4519</a>
            <span className="hidden sm:inline">·</span>
            <a href="mailto:hello@webvanguard.co" className="hover:text-[#2A6B7C] transition-colors">hello@webvanguard.co</a>
          </div>
        </div>
        <div className="mt-6 pt-6 border-t border-[#1E2230] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[#3A4258] text-xs">
            © {new Date().getFullYear()} Aurum Advisory. All rights reserved.
          </p>
          <p className="text-[#3A4258] text-xs">
            This is a demo website created for illustration purposes.
          </p>
        </div>
      </div>
    </footer>
  );
}

function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/971585324519"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] w-14 h-14 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl hover:scale-110 transition-all"
      aria-label="Contact us on WhatsApp"
    >
      <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
    </a>
  );
}

/* ─── Main Page ─── */
export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Services />
      <WhyUs />
      <Industries />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </>
  );
}
