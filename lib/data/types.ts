export type Lang = "en" | "vi";

export type TranslationDict = Record<string, string>;

export interface PageTranslations {
  en: TranslationDict;
  vi: TranslationDict;
}

export interface PostLocaleContent {
  cat: string;
  date: string;
  readTime: string;
  desk: string;
  topicName: string;
  title: string;
  lead: string;
  detailCaption: string;
  quote: string;
  takeaways: string[];
  h2_1: string;
  p1: string;
  p2: string;
  h2_2: string;
  p3: string;
  check1Title: string;
  check1Desc: string;
  check2Title: string;
  check2Desc: string;
  h2_3: string;
  p4: string;
  p5: string;
}

export interface PostData {
  slug: string;
  img: string;
  detailImg: string;
  category: "seafood" | "frozen" | "trade" | "market" | "company";
  en: PostLocaleContent;
  vi: PostLocaleContent;
}

export interface TopicArticleRef {
  id: string;
  img: string;
  dateEn: string;
  dateVi: string;
  catEn: string;
  catVi: string;
  titleEn: string;
  titleVi: string;
  descEn: string;
  descVi: string;
}

export interface TopicLocaleContent {
  breadcrumb: string;
  eyebrow: string;
  title: string;
  heroDesc: string;
  ctaText: string;
  focusMetric: string;
  focusNote: string;
  execHeading: string;
  execP1: string;
  execP2: string;
  pillars: { tag: string; title: string; desc: string }[];
  frameworkHeading: string;
  frameworkCards: { icon: string; title: string; desc: string }[];
  articlesHeading: string;
  nextLabel: string;
}

export interface TopicData {
  slug: string;
  num: string;
  heroImg: string;
  frameworkImg: string;
  ctaHref: string;
  nextSlug: string;
  articles: TopicArticleRef[];
  en: TopicLocaleContent;
  vi: TopicLocaleContent;
}

export interface ProductItem {
  id: string;
  num: string;
  division: "seafood" | "frozen";
  img: string;
  alt: string;
  tagKey: string;
  titleKey: string;
  descKey: string;
  inquireName: string;
  specs?: { labelKey: string; valueKey?: string; valueText?: string }[];
}
