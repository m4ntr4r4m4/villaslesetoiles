import type { Metadata } from "next";
import { ReviewsScreen } from "@/components/ReviewsScreen";
import { t } from "@/content/dictionary";
import { languages, routes } from "@/lib/routes";

// The reviews page has a translated segment, so each language has its own route.
export const dynamicParams = false;
export const generateStaticParams = () => [{ locale: "fr" }];

export const metadata: Metadata = {
  title: t("fr").reviews.title,
  description: t("fr").reviews.intro,
  alternates: {
    canonical: routes.reviews("fr"),
    languages: languages(routes.reviews),
  },
};

export default function AvisPage() {
  return <ReviewsScreen locale="fr" />;
}
