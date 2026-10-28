"use client";

import { useRef, useState } from "react";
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
 *
 * Both actions are plain links rather than window.open(), which in-app
 * browsers (Instagram, Facebook) and some phones block. A mailto: link does
 * nothing when no mail app is set up, so after it is used the address is
 * shown with a button to copy the message.
 */
export function EnquiryForm({ locale, initial = "" }: { locale: Locale; initial?: string }) {
  const d = t(locale);
  const f = d.contact.fields;

  const [name, setName] = useState("");
  const [slug, setSlug] = useState(initial);
  const [dates, setDates] = useState("");
  const [guests, setGuests] = useState("");
  const [message, setMessage] = useState("");
  const [missing, setMissing] = useState(false);
  const [mailTried, setMailTried] = useState(false);
  const [copied, setCopied] = useState(false);
  const select = useRef<HTMLSelectElement>(null);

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

  /** Stops a send while no property is chosen, and says why. */
  const guard = (e: React.SyntheticEvent) => {
    if (contact) return true;
    e.preventDefault();
    setMissing(true);
    select.current?.focus();
    select.current?.scrollIntoView({ block: "center", behavior: "smooth" });
    return false;
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(body);
    } catch {
      // No Clipboard API outside a secure context: fall back to a selection.
      const area = document.createElement("textarea");
      area.value = body;
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.append(area);
      area.select();
      document.execCommand("copy");
      area.remove();
    }
    setCopied(true);
  };

  return (
    <form
      className="mt-10"
      onSubmit={(e) => {
        e.preventDefault();
        guard(e);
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
            ref={select}
            required
            aria-invalid={missing}
            aria-describedby={missing ? "ef-property-error" : undefined}
            value={slug}
            onChange={(e) => {
              setSlug(e.target.value);
              setMissing(false);
              setMailTried(false);
            }}
            className={`${field} ${missing ? "border-brass-deep" : ""}`}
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
          {missing && (
            <p id="ef-property-error" role="alert" className="mt-2 text-[0.8125rem] text-brass-deep">
              {d.contact.pickFirst}
            </p>
          )}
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
        <a
          href={contact ? waLink(contact, body) : "#ef-property"}
          target={contact ? "_blank" : undefined}
          rel="noopener noreferrer"
          onClick={guard}
          className="inline-flex items-center bg-ink px-8 py-4 text-[0.8125rem] tracking-[0.16em] uppercase text-bone transition-colors hover:bg-brass-deep"
        >
          {d.contact.sendWhatsapp}
        </a>
        <a
          href={contact ? mailLink(contact, subject, body) : "#ef-property"}
          onClick={(e) => {
            if (guard(e)) {
              setMailTried(true);
              setCopied(false);
            }
          }}
          className="inline-flex items-center border border-line px-8 py-4 text-[0.8125rem] tracking-[0.16em] uppercase transition-colors hover:border-brass hover:text-brass-deep"
        >
          {d.contact.sendEmail}
        </a>
      </div>

      {mailTried && contact && (
        <div className="mt-6 border-l-2 border-brass bg-bone-deep px-5 py-4 text-[0.875rem] leading-[1.7] text-ink-soft">
          <p>
            {d.contact.mailFallback}{" "}
            <span className="select-all text-ink">{contact.email}</span>
          </p>
          <button
            type="button"
            onClick={copy}
            className="mt-3 text-[0.75rem] tracking-[0.16em] uppercase text-ink underline underline-offset-4 hover:text-brass-deep"
          >
            {copied ? d.contact.copied : d.contact.copyMessage}
          </button>
        </div>
      )}
    </form>
  );
}
