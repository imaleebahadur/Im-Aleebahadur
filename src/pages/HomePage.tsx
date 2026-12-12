import { useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import type { PageId } from '../types';
import {
  BRAND_CONFIG,
  CASE_STUDIES,
  HERO_MEDIA,
  PLATFORM_PARTNERS,
  PROCESS_STEPS,
  SERVICES_LIST,
  TESTIMONIALS,
  TRUST_STATS,
  WHY_CHOOSE_US,
} from '../data/siteData';
import { MediaFrame } from '../components/MediaFrame';
import { ServiceIcon } from '../components/ServiceIcon';

interface HomePageProps {
  onNavigate: (page: PageId, options?: { sectionId?: string; prefillService?: string }) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const handlePrevTestimonial = () => {
    setActiveTestimonial((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const handleNextTestimonial = () => {
    setActiveTestimonial((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  const currentReview = TESTIMONIALS[activeTestimonial];
  const previewServices = SERVICES_LIST.slice(0, 6);

  return (
    <main>
      {/* 1. HERO SECTION */}
      <section className="pt-12 pb-14 lg:pt-20 lg:pb-16 border-b border-slate-200/80 bg-[#FAFAFA]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Copy Column */}
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <p className="text-sm font-medium text-slate-600">
                Founder-Led by {BRAND_CONFIG.founderName} · Shopify, Daraz, Amazon &amp; WooCommerce
              </p>

              <h1 className="font-display font-bold tracking-tight text-slate-900 leading-[1.08] text-[clamp(2.25rem,4vw,3.5rem)]">
                Turn E-Commerce Ad Spend Into Profitable Daily Orders.
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                We build full-funnel paid acquisition, scroll-stopping creative, and automated
                WhatsApp &amp; email retention systems for online brands across Pakistan and global
                markets.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#1E40AF] hover:bg-[#1D4ED8] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Book a Free Consultation
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold text-slate-900 bg-white border border-slate-300 hover:border-slate-900 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  View Services
                </button>
              </div>
            </div>

            {/* Right Dominant Hero Visual */}
            <div className="lg:col-span-6 flex">
              <div className="w-full rounded-xl overflow-hidden border border-slate-200 bg-white aspect-[16/9] lg:aspect-auto lg:min-h-[380px]">
                <MediaFrame
                  src={HERO_MEDIA.src}
                  alt={HERO_MEDIA.alt}
                  priority
                  fallbackLabel="Bahadur Digital E-Commerce Studio"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* 2. TRUST BAR (Full-width row below hero split) */}
          <div className="mt-14 pt-10 border-t border-slate-200">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {TRUST_STATS.map((stat) => (
                <div key={stat.label} className="space-y-1">
                  <div className="font-mono text-2xl sm:text-3xl font-semibold text-slate-900 tabular-nums">
                    {stat.value}
                  </div>
                  <div className="text-sm text-slate-600">{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-slate-200/70 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-500">
              <span className="text-slate-900 font-semibold">Platforms &amp; Ecosystem:</span>
              {PLATFORM_PARTNERS.map((partner, idx) => (
                <span key={partner} className="inline-flex items-center gap-6">
                  <span>{partner}</span>
                  {idx < PLATFORM_PARTNERS.length - 1 && (
                    <span aria-hidden="true" className="text-slate-300 hidden sm:inline">
                      ·
                    </span>
                  )}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. SERVICES PREVIEW (Asymmetric Bento Grid) */}
      <section className="py-16 lg:py-24 bg-white border-b border-slate-200/80">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-3">
              <p className="text-sm font-medium text-[#1E40AF]">Core Capabilities</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
                Everything Your Store Needs to Acquire and Retain Buyers.
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#1E40AF] hover:text-[#1D4ED8] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Explore all 7 services &amp; pricing
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {previewServices.map((service, idx) => {
              // Asymmetric spans on desktop for visual hierarchy
              const spanClass =
                idx === 0
                  ? 'md:col-span-7'
                  : idx === 1
                  ? 'md:col-span-5'
                  : idx === 5
                  ? 'md:col-span-12 lg:col-span-4'
                  : 'md:col-span-6 lg:col-span-4';

              return (
                <article
                  key={service.id}
                  onClick={() => onNavigate('services', { sectionId: `service-${service.id}` })}
                  className={`${spanClass} group flex flex-col justify-between p-6 sm:p-7 rounded-xl border border-slate-200 bg-[#FAFAFA] hover:bg-white hover:border-slate-300 transition-colors duration-150 cursor-pointer`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-4 mb-5">
                      <span className="text-xs font-medium text-slate-500">
                        {service.number}. {service.shortTag}
                      </span>
                      <div className="w-9 h-9 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-slate-700 group-hover:text-[#1E40AF] group-hover:border-[#1E40AF]/30 transition-colors">
                        <ServiceIcon name={service.iconName} className="w-4 h-4" />
                      </div>
                    </div>

                    <h3 className="font-display text-xl font-semibold text-slate-900 mb-2.5 group-hover:text-[#1E40AF] transition-colors">
                      {service.title}
                    </h3>

                    <p className="text-sm text-slate-600 leading-relaxed">{service.summary}</p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-200/80 flex items-center justify-between text-xs font-semibold text-slate-900 group-hover:text-[#1E40AF] transition-colors">
                    <span>See deliverables</span>
                    <ArrowRight
                      className="w-4 h-4 transform group-hover:translate-x-0.5 transition-transform"
                      aria-hidden="true"
                    />
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE US */}
      <section className="py-16 lg:py-24 bg-[#FAFAFA] border-b border-slate-200/80">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
            <div className="lg:col-span-4 space-y-4">
              <p className="text-sm font-medium text-[#1E40AF]">Why Brands Stay With Us</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
                Built for E-Commerce Unit Economics, Not Vanity Reach.
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Most agencies celebrate click volume while your courier return rate and ad costs
                quietly erode margins. We manage growth around cash collected and net profit.
              </p>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {WHY_CHOOSE_US.map((item) => (
                <div
                  key={item.number}
                  className="p-6 rounded-xl bg-white border border-slate-200 space-y-2.5"
                >
                  <div className="font-mono text-xs font-semibold text-[#1E40AF] tabular-nums">
                    {item.number}
                  </div>
                  <h3 className="font-display text-lg font-semibold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. 4-STEP PROCESS */}
      <section className="py-16 lg:py-24 bg-white border-b border-slate-200/80">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3 mb-12">
            <p className="text-sm font-medium text-[#1E40AF]">Operating Cadence</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              How We Take Your Store From Audit to Predictable Scale.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="p-6 rounded-xl border border-slate-200 bg-[#FAFAFA] flex flex-col justify-between space-y-6"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono font-semibold text-[#1E40AF] tabular-nums">
                      Step {item.step}
                    </span>
                    <span className="text-slate-500">{item.duration}</span>
                  </div>
                  <h3 className="font-display text-xl font-semibold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. RESULTS / CASE STUDIES */}
      <section className="py-16 lg:py-24 bg-[#FAFAFA] border-b border-slate-200/80">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-3">
              <p className="text-sm font-medium text-[#1E40AF]">Measured Client Outcomes</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
                Before and After Across Real Storefronts.
              </h2>
            </div>
            <p className="text-xs text-slate-500 max-w-xs">
              Sample client portfolio benchmarks. Replace with your own verified client figures
              before launch.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {CASE_STUDIES.map((study) => (
              <article
                key={study.id}
                className="rounded-xl bg-white border border-slate-200 overflow-hidden flex flex-col"
              >
                <div className="aspect-[4/3] w-full overflow-hidden border-b border-slate-200 bg-slate-100">
                  <MediaFrame
                    src={study.imageSrc}
                    alt={study.imageAlt}
                    fallbackLabel={study.clientName}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-6">
                  <div className="space-y-3">
                    <div className="text-xs text-slate-500">
                      {study.clientName} · {study.market} · {study.timeframe}
                    </div>
                    <h3 className="font-display text-lg font-semibold text-slate-900 leading-snug">
                      {study.headline}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{study.impactSummary}</p>
                  </div>

                  <div className="pt-4 border-t border-slate-200 grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-xs text-slate-500">{study.beforeMetricLabel}</div>
                      <div className="font-mono text-lg font-semibold text-slate-500 tabular-nums mt-0.5">
                        {study.beforeMetricValue}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-[#1E40AF] font-medium">
                        {study.afterMetricLabel}
                      </div>
                      <div className="font-mono text-xl font-bold text-slate-900 tabular-nums mt-0.5">
                        {study.afterMetricValue}
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. TESTIMONIALS SLIDER */}
      <section className="py-16 lg:py-24 bg-white border-b border-slate-200/80">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
            <div className="space-y-2">
              <p className="text-sm font-medium text-[#1E40AF]">Founder Perspectives</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
                What Store Owners Say.
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrevTestimonial}
                aria-label="Previous testimonial"
                className="w-11 h-11 rounded-lg border border-slate-200 bg-white hover:border-slate-900 text-slate-700 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNextTestimonial}
                aria-label="Next testimonial"
                className="w-11 h-11 rounded-lg border border-slate-200 bg-white hover:border-slate-900 text-slate-700 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="p-8 sm:p-10 rounded-xl bg-[#FAFAFA] border border-slate-200">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-5">
                <Quote className="w-7 h-7 text-[#1E40AF]/40" aria-hidden="true" />
                <blockquote className="font-display text-xl sm:text-2xl font-medium text-slate-900 leading-relaxed">
                  &ldquo;{currentReview.quote}&rdquo;
                </blockquote>
              </div>

              <div className="lg:col-span-4 lg:pl-8 lg:border-l border-slate-200 space-y-3">
                <div>
                  <div className="font-display text-base font-bold text-slate-900">
                    {currentReview.authorName}
                  </div>
                  <div className="text-sm text-slate-600">
                    {currentReview.role}, {currentReview.company}
                  </div>
                  <div className="text-xs text-slate-500 mt-1">{currentReview.platform}</div>
                </div>
                <div className="pt-3 border-t border-slate-200">
                  <div className="text-xs text-slate-500">Verified Outcome</div>
                  <div className="font-mono text-sm font-semibold text-[#1E40AF] mt-0.5 tabular-nums">
                    {currentReview.outcome}
                  </div>
                </div>
              </div>
            </div>

            {/* Slide Indicator Controls */}
            <div className="mt-8 pt-5 border-t border-slate-200 flex items-center justify-between">
              <div className="flex items-center gap-2" role="tablist" aria-label="Select testimonial">
                {TESTIMONIALS.map((t, idx) => (
                  <button
                    key={t.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeTestimonial}
                    aria-label={`View testimonial from ${t.authorName}`}
                    onClick={() => setActiveTestimonial(idx)}
                    className={`h-2 rounded-full transition-all duration-150 cursor-pointer ${
                      idx === activeTestimonial
                        ? 'w-8 bg-[#1E40AF]'
                        : 'w-2.5 bg-slate-300 hover:bg-slate-400'
                    }`}
                  />
                ))}
              </div>
              <span className="font-mono text-xs text-slate-500 tabular-nums">
                0{activeTestimonial + 1} / 0{TESTIMONIALS.length}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 8. FINAL CTA BANNER */}
      <section className="py-16 lg:py-20 bg-[#FAFAFA]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl bg-[#0F172A] px-6 py-12 sm:px-12 sm:py-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl space-y-3">
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
                Ready to Scale Profitable Orders Without Wasting Ad Budget?
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Book a free 25-minute store and ad account audit directly with{' '}
                {BRAND_CONFIG.founderName}. Leave with clear, actionable fixes regardless of
                whether we work together.
              </p>
            </div>

            <div className="shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#1E40AF] hover:bg-[#1D4ED8] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Book a Free Consultation
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
