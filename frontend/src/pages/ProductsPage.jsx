import React from "react";
import { Link } from "react-router-dom";
import {
  Layers, Copy, Printer, Projector, MonitorSmartphone, Boxes,
  CheckCircle2, ArrowRight, Phone,
} from "lucide-react";
import { PRODUCTS, COMPANY } from "@/lib/company";

const ICONS = { Layers, Copy, Printer, Projector, MonitorSmartphone, Boxes };

export default function ProductsPage() {
  return (
    <div data-testid="products-page">
      {/* Hero */}
      <section className="bg-navy-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 hero-glow" />
        <div className="container-x relative py-20 lg:py-28">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-400">
            Products
          </p>
          <h1 className="mt-3 text-4xl sm:text-5xl lg:text-6xl font-heading font-bold tracking-tight max-w-3xl">
            Office automation hardware from{" "}
            <span className="text-gold-500">the brands you trust.</span>
          </h1>
          <p className="mt-6 text-lg text-slate-300 max-w-2xl leading-relaxed">
            From RISO digital duplicators and Konica Minolta copiers to BenQ
            interactive panels — every product we sell is supported by our
            own brand-trained service team.
          </p>
        </div>
      </section>

      {/* Products grid */}
      <section className="bg-slate-50">
        <div className="container-x py-24">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {PRODUCTS.map((p, idx) => {
              const Icon = ICONS[p.icon] || Printer;
              return (
                <div
                  key={p.slug}
                  data-testid={`product-card-${p.slug}`}
                  className="group bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col animate-fade-up"
                  style={{ animationDelay: `${idx * 80}ms` }}
                >
                  <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                    <img
                      src={p.image}
                      alt={p.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className="p-7 flex-1 flex flex-col">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="h-10 w-10 rounded-md bg-navy-900 text-gold-500 grid place-items-center">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="font-heading font-semibold text-lg text-navy-900">
                        {p.title}
                      </h3>
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {p.blurb}
                    </p>
                    <ul className="mt-5 space-y-2">
                      {p.features.map((f) => (
                        <li
                          key={f}
                          className="flex items-start gap-2 text-sm text-slate-700"
                        >
                          <CheckCircle2 className="h-4 w-4 text-gold-500 mt-0.5 shrink-0" />
                          {f}
                        </li>
                      ))}
                    </ul>
                    <Link
                      to="/contact"
                      data-testid={`product-cta-${p.slug}`}
                      className="mt-7 inline-flex items-center gap-2 self-start text-sm font-semibold text-navy-900 hover:text-gold-600 transition group/cta"
                    >
                      Request a quote{" "}
                      <ArrowRight className="h-4 w-4 group-hover/cta:translate-x-1 transition" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA strip */}
      <section className="bg-navy-900 text-white border-t-4 border-gold-500">
        <div className="container-x py-16 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-3xl font-heading font-bold tracking-tight">
              Not sure which product fits your office?
            </h2>
            <p className="mt-3 text-slate-300">
              Our 23+ years of experience helps you pick the right model,
              size and brand for your budget and workload.
            </p>
          </div>
          <div className="flex flex-wrap gap-4 md:justify-end">
            <a
              href={`tel:${COMPANY.phones[0].tel}`}
              data-testid="products-call-cta"
              className="inline-flex items-center gap-2 rounded-md bg-gold-500 text-navy-900 hover:bg-gold-600 px-6 py-3.5 font-bold transition"
            >
              <Phone className="h-4 w-4" /> {COMPANY.phones[0].value}
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-md border border-white/25 hover:bg-white/10 text-white px-6 py-3.5 font-semibold transition"
            >
              Send Inquiry <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
