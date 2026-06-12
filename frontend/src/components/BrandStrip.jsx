import React from "react";
import { COMPANY } from "@/lib/company";

export default function BrandStrip() {
  return (
    <section
      data-testid="brand-strip"
      className="bg-white border-y border-slate-200"
    >
      <div className="container-x py-10">
        <div className="text-center mb-6">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-600">
            Authorised Channel Partner
          </p>
          <h3 className="mt-2 text-lg sm:text-xl text-navy-900 font-heading font-semibold">
            Trusted by India&apos;s leading office equipment brands
          </h3>
        </div>
        <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-6">
          {COMPANY.brands.map((b) => (
            <div
              key={b}
              data-testid={`brand-${b.toLowerCase().replace(/\s/g, "-")}`}
              className="font-heading font-black text-2xl sm:text-3xl text-slate-400 hover:text-navy-900 transition-colors tracking-tight"
            >
              {b}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
