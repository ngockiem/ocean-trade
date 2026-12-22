import translationsRaw from "./translations.json";
import postsRaw from "./posts.json";
import topicsRaw from "./topics.json";
import type { PageTranslations, PostData, ProductItem, TopicData } from "./types";

export const translations = translationsRaw as {
  home: PageTranslations;
  about: PageTranslations;
  products: PageTranslations;
  trade: PageTranslations;
  quality: PageTranslations;
  newsI18n: PageTranslations;
  postI18n: PageTranslations;
  topicI18n: PageTranslations;
  contact: PageTranslations;
};

export const postsMap = postsRaw as unknown as Record<string, PostData>;
export const postSlugs = Object.keys(postsMap);
export const postsList: PostData[] = postSlugs.map((slug) => postsMap[slug]);

export const topicsMap = topicsRaw as unknown as Record<string, TopicData>;
export const topicSlugs = Object.keys(topicsMap);
export const topicsList: TopicData[] = topicSlugs.map((slug) => topicsMap[slug]);

export const heroSlides = [
  {
    src: "/images/hero_slide_01_seafood_on_ice.webp",
    alt: "Premium shrimp, salmon, squid, and white fish arranged on natural crushed ice",
  },
  {
    src: "/images/hero_slide_02_fresh_salmon_fillets.webp",
    alt: "Fresh Atlantic salmon fillets and king prawns on crushed ice with studio lighting",
  },
  {
    src: "/images/hero_slide_03_international_container_port.webp",
    alt: "International container port and refrigerated cargo vessels at dusk",
  },
];

export const seafoodProducts: ProductItem[] = [
  {
    id: "shrimp",
    num: "01 — SEAFOOD",
    division: "seafood",
    img: "/images/product_seafood_vannamei_black_tiger_shrimp.webp",
    alt: "Raw black tiger prawns and vannamei shrimp arranged on crushed ice",
    tagKey: "sea_tag_export",
    titleKey: "prod_shrimp_title",
    descKey: "prod_shrimp_desc",
    inquireName: "Vannamei & Black Tiger Shrimp",
    specs: [
      { labelKey: "spec_forms", valueKey: "prod_shrimp_forms" },
      { labelKey: "spec_freezing", valueText: "IQF / Semi-IQF / Block" },
    ],
  },
  {
    id: "salmon",
    num: "02 — SEAFOOD",
    division: "seafood",
    img: "/images/product_seafood_atlantic_salmon_fillets.webp",
    alt: "Fresh Atlantic salmon fillets on crushed ice",
    tagKey: "sea_tag_import",
    titleKey: "prod_salmon_title",
    descKey: "prod_salmon_desc",
    inquireName: "Atlantic Salmon Fillets & Portions",
    specs: [
      { labelKey: "spec_forms", valueKey: "prod_salmon_forms" },
      { labelKey: "spec_packaging", valueKey: "prod_salmon_pack" },
    ],
  },
  {
    id: "pangasius",
    num: "03 — SEAFOOD",
    division: "seafood",
    img: "/images/product_seafood_pangasius_white_fish_fillets.webp",
    alt: "Trimmed white fish and pangasius fillets on crushed ice",
    tagKey: "sea_tag_export",
    titleKey: "prod_fish_title",
    descKey: "prod_fish_desc",
    inquireName: "Pangasius & White Fish Fillets",
    specs: [
      { labelKey: "spec_forms", valueKey: "prod_fish_forms" },
      { labelKey: "spec_freezing", valueText: "IQF / Interleaved Block" },
    ],
  },
  {
    id: "squid-octopus",
    num: "04 — SEAFOOD",
    division: "seafood",
    img: "/images/product_seafood_squid_octopus.webp",
    alt: "Cleaned squid tubes, rings, and whole octopus on crushed ice",
    tagKey: "sea_tag_export",
    titleKey: "prod_squid_title",
    descKey: "prod_squid_desc",
    inquireName: "Squid & Octopus Lines",
    specs: [
      { labelKey: "spec_forms", valueKey: "prod_squid_forms" },
      { labelKey: "spec_freezing", valueText: "IQF / Block Frozen" },
    ],
  },
  {
    id: "tuna",
    num: "05 — SEAFOOD",
    division: "seafood",
    img: "/images/product_seafood_yellowfin_tuna_loins_steaks.webp",
    alt: "Fresh deep-red yellowfin tuna loins and saku blocks on crushed ice",
    tagKey: "sea_tag_vn_export",
    titleKey: "prod_tuna_title",
    descKey: "prod_tuna_desc",
    inquireName: "Yellowfin Tuna Loins & Steaks",
    specs: [
      { labelKey: "spec_forms", valueKey: "prod_tuna_forms" },
      { labelKey: "spec_freezing", valueText: "IQF / Vacuum-Packed" },
    ],
  },
  {
    id: "tilapia",
    num: "06 — SEAFOOD",
    division: "seafood",
    img: "/images/product_seafood_whole_filleted_tilapia.webp",
    alt: "Cleaned whole tilapia and trimmed white fillets on crushed ice",
    tagKey: "sea_tag_vn_export",
    titleKey: "prod_tilapia_title",
    descKey: "prod_tilapia_desc",
    inquireName: "Tilapia & Red Tilapia",
    specs: [
      { labelKey: "spec_forms", valueKey: "prod_tilapia_forms" },
      { labelKey: "spec_freezing", valueText: "IQF / Block Frozen" },
    ],
  },
  {
    id: "clams",
    num: "07 — SEAFOOD",
    division: "seafood",
    img: "/images/product_seafood_vietnamese_clams.webp",
    alt: "Vietnamese white hard clams and clam meat on crushed ice",
    tagKey: "sea_tag_vn_export",
    titleKey: "prod_clams_title",
    descKey: "prod_clams_desc",
    inquireName: "White Hard Clams & Bivalves",
    specs: [
      { labelKey: "spec_forms", valueKey: "prod_clams_forms" },
      { labelKey: "spec_packaging", valueKey: "prod_clams_pack" },
    ],
  },
  {
    id: "crab",
    num: "08 — SEAFOOD",
    division: "seafood",
    img: "/images/product_seafood_swimming_mud_crab.webp",
    alt: "Fresh Vietnamese blue swimming crabs and clean crab sections on crushed ice",
    tagKey: "sea_tag_vn_export",
    titleKey: "prod_crab_title",
    descKey: "prod_crab_desc",
    inquireName: "Blue Swimming Crab & Crab Meat",
    specs: [
      { labelKey: "spec_forms", valueKey: "prod_crab_forms" },
      { labelKey: "spec_freezing", valueText: "IQF / Pasteurized" },
    ],
  },
];

export const frozenProducts: ProductItem[] = [
  {
    id: "frozen-meat",
    num: "01 — FROZEN FOOD",
    division: "frozen",
    img: "/images/product_frozen_frozen_beef_pork_cuts.webp",
    alt: "Vacuum-sealed frozen beef and pork primal cuts",
    tagKey: "sea_tag_import",
    titleKey: "prod_meat_title",
    descKey: "prod_meat_desc",
    inquireName: "Frozen Meat Cuts",
  },
  {
    id: "frozen-poultry",
    num: "02 — FROZEN FOOD",
    division: "frozen",
    img: "/images/product_frozen_frozen_poultry_cuts.webp",
    alt: "Commercial frozen poultry cuts in bulk export packaging",
    tagKey: "sea_tag_import",
    titleKey: "prod_poultry_title",
    descKey: "prod_poultry_desc",
    inquireName: "Frozen Poultry",
  },
  {
    id: "processed-frozen",
    num: "03 — FROZEN FOOD",
    division: "frozen",
    img: "/images/product_frozen_value_added_processed_foods.webp",
    alt: "Value-added frozen seafood portions and breaded products on stainless steel tray",
    tagKey: "sea_tag_export",
    titleKey: "prod_proc_title",
    descKey: "prod_proc_desc",
    inquireName: "Processed & Value-Added Frozen Food",
  },
  {
    id: "cold-water-shellfish",
    num: "04 — FROZEN FOOD",
    division: "frozen",
    img: "/images/product_frozen_imported_cold_water_shellfish.webp",
    alt: "Imported cold-water crab legs, scallops, and snow crab arranged on crushed ice",
    tagKey: "sea_tag_import",
    titleKey: "prod_imp_shellfish_title",
    descKey: "prod_imp_shellfish_desc",
    inquireName: "Imported Cold-Water Shellfish",
  },
  {
    id: "imported-fries",
    num: "05 — FROZEN FOOD",
    division: "frozen",
    img: "/images/product_frozen_imported_french_fries.webp",
    alt: "Imported frozen French fries and potato wedges in foodservice packs",
    tagKey: "sea_tag_import",
    titleKey: "prod_imp_fries_title",
    descKey: "prod_imp_fries_desc",
    inquireName: "Imported Frozen Fries & Vegetables",
  },
];
