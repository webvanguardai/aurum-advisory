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
    title: "Wealth Planning",
    desc: "Comprehensive strategies tailored to your life goals — from succession planning to philanthropic structuring.",
    icon: "📊",
  },
  {
    title: "Portfolio Management",
    desc: "Actively managed, diversified portfolios across global markets with institutional-grade due diligence.",
    icon: "📈",
  },
  {
    title: "Family Office",
    desc: "End-to-end family office services — governance, education, multi-generational wealth preservation.",
    icon: "🏛️",
  },
  {
    title: "Tax Efficiency",
    desc: "Cross-border structuring and optimization strategies designed for UAE and international compliance.",
    icon: "🔐",
  },
];

const awards = [
  {
    name: "B Corp Certified",
    desc: "Meeting the highest standards of social and environmental performance, accountability, and transparency.",
  },
  {
    name: "CISI Chartered Firm",
    desc: "Recognised by the Chartered Institute for Securities & Investment for professional excellence and ethical standards.",
  },
  {
    name: "DFSA Regulated",
    desc: "Authorised and regulated by the Dubai Financial Services Authority within the DIFC — the gold standard for financial regulation in the region.",
  },
  {
    name: "WealthBriefing Award Winner",
    desc: "Recognised for outstanding contribution to wealth management in the GCC region.",
  },
];

const team = [
  {
    name: "Alexander Reid",
    role: "Managing Director & Chief Investment Officer",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
    bio: "20+ years in global wealth management. Previously at UBS and Credit Suisse.",
  },
  {
    name: "Sophia Al-Rashid",
    role: "Head of Family Office Services",
    img: "https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?w=400&q=80",
    bio: "Specialist in multi-generational wealth transfer and family governance.",
  },
  {
    name: "James Chen",
    role: "Senior Portfolio Manager",
    img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80",
    bio: "CFA Charterholder with deep expertise in alternative investments and emerging markets.",
  },
  {
    name: "Amira Hassan",
    role: "Director of Client Relations",
    img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80",
    bio: "Dedicated to building lasting relationships and delivering exceptional client experiences.",
  },
];

const testimonials = [
  {
    quote:
      "Aurum understood our family's complexity from day one. They don't just manage money — they manage peace of mind.",
    author: "Khalid A.",
    role: "Business Owner & Family Office Client",
  },
  {
    quote:
      "The team's cross-border expertise saved us significantly on restructuring. Professional, discreet, and genuinely invested in our success.",
    author: "Sarah M.",
    role: "HNWI, Portfolio Management Client",
  },
  {
    quote:
      "After years with larger institutions, moving to Aurum was transformative. Personal attention that actually feels personal.",
    author: "David R.",
    role: "Entrepreneur & Wealth Planning Client",
  },
];

const calendarSlots = [
  { day: "Mon", date: "14", times: ["10:00", "14:00", "16:30"] },
  { day: "Tue", date: "15", times: ["09:00", "11:30", "15:00"] },
  { day: "Wed", date: "16", times: ["10:00", "13:00", "16:00"] },
  { day: "Thu", date: "17", times: ["09:30", "14:30"] },
  { day: "Fri", date: "18", times: ["10:00", "12:00"] },
];

/* ─── Components ─── */
function Navbar() {
  const [open, setOpen] = useState(false);
  const links = [
    { href: "#services", label: "Services" },
    { href: "#why-us", label: "Why Us" },
    { href: "#team", label: "Team" },
    { href: "#testimonials", label: "Testimonials" },
    { href: "#contact", label: "Contact" },
  ];
  return (
    <nav className="fixed top-0 w-full z-50 bg-[#0a0a0f]/90 backdrop-blur-md border-b border-dark-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16 md:h-20">
        <a href="#" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gold rounded flex items-center justify-center text-[#0a0a0f] font-bold text-lg font-serif">
            A
          </div>
          <span className="font-serif text-xl tracking-wide">
            <span className="text-gold">Aurum</span> Advisory
          </span>
        </a>
        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-gray-400 hover:text-gold transition-colors"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#book"
            className="bg-gold text-[#0a0a0f] px-5 py-2 rounded text-sm font-semibold hover:bg-gold-light transition-colors"
          >
            Schedule a Consultation
          </a>
        </div>
        <button
          className="md:hidden text-gray-400"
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
        <div className="md:hidden bg-dark-card border-t border-dark-border px-4 py-4 space-y-3">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block text-gray-300 hover:text-gold transition-colors"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#book"
            onClick={() => setOpen(false)}
            className="block bg-gold text-[#0a0a0f] px-5 py-2 rounded text-sm font-semibold text-center"
          >
            Schedule a Consultation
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
        src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1920&q=80"
        alt="Dubai skyline at sunset"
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
          <motion.div variants={fadeUp} custom={0} className="mb-4">
            <span className="text-gold text-sm font-semibold tracking-[0.2em] uppercase">
              DFSA Regulated · DIFC Dubai
            </span>
          </motion.div>
          <motion.h1
            variants={fadeUp}
            custom={1}
            className="font-serif text-4xl sm:text-5xl md:text-7xl leading-tight mb-6 text-balance"
          >
            Your wealth.{" "}
            <span className="text-gold">Guided with purpose.</span>
          </motion.h1>
          <motion.p
            variants={fadeUp}
            custom={2}
            className="text-lg sm:text-xl text-gray-300 mb-10 max-w-xl"
          >
            Boutique wealth management and family office services for
            high-net-worth individuals who expect more than the ordinary.
          </motion.p>
          <motion.div variants={fadeUp} custom={3} className="flex flex-col sm:flex-row gap-4">
            <a
              href="#book"
              className="bg-gold text-[#0a0a0f] px-8 py-4 rounded text-lg font-semibold hover:bg-gold-light transition-all hover:shadow-lg hover:shadow-gold/20 text-center"
            >
              Schedule a Consultation
            </a>
            <a
              href="#services"
              className="border border-gold/40 text-gold px-8 py-4 rounded text-lg font-semibold hover:bg-gold/10 transition-all text-center"
            >
              Our Services
            </a>
          </motion.div>
        </motion.div>
      </div>
      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <div className="w-6 h-10 border-2 border-gold/40 rounded-full flex justify-center pt-2">
          <div className="w-1.5 h-1.5 bg-gold rounded-full" />
        </div>
      </motion.div>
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
            className="text-gold text-sm font-semibold tracking-[0.2em] uppercase"
          >
            What We Do
          </motion.span>
          <motion.h2
            variants={fadeUp}
            custom={1}
            className="font-serif text-3xl sm:text-4xl md:text-5xl mt-4"
          >
            Comprehensive Wealth Solutions
          </motion.h2>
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
              className="bg-dark-card border border-dark-border rounded-xl p-8 hover:border-gold/30 transition-all group"
            >
              <div className="text-4xl mb-4">{s.icon}</div>
              <h3 className="font-serif text-xl mb-3 group-hover:text-gold transition-colors">
                {s.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function WhyUs() {
  return (
    <section id="why-us" className="py-24 sm:py-32 bg-dark-card">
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
            className="text-gold text-sm font-semibold tracking-[0.2em] uppercase"
          >
            Why Choose Us
          </motion.span>
          <motion.h2
            variants={fadeUp}
            custom={1}
            className="font-serif text-3xl sm:text-4xl md:text-5xl mt-4"
          >
            Trusted. Certified. Award-Winning.
          </motion.h2>
          <motion.p
            variants={fadeUp}
            custom={2}
            className="text-gray-400 mt-4 max-w-2xl mx-auto"
          >
            Our credentials aren&apos;t just logos — they represent a deep commitment
            to ethical practice, regulatory excellence, and client-first values.
          </motion.p>
        </motion.div>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={stagger}
          className="grid md:grid-cols-2 gap-6"
        >
          {awards.map((a, i) => (
            <motion.div
              key={a.name}
              variants={fadeUp}
              custom={i}
              className="border border-dark-border rounded-xl p-8 hover:border-gold/30 transition-all"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gold/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-serif text-xl mb-2 text-gold">{a.name}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{a.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function Team() {
  return (
    <section id="team" className="py-24 sm:py-32">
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
            className="text-gold text-sm font-semibold tracking-[0.2em] uppercase"
          >
            Our People
          </motion.span>
          <motion.h2
            variants={fadeUp}
            custom={1}
            className="font-serif text-3xl sm:text-4xl md:text-5xl mt-4"
          >
            Meet Your Advisors
          </motion.h2>
        </motion.div>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={stagger}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {team.map((t, i) => (
            <motion.div
              key={t.name}
              variants={fadeUp}
              custom={i}
              className="text-center group"
            >
              <div className="relative w-48 h-48 mx-auto mb-6 rounded-full overflow-hidden border-2 border-dark-border group-hover:border-gold/50 transition-all">
                <Image
                  src={t.img}
                  alt={t.name}
                  fill
                  className="object-cover"
                />
              </div>
              <h3 className="font-serif text-lg">{t.name}</h3>
              <p className="text-gold text-sm mt-1">{t.role}</p>
              <p className="text-gray-400 text-sm mt-2">{t.bio}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section id="testimonials" className="py-24 sm:py-32 bg-dark-card">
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
            className="text-gold text-sm font-semibold tracking-[0.2em] uppercase"
          >
            Client Voices
          </motion.span>
          <motion.h2
            variants={fadeUp}
            custom={1}
            className="font-serif text-3xl sm:text-4xl md:text-5xl mt-4"
          >
            What Our Clients Say
          </motion.h2>
        </motion.div>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={stagger}
          className="grid md:grid-cols-3 gap-8"
        >
          {testimonials.map((t, i) => (
            <motion.div
              key={t.author}
              variants={fadeUp}
              custom={i}
              className="border border-dark-border rounded-xl p-8 relative"
            >
              <div className="text-gold text-5xl font-serif absolute -top-2 left-6">&ldquo;</div>
              <p className="text-gray-300 italic mt-4 mb-6 leading-relaxed">
                {t.quote}
              </p>
              <div>
                <p className="font-semibold">{t.author}</p>
                <p className="text-gray-500 text-sm">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function BookingCTA() {
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  return (
    <section id="book" className="py-24 sm:py-32 relative overflow-hidden">
      <Image
        src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&q=80"
        alt="Modern office"
        fill
        className="object-cover"
      />
      <div className="hero-gradient absolute inset-0" />
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={stagger}
          className="text-center mb-12"
        >
          <motion.span
            variants={fadeUp}
            custom={0}
            className="text-gold text-sm font-semibold tracking-[0.2em] uppercase"
          >
            Get Started
          </motion.span>
          <motion.h2
            variants={fadeUp}
            custom={1}
            className="font-serif text-3xl sm:text-4xl md:text-5xl mt-4"
          >
            Book a 30-Minute Discovery Call
          </motion.h2>
          <motion.p
            variants={fadeUp}
            custom={2}
            className="text-gray-300 mt-4 max-w-xl mx-auto"
          >
            No obligation. No sales pitch. Just a confidential conversation
            about your goals and how we might help.
          </motion.p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-dark-card/90 backdrop-blur-md border border-dark-border rounded-2xl p-8 max-w-2xl mx-auto"
        >
          <p className="text-sm text-gray-400 mb-4">April 2026 — Available slots (GST)</p>
          <div className="grid grid-cols-5 gap-3 mb-6">
            {calendarSlots.map((day) => (
              <div key={day.date} className="text-center">
                <p className="text-xs text-gray-500 mb-1">{day.day}</p>
                <p className="text-sm font-semibold mb-2">{day.date}</p>
                <div className="space-y-2">
                  {day.times.map((time) => {
                    const key = `${day.date}-${time}`;
                    return (
                      <button
                        key={key}
                        onClick={() => setSelectedSlot(key)}
                        className={`w-full text-xs py-1.5 rounded border transition-all ${
                          selectedSlot === key
                            ? "bg-gold text-[#0a0a0f] border-gold font-semibold"
                            : "border-dark-border text-gray-400 hover:border-gold/40 hover:text-gold"
                        }`}
                      >
                        {time}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
          {selectedSlot && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className="text-center"
            >
              <button className="bg-gold text-[#0a0a0f] px-8 py-3 rounded font-semibold hover:bg-gold-light transition-all w-full sm:w-auto">
                Confirm Discovery Call
              </button>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="py-24 sm:py-32">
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
            className="text-gold text-sm font-semibold tracking-[0.2em] uppercase"
          >
            Get In Touch
          </motion.span>
          <motion.h2
            variants={fadeUp}
            custom={1}
            className="font-serif text-3xl sm:text-4xl md:text-5xl mt-4"
          >
            Contact Us
          </motion.h2>
        </motion.div>
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Form */}
          <motion.form
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            action="https://formspree.io/f/xpwzgkqb"
            method="POST"
            className="space-y-6"
          >
            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm text-gray-400 mb-2">
                  First Name
                </label>
                <input
                  type="text"
                  name="firstName"
                  required
                  className="w-full bg-dark-card border border-dark-border rounded-lg px-4 py-3 text-white focus:border-gold focus:outline-none transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-2">
                  Last Name
                </label>
                <input
                  type="text"
                  name="lastName"
                  required
                  className="w-full bg-dark-card border border-dark-border rounded-lg px-4 py-3 text-white focus:border-gold focus:outline-none transition-colors"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-2">Email</label>
              <input
                type="email"
                name="email"
                required
                className="w-full bg-dark-card border border-dark-border rounded-lg px-4 py-3 text-white focus:border-gold focus:outline-none transition-colors"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-2">Phone</label>
              <input
                type="tel"
                name="phone"
                className="w-full bg-dark-card border border-dark-border rounded-lg px-4 py-3 text-white focus:border-gold focus:outline-none transition-colors"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-2">
                How can we help?
              </label>
              <textarea
                name="message"
                rows={4}
                required
                className="w-full bg-dark-card border border-dark-border rounded-lg px-4 py-3 text-white focus:border-gold focus:outline-none transition-colors resize-none"
              />
            </div>
            <button
              type="submit"
              className="bg-gold text-[#0a0a0f] px-8 py-3 rounded font-semibold hover:bg-gold-light transition-all w-full sm:w-auto"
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
            <div className="rounded-xl overflow-hidden border border-dark-border h-64">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3610.178507038092!2d55.27!3d25.2138!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f428dbdf483cf%3A0x3079a0e29a0e0c22!2sThe%20Gate%20-%20DIFC!5e0!3m2!1sen!2sae!4v1700000000000!5m2!1sen!2sae"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Aurum Advisory - DIFC Location"
              />
            </div>
            <div className="space-y-4 text-gray-400">
              <div className="flex items-start gap-3">
                <svg className="w-5 h-5 text-gold mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <div>
                  <p className="text-white font-semibold">Office</p>
                  <p>Gate Village, Building 3<br />DIFC, Dubai, UAE</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <svg className="w-5 h-5 text-gold mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <div>
                  <p className="text-white font-semibold">Email</p>
                  <p>info@aurumadvisory.ae</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <svg className="w-5 h-5 text-gold mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <div>
                  <p className="text-white font-semibold">Phone</p>
                  <p>+971 58 532 4519</p>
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
    <footer className="bg-dark-card border-t border-dark-border py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gold rounded flex items-center justify-center text-[#0a0a0f] font-bold text-lg font-serif">
              A
            </div>
            <span className="font-serif text-lg">
              <span className="text-gold">Aurum</span> Advisory
            </span>
          </div>
          <p className="text-gray-500 text-sm text-center">
            Aurum Advisory is a fictional brand created for demonstration purposes.
          </p>
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Aurum Advisory. All rights reserved.
          </p>
        </div>
        <div className="mt-8 pt-6 border-t border-dark-border text-center">
          <p className="text-gray-600 text-xs">
            Authorised and regulated by the DFSA. Registered in DIFC. This
            website does not constitute financial advice.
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
      <Team />
      <Testimonials />
      <BookingCTA />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </>
  );
}
