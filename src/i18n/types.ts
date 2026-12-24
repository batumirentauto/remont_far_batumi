export interface ServiceItem {
  id: string;
  badge?: string;
  title: string;
  price: string;
  duration: string;
  description: string;
  highlights: string[];
  featured?: boolean;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface CaseItem {
  id: string;
  tag: string;
  car: string;
  problem: string;
  solution: string;
  result: string;
  beforeImage: string;
  afterImage: string;
}

export interface VideoReelItem {
  id: string;
  title: string;
  caption: string;
  videoSrc: string;
  posterSrc: string;
}

export interface ProcessPhotoItem {
  image: string;
  title: string;
  caption: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface Dictionary {
  meta: {
    title: string;
    description: string;
    keywords: string[];
    ogTitle: string;
    ogDescription: string;
  };
  nav: {
    services: string;
    process: string;
    cases: string;
    master: string;
    b2b: string;
    faq: string;
    contacts: string;
    ctaPhoto: string;
    menuOpen: string;
    menuClose: string;
  };
  hero: {
    badge: string;
    title: string;
    titleAccent: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    whatsappPrefill: string;
    sliderTitle: string;
    sliderHint: string;
    stats: {
      value: string;
      label: string;
    }[];
    trustBar: string[];
  };
  whyNow: {
    eyebrow: string;
    title: string;
    subtitle: string;
    cards: {
      tag: string;
      title: string;
      body: string;
      footnote: string;
    }[];
  };
  services: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: ServiceItem[];
    honestTitle: string;
    honestLead: string;
    honestPoints: string[];
    priceNote: string;
  };
  styling: {
    eyebrow: string;
    title: string;
    subtitle: string;
    points: {
      title: string;
      text: string;
    }[];
    cta: string;
    whatsappPrefill: string;
    photoBadge: string;
    photoCaption: string;
  };
  photoEstimate: {
    eyebrow: string;
    title: string;
    subtitle: string;
    steps: {
      title: string;
      text: string;
    }[];
    btnWhatsapp: string;
    btnTelegram: string;
    partsNote: string;
  };
  process: {
    eyebrow: string;
    title: string;
    subtitle: string;
    steps: ProcessStep[];
    gallery: ProcessPhotoItem[];
    convenienceBanner: {
      title: string;
      points: string[];
    };
  };
  cases: {
    eyebrow: string;
    title: string;
    subtitle: string;
    sliderHint: string;
    beforeLabel: string;
    afterLabel: string;
    items: CaseItem[];
    videosTitle: string;
    videosSubtitle: string;
    videos: VideoReelItem[];
    ctaTitle: string;
    ctaSubtitle: string;
  };
  master: {
    eyebrow: string;
    title: string;
    lead: string;
    bio: string[];
    photoSlotLabel: string;
    photoSlotHint: string;
    warrantyCard: {
      title: string;
      text: string;
      condition: string;
    };
  };
  b2b: {
    eyebrow: string;
    title: string;
    subtitle: string;
    points: string[];
    cta: string;
    whatsappPrefill: string;
  };
  reviews: {
    eyebrow: string;
    title: string;
    subtitle: string;
    placeholderText: string;
    ctaMaps: string;
  };
  faq: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: FaqItem[];
  };
  contacts: {
    eyebrow: string;
    title: string;
    subtitle: string;
    addressLabel: string;
    hoursLabel: string;
    walkInNote: string;
    phoneLabel: string;
    messengersLabel: string;
    openInMaps: string;
  };
  footer: {
    rights: string;
    languages: string;
    backToTop: string;
  };
  stickyBar: {
    estimate: string;
    call: string;
  };
}
