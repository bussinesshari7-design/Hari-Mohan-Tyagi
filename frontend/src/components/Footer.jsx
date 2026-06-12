import React from "react";
import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, FileText } from "lucide-react";
import { COMPANY } from "@/lib/company";

export default function Footer() {
  return (
    <footer
      data-testid="site-footer"
      className="bg-navy-900 text-slate-300 border-t-4 border-gold-500 relative overflow-hidden"
    >
      <div className="absolute inset-0 hero-glow opacity-50 pointer-events-none" />
      <div className="container-x relative pt-20 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="h-12 w-12 rounded-md bg-gold-500 text-navy-900 grid place-items-center font-heading font-black text-lg">
                SBS
              </div>
              <div>
                <div className="text-white font-heading font-bold text-lg leading-tight">
                  Shefali Business <br /> System
                </div>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-slate-400">
              Trusted office automation & printing solutions partner in Ghaziabad
              since 2001 — sales, service, AMC and genuine consumables for India&apos;s
              leading brands.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs uppercase tracking-[0.18em] font-semibold text-gold-400">
              {COMPANY.experience}+ Years Experience
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-heading font-semibold text-lg mb-6">
              Explore
            </h4>
            <ul className="space-y-3 text-sm">
              {[
                ["Home", "/"],
                ["About Us", "/about"],
                ["Products", "/products"],
                ["Services", "/services"],
                ["Contact", "/contact"],
              ].map(([label, to]) => (
                <li key={to}>
                  <Link
                    to={to}
                    data-testid={`footer-link-${label.toLowerCase().replace(/\s/g, "-")}`}
                    className="text-slate-400 hover:text-gold-400 transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Brands */}
          <div>
            <h4 className="text-white font-heading font-semibold text-lg mb-6">
              Brands We Deal
            </h4>
            <ul className="grid grid-cols-2 gap-y-3 gap-x-4 text-sm text-slate-400">
              {COMPANY.brands.map((b) => (
                <li key={b} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-gold-500" />
                  {b}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-heading font-semibold text-lg mb-6">
              Get in Touch
            </h4>
            <ul className="space-y-4 text-sm">
              <li className="flex gap-3">
                <MapPin className="h-5 w-5 text-gold-500 shrink-0 mt-0.5" />
                <span className="text-slate-400 leading-relaxed">
                  {COMPANY.address}
                </span>
              </li>
              <li className="flex gap-3">
                <Phone className="h-5 w-5 text-gold-500 shrink-0 mt-0.5" />
                <div className="flex flex-col gap-1">
                  {COMPANY.phones.map((p) => (
                    <a
                      key={p.tel}
                      href={`tel:${p.tel}`}
                      data-testid={`footer-phone-${p.tel}`}
                      className="text-slate-300 hover:text-gold-400 transition-colors"
                    >
                      {p.value}
                    </a>
                  ))}
                </div>
              </li>
              <li className="flex gap-3">
                <Mail className="h-5 w-5 text-gold-500 shrink-0 mt-0.5" />
                <a
                  href={`mailto:${COMPANY.email}`}
                  data-testid="footer-email"
                  className="text-slate-300 hover:text-gold-400 transition-colors break-all"
                >
                  {COMPANY.email}
                </a>
              </li>
              <li className="flex gap-3">
                <FileText className="h-5 w-5 text-gold-500 shrink-0 mt-0.5" />
                <span className="text-slate-400">
                  GSTIN: <span className="text-slate-300">{COMPANY.gstin}</span>
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col md:flex-row gap-3 justify-between text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} {COMPANY.name}. All rights reserved.
            Proprietor: {COMPANY.owner}.
          </p>
          <p>
            Digital Copier Dealer Ghaziabad · Printer Dealer Ghaziabad · RISO ·
            Konica Minolta · Kyocera
          </p>
        </div>
      </div>
    </footer>
  );
}
