"use client";

import { useId, useState, useSyncExternalStore, type FormEvent } from "react";
import type { Locale } from "@/lib/i18n";
import { useCurrency } from "@/lib/currency";
import { bookingUrl } from "@/lib/site";
import { ui } from "@/content/copy";
import { DateField } from "./DateField";

const iso = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const addDays = (value: string, days: number) => {
  const d = new Date(value + "T12:00:00");
  d.setDate(d.getDate() + days);
  return iso(d);
};

const noop = () => () => {};

type Props = { lang: Locale; variant?: "bar" | "stacked"; onDone?: () => void };

export function BookingForm({ lang, variant = "bar", onDone }: Props) {
  const id = useId();
  // Today's date on the client only (empty during server render).
  const today = useSyncExternalStore(noop, () => iso(new Date()), () => "");
  const [checkinInput, setCheckin] = useState("");
  const [checkoutInput, setCheckout] = useState("");
  // Prefilled with tonight (today → tomorrow) until the guest picks other dates.
  const checkin = checkinInput || today;
  const checkout = checkoutInput || (checkin ? addDays(checkin, 1) : "");
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const currency = useCurrency();

  function submit(e: FormEvent) {
    e.preventDefault();
    window.open(bookingUrl({ checkin, checkout, adults, children, currency, lang }), "_blank", "noopener");
    onDone?.();
  }

  const bar = variant === "bar";
  const label = "eyebrow block text-[0.62rem] text-muted";
  const cell = bar ? "flex-1 min-w-0 px-5 py-3 md:border-r border-stone" : "py-2";

  return (
    <form
      onSubmit={submit}
      className={
        bar
          ? "flex flex-col bg-ivory text-ink shadow-[0_20px_60px_-25px_rgba(0,0,0,0.45)] md:flex-row md:items-stretch"
          : "flex flex-col gap-4"
      }
      aria-label={ui.bookStay[lang]}
    >
      <div className={bar ? "grid grid-cols-2 md:contents" : "grid grid-cols-2 gap-4"}>
        <div className={cell}>
          <label htmlFor={`${id}-in`} className={label}>
            {ui.checkIn[lang]}
          </label>
          <DateField
            compact
            id={`${id}-in`}
            min={today}
            value={checkin}
            onChange={(v) => {
              setCheckin(v);
              if (v && checkout <= v) setCheckout(addDays(v, 1));
            }}
          />
        </div>
        <div className={cell}>
          <label htmlFor={`${id}-out`} className={label}>
            {ui.checkOut[lang]}
          </label>
          <DateField compact id={`${id}-out`} min={checkin ? addDays(checkin, 1) : today} value={checkout} onChange={setCheckout} />
        </div>
      </div>
      <div className={bar ? "grid grid-cols-2 border-t border-stone md:contents" : "grid grid-cols-2 gap-4"}>
        <div className={cell}>
          <label htmlFor={`${id}-a`} className={label}>
            {ui.adults[lang]}
          </label>
          <select
            id={`${id}-a`}
            className="field border-0! py-1!"
            value={adults}
            onChange={(e) => setAdults(Number(e.target.value))}
          >
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </div>
        <div className={cell}>
          <label htmlFor={`${id}-c`} className={label}>
            {ui.children[lang]}
          </label>
          <select
            id={`${id}-c`}
            className="field border-0! py-1!"
            value={children}
            onChange={(e) => setChildren(Number(e.target.value))}
          >
            {[0, 1, 2, 3, 4].map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </div>
      </div>
      <button type="submit" className={`btn btn-primary ${bar ? "md:min-w-56" : "w-full"}`}>
        {ui.checkAvailability[lang]}
      </button>
    </form>
  );
}
