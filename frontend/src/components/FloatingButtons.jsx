import React from "react";
import { Phone, MessageCircle } from "lucide-react";
import { COMPANY } from "@/lib/company";

export default function FloatingButtons() {
  const waMessage = encodeURIComponent(
    "Hi Shefali Business System, I would like to inquire about your products and services.",
  );
  return (
    <div
      data-testid="floating-buttons"
      className="fixed bottom-6 right-6 z-50 flex flex-col gap-3"
    >
      <a
        href={`https://wa.me/${COMPANY.whatsapp}?text=${waMessage}`}
        target="_blank"
        rel="noopener noreferrer"
        data-testid="floating-whatsapp"
        aria-label="Chat on WhatsApp"
        className="group relative h-14 w-14 grid place-items-center rounded-full bg-[#25D366] text-white shadow-xl hover:scale-110 transition-transform animate-subtle-pulse"
      >
        <MessageCircle className="h-7 w-7" />
        <span className="absolute right-full mr-3 px-3 py-1.5 rounded-md bg-navy-900 text-white text-xs font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
          Chat on WhatsApp
        </span>
      </a>
      <a
        href={`tel:${COMPANY.phones[0].tel}`}
        data-testid="floating-call"
        aria-label="Call Now"
        className="group relative h-14 w-14 grid place-items-center rounded-full bg-gold-500 text-navy-900 shadow-xl hover:scale-110 transition-transform"
      >
        <Phone className="h-6 w-6" />
        <span className="absolute right-full mr-3 px-3 py-1.5 rounded-md bg-navy-900 text-white text-xs font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
          {COMPANY.phones[0].value}
        </span>
      </a>
    </div>
  );
}
