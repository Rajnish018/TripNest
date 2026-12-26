import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Rocket, ShieldCheck, Clock, Globe, Star, Users, ArrowRight } from "lucide-react";

const About = () => {
  const features = [
    {
      icon: Globe,
      title: "Global Reach",
      desc: "Connect effortlessly to curated stays, domestic & international routes, and local rides.",
    },
    {
      icon: Star,
      title: "Top-Tier Options",
      desc: "Handpicked hotels, verified airlines, and rated drivers vetted for quality and comfort.",
    },
    {
      icon: ShieldCheck,
      title: "Trusted Security",
      desc: "OTP verification and encrypted Razorpay checkout protect every booking you make.",
    },
    {
      icon: Clock,
      title: "24/7 Support",
      desc: "Our travel specialists are available around the clock whenever plans shift.",
    },
  ];

  return (
    <div className="tn-page">
      {/* Hero */}
      <section className="relative overflow-hidden py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-slate-900 text-white">
        <img
          src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?q=80&w=2000&auto=format&fit=crop"
          alt="Travel adventure"
          className="absolute inset-0 w-full h-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/75 via-slate-950/60 to-slate-950/90" />
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-xs font-semibold uppercase tracking-wider text-rose-200 mb-5">
            About TripNest
          </span>
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl sm:text-6xl font-extrabold tracking-tight"
          >
            Reimagining how the world{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 to-orange-300">
              travels together
            </span>
          </motion.h1>
          <p className="mt-5 text-base sm:text-xl text-slate-200 max-w-2xl mx-auto leading-relaxed">
            One unified booking ecosystem uniting flights, stays, and ground transport into a calm, reliable travel experience.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/booking/hotel" className="tn-btn-primary px-6 py-3">
              <Rocket className="w-4 h-4" />
              <span>Start Exploring</span>
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm bg-white/10 hover:bg-white/20 border border-white/20 text-white backdrop-blur-md transition-all"
            >
              <span>Contact Our Team</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-rose-50 dark:bg-rose-500/15 text-rose-600 dark:text-rose-400 mb-5">
          <Star className="w-7 h-7" />
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-4">
          Our Mission
        </h2>
        <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-3xl mx-auto leading-relaxed">
          At TripNest, we’re committed to revolutionizing the way you plan and experience travel. Our mission is to provide an intuitive, secure, and inspiring platform—transforming every itinerary into a seamless and unforgettable journey.
        </p>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <h2 className="text-3xl font-extrabold tracking-tight text-center text-slate-900 dark:text-white mb-10">
          Why Travelers Choose TripNest
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="tn-card p-6 hover:-translate-y-1 hover:border-rose-200 dark:hover:border-rose-500/40"
              >
                <div className="w-11 h-11 rounded-xl bg-rose-50 dark:bg-rose-500/15 text-rose-600 dark:text-rose-400 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1.5">
                  {feature.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Team Quote */}
      <section className="bg-white dark:bg-[#0d1320] border-y border-slate-200 dark:border-slate-800/80 py-20 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-slate-100 dark:bg-slate-800 text-rose-600 dark:text-rose-400 mb-5">
            <Users className="w-7 h-7" />
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-4">
            Built by Travel Enthusiasts
          </h2>
          <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-8">
            We are a team of engineers, designers, and explorers dedicated to crafting a calm, transparent booking platform for both travelers and hospitality partners.
          </p>
          <blockquote className="tn-card p-8 border-l-4 border-l-rose-600 text-left sm:text-center">
            <p className="text-xl font-semibold italic text-slate-900 dark:text-white">
              “We create pathways to your dream destinations—without the friction.”
            </p>
            <footer className="mt-3 text-sm font-medium text-rose-600 dark:text-rose-400">
              — The TripNest Team
            </footer>
          </blockquote>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mb-4">
          Ready to elevate your next trip?
        </h3>
        <p className="text-slate-600 dark:text-slate-400 mb-7 max-w-xl mx-auto">
          Create your free TripNest account and manage flights, stays, and rides effortlessly.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link to="/register" className="tn-btn-primary px-7 py-3">
            <span>Create Free Account</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link to="/booking/flight" className="tn-btn-secondary px-7 py-3">
            Browse Flights
          </Link>
        </div>
      </section>
    </div>
  );
};

export default About;
