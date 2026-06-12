import React from "react";
import { Link } from "react-router-dom";
import { Award, Target, Eye, Users, Wrench, Building2, ArrowRight } from "lucide-react";
import { COMPANY } from "@/lib/company";

export default function AboutPage() {
  return (
    <div data-testid="about-page">
      {/* Hero */}
      <section className="bg-navy-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 hero-glow" />
        <div className="container-x relative py-20 lg:py-28">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-400">
            About Us
          </p>
          <h1 className="mt-3 text-4xl sm:text-5xl lg:text-6xl font-heading font-bold text-white tracking-tight max-w-3xl">
            A family-run name in office automation —{" "}
            <span className="text-gold-500">since 2001.</span>
          </h1>
          <p className="mt-6 text-lg text-slate-300 max-w-2xl leading-relaxed">
            Built on relationships, run by engineers, trusted across Ghaziabad
            and Delhi NCR for 23+ years of honest, reliable office equipment
            solutions.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="bg-white">
        <div className="container-x py-24 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <img
              src="https://images.unsplash.com/photo-1666101041092-468eb2818c87?crop=entropy&cs=srgb&fm=jpg&q=85"
              alt="Office equipment showroom"
              className="rounded-2xl border border-slate-200 w-full h-auto"
            />
          </div>
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-600">
              Our Story
            </p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-heading font-bold text-navy-900">
              From a small Sanjay Nagar office to NCR&apos;s trusted automation
              partner.
            </h2>
            <div className="mt-6 space-y-4 text-base text-slate-600 leading-relaxed">
              <p>
                Founded in 2001 by {COMPANY.owner}, Shefali Business System
                began as a service-first business — fixing what others
                couldn&apos;t. Word-of-mouth, honest pricing and a deep respect
                for our customers&apos; uptime quickly built a loyal client
                base across schools, CA firms, hospitals, exporters and
                government offices.
              </p>
              <p>
                Today, we&apos;re an authorised dealer for RISO, Konica
                Minolta, Kyocera, Vivitek, BenQ and Epson — supplying everything
                from high-speed duplicators to interactive panels — while
                staying true to our roots: prompt service, original parts and
                a phone number that always gets answered.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-4">
              <div className="inline-flex items-center gap-3 px-5 py-3 rounded-xl bg-slate-50 border border-slate-200">
                <Building2 className="h-5 w-5 text-gold-600" />
                <div>
                  <div className="text-[11px] uppercase tracking-wider text-slate-500">
                    Proprietor
                  </div>
                  <div className="font-semibold text-navy-900">{COMPANY.owner}</div>
                </div>
              </div>
              <div className="inline-flex items-center gap-3 px-5 py-3 rounded-xl bg-slate-50 border border-slate-200">
                <Award className="h-5 w-5 text-gold-600" />
                <div>
                  <div className="text-[11px] uppercase tracking-wider text-slate-500">
                    GSTIN
                  </div>
                  <div className="font-semibold text-navy-900">{COMPANY.gstin}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Vision */}
      <section className="bg-slate-50">
        <div className="container-x py-24 grid md:grid-cols-2 gap-6">
          {[
            {
              icon: Target,
              title: "Our Mission",
              text: "To deliver dependable, honestly-priced office automation solutions backed by genuine consumables and rapid, brand-trained service — so our customers can focus on their business, not their machines.",
            },
            {
              icon: Eye,
              title: "Our Vision",
              text: "To be North India's most trusted single-stop office automation partner — combining 23+ years of engineering know-how with the latest in digital printing, projection and display technology.",
            },
          ].map((b) => (
            <div
              key={b.title}
              className="p-10 rounded-2xl bg-white border border-slate-200 hover:border-gold-500/40 hover:shadow-lg transition"
            >
              <div className="h-12 w-12 rounded-lg bg-navy-900 text-gold-500 grid place-items-center">
                <b.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-2xl font-heading font-bold text-navy-900">
                {b.title}
              </h3>
              <p className="mt-3 text-slate-600 leading-relaxed">{b.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="bg-navy-900 text-white">
        <div className="container-x py-20 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { k: "23+", v: "Years of experience" },
            { k: "6", v: "Authorised brands" },
            { k: "1000+", v: "Clients served" },
            { k: "5000+", v: "Service jobs completed" },
          ].map((s) => (
            <div key={s.v} className="border-l-2 border-gold-500 pl-5">
              <div className="text-4xl lg:text-5xl font-heading font-bold text-white">
                {s.k}
              </div>
              <div className="mt-2 text-sm uppercase tracking-wider text-slate-400">
                {s.v}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Why Us */}
      <section className="bg-white">
        <div className="container-x py-24">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-600">
              Why Choose Us
            </p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-heading font-bold text-navy-900">
              Engineering-led. Customer-obsessed.
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: Users,
                title: "Personal Relationships",
                desc: "We know our customers by name. Most of our clients have been with us for a decade or more.",
              },
              {
                icon: Wrench,
                title: "In-house Engineers",
                desc: "Every brand we sell is supported by our own brand-trained technicians — never outsourced.",
              },
              {
                icon: Award,
                title: "Authorised & Accountable",
                desc: "Channel partner for India's leading brands with documented warranties and original consumables.",
              },
            ].map((f) => (
              <div
                key={f.title}
                className="p-7 rounded-xl border border-slate-200 hover:border-gold-500/40 hover:-translate-y-1 hover:shadow-lg transition"
              >
                <f.icon className="h-7 w-7 text-gold-600" />
                <h3 className="mt-4 font-heading font-semibold text-lg text-navy-900">
                  {f.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {f.desc}
                </p>
              </div>
            ))}
          </div>
          <div className="text-center mt-14">
            <Link
              to="/contact"
              data-testid="about-contact-cta"
              className="inline-flex items-center gap-2 rounded-md bg-navy-900 hover:bg-navy-800 text-white px-7 py-3.5 font-semibold transition"
            >
              Get in touch <ArrowRight className="h-4 w-4 text-gold-400" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
