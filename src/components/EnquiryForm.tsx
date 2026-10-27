"use client";

import { useState } from "react";
import { t } from "@/content/dictionary";
import { DESTINATIONS, ESTATES, PROPERTIES } from "@/content/properties";
import { CONTACTS, mailLink, waLink, type DestinationKey, type Locale } from "@/content/site";

/** Everything a visitor can enquire about, with the team that handles it. */
const OPTIONS = [...ESTATES, ...PROPERTIES].map((x) => ({
  slug: x.slug,
  title: x.title,
  destination: x.destination as DestinationKey,
}));

/**
 * There is no server: the form composes a message and hands it to WhatsApp
 * or to the visitor's mail client, pre-filled and addressed to the team in
 * charge of the chosen property's destination.
 */
export function EnquiryForm({ locale, initial = "" }: { locale: Locale; initial?: string }) {
  const d = t(locale);
  const f = d.contact.fields;

  const [name, setName] = useState("");
  const [slug, setSlug] = useState(initial);
  const [dates, setDates] = useState("");
  const [guests, setGuests] = useState("");
  const [message, setMessage] = useState("");

  const chosen = OPTIONS.find((o) => o.slug === slug);
  const contact = chosen ? CONTACTS[chosen.destination] : undefined;

  // French puts a space before the colon; English and Spanish do not.
  const sep = locale === "fr" ? " : " : ": ";

  const body = (() => {
    const lines = [d.contact.greeting, "", d.contact.intro2, ""];
    if (chosen) lines.push(`${f.property}${sep}${chosen.title}`);
    if (dates) lines.push(`${f.dates}${sep}${dates}`);
    if (guests) lines.push(`${f.guests}${sep}${guests}`);
    if (message) lines.push("", message);
    if (name) lines.push("", name);
    return lines.join("\n");
  })();

  const subject = chosen ? `${d.contact.subject} — ${chosen.title}` : d.contact.subject;

  const field =
    "mt-2 w-full border border-line bg-bone px-4 py-3 text-[0.9375rem] text-ink transition-colors placeholder:text-muted/70 focus:border-brass focus:outline-none";
  const label = "block text-[0.7rem] tracking-[0.18em] uppercase text-muted";

  return (
    <form
      className="mt-10"
      onSubmit={(e) => {
        e.preventDefault();
        if (contact) window.open(waLink(contact, body), "_blank", "noopener");
      }}
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label className={label} htmlFor="ef-property">
            {f.property}
          </label>
          <select
            id="ef-property"
            name="property"
            required
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
            className={field}
          >
            <option value="" disabled>
              {f.chooseProperty}
            </option>
            {DESTINATIONS.map((dest) => (
              <optgroup key={dest.key} label={dest.name[locale]}>
                {OPTIONS.filter((o) => o.destination === dest.key).map((o) => (
                  <option key={o.slug} value={o.slug}>
                    {o.title}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
          {contact && (
            <p className="mt-2 text-[0.8125rem] text-muted" aria-live="polite">
              {d.contact.sendingTo}
              {sep}
              {contact.label[locale]} · {contact.phoneDisplay}
            </p>
          )}
        </div>

        <div>
          <label className={label} htmlFor="ef-name">
            {f.name}
          </label>
          <input
            id="ef-name"
            name="name"
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={field}
          />
        </div>

        <div>
          <label className={label} htmlFor="ef-dates">
            {f.dates}
          </label>
          <input
            id="ef-dates"
            name="dates"
            value={dates}
            onChange={(e) => setDates(e.target.value)}
            placeholder={f.datesPlaceholder}
            className={field}
          />
        </div>

        <div className="sm:col-span-2">
          <label className={label} htmlFor="ef-guests">
            {f.guests}
          </label>
          <input
            id="ef-guests"
            name="guests"
            value={guests}
            onChange={(e) => setGuests(e.target.value)}
            placeholder={f.guestsPlaceholder}
            className={field}
          />
        </div>

        <div className="sm:col-span-2">
          <label className={label} htmlFor="ef-message">
            {f.message}
          </label>
          <textarea
            id="ef-message"
            name="message"
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={f.messagePlaceholder}
            className={`${field} resize-y`}
          />
        </div>
      </div>

      <div className="mt-8 flex flex-wrap gap-4">
        <button
          type="submit"
          className="inline-flex items-center bg-ink px-8 py-4 text-[0.8125rem] tracking-[0.16em] uppercase text-bone transition-colors hover:bg-brass-deep"
        >
          {d.contact.sendWhatsapp}
        </button>
        <button
          type="button"
          onClick={(e) => {
            const form = e.currentTarget.form;
            if (!contact) {
              form?.reportValidity();
              return;
            }
            window.location.href = mailLink(contact, subject, body);
          }}
          className="inline-flex items-center border border-line px-8 py-4 text-[0.8125rem] tracking-[0.16em] uppercase transition-colors hover:border-brass hover:text-brass-deep"
        >
          {d.contact.sendEmail}
        </button>
      </div>
    </form>
  );
}
