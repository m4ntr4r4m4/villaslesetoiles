import type { Metadata } from "next";
import { ReviewsScreen } from "@/components/ReviewsScreen";
import { t } from "@/content/dictionary";
import { languages, routes } from "@/lib/routes";

// The reviews page has a translated segment, so each language has its own route.
export const dynamicParams = false;
export const generateStaticParams = () => [{ locale: "en" }];

export const metadata: Metadata = {
  title: t("en").reviews.title,
  description: t("en").reviews.intro,
  alternates: {
    canonical: routes.reviews("en"),
    languages: languages(routes.reviews),
  },
};

export default function ReviewsPage() {
  return <ReviewsScreen locale="en" />;
}
