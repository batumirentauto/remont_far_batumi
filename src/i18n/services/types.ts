export interface ServiceCaseItem {
  id: string;
  car: string;
  beforeImage: string;
  afterImage: string;
  problem: string;
  solution: string;
  result: string;
}

export interface ServiceFaqItem {
  question: string;
  answer: string;
}

export interface ServicePageData {
  slug: string;
  meta: {
    title: string;
    description: string;
    keywords: string[];
    ogTitle: string;
    ogDescription: string;
  };
  breadcrumbs: {
    home: string;
    services: string;
    current: string;
  };
  hero: {
    badge: string;
    title: string;
    titleAccent: string;
    subtitle: string;
    priceValue: string;
    priceLabel: string;
    durationValue: string;
    durationLabel: string;
    warrantyValue: string;
    warrantyLabel: string;
    whatsappPrefill: string;
    sliderTitle: string;
    sliderHint: string;
    beforeImage: string;
    afterImage: string;
  };
  causes: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: {
      tag: string;
      title: string;
      body: string;
    }[];
  };
  steps: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: {
      step: string;
      title: string;
      body: string;
    }[];
  };
  cases: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: ServiceCaseItem[];
  };
  pricing: {
    eyebrow: string;
    title: string;
    subtitle: string;
    basePrice: string;
    priceHint?: string;
    includedTitle: string;
    included: string[];
    honestNote: string;
  };
  showBiLedVideos?: boolean;
  faq: {
    eyebrow: string;
    title: string;
    items: ServiceFaqItem[];
  };
  cta: {
    title: string;
    subtitle: string;
    backToAll: string;
  };
}
