import React from "react";
import { Phone, Mail, MapPin, Clock, FileText } from "lucide-react";
import InquiryForm from "@/components/InquiryForm";
import { COMPANY } from "@/lib/company";

const mapsEmbed =
  "https://www.google.com/maps?q=" +
  encodeURIComponent(
    "P-81 Sector 23 Sanjay Nagar Ghaziabad Uttar Pradesh India",
  ) +
  "&output=embed";

export default function ContactPage() {
  return (
    <div data-testid="contact-page">
      {/* Hero */}
      <section className="bg-navy-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 hero-glow" />
        <div className="container-x relative py-20 lg:py-28">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-400">
            Contact
          </p>
          <h1 className="mt-3 text-4xl sm:text-5xl lg:text-6xl font-heading font-bold tracking-tight max-w-3xl">
            Let&apos;s talk about your{" "}
            <span className="text-gold-500">office needs.</span>
          </h1>
          <p className="mt-6 text-lg text-slate-300 max-w-2xl leading-relaxed">
            Reach us by phone, WhatsApp or email — or visit our Sanjay Nagar
            office. We respond to all inquiries within a few business hours.
          </p>
        </div>
      </section>

      {/* Contact grid */}
      <section className="bg-white">
        <div className="container-x py-24 grid lg:grid-cols-12 gap-12">
          {/* Info column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200">
              <div className="flex items-start gap-4">
                <div className="h-12 w-12 rounded-md bg-navy-900 text-gold-500 grid place-items-center shrink-0">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-600">
                    Office Address
                  </div>
                  <p className="mt-2 text-navy-900 font-medium leading-relaxed">
                    {COMPANY.address}
                  </p>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=P-81+Sector+23+Sanjay+Nagar+Ghaziabad"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="contact-directions"
                    className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-navy-900 hover:text-gold-600 transition"
                  >
                    Get directions →
                  </a>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200">
              <div className="flex items-start gap-4">
                <div className="h-12 w-12 rounded-md bg-navy-900 text-gold-500 grid place-items-center shrink-0">
                  <Phone className="h-5 w-5" />
                </div>
                <div className="flex-1">
                  <div className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-600">
                    Phone Numbers
                  </div>
                  <ul className="mt-3 grid sm:grid-cols-2 gap-y-2 gap-x-6">
                    {COMPANY.phones.map((p) => (
                      <li key={p.tel}>
                        <a
                          href={`tel:${p.tel}`}
                          data-testid={`contact-phone-${p.tel}`}
                          className="text-navy-900 font-heading font-semibold hover:text-gold-600 transition"
                        >
                          {p.value}
                        </a>
                        <div className="text-[11px] uppercase tracking-wider text-slate-500">
                          {p.label}
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200">
                <Mail className="h-6 w-6 text-gold-600" />
                <div className="mt-4 text-xs font-semibold uppercase tracking-[0.18em] text-gold-600">
                  Email
                </div>
                <a
                  href={`mailto:${COMPANY.email}`}
                  data-testid="contact-email"
                  className="mt-2 block text-navy-900 font-semibold break-all hover:text-gold-600 transition"
                >
                  {COMPANY.email}
                </a>
              </div>
              <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200">
                <Clock className="h-6 w-6 text-gold-600" />
                <div className="mt-4 text-xs font-semibold uppercase tracking-[0.18em] text-gold-600">
                  Business Hours
                </div>
                <p className="mt-2 text-navy-900 font-medium">
                  Mon – Sat <br />
                  <span className="text-slate-600 font-normal">
                    10:00 AM – 7:00 PM
                  </span>
                </p>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-navy-900 text-white border border-white/10">
              <div className="flex items-start gap-3">
                <FileText className="h-5 w-5 text-gold-400 mt-0.5" />
                <div>
                  <div className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-400">
                    GSTIN
                  </div>
                  <div className="mt-1 font-heading font-semibold">
                    {COMPANY.gstin}
                  </div>
                  <div className="text-xs text-slate-400 mt-1">
                    Proprietor: {COMPANY.owner}
                  </div>
                </div>
              </div>
            </div>

            {/* Map */}
            <div className="rounded-2xl overflow-hidden border border-slate-200">
              <iframe
                title="Shefali Business System location"
                data-testid="contact-map"
                src={mapsEmbed}
                width="100%"
                height="320"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>

          {/* Form column */}
          <div className="lg:col-span-7">
            <InquiryForm />
          </div>
        </div>
      </section>
    </div>
  );
}
