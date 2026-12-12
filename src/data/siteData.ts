import type {
  CaseStudy,
  FaqItem,
  MilestoneItem,
  PackagePlan,
  PageId,
  ServiceItem,
  Testimonial,
} from '../types';

/**
 * ============================================================================
 * BRAND & CONTACT PLACEHOLDERS
 * Update these constants with your verified business details before launch.
 * ============================================================================
 */
export const BRAND_CONFIG = {
  // [REPLACE_ME] Business / Agency Name
  agencyName: 'Bahadur Digital',
  founderName: 'Ali Bahadur',
  founderTitle: 'Founder & E-Commerce Growth Strategist',
  // [REPLACE_ME] Contact Email
  email: 'hello@bahadurdigital.com',
  // [REPLACE_ME] WhatsApp / Phone Number (include country code for WhatsApp link)
  phoneDisplay: '+92 300 000 0000',
  whatsappNumberRaw: '923000000000',
  // [REPLACE_ME] Office Address
  location: 'Suite 402, Gulberg III, Lahore, Pakistan',
  serviceArea: 'Serving Shopify, Daraz, Amazon & WooCommerce brands across Pakistan, UAE, UK & US',
  workingHours: 'Monday – Saturday · 10:00 AM – 7:00 PM PKT',
  // [REPLACE_ME] Social Media URLs
  socials: {
    linkedin: 'https://linkedin.com/in/ali-bahadur-placeholder',
    instagram: 'https://instagram.com/bahadurdigital.placeholder',
    facebook: 'https://facebook.com/bahadurdigital.placeholder',
    youtube: 'https://youtube.com/@bahadurdigital.placeholder',
  },
};

export const PAGE_META: Record<PageId, { title: string; description: string }> = {
  home: {
    title: 'Bahadur Digital – E-Commerce Marketing by Ali Bahadur',
    description:
      'Scale your Shopify, Daraz, Amazon, or WooCommerce store with paid ads, SEO, and retention marketing led by Ali Bahadur. Book a free consultation.',
  },
  services: {
    title: 'Services & Packages – Bahadur Digital E-Commerce Growth',
    description:
      'Full-funnel Meta, Google & TikTok ads, e-commerce SEO, UGC video creative, WhatsApp retention, and store CRO tailored for online sellers.',
  },
  about: {
    title: 'About Ali Bahadur – Founder of Bahadur Digital',
    description:
      'Meet Ali Bahadur, e-commerce growth strategist helping online stores in Pakistan and global markets achieve measurable revenue growth.',
  },
  contact: {
    title: 'Book a Free Consultation – Contact Bahadur Digital',
    description:
      'Request a custom e-commerce marketing audit or growth quote from Ali Bahadur. Fast response via email or WhatsApp.',
  },
};

export const HERO_MEDIA = {
  src: '/src/assets/images/hero_ecommerce_studio_1797070131941.jpg',
  alt: 'Bahadur Digital e-commerce growth studio workspace with analytics laptop and packaged retail products',
};

export const FOUNDER_MEDIA = {
  src: '/src/assets/images/founder_ali_bahadur_1797070132209.jpg',
  alt: 'Portrait of Ali Bahadur, founder of Bahadur Digital, seated in a bright modern agency office',
};

export const TRUST_STATS = [
  { value: '45+', label: 'E-Commerce Brands Scaled' },
  { value: '3.8x', label: 'Blended Paid Ads ROAS' },
  { value: '$4.2M+', label: 'Attributed Client Revenue' },
  { value: '142%', label: 'Avg. 6-Month Sales Lift' },
];

export const PLATFORM_PARTNERS = [
  'Shopify Partners',
  'Meta Business',
  'Google Ads',
  'TikTok for Business',
  'Daraz Mall',
  'Amazon Seller Central',
  'WooCommerce',
  'Klaviyo',
];

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'paid-ads',
    number: '01',
    title: 'Meta, Google & TikTok Paid Ads',
    shortTag: 'Customer Acquisition',
    summary:
      'Profit-focused media buying engineered around MER, contribution margin, and daily scaling rules.',
    description:
      'We structure full-funnel paid acquisition across Meta (Facebook & Instagram), Google Shopping/Search, and TikTok Ads so your ad spend captures high-intent buyers without burning margin on broad, unmeasured impressions.',
    iconName: 'trending-up',
    benefits: [
      'Lower cost per acquisition through structured creative testing',
      'Weekly profit-first ROAS and MER reporting in PKR or USD',
      'Catalog dynamic product ads synced directly with your store inventory',
    ],
    deliverables: [
      'Full Meta, Google & TikTok campaign architecture',
      'Conversion API (CAPI) & GA4 purchase event verification',
      'Bi-weekly creative refresh & bid scaling adjustments',
      'Dedicated Looker Studio / live spend-to-revenue dashboard',
    ],
  },
  {
    id: 'social-media',
    number: '02',
    title: 'Social Media Marketing & Community',
    shortTag: 'Organic Brand Demand',
    summary:
      'Editorial content calendars and social storefronts that convert scrollers into repeat store visitors.',
    description:
      'Paid ads stall when your brand profile looks inactive or inconsistent. We manage your Instagram, TikTok, and Facebook presence with product-led storytelling, customer proof, and launch campaigns that compound trust.',
    iconName: 'megaphone',
    benefits: [
      'Consistent weekly publishing aligned with product drops and seasonal sales',
      'Higher profile-to-store click-through rates from organic reels and carousels',
      'Active comment & DM moderation tuned for COD and prepaid buyer objections',
    ],
    deliverables: [
      '16–24 monthly custom posts, carousels, and short-form edits',
      'Monthly content calendar & Eid / Black Friday / 11.11 campaign mapping',
      'Instagram Shopping & Facebook Catalog product tagging',
      'Monthly audience growth and link-click attribution summary',
    ],
  },
  {
    id: 'ecommerce-seo',
    number: '03',
    title: 'E-Commerce SEO & Marketplace Ranking',
    shortTag: 'Compounding Organic Traffic',
    summary:
      'High-intent collection optimization, technical site speed fixes, and marketplace keyword ranking.',
    description:
      'Capture buyers actively searching for your products on Google, Daraz, and Amazon without paying for every click. We audit crawl health, rewrite commercial collection pages, and build structured schema markup.',
    iconName: 'search',
    benefits: [
      'Page-one rankings for high-intent "buy online" product keywords',
      'Improved Core Web Vitals and mobile storefront load times',
      'Higher organic click-through rates on Daraz & Amazon product listings',
    ],
    deliverables: [
      'Technical SEO audit (canonical tags, faceted URLs, schema markup)',
      'Keyword-mapped optimization for top 25 product & collection pages',
      'Daraz / Amazon A+ title, bullet, and search term indexing',
      'Monthly organic revenue & keyword position tracking',
    ],
  },
  {
    id: 'content-video',
    number: '04',
    title: 'Content & Short-Form Video Creation',
    shortTag: 'Ad Creative Studio',
    summary:
      'Scroll-stopping UGC scripts, product demos, and static ad angles built to beat creative fatigue.',
    description:
      'Creative is the primary targeting lever in modern e-commerce ads. We script, direct, and edit hook-tested product videos, comparison statics, and founder/creator UGC tailored for TikTok and Instagram Reels.',
    iconName: 'video',
    benefits: [
      '3-second hook variations tested systematically to raise thumb-stop rates',
      'Clear product benefit framing for cash-on-delivery and card buyers',
      'Ready-to-run 9:16, 4:5, and 1:1 exports for every ad placement',
    ],
    deliverables: [
      '8–15 ad creative variations per month (video + static carousels)',
      'Direct-response UGC creator briefs & storyboard scripting',
      'Motion graphics price callouts, trust badges & offer overlays',
      'Creative performance scorecard identifying winning hooks',
    ],
  },
  {
    id: 'email-whatsapp',
    number: '05',
    title: 'Email & WhatsApp Retention Marketing',
    shortTag: 'Repeat Revenue & Recovery',
    summary:
      'Automated Klaviyo flows and WhatsApp sequences that recover abandoned carts and boost LTV.',
    description:
      'Acquiring a customer once is expensive; turning them into a 3x buyer makes your store profitable. We build automated email and WhatsApp Business workflows for cart recovery, COD order confirmation, and VIP restocks.',
    iconName: 'mail',
    benefits: [
      'Recover 18–28% of abandoned checkouts automatically',
      'Reduce Cash-on-Delivery return-to-origin (RTO) rates via WhatsApp verification',
      'Drive 25%+ of total store revenue from owned retention channels',
    ],
    deliverables: [
      'Klaviyo setup with 6 core automated flows (Welcome, Cart, Post-Purchase, Winback)',
      'WhatsApp Business API cart recovery & COD confirmation sequences',
      'Weekly segmented broadcast campaigns (zero spam, high open rates)',
      'Pop-up lead capture optimization & A/B offer testing',
    ],
  },
  {
    id: 'store-cro',
    number: '06',
    title: 'E-Commerce Store Setup & CRO',
    shortTag: 'Conversion Architecture',
    summary:
      'High-converting Shopify, WooCommerce, Daraz, and Amazon store builds designed to lift checkout rate.',
    description:
      'Sending paid traffic to a slow or confusing product page wastes budget. We design clean, mobile-first storefronts with clear shipping timelines, bundle upsells, and friction-free checkouts tailored to your buyers.',
    iconName: 'shopping-bag',
    benefits: [
      'Mobile-first product pages built for fast 4G browsing in Pakistan & GCC',
      'Higher average order value (AOV) using smart bundles and cart drawers',
      'Streamlined checkout forms reducing drop-off between cart and order',
    ],
    deliverables: [
      'Complete Shopify or WooCommerce storefront design & theme configuration',
      'Daraz Mall / Amazon Seller storefront & catalog setup',
      'Speed optimization, payment gateway & courier API integration',
      'Heatmap & session-recording conversion rate audit',
    ],
  },
  {
    id: 'branding',
    number: '07',
    title: 'Brand Identity & Conversion Positioning',
    shortTag: 'Store Differentiation',
    summary:
      'Cohesive visual systems, packaging direction, and brand messaging that command higher margins.',
    description:
      'Competing on price alone erodes margins. We establish clear brand positioning, typography, color systems, and unboxing copy so your store feels trustworthy from the first ad impression to parcel delivery.',
    iconName: 'layers',
    benefits: [
      'Immediate buyer credibility that improves ad click-through and repeat orders',
      'Consistent visual language across website, social feeds, and packaging',
      'Clear value proposition that separates your brand from generic marketplace sellers',
    ],
    deliverables: [
      'Brand positioning statement, tone of voice & messaging guide',
      'Logo suite, typography pairing, and web color system',
      'Social media templates & unboxing insert card designs',
      'Ad-ready brand style guide for internal or creator teams',
    ],
  },
];

export const WHY_CHOOSE_US = [
  {
    number: '01',
    title: 'Revenue-First Attribution',
    description:
      'We do not report vanity impressions or empty likes. Every campaign is tracked against net store revenue, MER, and contribution margin.',
  },
  {
    number: '02',
    title: 'COD & Prepaid Market Mastery',
    description:
      'Scaling stores in Pakistan, UAE, and global markets requires distinct playbooks—from WhatsApp RTO reduction to high-AOV international funnels.',
  },
  {
    number: '03',
    title: 'Transparent Weekly Reporting',
    description:
      'You own your ad accounts, pixel data, and creative assets 100%. Receive crisp weekly breakdowns every Monday with exact next actions.',
  },
  {
    number: '04',
    title: 'Direct Founder Oversight',
    description:
      'Your store is never handed off to an untrained junior. Ali Bahadur directly audits strategy, creative direction, and scaling decisions.',
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Discover',
    duration: 'Week 1',
    description:
      'Deep-dive audit of your store analytics, unit economics, ad accounts, product margins, and competitor positioning.',
  },
  {
    step: '02',
    title: 'Strategize',
    duration: 'Week 2',
    description:
      'Custom 90-day growth roadmap covering channel mix, creative angles, offer structure, and retention automation.',
  },
  {
    step: '03',
    title: 'Execute',
    duration: 'Weeks 3–6',
    description:
      'Rapid launch of tracking fixes, CRO improvements, hook-tested creatives, and structured paid ad campaigns.',
  },
  {
    step: '04',
    title: 'Scale',
    duration: 'Day 45+',
    description:
      'Cut underperforming spend, double down on winning SKUs, expand to secondary channels, and maximize repeat LTV.',
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'kora-apparel',
    clientName: 'Kora Essentials',
    platform: 'Shopify Plus · Meta & TikTok Ads',
    market: 'Karachi & Nationwide COD',
    timeframe: '90 Days',
    imageSrc: '/src/assets/images/case_study_apparel_1797070131823.jpg',
    imageAlt: 'Folded cotton hoodies and matte black mailer boxes for apparel case study',
    headline: 'Rebuilt ad creative testing & cart bundles to 2.7x return on ad spend.',
    beforeMetricLabel: 'Before (Blended ROAS)',
    beforeMetricValue: '1.6x',
    afterMetricLabel: 'After 90 Days',
    afterMetricValue: '4.4x',
    impactSummary:
      'Cut Cost Per Purchase by 41% while scaling monthly ad spend 3x during winter drop season.',
  },
  {
    id: 'aura-botanicals',
    clientName: 'Aura Botanicals',
    platform: 'Shopify + Daraz Mall · Full Funnel',
    market: 'Lahore · Skincare D2C',
    timeframe: '5 Months',
    imageSrc: '/src/assets/images/case_study_skincare_1797070131818.jpg',
    imageAlt: 'Amber glass skincare serum bottle and white embossed box on limestone block',
    headline: 'Paired UGC video ads with WhatsApp COD confirmation & Klaviyo replenishment flows.',
    beforeMetricLabel: 'Before (Monthly Sales)',
    beforeMetricValue: 'PKR 1.8M',
    afterMetricLabel: 'After 5 Months',
    afterMetricValue: 'PKR 6.2M',
    impactSummary:
      'Reduced COD return-to-origin rate from 24% to 9% and lifted 60-day repeat purchase rate to 31%.',
  },
  {
    id: 'arden-home',
    clientName: 'Arden Living',
    platform: 'WooCommerce + Amazon · Google & SEO',
    market: 'Dubai & UK Exports',
    timeframe: '6 Months',
    imageSrc: '/src/assets/images/case_study_homeware_1797070132523.jpg',
    imageAlt: 'Minimalist ceramic vases and kraft shipping box on travertine counter',
    headline: 'Fixed technical collection SEO and launched Google Shopping feed segmentation.',
    beforeMetricLabel: 'Before (Organic + Search)',
    beforeMetricValue: '$14.5k/mo',
    afterMetricLabel: 'After 6 Months',
    afterMetricValue: '$48.2k/mo',
    impactSummary:
      'Organic non-branded traffic grew +210% alongside a 3.9x Google Shopping return on ad spend.',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    quote:
      'Before working with Ali, we were boosting posts randomly and losing money on returned COD parcels. Within 60 days, Bahadur Digital rebuilt our product pages, introduced UGC video hooks, and added WhatsApp order verification. Our net monthly profit tripled.',
    authorName: 'Hamza Tariq',
    role: 'Co-Founder',
    company: 'Kora Essentials',
    platform: 'Shopify Store · Karachi',
    outcome: '+175% Net Monthly Revenue in 90 Days',
  },
  {
    id: 't2',
    quote:
      'Ali understands both ad platforms and actual e-commerce unit economics. He spotted immediately that our checkout drop-off and slow mobile theme were killing Meta ROAS. After the CRO overhaul and Google Shopping launch, our CAC dropped by 38%.',
    authorName: 'Sana Mir',
    role: 'Founder & Creative Director',
    company: 'Aura Botanicals',
    platform: 'Shopify & Daraz Mall · Lahore',
    outcome: '3.4x Revenue Growth · RTO Cut to 9%',
  },
  {
    id: 't3',
    quote:
      'Most agencies send vague PDF reports full of reach numbers. Ali gives us straight answers every Monday: which SKU is profitable, which creative fatigued, and where the next dollar goes. They feel like an in-house growth partner.',
    authorName: 'Zainab Al-Mansoor',
    role: 'Managing Partner',
    company: 'Arden Living',
    platform: 'WooCommerce & Amazon · Dubai',
    outcome: '+210% Organic Traffic · $48k/mo Search Sales',
  },
];

export const PRICING_PACKAGES: PackagePlan[] = [
  {
    id: 'starter',
    name: 'Starter Growth',
    tagline: 'For emerging stores validating product-market fit and first profitable ad channels.',
    priceUsd: '$850',
    pricePkr: 'PKR 165,000',
    billingCycle: '/ month',
    idealFor: 'Stores doing $3k–$15k / mo (PKR 800k–4M)',
    features: [
      '1 Primary Ad Platform (Meta Ads or Google Ads)',
      'Pixel, Conversion API & GA4 tracking setup',
      '6 ad creatives & copy variations per month',
      'Basic storefront CRO audit & checkout checklist',
      'Bi-weekly performance calls & live KPI sheet',
    ],
  },
  {
    id: 'growth',
    name: 'Scale Partner',
    tagline: 'Our flagship full-funnel growth engine for scaling Shopify, Daraz & WooCommerce brands.',
    priceUsd: '$1,650',
    pricePkr: 'PKR 320,000',
    billingCycle: '/ month',
    recommended: true,
    idealFor: 'Brands doing $15k–$75k / mo (PKR 4M–20M)',
    features: [
      'Multi-channel Ads (Meta + TikTok or Google Shopping)',
      '12 UGC & static ad creative variations per month',
      'Klaviyo email + WhatsApp abandoned cart automation',
      'Ongoing product page CRO & bundle testing',
      'E-commerce SEO optimization for top 15 collections',
      'Weekly strategy sync directly with Ali Bahadur',
    ],
  },
  {
    id: 'premium',
    name: 'Full-Stack Omnichannel',
    tagline: 'Dedicated growth pod handling acquisition, retention, content, and marketplace scaling.',
    priceUsd: '$2,900',
    pricePkr: 'PKR 560,000',
    billingCycle: '/ month',
    idealFor: 'Established brands $75k+ / mo or multi-market launches',
    features: [
      'Meta, Google, TikTok & Amazon / Daraz Ads management',
      '20+ monthly custom video, UGC & static ad assets',
      'Full social media management (IG, TikTok, FB)',
      'Complete technical & commercial E-Commerce SEO',
      'Advanced Klaviyo & WhatsApp VIP segmentation',
      'Priority Slack/WhatsApp access & custom attribution BI',
    ],
  },
];

export const SERVICE_FAQS: FaqItem[] = [
  {
    question: 'Do your monthly retainers include ad spend?',
    answer:
      'No—your ad spend is paid directly by you to Meta, Google, or TikTok inside your own ad accounts. This guarantees 100% billing transparency and ensures you always own your historical pixel and customer data.',
  },
  {
    question: 'Which e-commerce platforms do you work with?',
    answer:
      'We work primarily with Shopify, WooCommerce, Daraz Mall, and Amazon Seller Central. Whether you operate a Cash-on-Delivery brand in Pakistan or a prepaid international D2C store in UAE, UK, or the US, our workflows adapt to your checkout and courier stack.',
  },
  {
    question: 'How soon will we start seeing measurable sales results?',
    answer:
      'Tracking fixes and initial campaigns go live within 7–10 business days of onboarding. Most stores see early conversion momentum in Weeks 2–3, while sustainable, scaled ROAS stabilizes across our 45-to-90-day creative and funnel optimization cycle.',
  },
  {
    question: 'Do we need to provide product photos and videos?',
    answer:
      'Raw smartphone clips or studio product shots help us move fastest. If you do not have video assets yet, our team handles UGC creator briefing, scripting, and high-converting motion graphics editing using your existing product imagery.',
  },
  {
    question: 'Are there long-term lock-in contracts?',
    answer:
      'We recommend an initial 90-day sprint to properly test creatives, fix retention flows, and scale winning campaigns, after which retainers continue month-to-month with a simple 14-day notice policy.',
  },
  {
    question: 'Can you help if our store is brand new or needs a redesign first?',
    answer:
      'Yes. We regularly build or overhaul Shopify and WooCommerce stores before turning on paid traffic so every ad click lands on a fast, high-trust product page built to convert.',
  },
];

export const ABOUT_VALUES = [
  {
    title: 'Radical Transparency',
    description:
      'No hidden agency markups, no locked ad accounts, and no vanity metrics disguised as progress.',
  },
  {
    title: 'Profit Over Gross Vanity',
    description:
      'A high ROAS means nothing if returns, shipping costs, and discounts wipe out margin. We optimize for net profit.',
  },
  {
    title: 'Speed of Testing',
    description:
      'E-commerce creative fatigues quickly. We ship new angles, hooks, and landing tests every single week.',
  },
  {
    title: 'Craft in Every Touchpoint',
    description:
      'From a 3-second TikTok hook to a post-purchase WhatsApp confirmation, every touchpoint builds or breaks trust.',
  },
];

export const CERTIFICATIONS = [
  'Meta Certified Media Buying Professional',
  'Google Ads Search & Shopping Certified',
  'Shopify Partner Academy — Storefront & CRO',
  'Klaviyo Product & Retention Certified',
  'Google Analytics 4 (GA4) Measurement Specialist',
  'TikTok Ads Academy Performance Badge',
];

export const GROWTH_TOOLS = [
  'Shopify & Shopify Plus',
  'Meta Ads Manager & CAPI',
  'Google Ads & Merchant Center',
  'TikTok Ads Manager',
  'Daraz Seller Center',
  'Amazon Seller Central',
  'Klaviyo & WhatsApp API',
  'GA4, Semrush & Hotjar',
];

export const MILESTONES: MilestoneItem[] = [
  {
    year: '2020',
    title: 'First E-Commerce Store Launches',
    detail:
      'Started hands-on media buying and Shopify store builds for boutique Pakistani fashion and lifestyle brands.',
  },
  {
    year: '2022',
    title: 'Crossed $1M in Client Ad-Attributed Sales',
    detail:
      'Expanded into Daraz Mall optimization, UGC creative direction, and automated WhatsApp COD recovery workflows.',
  },
  {
    year: '2024',
    title: 'GCC, UK & North America Expansion',
    detail:
      'Established Bahadur Digital as a cross-border growth consultancy supporting WooCommerce, Shopify, and Amazon sellers globally.',
  },
  {
    year: '2026',
    title: '45+ Brands Scaled & $4.2M+ Revenue Driven',
    detail:
      'Leading a focused performance creative and retention team delivering compounding organic and paid growth.',
  },
];

export const CONTACT_NEXT_STEPS = [
  {
    step: '01',
    title: 'Same-Day Review',
    description:
      'Ali Bahadur personally reviews your store URL, platform, and growth goals within 12 business hours.',
  },
  {
    step: '02',
    title: '25-Minute Discovery & Audit Call',
    description:
      'We walk through immediate leaks in your ad account, store speed, or checkout—zero hard sales pitch.',
  },
  {
    step: '03',
    title: 'Custom 90-Day Growth Roadmap',
    description:
      'Receive a tailored scope, clear deliverables, and projected budget plan to decide if we are the right fit.',
  },
];
