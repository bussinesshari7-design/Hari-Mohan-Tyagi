import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import axios from "axios";
import { toast } from "sonner";
import { Loader2, Send } from "lucide-react";
import { PRODUCTS } from "@/lib/company";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const schema = z.object({
  name: z.string().min(2, "Please enter your full name"),
  email: z.string().email("Enter a valid email"),
  phone: z.string().min(6, "Enter a valid phone number"),
  product_interest: z.string().optional(),
  subject: z.string().optional(),
  message: z.string().min(5, "Please describe your requirement"),
});

export default function InquiryForm({ compact = false }) {
  const [submitting, setSubmitting] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      product_interest: "",
      subject: "",
      message: "",
    },
  });

  const onSubmit = async (data) => {
    setSubmitting(true);
    try {
      await axios.post(`${API}/inquiries`, data);
      toast.success("Inquiry sent! Our team will reach out shortly.");
      reset();
    } catch (e) {
      toast.error(
        e?.response?.data?.detail ||
          "Could not submit inquiry. Please try calling us directly.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  const inputCls =
    "w-full rounded-md bg-white border border-slate-200 px-4 py-3 text-[15px] text-navy-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-gold-500 focus:border-transparent transition";

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      data-testid="inquiry-form"
      className={`${
        compact ? "p-6" : "p-8 sm:p-10"
      } rounded-2xl bg-white border border-slate-200 shadow-[0_8px_30px_rgba(11,25,44,0.06)]`}
    >
      <div className="mb-6">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-600">
          Send us a message
        </p>
        <h3 className="mt-2 text-2xl sm:text-3xl font-heading font-bold text-navy-900">
          Request a free quotation
        </h3>
        <p className="mt-2 text-sm text-slate-600">
          Tell us about your requirement — we usually reply within a few business hours.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="text-xs font-semibold text-slate-700 mb-1.5 block">
            Full Name *
          </label>
          <input
            type="text"
            data-testid="inquiry-name"
            placeholder="Your name"
            className={inputCls}
            {...register("name")}
          />
          {errors.name && (
            <p className="text-xs text-red-600 mt-1">{errors.name.message}</p>
          )}
        </div>
        <div>
          <label className="text-xs font-semibold text-slate-700 mb-1.5 block">
            Phone *
          </label>
          <input
            type="tel"
            data-testid="inquiry-phone"
            placeholder="+91 98xxxxxxxx"
            className={inputCls}
            {...register("phone")}
          />
          {errors.phone && (
            <p className="text-xs text-red-600 mt-1">{errors.phone.message}</p>
          )}
        </div>
        <div>
          <label className="text-xs font-semibold text-slate-700 mb-1.5 block">
            Email *
          </label>
          <input
            type="email"
            data-testid="inquiry-email"
            placeholder="you@company.com"
            className={inputCls}
            {...register("email")}
          />
          {errors.email && (
            <p className="text-xs text-red-600 mt-1">{errors.email.message}</p>
          )}
        </div>
        <div>
          <label className="text-xs font-semibold text-slate-700 mb-1.5 block">
            Interested In
          </label>
          <select
            data-testid="inquiry-product"
            className={inputCls}
            {...register("product_interest")}
          >
            <option value="">Select a category</option>
            {PRODUCTS.map((p) => (
              <option key={p.slug} value={p.title}>
                {p.title}
              </option>
            ))}
            <option value="AMC / Service">AMC / Service</option>
            <option value="Other">Other</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <label className="text-xs font-semibold text-slate-700 mb-1.5 block">
            Subject
          </label>
          <input
            type="text"
            data-testid="inquiry-subject"
            placeholder="e.g. Quote for 2x Konica Minolta copiers"
            className={inputCls}
            {...register("subject")}
          />
        </div>
        <div className="sm:col-span-2">
          <label className="text-xs font-semibold text-slate-700 mb-1.5 block">
            Message *
          </label>
          <textarea
            rows={5}
            data-testid="inquiry-message"
            placeholder="Tell us about your requirement..."
            className={`${inputCls} resize-none`}
            {...register("message")}
          />
          {errors.message && (
            <p className="text-xs text-red-600 mt-1">
              {errors.message.message}
            </p>
          )}
        </div>
      </div>

      <button
        type="submit"
        disabled={submitting}
        data-testid="inquiry-submit"
        className="mt-6 w-full inline-flex items-center justify-center gap-2 rounded-md bg-navy-900 hover:bg-navy-800 disabled:opacity-60 text-white px-6 py-3.5 font-semibold transition group"
      >
        {submitting ? (
          <Loader2 className="h-5 w-5 animate-spin" />
        ) : (
          <Send className="h-4 w-4 text-gold-400 group-hover:translate-x-0.5 transition" />
        )}
        {submitting ? "Sending..." : "Send Inquiry"}
      </button>
      <p className="text-[11px] text-slate-500 mt-3 text-center">
        By submitting, you agree to be contacted regarding your inquiry.
      </p>
    </form>
  );
}
