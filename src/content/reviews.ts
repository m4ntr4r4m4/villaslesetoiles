import { LOCALE_TAG, type Locale } from "./site";

export type Review = {
  id: string;
  /** Language the testimonial was originally written in. */
  lang: Locale;
  title: string;
  author: string;
  /** Month of stay, as YYYY-MM. */
  stayed: string;
  body: string[];
  /** Property slug. Only add reviews guests actually left (cahier §5). */
  property: string;
};

export const REVIEWS: Review[] = [
  {
    id: "jeremie-c",
    lang: "fr",
    title: "Un excellent séjour",
    author: "Jeremie C.",
    stayed: "2020-03",
    property: "perle-des-sables-marrakech",
    body: [
      "Ma famille et moi avons adoré cette maison. Tout était vraiment très bien, l’agencement, la décoration, l’équipement et le personnel.",
      "La maison est très spacieuse et décorée avec beaucoup de goût. Les photos correspondent parfaitement à la maison, sauf que j’ai trouvé cela encore mieux arrivé sur place.",
      "Un séjour plus que recommandé par dix personnes d’un coup :-)",
    ],
  },
  {
    id: "alex-s",
    lang: "fr",
    title: "Merveilleux séjour",
    author: "Alex S.",
    stayed: "2019-08",
    property: "perle-des-sables-marrakech",
    body: [
      "Magnifique villa avec personnel aux petits soins. Le séjour fut parfait du début à la fin, merci à Julia et à son staff ! L’annonce correspond parfaitement à la villa, à réserver les yeux fermés !",
    ],
  },
  {
    id: "ruth-a",
    lang: "en",
    title: "Christmas in Marrakesh",
    author: "Ruth A.",
    stayed: "2019-12",
    property: "perle-des-sables-marrakech",
    body: [
      "As a family of 10 adults and three children, we spent a wonderful week celebrating my husband’s 60th and Christmas here.",
      "From the moment we arrived Amina and the girls looked after us all, cooking wonderful meals and making it the most memorable holiday we have ever had.",
      "The villa is huge and we all made use of the beautiful indoor and even the outdoor pool and gardens. We were blessed with clear warm weather and they even lit the outdoor fire so we could enjoy a barbecue outside.",
      "Totally magical and we will miss Amina and her staff very much.",
    ],
  },
  {
    id: "salim-k",
    lang: "en",
    title: "A beautiful private villa with 5 star hotel type service and facilities",
    author: "Salim K.",
    stayed: "2017-08",
    property: "perle-des-sables-marrakech",
    body: [
      "I stayed at the beautiful Villa Etoile Des Sables for 7 nights in August with 12 family members. The whole experience from the moment I contacted the owner Julia has been completely stress-free. Julia was very helpful in providing all the information, then once booked, her representative for the villa Anne Faris took over the correspondence as she lives in Marrakech and oversees the property.",
      "Anne was an absolute star as she organised the transport to collect us all from the airport, arranged our requested grocery shopping prior to our arrival and she was at the property on our arrival to welcome us. Anne provided us with all the details needed for excursions and also the “menu” of the mobile spa team who came to our villa to provide hammam and spa treatments.",
      "The facilities at this villa are of a very high quality and I must congratulate Julia for the amazing decor and attention to detail in the villa. A perfect blend of contemporary design with local and Asian furnishings. It works so well. The villa’s grounds are huge and so well maintained.",
      "Two pools to choose from and my family made great use of both. The indoor pool didn’t need heating as it was already quite warm and the outdoor pool was the perfect temp to cool you from the 40 degree heat. It’s 25m x 5m in size with the first 5m being shallow so it’s perfect for the younger children.",
      "All bedrooms have en suite bathrooms and are of a 5 star hotel standard including safe boxes in each room. There are 4 bedrooms in the main villa and 2 in the pavillon on the other side of the pool.",
      "I have nothing negative to say about this villa. If you really want luxury then look no further!",
    ],
  },
  {
    id: "eesheta-s",
    lang: "en",
    title: "Amazing villa with excellent staff",
    author: "Eesheta S.",
    stayed: "2019-08",
    property: "perle-des-sables-marrakech",
    body: [
      "Me and my family (11 altogether) stayed at this villa in August 2019. There is always a concern when you book a villa that the property will not be as nice as you expect. However, this villa did not disappoint. It was everything we expected based on the description and more. The villa and the grounds (including the swimming pool) are looked after very well.",
      "Amina and her team of staff are also excellent. The food prepared by the team was, on the whole, good. It is largely Moroccan, but as many in our group are vegetarian, they also made some non-Moroccan food such as lasagne and pizza, all of which was very good.",
      "Overall, we had a wonderful week at the villa and I would definitely recommend it.",
    ],
  },
  {
    id: "tommi-k",
    lang: "en",
    title: "Perfect villa for our remote office week",
    author: "Tommi K.",
    stayed: "2019-11",
    property: "perle-des-sables-marrakech",
    body: [
      "Our team of 12 people spent a remote office week here. The villa was perfect for our needs. The internet connection was very good and reliable. The villa itself was very spacious so every one of us managed to find a good and peaceful spot to work at.",
      "Amina and the other staff were brilliant and very helpful. They took very good care of us. I can highly recommend this villa.",
    ],
  },
];

/** "2019-08" -> "août 2019" / "August 2019" / "agosto de 2019". Build time only. */
export function formatStay(stayed: string, locale: Locale) {
  const [y, m] = stayed.split("-").map(Number);
  return new Intl.DateTimeFormat(LOCALE_TAG[locale], {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(y, m - 1, 1)));
}
