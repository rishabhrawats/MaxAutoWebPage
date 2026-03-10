"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 }
};

const features = [
  {
    title: "Instagram DM Automation",
    points: ["Auto reply to comments", "Send links automatically", "Lead capture from comments"],
    icon: "📸"
  },
  {
    title: "WhatsApp Automation",
    points: ["Auto responses", "Broadcast campaigns", "Customer support automation"],
    icon: "💬"
  },
  {
    title: "Email Automation",
    points: ["Smart email sequences", "Drip campaigns", "AI personalization"],
    icon: "✉️"
  }
];

const benefits = ["Save Time", "Generate Leads", "Increase Conversions", "Automate Marketing"];
const pricing = [
  { name: "Starter", price: "$29/month", limit: "Up to 2,000 automated messages" },
  { name: "Pro", price: "$79/month", limit: "Up to 10,000 automated messages" },
  { name: "Agency", price: "$199/month", limit: "Unlimited channels + team seats" }
];

export function LandingPage() {
  return (
    <main className="overflow-x-hidden bg-hero-gradient">
      <section className="mx-auto max-w-6xl px-6 pb-20 pt-12">
        <motion.nav initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-14 flex items-center justify-between">
          <div className="text-xl font-semibold">MaxAuto</div>
          <div className="hidden gap-6 text-sm text-slate-300 md:flex">
            <a href="#features">Features</a>
            <a href="#pricing">Pricing</a>
            <a href="#contact">Contact</a>
          </div>
        </motion.nav>

        <div className="grid items-center gap-12 lg:grid-cols-2">
          <motion.div initial="hidden" animate="show" variants={fadeInUp} transition={{ duration: 0.6 }}>
            <p className="mb-4 inline-flex rounded-full border border-brand-secondary/40 bg-brand-secondary/15 px-3 py-1 text-xs font-medium text-brand-secondary">
              Unified Automation Platform
            </p>
            <h1 className="text-4xl font-bold leading-tight md:text-6xl">Automate Your Conversations. Grow on Autopilot.</h1>
            <p className="mt-5 max-w-xl text-lg text-slate-300">
              Run Instagram DM automation, WhatsApp automation, and Email automation — all from one powerful platform.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="#pricing" className="rounded-xl bg-gradient-to-r from-brand-primary to-brand-secondary px-6 py-3 font-semibold shadow-glow">
                Start Free Trial
              </Link>
              <Link href="#demo" className="glass rounded-xl px-6 py-3 font-semibold text-slate-100 hover:bg-white/10">
                Watch Demo
              </Link>
            </div>
          </motion.div>

          <motion.div
            id="demo"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
            className="glass rounded-2xl p-6"
          >
            <div className="mb-4 flex items-center justify-between">
              <p className="text-sm text-slate-300">Live Automation Dashboard</p>
              <span className="rounded-full bg-brand-accent/20 px-3 py-1 text-xs text-brand-accent">+38% Conversion</span>
            </div>
            <div className="space-y-4">
              {["Instagram Lead Flow", "WhatsApp Support Bot", "Email Drip Sequence"].map((item, i) => (
                <motion.div
                  key={item}
                  animate={{ x: [0, 4, 0] }}
                  transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.2 }}
                  className="rounded-xl border border-white/10 bg-slate-900/70 p-4"
                >
                  <div className="mb-2 flex items-center justify-between text-sm">
                    <span>{item}</span>
                    <span className="text-brand-secondary">Active</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-white/10">
                    <motion.div
                      initial={{ width: "0%" }}
                      animate={{ width: `${60 + i * 12}%` }}
                      transition={{ duration: 1.2, delay: 0.4 + i * 0.2 }}
                      className="h-full rounded-full bg-gradient-to-r from-brand-primary to-brand-accent"
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section id="features" className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="mb-10 text-center text-3xl font-semibold md:text-4xl">
          Multi-Channel <span className="gradient-text">Automation Features</span>
        </h2>
        <div className="grid gap-6 md:grid-cols-3">
          {features.map((feature, idx) => (
            <motion.article
              key={feature.title}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={fadeInUp}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass rounded-2xl p-6 transition hover:-translate-y-1 hover:bg-white/10"
            >
              <div className="mb-4 text-2xl">{feature.icon}</div>
              <h3 className="mb-3 text-xl font-semibold">{feature.title}</h3>
              <ul className="space-y-2 text-sm text-slate-300">
                {feature.points.map((point) => (
                  <li key={point}>• {point}</li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-8 px-6 py-16 lg:grid-cols-2">
        <div>
          <h2 className="mb-6 text-3xl font-semibold">How It Works</h2>
          {["Connect your platforms", "Create automation workflows", "Let the system run your outreach automatically"].map((step, i) => (
            <div key={step} className="mb-4 flex items-start gap-4 rounded-xl border border-white/10 bg-white/5 p-4">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-primary/30 text-sm font-semibold">{i + 1}</div>
              <p className="text-slate-200">{step}</p>
            </div>
          ))}
        </div>
        <div className="glass rounded-2xl p-6">
          <p className="mb-4 text-sm text-slate-300">Workflow Builder Preview</p>
          <div className="space-y-3 text-sm">
            <div className="rounded-lg border border-brand-secondary/30 bg-brand-secondary/10 p-3">Trigger: New Instagram Comment</div>
            <div className="ml-8 rounded-lg border border-brand-primary/30 bg-brand-primary/10 p-3">Action: Send DM with Offer Link</div>
            <div className="rounded-lg border border-brand-accent/30 bg-brand-accent/10 p-3">Sync Lead to Email Campaign</div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="glass rounded-3xl p-8">
          <h2 className="mb-6 text-3xl font-semibold">Dashboard Preview</h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {[
              "Campaign Builder",
              "Automation Workflow",
              "Analytics",
              "Messages Dashboard"
            ].map((card) => (
              <div key={card} className="rounded-xl border border-white/10 bg-slate-900/70 p-4 text-sm text-slate-200">
                <p className="font-semibold">{card}</p>
                <p className="mt-2 text-slate-400">Real-time control and insights for your growth engine.</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="mb-8 text-center text-3xl font-semibold">Why Teams Choose MaxAuto</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit) => (
            <div key={benefit} className="glass rounded-2xl p-5 text-center">
              <p className="text-lg font-semibold">{benefit}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="mb-8 text-center text-3xl font-semibold">Loved by Creators & Marketers</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {[
            "MaxAuto helped us scale our Instagram leads without hiring a bigger team.",
            "Our WhatsApp response time dropped from hours to seconds.",
            "The email + DM combo boosted conversion rates in our launch campaign."
          ].map((quote, i) => (
            <div key={quote} className="glass rounded-2xl p-6">
              <p className="text-slate-200">“{quote}”</p>
              <p className="mt-4 text-sm text-slate-400">User {i + 1} • Growth Marketer</p>
            </div>
          ))}
        </div>
      </section>

      <section id="pricing" className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="mb-8 text-center text-3xl font-semibold">Simple Pricing for Every Stage</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {pricing.map((plan) => (
            <div key={plan.name} className="glass rounded-2xl p-6">
              <p className="text-lg font-semibold">{plan.name}</p>
              <p className="my-3 text-3xl font-bold">{plan.price}</p>
              <p className="mb-6 text-sm text-slate-300">{plan.limit}</p>
              <button className="w-full rounded-xl bg-gradient-to-r from-brand-primary to-brand-secondary px-4 py-2 font-medium">
                Choose Plan
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-20 text-center">
        <h2 className="mb-4 text-4xl font-semibold">Start Automating Your Business Today</h2>
        <p className="mb-8 text-slate-300">Launch your first multi-channel workflow in minutes.</p>
        <button className="rounded-xl bg-gradient-to-r from-brand-primary to-brand-accent px-8 py-3 text-lg font-semibold shadow-glow">
          Start Free Trial
        </button>
      </section>

      <footer id="contact" className="border-t border-white/10 px-6 py-10">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 text-sm text-slate-400">
          <p>© {new Date().getFullYear()} MaxAuto</p>
          <div className="flex flex-wrap gap-5">
            {[
              "Product",
              "Features",
              "Pricing",
              "Blog",
              "Contact",
              "Privacy Policy"
            ].map((item) => (
              <a key={item} href="#" className="hover:text-white">
                {item}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </main>
  );
}
