import { t } from "@/content/dictionary";
import type { FactIcon, Property } from "@/content/properties";
import type { Locale } from "@/content/site";

/** Capacity figures first (only those we know), then the property's highlights. */
export function factsOf(p: Property, locale: Locale): { icon: FactIcon; label: string }[] {
  const s = t(locale).spec;
  const c = p.capacity;
  const out: { icon: FactIcon; label: string }[] = [];
  if (c.area) out.push({ icon: "area", label: s.area(c.area) });
  if (c.bedrooms) out.push({ icon: "bed", label: s.bedrooms(c.bedrooms) });
  if (c.bathrooms) out.push({ icon: "bath", label: s.bathrooms(c.bathrooms) });
  if (c.guests) out.push({ icon: "guests", label: s.guests(c.guests) });
  for (const h of p.highlights) out.push({ icon: h.icon, label: h.label[locale] });
  return out;
}
