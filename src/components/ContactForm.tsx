"use client";

import { useId, useState, type FormEvent } from "react";
import type { Locale } from "@/lib/i18n";
import { site } from "@/lib/site";
import { pages, ui } from "@/content/copy";

const copy = pages.contact;

/**
 * Enquiry form without a backend: it composes an e-mail in the visitor's mail app.
 * TODO: switch to a server action + e-mail service (e.g. Resend) when ready.
 */
export function ContactForm({ lang }: { lang: Locale }) {
  const id = useId();
  const [topic, setTopic] = useState<keyof typeof copy.topics>("stay");

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    const fields: [string, string][] = [
      [copy.name[lang], get("name")],
      [copy.email[lang], get("email")],
      [copy.phone[lang], get("phone")],
      [ui.checkIn[lang], get("checkin")],
      [ui.checkOut[lang], get("checkout")],
      [ui.guests[lang], get("guests")],
    ];
    const lines = [...fields.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`), "", get("message")];
    const subject = `${copy.topics[topic][lang]} — ${get("name")}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
  }

  const label = "eyebrow block text-[0.62rem] text-muted";

  return (
    <form onSubmit={submit} className="grid gap-7 sm:grid-cols-2">
      <fieldset className="sm:col-span-2">
        <legend className={label}>{copy.topic[lang]}</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {(Object.keys(copy.topics) as (keyof typeof copy.topics)[]).map((t) => (
            <label
              key={t}
              className={`cursor-pointer border px-4 py-2 text-sm transition-colors ${
                topic === t ? "border-ink bg-ink text-ivory" : "border-stone hover:border-ink"
              }`}
            >
              <input type="radio" name="topic" value={t} checked={topic === t} onChange={() => setTopic(t)} className="sr-only" />
              {copy.topics[t][lang]}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="sm:col-span-2">
        <label htmlFor={`${id}-name`} className={label}>
          {copy.name[lang]} *
        </label>
        <input id={`${id}-name`} name="name" required autoComplete="name" className="field" />
      </div>
      <div>
        <label htmlFor={`${id}-email`} className={label}>
          {copy.email[lang]} *
        </label>
        <input id={`${id}-email`} name="email" type="email" required autoComplete="email" className="field" />
      </div>
      <div>
        <label htmlFor={`${id}-phone`} className={label}>
          {copy.phone[lang]}
        </label>
        <input id={`${id}-phone`} name="phone" type="tel" autoComplete="tel" className="field" />
      </div>
      <div>
        <label htmlFor={`${id}-in`} className={label}>
          {ui.checkIn[lang]}
        </label>
        <input id={`${id}-in`} name="checkin" type="date" className="field" />
      </div>
      <div>
        <label htmlFor={`${id}-out`} className={label}>
          {ui.checkOut[lang]}
        </label>
        <input id={`${id}-out`} name="checkout" type="date" className="field" />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor={`${id}-guests`} className={label}>
          {ui.guests[lang]}
        </label>
        <input id={`${id}-guests`} name="guests" inputMode="numeric" className="field" />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor={`${id}-msg`} className={label}>
          {copy.message[lang]} *
        </label>
        <textarea id={`${id}-msg`} name="message" required rows={5} className="field resize-y" />
      </div>
      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center">
        <button type="submit" className="btn btn-primary">
          {copy.send[lang]}
        </button>
        <p className="text-xs text-muted">{copy.formNote[lang]}</p>
      </div>
    </form>
  );
}
