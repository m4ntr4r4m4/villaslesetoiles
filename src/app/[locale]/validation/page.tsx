import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { DICT } from "@/content/dictionary";
import {
  DESTINATIONS,
  ESTATES,
  PROPERTIES,
  photoKeyOf,
  type Estate,
  type Property,
} from "@/content/properties";
import { CONTACTS, LOCALES, SITE, type I18n } from "@/content/site";
import { photosOf } from "@/lib/photos";
import { routes } from "@/lib/routes";

/**
 * Proofreading sheet for the owner (cahier des charges §6 and §10): every text
 * of the site side by side in the three languages, what is still missing, and
 * the photographs in their published order. Not linked, not indexed.
 */
export const dynamicParams = false;
export const generateStaticParams = () => [{ locale: "fr" }];

export const metadata: Metadata = {
  title: "Validation des textes",
  robots: { index: false, follow: false },
};

type Row = { label: string; value: I18n };

const th = "px-3 py-2 text-left text-[0.7rem] tracking-[0.16em] uppercase text-muted";
const td = "border-t border-line px-3 py-2.5 align-top text-[0.8125rem] leading-[1.6]";

function Table({ rows }: { rows: Row[] }) {
  if (!rows.length) return null;
  return (
    <div className="mt-4 overflow-x-auto">
      <table className="w-full min-w-[56rem] border-collapse">
        <thead>
          <tr>
            <th className={`${th} w-40`}>Élément</th>
            <th className={th}>Français</th>
            <th className={th}>English</th>
            <th className={th}>Español</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              <td className={`${td} text-muted`}>{r.label}</td>
              {LOCALES.map((l) => (
                <td key={l} className={td} lang={l}>
                  {r.value[l]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const many = (label: string, items: I18n[]) =>
  items.map((value, i) => ({ label: `${label} ${i + 1}`, value }));

function propertyRows(p: Property): Row[] {
  return [
    { label: "Type", value: p.kind },
    { label: "Lieu", value: p.locality },
    { label: "Accroche", value: p.tagline },
    ...many("Description", p.intro),
    ...p.highlights.map((h) => ({ label: "Point fort", value: h.label })),
    ...many("Équipement", p.amenities),
    ...many("Service inclus", p.included),
    ...many("Supplément", p.extras),
    ...many("Condition", p.conditions),
    ...(p.more ?? []).flatMap((sec) => [
      { label: "Rubrique", value: sec.heading },
      ...many(sec.heading.fr, sec.items),
    ]),
    ...(p.rates
      ? [
          ...p.rates.seasons.map((r) => ({
            label: `Tarif ${r.price} € · ${r.minNights} nuits min.`,
            value: r.season,
          })),
          ...p.rates.calendar.flatMap((c) => [
            { label: `Saison : ${c.season.fr}`, value: c.dates },
            ...(c.note ? [{ label: "Note de saison", value: c.note }] : []),
          ]),
          ...many("Note tarifs", p.rates.notes),
        ]
      : []),
    ...p.bedrooms.flatMap((b) => [
      { label: `Chambre (photos ${b.photos.join(", ")})`, value: b.name },
      ...(b.detail ? [{ label: "Literie", value: b.detail }] : []),
    ]),
    { label: "Carte", value: p.location.label },
    ...(p.location.access ? [{ label: "Accès", value: p.location.access }] : []),
  ];
}

function estateRows(e: Estate): Row[] {
  return [
    { label: "Type", value: e.kind },
    { label: "Accroche", value: e.tagline },
    ...many("Description", e.intro),
    ...many("Le domaine", e.grounds),
    { label: "Carte", value: e.location.label },
  ];
}

/** Flatten the UI dictionary into rows; functions are shown with sample values. */
function dictionaryRows(): Row[] {
  const rows: Row[] = [];
  const sample = (fn: unknown, path: string[]) => {
    const f = fn as (...a: unknown[]) => string;
    const numeric = path[0] === "spec" || ["counter", "showAll", "nights"].includes(path.at(-1)!);
    if (path.at(-1) === "rates") return f("2026/2027");
    return numeric ? f(6, 12) : f("[Nom]", "[Lieu]");
  };
  const walk = (node: Record<string, unknown>, path: string[]) => {
    for (const [k, v] of Object.entries(node)) {
      const here = [...path, k];
      if (here[0] === "langName") continue;
      if (typeof v === "string" || typeof v === "function") {
        const pick = (l: (typeof LOCALES)[number]) => {
          let x: unknown = DICT[l];
          for (const s of here) x = (x as Record<string, unknown>)[s];
          return typeof x === "function" ? sample(x, here) : String(x);
        };
        rows.push({
          label: here.join(" › "),
          value: { fr: pick("fr"), en: pick("en"), es: pick("es") },
        });
      } else if (v && typeof v === "object") {
        walk(v as Record<string, unknown>, here);
      }
    }
  };
  walk(DICT.fr as unknown as Record<string, unknown>, []);
  return rows;
}

function Pending({ items }: { items: string[] }) {
  if (!items.length) return null;
  return (
    <div className="mt-5 border-l-2 border-brass bg-bone-deep px-5 py-4">
      <p className="text-[0.7rem] tracking-[0.16em] uppercase text-brass-deep">
        À fournir ou à confirmer
      </p>
      <ul className="mt-2 list-disc space-y-1 pl-5 text-[0.875rem] leading-[1.6] text-ink-soft">
        {items.map((x) => (
          <li key={x}>{x}</li>
        ))}
      </ul>
    </div>
  );
}

function Photos({ photoKey }: { photoKey: string }) {
  const photos = photosOf(photoKey);
  return (
    <details className="mt-5">
      <summary className="cursor-pointer text-[0.8125rem] text-ink underline underline-offset-4">
        Ordre des photographies ({photos.length})
      </summary>
      <ol className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-6 lg:grid-cols-8">
        {photos.map((ph, i) => (
          <li key={ph.src} className="relative">
            <Image
              src={ph.src}
              alt=""
              width={ph.width}
              height={ph.height}
              sizes="160px"
              quality={60}
              className="aspect-[3/2] w-full object-cover"
            />
            <span className="absolute left-1 top-1 bg-night/75 px-1.5 text-[0.7rem] text-bone">
              {i + 1}
            </span>
          </li>
        ))}
      </ol>
    </details>
  );
}

export default function ValidationPage() {
  return (
    <div className="mx-auto max-w-[90rem] px-5 pb-24 pt-32 sm:px-8 sm:pt-40">
      <p className="overline">Document de travail — non publié</p>
      <h1 className="display mt-4 text-[clamp(2.25rem,5vw,3.5rem)]">Validation des textes</h1>
      <p className="mt-5 max-w-2xl text-[0.9375rem] leading-[1.8] text-ink-soft">
        Tous les textes du site, dans les trois langues, pour relecture avant la mise en
        ligne. Les encadrés indiquent les informations encore manquantes ou à confirmer ;
        elles ne s’affichent pas sur le site tant qu’elles ne sont pas renseignées.
      </p>

      <nav className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-[0.8125rem]">
        <a href="#contacts" className="underline underline-offset-4">Contacts</a>
        {[...ESTATES, ...PROPERTIES].map((x) => (
          <a key={x.slug} href={`#${x.slug}`} className="underline underline-offset-4">
            {x.title}
          </a>
        ))}
        <a href="#interface" className="underline underline-offset-4">Textes généraux</a>
      </nav>

      <section id="contacts" className="mt-16 scroll-mt-28 border-t border-line pt-8">
        <h2 className="display text-3xl">Contacts par destination</h2>
        <ul className="mt-5 space-y-2 text-[0.9375rem]">
          {DESTINATIONS.map((d) => {
            const c = CONTACTS[d.key];
            return (
              <li key={d.key}>
                <strong className="font-normal text-ink">{d.name.fr}</strong> — {c.label.fr},{" "}
                {c.phoneDisplay}, {c.email}
                {c.instagram && <>, Instagram @{c.instagram}</>}
                {c.provisional && (
                  <span className="ml-2 text-brass-deep">(provisoire — coordonnées définitives à fournir)</span>
                )}
              </li>
            );
          })}
          <li className="pt-2 text-ink-soft">
            Mention en bas de page : « {SITE.owner.name} — {SITE.owner.role.fr} »
          </li>
        </ul>
      </section>

      {DESTINATIONS.map((dest) => (
        <div key={dest.key}>
          {ESTATES.filter((e) => e.destination === dest.key).map((e) => (
            <section key={e.slug} id={e.slug} className="mt-16 scroll-mt-28 border-t border-line pt-8">
              <p className="overline">{dest.name.fr}</p>
              <h2 className="display mt-2 text-3xl">
                <Link href={routes.property("fr", e.slug)} className="hover:text-brass-deep">
                  {e.title}
                </Link>
              </h2>
              <Pending items={e.pending} />
              <Table rows={estateRows(e)} />
              <Photos photoKey={e.photoKey} />
            </section>
          ))}
          {PROPERTIES.filter((p) => p.destination === dest.key).map((p) => (
            <section key={p.slug} id={p.slug} className="mt-16 scroll-mt-28 border-t border-line pt-8">
              <p className="overline">{dest.name.fr}</p>
              <h2 className="display mt-2 text-3xl">
                <Link href={routes.property("fr", p.slug)} className="hover:text-brass-deep">
                  {p.title}
                </Link>
              </h2>
              <Pending items={p.pending} />
              <Table rows={propertyRows(p)} />
              {p.photoKey && <Photos photoKey={photoKeyOf(p)} />}
            </section>
          ))}
        </div>
      ))}

      <section id="interface" className="mt-16 scroll-mt-28 border-t border-line pt-8">
        <h2 className="display text-3xl">Textes généraux du site</h2>
        <p className="mt-3 text-[0.875rem] text-muted">
          Accueil, menus, formulaires, pied de page. Les valeurs entre crochets sont des exemples.
        </p>
        <Table
          rows={[
            ...DESTINATIONS.flatMap((d) => [
              { label: `${d.name.fr} › pays`, value: d.country },
              { label: `${d.name.fr} › accroche`, value: d.line },
            ]),
            ...dictionaryRows(),
          ]}
        />
      </section>
    </div>
  );
}
