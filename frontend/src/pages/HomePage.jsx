import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  Phone,
  Shield,
  Wrench,
  Award,
  Clock,
  Layers,
  Copy,
  Printer,
  Projector,
  MonitorSmartphone,
  Boxes,
  Settings,
  ShieldCheck,
  Hammer,
  Headphones,
  Quote,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import BrandStrip from "@/components/BrandStrip";
import InquiryForm from "@/components/InquiryForm";
import { COMPANY, PRODUCTS, SERVICES, TESTIMONIALS, FAQS } from "@/lib/company";

const ICONS = {
  Layers, Copy, Printer, Projector, MonitorSmartphone, Boxes,
  Wrench, Settings, ShieldCheck, Hammer, Headphones,
};

export default function HomePage() {
  return (
    <div data-testid="home-page">
      {/* HERO */}
      <section className="relative bg-navy-900 text-white overflow-hidden">
        <div className="absolute inset-0 hero-glow" />
        <div className="absolute inset-0 grain opacity-40" />
        <div className="container-x relative pt-16 pb-24 lg:pt-24 lg:pb-32">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 animate-fade-up">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/15 backdrop-blur-md">
                <Award className="h-4 w-4 text-gold-400" />
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">
                  {COMPANY.experience}+ Years of Experience
                </span>
              </div>
              <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-heading font-bold tracking-tight text-white">
                Ghaziabad&apos;s most trusted partner for{" "}
                <span className="text-gold-500">office automation</span> &
                printing solutions.
              </h1>
              <p className="mt-6 text-lg text-slate-300 max-w-2xl leading-relaxed">
                Authorised dealer for RISO, Konica Minolta, Kyocera, Vivitek,
                BenQ and Epson. From sales and installation to AMC, repairs and
                genuine consumables — we keep your office running.
              </p>
              <div className="mt-9 flex flex-wrap gap-4">
                <a
                  href={`tel:${COMPANY.phones[0].tel}`}
                  data-testid="hero-call-cta"
                  className="inline-flex items-center gap-2 rounded-md bg-gold-500 text-navy-900 hover:bg-gold-600 px-7 py-4 font-bold text-base shadow-lg shadow-gold-500/20 transition"
                >
                  <Phone className="h-5 w-5" /> Call Now
                </a>
                <Link
                  to="/products"
                  data-testid="hero-products-cta"
                  className="inline-flex items-center gap-2 rounded-md border border-white/25 hover:bg-white/10 text-white px-7 py-4 font-semibold transition"
                >
                  Explore Products <ArrowRight className="h-5 w-5" />
                </Link>
              </div>

              <div className="mt-12 grid grid-cols-3 gap-4 max-w-xl">
                {[
                  { k: "23+", v: "Years in business" },
                  { k: "6", v: "Premium brands" },
                  { k: "1000+", v: "Happy clients" },
                ].map((s) => (
                  <div key={s.v} className="border-l-2 border-gold-500 pl-4">
                    <div className="text-3xl font-heading font-bold text-white">
                      {s.k}
                    </div>
                    <div className="text-xs uppercase tracking-wider text-slate-400 mt-1">
                      {s.v}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 animate-fade-up [animation-delay:200ms]">
              <div className="relative">
                <div className="absolute -inset-4 bg-gold-500/10 blur-3xl rounded-full" />
                <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
                  <img
                    src="https://images.unsplash.com/photo-1721830834983-f111ad63dbf4?crop=entropy&cs=srgb&fm=jpg&q=85"
                    alt="Office printer machinery"
                    className="w-full h-[460px] object-cover"
                  />
                </div>
                <div className="absolute -bottom-6 -left-6 bg-white text-navy-900 rounded-xl p-5 shadow-xl max-w-[260px] hidden sm:block">
                  <div className="flex items-center gap-2 text-gold-600">
                    <Shield className="h-5 w-5" />
                    <span className="text-xs font-bold uppercase tracking-wider">
                      AMC Guarantee
                    </span>
                  </div>
                  <p className="mt-2 text-sm font-medium leading-snug">
                    Same-day response for AMC customers across Ghaziabad.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BRAND STRIP */}
      <BrandStrip />

      {/* INTRO / WHY US */}
      <section className="bg-slate-50">
        <div className="container-x py-24">
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-600">
                About Shefali Business System
              </p>
              <h2 className="mt-3 text-3xl sm:text-4xl font-heading font-bold text-navy-900 tracking-tight">
                Two decades of keeping India&apos;s offices printing, projecting
                and performing.
              </h2>
              <p className="mt-5 text-base text-slate-600 leading-relaxed">
                Founded by Vishnu Sharma and headquartered in Sanjay Nagar,
                Ghaziabad, Shefali Business System has spent over 23 years
                helping schools, enterprises and SMBs choose, install and
                maintain the right office automation hardware — backed by
                genuine consumables and trained service engineers.
              </p>
              <Link
                to="/about"
                data-testid="home-about-link"
                className="mt-6 inline-flex items-center gap-2 text-navy-900 font-semibold hover:text-gold-600 transition group"
              >
                Read our story{" "}
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition" />
              </Link>
            </div>
            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-5">
              {[
                {
                  icon: Award,
                  title: "Authorised Partner",
                  desc: "Genuine products direct from RISO, Konica Minolta, Kyocera, Vivitek, BenQ & Epson.",
                },
                {
                  icon: Wrench,
                  title: "Brand-trained Engineers",
                  desc: "On-staff certified technicians for every brand we sell — no third-party handovers.",
                },
                {
                  icon: Clock,
                  title: "Rapid Response",
                  desc: "Same-day service for AMC customers across Ghaziabad & Delhi NCR.",
                },
                {
                  icon: Shield,
                  title: "Honest Pricing",
                  desc: "Transparent quotations, no hidden charges, and best-in-class consumables pricing.",
                },
              ].map((f) => (
                <div
                  key={f.title}
                  className="p-6 rounded-xl bg-white border border-slate-200 hover:border-gold-500/40 hover:-translate-y-1 hover:shadow-lg transition-all"
                >
                  <div className="h-11 w-11 rounded-lg bg-navy-900 text-gold-500 grid place-items-center mb-4">
                    <f.icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-heading font-semibold text-lg text-navy-900">
                    {f.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {f.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="bg-white">
        <div className="container-x py-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-600">
                Our Catalogue
              </p>
              <h2 className="mt-3 text-3xl sm:text-4xl font-heading font-bold text-navy-900 tracking-tight max-w-2xl">
                Featured products from the brands you trust.
              </h2>
            </div>
            <Link
              to="/products"
              className="self-start md:self-end inline-flex items-center gap-2 text-navy-900 font-semibold hover:text-gold-600 transition group"
            >
              View all products{" "}
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {PRODUCTS.map((p, idx) => {
              const Icon = ICONS[p.icon] || Printer;
              return (
                <div
                  key={p.slug}
                  data-testid={`featured-product-${p.slug}`}
                  className="group bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 animate-fade-up"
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
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="h-9 w-9 rounded-md bg-navy-900 text-gold-500 grid place-items-center">
                        <Icon className="h-4 w-4" />
                      </div>
                      <h3 className="font-heading font-semibold text-lg text-navy-900">
                        {p.title}
                      </h3>
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {p.blurb}
                    </p>
                    <Link
                      to="/products"
                      className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-navy-900 group-hover:text-gold-600 transition"
                    >
                      Learn more <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="bg-navy-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 hero-glow opacity-60" />
        <div className="container-x py-24 relative">
          <div className="grid lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-400">
                What We Do
              </p>
              <h2 className="mt-3 text-3xl sm:text-4xl font-heading font-bold tracking-tight">
                End-to-end service across the lifetime of your equipment.
              </h2>
              <p className="mt-5 text-slate-300 leading-relaxed">
                From the first installation to the 10,000th print, our trained
                engineers and stocked spare-parts inventory keep your machines
                running at peak performance.
              </p>
              <Link
                to="/services"
                className="mt-6 inline-flex items-center gap-2 text-gold-400 hover:text-gold-500 font-semibold group"
              >
                See all services{" "}
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition" />
              </Link>
            </div>
            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-5">
              {SERVICES.map((s) => {
                const Icon = ICONS[s.icon] || Wrench;
                return (
                  <div
                    key={s.title}
                    data-testid={`home-service-${s.title.toLowerCase().replace(/\s/g, "-")}`}
                    className="p-6 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 hover:border-gold-500/40 transition-all"
                  >
                    <Icon className="h-7 w-7 text-gold-400" />
                    <h3 className="mt-4 font-heading font-semibold text-lg">
                      {s.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                      {s.blurb}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-white">
        <div className="container-x py-24">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-600">
              Testimonials
            </p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-heading font-bold text-navy-900 tracking-tight">
              Two decades. Hundreds of offices. One trusted partner.
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {TESTIMONIALS.map((t, idx) => (
              <div
                key={t.name}
                data-testid={`testimonial-${idx}`}
                className="relative p-8 rounded-xl bg-slate-50 border border-slate-200 hover:border-gold-500/40 transition"
              >
                <Quote className="absolute top-6 right-6 h-12 w-12 text-gold-500/15" />
                <p className="text-base text-slate-700 leading-relaxed italic">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="mt-6 flex items-center gap-3">
                  <div className="h-11 w-11 rounded-full bg-navy-900 text-gold-500 grid place-items-center font-heading font-bold">
                    {t.name
                      .split(" ")
                      .map((n) => n[0])
                      .slice(0, 2)
                      .join("")}
                  </div>
                  <div>
                    <div className="font-heading font-semibold text-navy-900">
                      {t.name}
                    </div>
                    <div className="text-xs text-slate-500">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-slate-50">
        <div className="container-x py-24">
          <div className="grid lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-600">
                FAQ
              </p>
              <h2 className="mt-3 text-3xl sm:text-4xl font-heading font-bold text-navy-900 tracking-tight">
                Questions, answered.
              </h2>
              <p className="mt-4 text-slate-600 leading-relaxed">
                Can&apos;t find what you&apos;re looking for? Call us at{" "}
                <a
                  href={`tel:${COMPANY.phones[0].tel}`}
                  className="text-navy-900 font-semibold underline decoration-gold-500 underline-offset-4 hover:text-gold-600"
                >
                  {COMPANY.phones[0].value}
                </a>
                .
              </p>
            </div>
            <div className="lg:col-span-8">
              <Accordion
                type="single"
                collapsible
                className="space-y-3"
                data-testid="home-faq"
              >
                {FAQS.map((f, i) => (
                  <AccordionItem
                    key={i}
                    value={`faq-${i}`}
                    className="bg-white rounded-xl border border-slate-200 px-6 data-[state=open]:border-gold-500/50"
                  >
                    <AccordionTrigger
                      data-testid={`faq-trigger-${i}`}
                      className="text-left font-heading font-semibold text-navy-900 hover:no-underline"
                    >
                      {f.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-slate-600 leading-relaxed">
                      {f.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT FORM CTA */}
      <section className="bg-white">
        <div className="container-x py-24">
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-600">
                Get in touch
              </p>
              <h2 className="mt-3 text-3xl sm:text-4xl font-heading font-bold text-navy-900 tracking-tight">
                Ready to upgrade your office?
              </h2>
              <p className="mt-5 text-slate-600 leading-relaxed">
                Share a few details about your requirement and we&apos;ll get
                back with a tailored quotation, demo or service visit.
              </p>
              <ul className="mt-8 space-y-3 text-sm">
                {[
                  "Same-day response for AMC customers",
                  "Free on-site demo across Ghaziabad & Noida",
                  "Genuine consumables, transparent pricing",
                ].map((b) => (
                  <li key={b} className="flex items-start gap-3 text-slate-700">
                    <CheckCircle2 className="h-5 w-5 text-gold-500 mt-0.5 shrink-0" />
                    {b}
                  </li>
                ))}
              </ul>
              <div className="mt-8 p-5 rounded-xl bg-slate-50 border border-slate-200">
                <div className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-600">
                  Talk to us
                </div>
                <div className="mt-2 flex flex-wrap gap-x-6 gap-y-2 text-navy-900 font-heading font-semibold">
                  {COMPANY.phones.slice(0, 2).map((p) => (
                    <a key={p.tel} href={`tel:${p.tel}`} className="hover:text-gold-600 transition">
                      {p.value}
                    </a>
                  ))}
                </div>
              </div>
            </div>
            <div className="lg:col-span-7">
              <InquiryForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
