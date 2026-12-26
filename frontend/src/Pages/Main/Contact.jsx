import React, { useState } from "react";
import { Mail, Phone, MapPin, Send, ArrowRight, Globe, Clock, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const contactMethods = [
  {
    icon: Mail,
    title: "Email Us",
    description: "Our support team responds within 24 hours.",
    items: ["support@tripnest.com", "bookings@tripnest.com"],
    action: { text: "Send an email", link: "mailto:support@tripnest.com" },
  },
  {
    icon: Phone,
    title: "Call Us",
    description: "Mon–Fri from 9:00 AM to 6:00 PM.",
    items: ["+1 (555) 123-4567", "+1 (555) 987-6543"],
    action: { text: "Call now", link: "tel:+15551234567" },
  },
  {
    icon: MapPin,
    title: "Visit Us",
    description: "Drop by our global headquarters.",
    items: ["123 Travel Lane,", "Adventure City, CA 94103, USA"],
    action: { text: "View locations", link: "#find-us" },
  },
];

const faqs = [
  {
    question: "How can I modify my booking?",
    answer:
      "Log in to your TripNest dashboard to view upcoming flights, hotels, or cabs, or contact our support team for immediate changes.",
  },
  {
    question: "What is your cancellation policy?",
    answer:
      "Standard bookings qualify for a full refund if cancelled at least 48 hours before departure or check-in. Partner-specific rules are shown during checkout.",
  },
  {
    question: "How do I become a TripNest partner?",
    answer:
      "Use our unified partner portal to register as a Hotel Owner, Airline Partner, or Cab Driver and verify your account via email OTP.",
  },
];

const offices = [
  { city: "New York", address: "555 Madison Ave, New York, NY 10022" },
  { city: "London", address: "123 Oxford Street, London, UK W1D 2HG" },
  { city: "Tokyo", address: "1-1-2 Shibuya, Tokyo, Japan 150-0002" },
  { city: "Sydney", address: "42 Circular Quay, Sydney, NSW 2000" },
];

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setShowSuccess(true);
      setFormData({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setShowSuccess(false), 4000);
    }, 1000);
  };

  return (
    <div className="tn-page">
      {/* Hero */}
      <section className="relative overflow-hidden py-24 sm:py-28 px-4 sm:px-6 lg:px-8 bg-slate-900 text-white">
        <img
          src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=2021&auto=format&fit=crop"
          alt="Contact TripNest"
          className="absolute inset-0 w-full h-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/75 via-slate-950/60 to-slate-950/90" />
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-xs font-semibold uppercase tracking-wider text-rose-200 mb-5">
            Support &amp; Inquiries
          </span>
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl sm:text-6xl font-extrabold tracking-tight"
          >
            Get in Touch
          </motion.h1>
          <p className="mt-4 text-base sm:text-xl text-slate-200 max-w-2xl mx-auto">
            Questions about a booking, partnership, or your account? Our team is ready to help.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href="#contact-form" className="tn-btn-primary px-6 py-3">
              <span>Send a Message</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#find-us"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm bg-white/10 hover:bg-white/20 border border-white/20 text-white backdrop-blur-md transition-all"
            >
              <MapPin className="w-4 h-4" />
              <span>Find Our Offices</span>
            </a>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-20">
        {/* Contact Cards */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 -mt-24 relative z-20">
          {contactMethods.map((method) => {
            const Icon = method.icon;
            return (
              <div key={method.title} className="tn-card p-7 flex flex-col">
                <div className="w-12 h-12 rounded-xl bg-rose-50 dark:bg-rose-500/15 text-rose-600 dark:text-rose-400 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">
                  {method.title}
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 mb-3">
                  {method.description}
                </p>
                <div className="space-y-1 text-sm font-medium text-slate-800 dark:text-slate-200 flex-1">
                  {method.items.map((item) => (
                    <p key={item}>{item}</p>
                  ))}
                </div>
                <a
                  href={method.action.link}
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-rose-600 dark:text-rose-400 hover:underline"
                >
                  {method.action.text}
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            );
          })}
        </section>

        {/* Form + FAQ */}
        <section id="contact-form" className="grid grid-cols-1 lg:grid-cols-12 gap-8 scroll-mt-24">
          <div className="lg:col-span-7 tn-card p-6 sm:p-8">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mb-2">
              Send Us a Message
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-6">
              Fill out the form below and we’ll reply as soon as possible.
            </p>

            {showSuccess ? (
              <div className="rounded-2xl bg-emerald-50 dark:bg-emerald-500/15 border border-emerald-200 dark:border-emerald-500/30 p-8 text-center">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 dark:text-emerald-400 mx-auto mb-3" />
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  Message Sent Successfully!
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                  Thank you for reaching out. Our team will get back to you shortly.
                </p>
              </div>
            ) : (
              <form className="space-y-5" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="tn-label">
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      className="tn-input"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="tn-label">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      className="tn-input"
                      required
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="subject" className="tn-label">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="How can we help you?"
                    className="tn-input"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="message" className="tn-label">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your travel plans or question..."
                    className="tn-input resize-none"
                    required
                  />
                </div>
                <button type="submit" disabled={isSubmitting} className="tn-btn-primary w-full py-3">
                  <Send className="w-4 h-4" />
                  <span>{isSubmitting ? "Sending..." : "Send Message"}</span>
                </button>
              </form>
            )}
          </div>

          <div className="lg:col-span-5 space-y-5">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              Frequently Asked
            </h2>
            <div className="space-y-4">
              {faqs.map((faq) => (
                <div key={faq.question} className="tn-card p-5">
                  <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1.5">
                    {faq.question}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Global Offices */}
        <section id="find-us" className="scroll-mt-24 space-y-6">
          <div className="text-center">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              Global Offices
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-400">
              Visit our regional hubs or connect with us online from anywhere.
            </p>
          </div>

          <div className="relative h-80 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-lg">
            <img
              src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=1974&auto=format&fit=crop"
              alt="World map"
              className="w-full h-full object-cover opacity-70"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/40 to-transparent flex items-center justify-center p-4">
              <div className="bg-white/95 dark:bg-[#111827]/95 backdrop-blur-md border border-slate-200 dark:border-slate-700 rounded-2xl p-6 max-w-md w-full shadow-2xl">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">
                  TripNest Headquarters
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
                  123 Travel Lane, Adventure City, CA 94103, USA
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-slate-700 dark:text-slate-300">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-rose-500" />
                    Mon–Fri: 9AM–6PM
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-rose-500" />
                    +1 (555) 123-4567
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-rose-500" />
                    info@tripnest.com
                  </div>
                  <div className="flex items-center gap-2">
                    <Globe className="w-4 h-4 text-rose-500" />
                    www.tripnest.com
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {offices.map((office) => (
              <div key={office.city} className="tn-card p-5">
                <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1">
                  {office.city}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">{office.address}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Banner */}
        <section className="rounded-3xl bg-gradient-to-r from-rose-600 to-rose-700 text-white p-10 text-center shadow-xl">
          <h2 className="text-2xl sm:text-4xl font-extrabold mb-3">
            Ready to start your next journey?
          </h2>
          <p className="text-rose-100 max-w-2xl mx-auto mb-7 text-sm sm:text-base">
            Explore curated hotels, flights, and cabs across hundreds of destinations.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              to="/booking/hotel"
              className="px-6 py-3 rounded-xl bg-white text-rose-600 font-semibold text-sm hover:bg-rose-50 transition-colors"
            >
              Explore Hotels
            </Link>
            <Link
              to="/booking/flight"
              className="px-6 py-3 rounded-xl bg-white/15 border border-white/30 text-white font-semibold text-sm hover:bg-white/25 transition-colors"
            >
              Search Flights
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Contact;
