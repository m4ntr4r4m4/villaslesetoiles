import Link from "next/link";
import { DESTINATIONS, ESTATES, propertiesOf } from "@/content/properties";
import { t } from "@/content/dictionary";
import { CONTACTS, SITE, waLink, type Locale } from "@/content/site";
import { routes } from "@/lib/routes";

export function Footer({ locale }: { locale: Locale }) {
  const d = t(locale);

  return (
    <footer className="bg-night text-bone">
      <div className="mx-auto max-w-[80rem] px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            <p className="display text-2xl tracking-[0.24em] uppercase">
              Villas Les Étoiles
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-bone/55">
              {d.footer.tagline}
            </p>
            <p className="mt-6 text-sm text-bone/70">
              {SITE.owner.name}
              <span className="mx-2 text-bone/30">—</span>
              <span className="text-bone/55">{SITE.owner.role[locale]}</span>
            </p>
          </div>

          {DESTINATIONS.map((dest) => {
            const estates = ESTATES.filter((e) => e.destination === dest.key);
            const singles = propertiesOf(dest.key).filter((p) => !p.estate);
            const contact = CONTACTS[dest.key];
            return (
              <nav key={dest.key} aria-label={dest.name[locale]}>
                <h2 className="text-[0.7rem] tracking-[0.2em] uppercase text-brass">
                  {dest.name[locale]}
                </h2>
                <ul className="mt-5 space-y-1.5">
                  {[...estates, ...singles].map((x) => (
                    <li key={x.slug}>
                      <Link
                        href={routes.property(locale, x.slug)}
                        className="inline-block py-1 text-sm text-bone/70 transition-colors hover:text-bone"
                      >
                        {x.title}
                      </Link>
                    </li>
                  ))}
                </ul>
                <p className="mt-5 text-xs text-bone/50">{contact.label[locale]}</p>
                <a
                  href={waLink(contact)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block py-1 text-sm text-bone/70 transition-colors hover:text-bone"
                >
                  WhatsApp {contact.phoneDisplay}
                </a>
                {contact.instagram && (
                  <a
                    href={`https://www.instagram.com/${contact.instagram}/`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block py-1 text-sm text-bone/70 transition-colors hover:text-bone"
                  >
                    Instagram @{contact.instagram}
                  </a>
                )}
              </nav>
            );
          })}
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-bone/10 pt-7 text-xs text-bone/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {SITE.name}. {d.footer.rights}
            <span className="mx-2.5 text-bone/25">·</span>
            <Link href={routes.reviews(locale)} className="underline-offset-4 hover:underline">
              {d.nav.reviews}
            </Link>
            <span className="mx-2.5 text-bone/25">·</span>
            <Link href={routes.contact(locale)} className="underline-offset-4 hover:underline">
              {d.nav.contact}
            </Link>
          </p>
          <p>
            {d.footer.photoCredit}{" "}
            <a
              href={`https://${SITE.credit}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block py-1 underline underline-offset-4 transition-colors hover:text-bone/70"
            >
              {SITE.credit}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
