/**
 * Which original photographs appear on the site, and in what order.
 *
 * Keys match `photoKey` in src/content/properties.ts. Each list is the gallery
 * order; the first file becomes 01.jpg, the second 02.jpg, and so on, and the
 * `hero` / `bedrooms` indices in properties.ts refer to those positions.
 *
 * Paths are relative to PHOTOS_SRC (one folder per WeTransfer delivery).
 * To add, remove or reorder photos: edit this list, then `npm run assets:photos`
 * (and `npm run assets:heroes` if a hero moved).
 */

const MEGEVE = "wetransfer_chalet-megeve_2026-10-27_1348";
const PERLE = "wetransfer_perle-des-sables_2026-10-27_1536";
const CASA = "wetransfer_villa-kasbah-des-sables_2026-10-27_1407";
const INAIA = "wetransfer_villa-inaia_2026-10-27_1448";
const HATARI = "wetransfer_villa-hatari_2026-10-27_1331";
const TARITA = "wetransfer_villa-tarita_2026-10-27_1258";
const COCON = "wetransfer_cocon-des-sables_2026-10-28_0906";

const from = (dir, files) => files.map((f) => `${dir}/${f}`);

export const SELECTION = {
  // The estate as a whole: the best of each house, then the shared grounds.
  // Keep in step with `photoHouses` on the estate in properties.ts.
  domaine: [
    `${PERLE}/Oliviers foisonnants, pelouse subtilement ravivée.png`, // 01 hero
    `${PERLE}/P159_vue_ensemble_V3 2.png`,
    `${PERLE}/Etoile Des Sables-82.jpg`,
    `${COCON}/02_DSC_2902_vue_perspective_soir copie.jpg`,
    `${CASA}/DSC_2686-HDR.jpg`,
    `${PERLE}/Etoile Des Sables-98.jpg`,
    `${PERLE}/P149.jpg`,
    `${CASA}/DSC_2653-HDR.jpg`,
    `${COCON}/04_DSC_2818_vue_terrasse_jour copie.jpg`,
    `${PERLE}/Etoile Des Sables-85.jpg`,
    `${PERLE}/P145.jpg`,
    `${CASA}/11.jpg`,
    `${COCON}/DSC_2800-HDR.jpg`,
    `${PERLE}/P121.jpg`,
    `${CASA}/DSC_2899-HDR.jpg`,
    `${CASA}/DSC00229.jpg`,
    `${PERLE}/DSC_2797-HDR 3.jpg`,
    `${PERLE}/Etoile Des Sables-51.jpg`,
  ],

  perle: from(PERLE, [
    "Etoile Des Sables-82.jpg", // 01 hero: pool under the olive tree
    "Etoile Des Sables-83.jpg",
    "Etoile Des Sables-98.jpg",
    "P131.jpg",
    "Etoile Des Sables-97.jpg",
    "P149.jpg",
    "Etoile Des Sables-56.jpg",
    "Etoile Des Sables-85.jpg",
    "Etoile Des Sables-12.jpg",
    "P121.jpg",
    "DSC_0056-HDR.jpg",
    "P103.jpg",
    "P104.jpg",
    "P145.jpg",
    "P154 copie.jpg",
    "P16 copie.jpg",
    "P107.jpg",
    "P135.jpg",
    "P109 copie 2.jpg",
    "P110 copie.jpg",
    "WhatsApp Image 2026-10-27 at 09.23.54.jpeg",
    "DSC_0089-HDR.jpg",
    "DSC_0098-HDR.jpg",
    "Etoile Des Sables-96.jpg",
    "DSC_2842-HDR.jpg",
    "P116.jpg",
    "P120.jpg",
    "P24.jpg",
    "Etoile Des Sables-68.jpg",
    "P127.jpg", // 30 bedroom
    "P39.jpg", // 31 bedroom
    "P42.jpg", // 32 bedroom
    "P47.jpg",
    "P57.jpg", // 34 bedroom
    "P79.jpg", // 35 bedroom
    "P81.jpg", // 36 bedroom
    "P93.jpg",
    "P56 copie.jpg",
    "P26 copie.jpg",
    "P91 copie.jpg",
    "Etoile Des Sables-18.jpg",
    "Etoile Des Sables-22.jpg",
    "Etoile Des Sables-35.jpg",
    "Etoile Des Sables-69.jpg",
    "Etoile Des Sables-72.jpg",
    "P62.jpg",
    "P64.jpg",
    "Etoile Des Sables-15.jpg",
    "P29.jpg",
    "Etoile Des Sables-16.jpg",
    "P30.jpg",
    "P34.jpg",
    "P136.jpg",
    "P28.jpg",
    "Etoile Des Sables-76.jpg",
    "Etoile Des Sables-51.jpg",
  ]),

  casa: from(CASA, [
    "DSC_2686-HDR.jpg", // 01 hero
    "DSC_2689-HDR.jpg",
    "DSC_2899-HDR.jpg",
    "DSC_2653-HDR.jpg",
    "DSC_2665-HDR.jpg",
    "DSC_2668-HDR.jpg",
    "DSC_2893-HDR.jpg",
    "11.jpg",
    "3.jpg",
    "DSC_2623-HDR.jpg",
    "DSC_2644-HDR.jpg",
    "DSC_2782-HDR.jpg",
    "IMG_6798.jpg",
    "DSC00229.jpg",
    "DSC_2695-HDR.jpg", // 15 bedroom
    "DSC_2710-HDR.jpg", // 16 bedroom
    "DSC_2737-HDR.jpg", // 17 bedroom
    "DSC_2743-HDR.jpg", // 18 bedroom
    "DSC_2764-HDR.jpg", // 19 bedroom
    "IMG_6779.jpg",
    "DSC_2704-HDR.jpg",
    "DSC_2758-HDR.jpg",
    "DSC_2770-HDR.jpg",
    "DSC_2746-HDR.jpg",
    "DSC_2749-HDR.jpg",
    "DSC_2788-HDR.jpg",
    "DSC_2797-HDR.jpg",
  ]),

  cocon: from(COCON, [
    "02_DSC_2902_vue_perspective_soir copie.jpg", // 01 hero
    "01_DSC_2821_vue_ensemble_jour copie.jpg",
    "03_DSC_2911_vue_ensemble_soir copie.jpg",
    "04_DSC_2818_vue_terrasse_jour copie.jpg",
    "DSC_2800-HDR.jpg",
    "DSC_2812-HDR.jpg",
    "DSC_2815-HDR.jpg",
    "DSC_2827-HDR.jpg", // 08 bedroom
    "DSC_2839-HDR.jpg", // 09 desk by the window, bedroom side
    "DSC_2824-HDR.jpg",
  ]),

  inaia: from(INAIA, [
    "3 2.jpg", // 01 hero
    "2.jpg",
    "IMG_7733.jpg",
    "DSC_5642-HDR.jpg",
    "DSC_5615-HDR.jpg",
    "DSC_5639-HDR.jpg",
    "DSC_5417-HDR.jpg",
    "DSC_5402-HDR.jpg",
    "DSC_5405-HDR.jpg",
    "DSC_5414-HDR.jpg",
    "IMG_7716.jpg",
    "IMG_7713.jpg",
    "DSC_5450-HDR.jpg",
    "DSC_5594-HDR.jpg",
    "DSC_5600-HDR.jpg",
    "DSC_5576-HDR.jpg",
    "DSC_5465-HDR.jpg", // 17 bedroom
    "DSC_5483-HDR.jpg", // 18 bedroom
    "DSC_5495-HDR.jpg", // 19 bedroom
    "DSC_5516-HDR.jpg", // 20 bedroom
    "DSC_5540-HDR.jpg", // 21 bedroom
    "IMG_7680.jpg",
    "IMG_7690.jpg",
    "DSC_5474-HDR.jpg",
    "DSC_5492-HDR.jpg",
    "DSC_5510-HDR.jpg",
    "DSC_5525-HDR.jpg",
    "DSC_5561-HDR.jpg",
    "DSC_5531-HDR.jpg",
    "IMG_7710.jpg",
  ]),

  megeve: from(MEGEVE, [
    "Chalet alpin sous une neige abondante.png", // 01 hero
    "DJI_0198.jpg",
    "_DSF3711-2.jpg",
    "_DSF3364-2.jpg",
    "_DSF3540.jpg",
    "_DSF5909.jpg",
    "_DSF5241.jpg",
    "_DSF5346.jpg",
    "_DSF5163.jpg",
    "_DSF5402-2.jpg",
    "_DSF5534.jpg",
    "_DSF5363.jpg",
    "_DSF5811.jpg",
    "_DSF5614.jpg",
    "_DSF5590.jpg", // 15 bedroom
    "_DSF5779.jpg", // 16 bedroom
    "_DSF6092.jpg", // 17 bedroom
    "_DSF6129.jpg",
    "_DSF6169.jpg", // 19 bedroom
    "_DSF6670.jpg", // 20 bedroom
    "_DSF5674.jpg",
    "_DSF6049.jpg",
    "_DSF6715.jpg",
    "_DSF6747.jpg",
  ]),

  hatari: from(HATARI, [
    "Hatari_29HR.jpg", // 01 hero
    "Hatari_43HR.jpg",
    "Hatari_47HR.jpg",
    "Hatari_49HR.jpg",
    "Hatari_51HR.jpg",
    "Hatari_25HR.jpg",
    "HatariHR.jpg",
    "Hatari_56HR.jpg", // 08 bedroom
    "Hatari_57HR.jpg",
    "Hatari_62HR.jpg", // 10 bedroom
    "Hatari_70HR.jpg",
    "Hatari_73HR.jpg", // 12 bedroom
    "Hatari_61HR.jpg",
    "Hatari_66HR.jpg",
    "Hatari_67HR.jpg",
  ]),

  tarita: from(TARITA, [
    "Tarita_18HR.jpg", // 01 hero
    "Tarita_92HR.jpg",
    "Tarita_84HR.jpg",
    "Tarita_46HR.jpg",
    "Tarita_71HR.jpg",
    "Tarita_76HR.jpg",
    "Tarita_10HR.jpg",
    "Tarita_40HR.jpg",
    "Tarita_2HR.jpg",
    "Tarita_100HR.jpg", // 10 bedroom
    "Tarita_103HR.jpg",
    "Hatari_76HR.jpg", // 12 bedroom
    "Tarita_112HR.jpg", // 13 bedroom
    "taritaold-13.jpg", // 14 bedroom
    "Tarita_106HR.jpg",
    "Hatari_80HR.jpg",
    "Hatari_82HR.jpg",
    "Tarita_58HR.jpg",
    "Tarita_98HR.jpg",
  ]),
};
