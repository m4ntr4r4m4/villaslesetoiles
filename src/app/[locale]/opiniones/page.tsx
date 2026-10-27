import type { Metadata } from "next";
import { ReviewsScreen } from "@/components/ReviewsScreen";
import { t } from "@/content/dictionary";
import { languages, routes } from "@/lib/routes";

// The reviews page has a translated segment, so each language has its own route.
export const dynamicParams = false;
export const generateStaticParams = () => [{ locale: "es" }];

export const metadata: Metadata = {
  title: t("es").reviews.title,
  description: t("es").reviews.intro,
  alternates: {
    canonical: routes.reviews("es"),
    languages: languages(routes.reviews),
  },
};

export default function OpinionesPage() {
  return <ReviewsScreen locale="es" />;
}
