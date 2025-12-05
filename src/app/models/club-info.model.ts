export interface ClubInfo {
  name: string;
  nameBengali: string;
  tagline: string;
  taglineBengali: string;
  description: string;
  descriptionBengali: string;
  aboutTitle?: string;
  aboutTitleBengali?: string;
  features?: ClubFeature[];
  testimonialsTitle?: string;
  testimonialsTitleBengali?: string;
  testimonialsSubtitle?: string;
  testimonialsSubtitleBengali?: string;
  recentActivitiesTitle?: string;
  recentActivitiesTitleBengali?: string;
  viewAllText?: string;
  viewAllTextBengali?: string;
  ctaTitle?: string;
  ctaTitleBengali?: string;
  ctaSubtitle?: string;
  ctaSubtitleBengali?: string;
  ctaButtonText?: string;
  ctaButtonTextBengali?: string;
  establishedYear: number;
  address: string;
  addressBengali: string;
  contact: {
    email: string;
    phone: string;
  };
  socialMedia?: {
    facebook?: string;
    twitter?: string;
    instagram?: string;
  };
}

export interface ClubFeature {
  id: string;
  icon: string;
  title: string;
  titleBengali: string;
  description: string;
  descriptionBengali: string;
}

