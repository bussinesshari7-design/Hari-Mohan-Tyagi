import React from "react";
import { Link } from "react-router-dom";
import {
  Wrench, Settings, ShieldCheck, Hammer, Headphones,
  CheckCircle2, ArrowRight, Phone,
} from "lucide-react";
import { SERVICES, COMPANY } from "@/lib/company";

const ICONS = { Wrench, Settings, ShieldCheck, Hammer, Headphones };

const DETAILS = {
  Installation: [
    "Site survey & placement planning",
    "Network & driver setup for all workstations",
    "User training & post-install QA",
  ],
  Maintenance: [
    "Scheduled preventive maintenance visits",
    "Original parts replacement & cleaning",
    "Performance & error log audits",
  ],
  "AMC Support": [
    "Comprehensive & non-comprehensive plans",
    "Priority response (same-day in Ghaziabad)",
    "Genuine consumables at preferred pricing",
  ],
  Repairs: [
    "Brand-trained engineers (RISO/KM/Kyocera/Epson)",
    "On-site & in-workshop repairs",
    "Honest diagnostics — no unnecessary upgrades",
  ],
  "Technical Assistance": [
    "Phone & WhatsApp tech-support helpline",
    "Remote driver / network troubleshooting",
    "Guidance on consumables & best practices",
  ],
};

export default function ServicesPage() {
  return (
    <div data-testid="services-page">
      {/* Hero */}
      <section className="bg-navy-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 hero-glow" />
        <div className="container-x relative py-20 lg:py-28">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-400">
            Services
          </p>
          <h1 className="mt-3 text-4xl sm:text-5xl lg:text-6xl font-heading font-bold tracking-tight max-w-3xl">
            Service that lives up to{" "}
            <span className="text-gold-500">23 years of reputation.</span>
          </h1>
          <p className="mt-6 text-lg text-slate-300 max-w-2xl leading-relaxed">
            Installation, AMC, repairs, technical assistance and genuine
            consumables — delivered by our own brand-trained team across
            Ghaziabad & Delhi NCR.
          </p>
        </div>
      </section>

      {/* Services list */}
      <section className="bg-white">
        <div className="container-x py-24 space-y-12">
          {SERVICES.map((s, idx) => {
            const Icon = ICONS[s.icon] || Wrench;
            const reverse = idx % 2 === 1;
            return (
              <div
                key={s.title}
                data-testid={`service-${s.title.toLowerCase().replace(/\s/g, "-")}`}
                className={`grid lg:grid-cols-12 gap-10 items-center ${
                  reverse ? "lg:[&>*:first-child]:order-2" : ""
                }`}
              >
                <div className="lg:col-span-5">
                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-10 relative overflow-hidden">
                    <div className="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-gold-500/10 blur-2xl" />
                    <div className="relative">
                      <div className="h-14 w-14 rounded-xl bg-navy-900 text-gold-500 grid place-items-center">
                        <Icon className="h-7 w-7" />
                      </div>
                      <div className="mt-6 text-5xl font-heading font-black text-navy-900/10">
                        0{idx + 1}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="lg:col-span-7">
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-600">
                    {`Service 0${idx + 1}`}
                  </p>
                  <h2 className="mt-3 text-3xl sm:text-4xl font-heading font-bold text-navy-900 tracking-tight">
                    {s.title}
                  </h2>
                  <p className="mt-4 text-base text-slate-600 leading-relaxed">
                    {s.blurb}
                  </p>
                  <ul className="mt-6 space-y-3">
                    {(DETAILS[s.title] || []).map((d) => (
                      <li
                        key={d}
                        className="flex items-start gap-3 text-slate-700"
                      >
                        <CheckCircle2 className="h-5 w-5 text-gold-500 mt-0.5 shrink-0" />
                        {d}
                      </li>
                    ))}
                  </ul>
                  <Link
                    to="/contact"
                    className="mt-7 inline-flex items-center gap-2 text-navy-900 font-semibold hover:text-gold-600 transition group"
                  >
                    Request this service{" "}
                    <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-slate-50">
        <div className="container-x py-16 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-3xl font-heading font-bold tracking-tight text-navy-900">
              Need urgent service today?
            </h2>
            <p className="mt-3 text-slate-600">
              Call us now — our service team is standing by for AMC and walk-in
              customers alike.
            </p>
          </div>
          <div className="flex flex-wrap gap-4 md:justify-end">
            <a
              href={`tel:${COMPANY.phones[0].tel}`}
              data-testid="services-call-cta"
              className="inline-flex items-center gap-2 rounded-md bg-navy-900 hover:bg-navy-800 text-white px-6 py-3.5 font-semibold transition"
            >
              <Phone className="h-4 w-4 text-gold-400" /> Call Service Desk
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-md bg-gold-500 text-navy-900 hover:bg-gold-600 px-6 py-3.5 font-bold transition"
            >
              Book a Visit <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
