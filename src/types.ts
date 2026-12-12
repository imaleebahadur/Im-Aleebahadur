/**
 * Shared TypeScript types for Bahadur Digital 4-page e-commerce marketing website.
 */

export type PageId = 'home' | 'services' | 'about' | 'contact';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortTag: string;
  summary: string;
  description: string;
  iconName:
    | 'megaphone'
    | 'trending-up'
    | 'search'
    | 'video'
    | 'mail'
    | 'shopping-bag'
    | 'layers';
  benefits: string[];
  deliverables: string[];
}

export interface CaseStudy {
  id: string;
  clientName: string;
  platform: string;
  market: string;
  timeframe: string;
  imageSrc: string;
  imageAlt: string;
  headline: string;
  beforeMetricLabel: string;
  beforeMetricValue: string;
  afterMetricLabel: string;
  afterMetricValue: string;
  impactSummary: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  authorName: string;
  role: string;
  company: string;
  platform: string;
  outcome: string;
}

export interface PackagePlan {
  id: string;
  name: string;
  tagline: string;
  priceUsd: string;
  pricePkr: string;
  billingCycle: string;
  recommended?: boolean;
  idealFor: string;
  features: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface MilestoneItem {
  year: string;
  title: string;
  detail: string;
}
