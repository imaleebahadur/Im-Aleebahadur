import { ArrowRight, Award, CheckCircle2, Wrench } from 'lucide-react';
import type { PageId } from '../types';
import {
  ABOUT_VALUES,
  BRAND_CONFIG,
  CERTIFICATIONS,
  FOUNDER_MEDIA,
  GROWTH_TOOLS,
  MILESTONES,
  TRUST_STATS,
} from '../data/siteData';
import { MediaFrame } from '../components/MediaFrame';

interface AboutPageProps {
  onNavigate: (page: PageId, options?: { sectionId?: string; prefillService?: string }) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <main>
      {/* 1. PAGE HEADER */}
      <section className="pt-14 pb-12 lg:pt-20 lg:pb-16 bg-[#FAFAFA] border-b border-slate-200/80">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-sm font-medium text-[#1E40AF]">
              About {BRAND_CONFIG.agencyName}
            </p>
            <h1 className="font-display font-bold tracking-tight text-slate-900 leading-[1.1] text-[clamp(2.25rem,4vw,3.25rem)]">
              Built by an E-Commerce Operator Who Measures Success in Net Orders.
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              {BRAND_CONFIG.agencyName} is led directly by {BRAND_CONFIG.founderName} to give online
              retailers senior-level media buying, creative strategy, and store optimization without
              bloated agency handoffs.
            </p>
          </div>
        </div>
      </section>

      {/* 2. ALI BAHADUR'S STORY + PORTRAIT */}
      <section className="py-16 lg:py-24 bg-white border-b border-slate-200/80">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            {/* Founder Portrait */}
            <div className="lg:col-span-5 flex flex-col">
              <div className="w-full rounded-xl overflow-hidden border border-slate-200 bg-slate-100 aspect-[3/4] lg:flex-1">
                <MediaFrame
                  src={FOUNDER_MEDIA.src}
                  alt={FOUNDER_MEDIA.alt}
                  fallbackLabel="Ali Bahadur — Founder Portrait"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <p className="mt-3 text-xs text-slate-500">
                {BRAND_CONFIG.founderName} · {BRAND_CONFIG.founderTitle} (Placeholder portrait —
                replace with your own headshot)
              </p>
            </div>

            {/* Founder Story */}
            <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
              <div className="space-y-2">
                <p className="text-sm font-medium text-[#1E40AF]">Founder&apos;s Note</p>
                <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900">
                  Why I Started {BRAND_CONFIG.agencyName}.
                </h2>
              </div>

              <div className="space-y-4 text-base text-slate-600 leading-relaxed">
                <p>
                  Over the past six years working inside Pakistani and international D2C brands, I
                  saw the same pattern repeat: ambitious founders built great products, then hired
                  generalist agencies that obsessed over impressions while burning ad budgets on
                  unprofitable clicks.
                </p>
                <p>
                  E-commerce is unforgiving. A 2% drop in checkout conversion, an unverified COD
                  order, or a stale video hook can flip a winning month into a loss. I founded{' '}
                  {BRAND_CONFIG.agencyName} to bridge creative storytelling with strict unit-economics
                  discipline across Shopify, Daraz, Amazon, and WooCommerce.
                </p>
                <p>
                  My mission is straightforward: act as an accountable growth partner for store
                  owners—giving you senior execution, honest numbers every week, and durable
                  acquisition and retention systems you own outright.
                </p>
              </div>

              {/* Key Achievements Strip */}
              <div className="pt-6 border-t border-slate-200 grid grid-cols-2 sm:grid-cols-4 gap-6">
                {TRUST_STATS.map((stat) => (
                  <div key={stat.label}>
                    <div className="font-mono text-2xl font-bold text-slate-900 tabular-nums">
                      {stat.value}
                    </div>
                    <div className="text-xs text-slate-500 mt-1">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. VALUES & APPROACH */}
      <section className="py-16 lg:py-24 bg-[#FAFAFA] border-b border-slate-200/80">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3 mb-12">
            <p className="text-sm font-medium text-[#1E40AF]">Operating Principles</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              How We Make Growth Decisions.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ABOUT_VALUES.map((val, idx) => (
              <div
                key={val.title}
                className="p-6 rounded-xl bg-white border border-slate-200 space-y-3"
              >
                <span className="font-mono text-xs font-semibold text-[#1E40AF] tabular-nums">
                  0{idx + 1}
                </span>
                <h3 className="font-display text-lg font-semibold text-slate-900">
                  {val.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">{val.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CERTIFICATIONS & TOOLS STACK */}
      <section className="py-16 lg:py-24 bg-white border-b border-slate-200/80">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="p-8 rounded-xl border border-slate-200 bg-[#FAFAFA] space-y-5">
              <div className="flex items-center gap-3">
                <Award className="w-5 h-5 text-[#1E40AF]" aria-hidden="true" />
                <h2 className="font-display text-xl font-bold text-slate-900">
                  Certifications &amp; Platform Credentials
                </h2>
              </div>
              <ul className="space-y-3">
                {CERTIFICATIONS.map((cert) => (
                  <li
                    key={cert}
                    className="flex items-start gap-2.5 text-sm text-slate-700"
                  >
                    <CheckCircle2
                      className="w-4 h-4 text-[#1E40AF] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{cert}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-8 rounded-xl border border-slate-200 bg-[#FAFAFA] space-y-5">
              <div className="flex items-center gap-3">
                <Wrench className="w-5 h-5 text-[#1E40AF]" aria-hidden="true" />
                <h2 className="font-display text-xl font-bold text-slate-900">
                  Daily Growth &amp; Analytics Stack
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {GROWTH_TOOLS.map((tool) => (
                  <div
                    key={tool}
                    className="px-4 py-3 rounded-lg bg-white border border-slate-200 text-sm font-medium text-slate-800"
                  >
                    {tool}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. MILESTONES TIMELINE */}
      <section className="py-16 lg:py-24 bg-[#FAFAFA] border-b border-slate-200/80">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3 mb-12">
            <p className="text-sm font-medium text-[#1E40AF]">Track Record</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              Milestones Along the Way.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {MILESTONES.map((item) => (
              <div
                key={item.year}
                className="p-6 rounded-xl bg-white border border-slate-200 space-y-3"
              >
                <div className="font-mono text-lg font-bold text-[#1E40AF] tabular-nums">
                  {item.year}
                </div>
                <h3 className="font-display text-base font-bold text-slate-900">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CTA SECTION */}
      <section className="py-16 bg-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl bg-[#0F172A] px-6 py-12 sm:px-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
                Let&apos;s Review Your Store Together.
              </h2>
              <p className="text-sm sm:text-base text-slate-300">
                Speak directly with {BRAND_CONFIG.founderName} about your next 90 days of e-commerce
                growth.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#1E40AF] hover:bg-[#1D4ED8] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Book a Free Consultation
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
