import { t } from "@/content/dictionary";
import { CONTACTS, mailLink, waLink, type DestinationKey, type Locale } from "@/content/site";

type Props = {
  locale: Locale;
  destination: DestinationKey;
  /** Pre-filled message, when the enquiry is about a given property. */
  message?: string;
  subject?: string;
  /** Names of the properties this team looks after. */
  covers?: string[];
  /** Direct booking page for the property, when the team has one. */
  bookingUrl?: string;
};

/** The team in charge of one destination, with WhatsApp and email buttons. */
export function ContactCard({ locale, destination, message, subject, covers, bookingUrl }: Props) {
  const d = t(locale);
  const c = CONTACTS[destination];

  return (
    <div>
      <p className="display text-[1.6rem]">
        {c.label[locale]}
        {c.company && (
          <span className="ml-3 align-middle font-sans text-[0.8125rem] tracking-[0.04em] text-muted">
            {c.company}
          </span>
        )}
      </p>
      {covers && covers.length > 0 && (
        <p className="mt-1.5 text-[0.8125rem] leading-relaxed text-muted">
          {d.contact.forProperties} {covers.join(", ")}
        </p>
      )}
      <div className="mt-6 flex flex-wrap gap-3">
        <a
          href={waLink(c, message)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center bg-ink px-6 py-3.5 text-[0.75rem] tracking-[0.16em] uppercase text-bone transition-colors hover:bg-brass-deep"
        >
          {d.contact.whatsapp}
        </a>
        <a
          href={mailLink(c, subject ?? d.contact.subject, message)}
          className="inline-flex items-center border border-line px-6 py-3.5 text-[0.75rem] tracking-[0.16em] uppercase transition-colors hover:border-brass hover:text-brass-deep"
        >
          {d.contact.email}
        </a>
        {bookingUrl && (
          <a
            href={bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center border border-line px-6 py-3.5 text-[0.75rem] tracking-[0.16em] uppercase transition-colors hover:border-brass hover:text-brass-deep"
          >
            {d.contact.bookOnline}
          </a>
        )}
      </div>
      <p className="mt-4 text-[0.8125rem] text-muted">
        {c.phoneDisplay}
        <span className="mx-2 text-line">·</span>
        {d.contact.whatsappNote}
      </p>
      {bookingUrl && <p className="mt-1 text-[0.8125rem] text-muted">{d.contact.bookOnlineNote}</p>}
      {c.instagram && (
        <a
          href={`https://www.instagram.com/${c.instagram}/`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-1 inline-block py-1 text-[0.8125rem] text-muted underline-offset-4 hover:text-brass-deep hover:underline"
        >
          Instagram @{c.instagram}
        </a>
      )}
    </div>
  );
}
