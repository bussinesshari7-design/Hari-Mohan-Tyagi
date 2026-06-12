import React, { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Phone, Menu, X } from "lucide-react";
import { COMPANY } from "@/lib/company";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/products", label: "Products" },
  { to: "/services", label: "Services" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  return (
    <header
      data-testid="site-navbar"
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-white/90 backdrop-blur-xl border-b border-slate-200 shadow-[0_1px_0_0_rgba(212,175,55,0.25)]"
          : "bg-white/70 backdrop-blur-md border-b border-transparent"
      }`}
    >
      <div className="container-x flex h-20 items-center justify-between">
        <Link
          to="/"
          data-testid="nav-logo"
          className="flex items-center gap-3 group"
        >
          <div className="h-11 w-11 rounded-md bg-navy-900 text-gold-500 grid place-items-center font-heading font-black text-lg ring-1 ring-gold-500/40 group-hover:ring-gold-500 transition">
            SBS
          </div>
          <div className="leading-tight">
            <div className="font-heading font-bold text-[15px] sm:text-base text-navy-900">
              Shefali Business System
            </div>
            <div className="text-[11px] uppercase tracking-[0.18em] text-gold-600 font-semibold">
              Office Automation · Since 2001
            </div>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              data-testid={`nav-link-${l.label.toLowerCase()}`}
              className={({ isActive }) =>
                `relative px-4 py-2 text-[15px] font-medium transition-colors ${
                  isActive
                    ? "text-navy-900"
                    : "text-slate-600 hover:text-navy-900"
                }`
              }
            >
              {({ isActive }) => (
                <span className="relative">
                  {l.label}
                  <span
                    className={`absolute -bottom-1 left-0 right-0 h-[2px] bg-gold-500 rounded transition-all ${
                      isActive ? "opacity-100 scale-x-100" : "opacity-0 scale-x-0"
                    }`}
                  />
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <a
            href={`tel:${COMPANY.phones[0].tel}`}
            data-testid="nav-call-button"
            className="inline-flex items-center gap-2 rounded-md bg-navy-900 text-white hover:bg-navy-800 px-5 py-2.5 text-sm font-semibold transition"
          >
            <Phone className="h-4 w-4 text-gold-400" />
            Call Now
          </a>
          <Link
            to="/contact"
            data-testid="nav-quote-button"
            className="inline-flex items-center rounded-md bg-gold-500 text-navy-900 hover:bg-gold-600 px-5 py-2.5 text-sm font-bold transition"
          >
            Get a Quote
          </Link>
        </div>

        <button
          data-testid="nav-mobile-toggle"
          onClick={() => setOpen((s) => !s)}
          className="lg:hidden inline-flex items-center justify-center h-11 w-11 rounded-md border border-slate-200 text-navy-900"
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        data-testid="nav-mobile-menu"
        className={`lg:hidden overflow-hidden transition-[max-height,opacity] duration-300 ${
          open ? "max-h-[480px] opacity-100" : "max-h-0 opacity-0"
        } bg-white border-t border-slate-100`}
      >
        <div className="container-x py-4 flex flex-col gap-1">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              data-testid={`nav-mobile-link-${l.label.toLowerCase()}`}
              className={({ isActive }) =>
                `px-3 py-3 rounded-md text-base font-medium ${
                  isActive
                    ? "bg-navy-900 text-white"
                    : "text-slate-700 hover:bg-slate-50"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
          <div className="flex gap-3 pt-3">
            <a
              href={`tel:${COMPANY.phones[0].tel}`}
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-md bg-navy-900 text-white px-4 py-3 text-sm font-semibold"
            >
              <Phone className="h-4 w-4 text-gold-400" /> Call Now
            </a>
            <Link
              to="/contact"
              className="flex-1 inline-flex items-center justify-center rounded-md bg-gold-500 text-navy-900 px-4 py-3 text-sm font-bold"
            >
              Get a Quote
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
