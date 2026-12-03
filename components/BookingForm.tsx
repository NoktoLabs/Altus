"use client";

import { useState } from "react";
import Link from "next/link";
import { ADDRESS, VISIT_SLOTS } from "@/lib/site";

const VISIT_TYPES = [
  "Site visit & experience centre",
  "Private viewing · 61st-floor mock-up",
  "Video call with a residence advisor",
  "General enquiry",
];

const RESIDENCES = [
  "Not sure yet",
  "Low residences · L12 — L25",
  "Mid residences · L26 — L42",
  "High residences · L43 — L57",
];

type Booking = {
  name: string;
  email: string;
  phone: string;
  type: string;
  residence: string;
  date: string;
  time: string;
  guests: string;
  message: string;
};

type Errors = Partial<Record<keyof Booking, string>>;

const EMPTY: Booking = {
  name: "",
  email: "",
  phone: "",
  type: VISIT_TYPES[0],
  residence: RESIDENCES[0],
  date: "",
  time: VISIT_SLOTS[0],
  guests: "1",
  message: "",
};

function toISODate(d: Date) {
  const off = d.getTimezoneOffset();
  return new Date(d.getTime() - off * 60_000).toISOString().slice(0, 10);
}

function validate(b: Booking): Errors {
  const e: Errors = {};
  if (b.name.trim().length < 2) e.name = "Please enter your full name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(b.email.trim()))
    e.email = "Please enter a valid email address.";
  if (b.phone.trim() && !/^[+()\d\s-]{7,20}$/.test(b.phone.trim()))
    e.phone = "Please enter a valid phone number.";
  if (b.type !== "General enquiry") {
    if (!b.date) e.date = "Please choose a date.";
    else if (b.date < toISODate(new Date())) e.date = "Please choose a date from today onwards.";
  }
  if (b.type === "General enquiry" && b.message.trim().length < 10)
    e.message = "Tell us a little about your enquiry (10+ characters).";
  return e;
}

const fieldBase =
  "w-full rounded-[1px] border bg-[#0a0e14]/70 px-4 py-[13px] text-[14.5px] font-light text-[#F5F1E8] outline-none transition-colors placeholder:text-[#F5F1E8]/30 focus:border-[#C4A06A]";

function Field({
  label,
  error,
  htmlFor,
  optional,
  children,
}: {
  label: string;
  error?: string;
  htmlFor: string;
  optional?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label
        htmlFor={htmlFor}
        className="font-mono text-[8.5px] tracking-[0.22em] text-[#F5F1E8]/55 uppercase"
      >
        {label}
        {optional && <span className="ml-2 text-[#F5F1E8]/30">Optional</span>}
      </label>
      {children}
      {error && (
        <span id={`${htmlFor}-error`} className="text-[12.5px] text-[#e08a8a]">
          {error}
        </span>
      )}
    </div>
  );
}

export default function BookingForm() {
  const [form, setForm] = useState<Booking>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [confirmed, setConfirmed] = useState<{ ref: string; booking: Booking } | null>(null);
  const today = toISODate(new Date());
  const isEnquiry = form.type === "General enquiry";

  const set = (key: keyof Booking) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length) {
      const first = Object.keys(found)[0];
      document.getElementById(`bk-${first}`)?.focus();
      return;
    }
    const ref = `ALT-${Date.now().toString(36).slice(-5).toUpperCase()}`;
    setConfirmed({ ref, booking: form });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const cls = (key: keyof Booking) =>
    `${fieldBase} ${errors[key] ? "border-[#e08a8a]/70" : "border-[#C4A06A]/25"}`;

  if (confirmed) {
    const b = confirmed.booking;
    const when =
      b.type === "General enquiry"
        ? "We'll reply within one working day."
        : `${new Date(`${b.date}T00:00`).toLocaleDateString(undefined, {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric",
          })} · ${b.time}`;
    return (
      <div
        role="status"
        className="border border-[#C4A06A]/25 bg-[#0a0e14]/65 p-[clamp(24px,4vw,48px)] backdrop-blur-md"
      >
        <div className="mb-4 font-mono text-[9px] tracking-[0.3em] text-[#C4A06A]/85 uppercase">
          Request received · {confirmed.ref}
        </div>
        <h2 className="m-0 mb-5 font-display text-[clamp(36px,4.4vw,56px)] leading-[1] font-normal text-[#F5F1E8]">
          Thank you, {b.name.trim().split(/\s+/)[0]}.
        </h2>
        <p className="m-0 mb-8 max-w-[460px] text-[15px] leading-[1.65] font-light text-[#F5F1E8]/70">
          {b.type === "General enquiry"
            ? "Your enquiry is with our residence team."
            : "Your slot is held. A residence advisor will confirm by email shortly."}
        </p>

        <dl className="m-0 mb-10 grid grid-cols-1 gap-px border border-[#C4A06A]/[0.18] bg-[#C4A06A]/[0.18] sm:grid-cols-2">
          {[
            ["Visit", b.type],
            ["When", when],
            ["Interest", b.residence],
            ["Party", `${b.guests} ${b.guests === "1" ? "guest" : "guests"}`],
            ["Confirmation to", b.email],
            ["Where", `${ADDRESS.line}, Northgate`],
          ].map(([k, v]) => (
            <div key={k} className="bg-[#0a0e14]/85 px-5 py-4">
              <dt className="mb-[6px] font-mono text-[8.5px] tracking-[0.22em] text-[#F5F1E8]/40 uppercase">
                {k}
              </dt>
              <dd className="m-0 text-[14px] font-light break-words text-[#F5F1E8]/85">{v}</dd>
            </div>
          ))}
        </dl>

        <div className="flex flex-wrap items-center gap-[26px]">
          <Link
            href="/"
            className="rounded-[1px] bg-[#C4A06A] px-[30px] py-[15px] font-mono text-[10px] tracking-[0.22em] whitespace-nowrap text-[#0a0e14] uppercase transition-colors hover:bg-[#F5F1E8] hover:text-[#0a0e14]"
          >
            Back to ALTUS
          </Link>
          <Link
            href="/brochure"
            className="border-b border-[#7A1F2B]/90 py-[15px] font-mono text-[10px] tracking-[0.22em] whitespace-nowrap text-[#F5F1E8] uppercase hover:border-[#C4A06A]"
          >
            View the Brochure
          </Link>
          <button
            type="button"
            onClick={() => {
              setConfirmed(null);
              setForm(EMPTY);
            }}
            className="cursor-pointer bg-transparent py-[15px] font-mono text-[10px] tracking-[0.22em] text-[#F5F1E8]/55 uppercase hover:text-[#F5F1E8]"
          >
            Make another booking
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={onSubmit}
      className="flex flex-col gap-6 border border-[#C4A06A]/20 bg-[#0a0e14]/60 p-[clamp(22px,3.6vw,44px)] backdrop-blur-md"
    >
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <Field label="Full name" htmlFor="bk-name" error={errors.name}>
          <input
            id="bk-name"
            autoComplete="name"
            value={form.name}
            onChange={set("name")}
            aria-invalid={!!errors.name}
            className={cls("name")}
          />
        </Field>
        <Field label="Email" htmlFor="bk-email" error={errors.email}>
          <input
            id="bk-email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={set("email")}
            aria-invalid={!!errors.email}
            className={cls("email")}
          />
        </Field>
        <Field label="Phone" htmlFor="bk-phone" optional error={errors.phone}>
          <input
            id="bk-phone"
            type="tel"
            autoComplete="tel"
            value={form.phone}
            onChange={set("phone")}
            aria-invalid={!!errors.phone}
            className={cls("phone")}
          />
        </Field>
        <Field label="Party size" htmlFor="bk-guests">
          <select id="bk-guests" value={form.guests} onChange={set("guests")} className={cls("guests")}>
            {["1", "2", "3", "4", "5", "6"].map((n) => (
              <option key={n} value={n}>
                {n} {n === "1" ? "guest" : "guests"}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <Field label="Type of visit" htmlFor="bk-type">
        <select id="bk-type" value={form.type} onChange={set("type")} className={cls("type")}>
          {VISIT_TYPES.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </Field>

      <Field label="Residence of interest" htmlFor="bk-residence">
        <select
          id="bk-residence"
          value={form.residence}
          onChange={set("residence")}
          className={cls("residence")}
        >
          {RESIDENCES.map((r) => (
            <option key={r}>{r}</option>
          ))}
        </select>
      </Field>

      {!isEnquiry && (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <Field label="Preferred date" htmlFor="bk-date" error={errors.date}>
            <input
              id="bk-date"
              type="date"
              min={today}
              value={form.date}
              onChange={set("date")}
              aria-invalid={!!errors.date}
              className={`${cls("date")} [color-scheme:dark]`}
            />
          </Field>
          <Field label="Preferred time" htmlFor="bk-time">
            <select id="bk-time" value={form.time} onChange={set("time")} className={cls("time")}>
              {VISIT_SLOTS.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </Field>
        </div>
      )}

      <Field
        label={isEnquiry ? "Your enquiry" : "Anything we should know"}
        htmlFor="bk-message"
        optional={!isEnquiry}
        error={errors.message}
      >
        <textarea
          id="bk-message"
          rows={4}
          value={form.message}
          onChange={set("message")}
          aria-invalid={!!errors.message}
          className={`${cls("message")} resize-y`}
        />
      </Field>

      <div className="flex flex-wrap items-center justify-between gap-5 pt-2">
        <p className="m-0 max-w-[320px] font-mono text-[8.5px] leading-[1.8] tracking-[0.14em] text-[#F5F1E8]/38 uppercase">
          We only use your details to arrange this visit.
        </p>
        <button
          type="submit"
          className="cursor-pointer rounded-[1px] bg-[#C4A06A] px-[34px] py-[17px] font-mono text-[10px] tracking-[0.22em] whitespace-nowrap text-[#0a0e14] uppercase transition-colors hover:bg-[#F5F1E8]"
        >
          {isEnquiry ? "Send Enquiry" : "Request Visit"}
        </button>
      </div>
    </form>
  );
}
