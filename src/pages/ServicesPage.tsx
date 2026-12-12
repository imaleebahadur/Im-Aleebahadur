import { useState } from 'react';
import { ArrowRight, Check, ChevronDown } from 'lucide-react';
import type { PageId } from '../types';
import { PRICING_PACKAGES, SERVICE_FAQS, SERVICES_LIST } from '../data/siteData';
import { ServiceIcon } from '../components/ServiceIcon';

interface ServicesPageProps {
  onNavigate: (page: PageId, options?: { sectionId?: string; prefillService?: string }) => void;
}

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  const [currency, setCurrency] = useState<'USD' | 'PKR'>('USD');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const scrollToService = (serviceId: string) => {
    const el = document.getElementById(`service-${serviceId}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <main>
      {/* 1. PAGE HEADER */}
      <section className="pt-14 pb-12 lg:pt-20 lg:pb-16 bg-[#FAFAFA] border-b border-slate-200/80">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="max-w-3xl space-y-4">
            <p className="text-sm font-medium text-[#1E40AF]">
              Services &amp; Growth Retainers
            </p>
            <h1 className="font-display font-bold tracking-tight text-slate-900 leading-[1.1] text-[clamp(2.25rem,4vw,3.25rem)]">
              Performance Marketing Built Specifically for Online Stores.
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              Every service is engineered around two numbers: lowering what you pay to acquire a
              buyer, and increasing how often that buyer comes back to reorder.
            </p>
          </div>

          {/* Quick Jump Tabs */}
          <div className="pt-2 flex flex-wrap gap-2" aria-label="Jump to service">
            {SERVICES_LIST.map((service) => (
              <button
                key={service.id}
                type="button"
                onClick={() => scrollToService(service.id)}
                className="px-3.5 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:border-slate-900 hover:text-slate-900 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {service.number}. {service.title.split('&')[0].trim()}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 2. DETAILED SERVICE SECTIONS (All 7 Services) */}
      <section className="py-16 lg:py-20 bg-white border-b border-slate-200/80">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {SERVICES_LIST.map((service) => (
            <article
              key={service.id}
              id={`service-${service.id}`}
              className="scroll-mt-24 p-6 sm:p-8 lg:p-10 rounded-xl border border-slate-200 bg-[#FAFAFA]"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
                {/* Left Overview */}
                <div className="lg:col-span-5 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-[#1E40AF]">
                      <ServiceIcon name={service.iconName} className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-medium text-slate-500">
                      {service.number} · {service.shortTag}
                    </span>
                  </div>

                  <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900">
                    {service.title}
                  </h2>

                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    {service.description}
                  </p>

                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate('contact', { prefillService: service.title })
                      }
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#1E40AF] hover:text-[#1D4ED8] transition-colors cursor-pointer"
                    >
                      Inquire about {service.shortTag}
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                {/* Right Benefits & Deliverables */}
                <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="p-5 rounded-lg bg-white border border-slate-200 space-y-3">
                    <h3 className="font-display text-sm font-semibold text-slate-900">
                      Key Business Benefits
                    </h3>
                    <ul className="space-y-2.5">
                      {service.benefits.map((benefit) => (
                        <li
                          key={benefit}
                          className="flex items-start gap-2.5 text-sm text-slate-600 leading-relaxed"
                        >
                          <Check
                            className="w-4 h-4 text-[#1E40AF] shrink-0 mt-1"
                            aria-hidden="true"
                          />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-5 rounded-lg bg-white border border-slate-200 space-y-3">
                    <h3 className="font-display text-sm font-semibold text-slate-900">
                      What You Receive
                    </h3>
                    <ul className="space-y-2.5">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-slate-600 leading-relaxed"
                        >
                          <Check
                            className="w-4 h-4 text-slate-900 shrink-0 mt-1"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 3. PRICING PACKAGES */}
      <section id="pricing" className="py-16 lg:py-24 bg-[#FAFAFA] border-b border-slate-200/80">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-3">
              <p className="text-sm font-medium text-[#1E40AF]">Transparent Retainers</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
                Packages Scaled to Your Store Stage.
              </h2>
              <p className="text-sm sm:text-base text-slate-600">
                Sample starting retainers below. Replace with your final rate card or request a
                tailored scope for multi-store brands.
              </p>
            </div>

            {/* Interactive Currency Segmented Control */}
            <div
              className="inline-flex items-center p-1 bg-slate-200/70 rounded-lg self-start md:self-auto"
              role="group"
              aria-label="Select pricing currency"
            >
              <button
                type="button"
                onClick={() => setCurrency('USD')}
                className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  currency === 'USD'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                USD ($)
              </button>
              <button
                type="button"
                onClick={() => setCurrency('PKR')}
                className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  currency === 'PKR'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                PKR (Rs.)
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {PRICING_PACKAGES.map((plan) => (
              <div
                key={plan.id}
                className={`p-7 rounded-xl flex flex-col justify-between ${
                  plan.recommended
                    ? 'bg-[#0F172A] text-white border border-slate-800'
                    : 'bg-white text-slate-900 border border-slate-200'
                }`}
              >
                <div className="space-y-5">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-xl font-bold">{plan.name}</h3>
                      {plan.recommended && (
                        <span className="text-xs font-semibold text-amber-400">
                          Most Popular
                        </span>
                      )}
                    </div>
                    <p
                      className={`text-sm leading-relaxed ${
                        plan.recommended ? 'text-slate-300' : 'text-slate-600'
                      }`}
                    >
                      {plan.tagline}
                    </p>
                  </div>

                  <div
                    className={`pt-4 pb-4 border-y ${
                      plan.recommended ? 'border-slate-800' : 'border-slate-200'
                    }`}
                  >
                    <div className="flex items-baseline gap-2">
                      <span className="font-mono text-3xl font-bold tabular-nums">
                        {currency === 'USD' ? plan.priceUsd : plan.pricePkr}
                      </span>
                      <span
                        className={`text-xs ${
                          plan.recommended ? 'text-slate-400' : 'text-slate-500'
                        }`}
                      >
                        {plan.billingCycle}
                      </span>
                    </div>
                    <div
                      className={`text-xs mt-1.5 ${
                        plan.recommended ? 'text-slate-400' : 'text-slate-500'
                      }`}
                    >
                      {plan.idealFor}
                    </div>
                  </div>

                  <ul className="space-y-3">
                    {plan.features.map((feat) => (
                      <li
                        key={feat}
                        className={`flex items-start gap-2.5 text-sm ${
                          plan.recommended ? 'text-slate-200' : 'text-slate-600'
                        }`}
                      >
                        <Check
                          className={`w-4 h-4 shrink-0 mt-1 ${
                            plan.recommended ? 'text-amber-400' : 'text-[#1E40AF]'
                          }`}
                          aria-hidden="true"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-8">
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate('contact', {
                        prefillService: `${plan.name} Package`,
                      })
                    }
                    className={`w-full min-h-[44px] px-4 py-3 text-sm font-semibold rounded-lg transition-colors cursor-pointer ${
                      plan.recommended
                        ? 'bg-[#1E40AF] hover:bg-[#1D4ED8] text-white'
                        : 'bg-slate-900 hover:bg-slate-800 text-white'
                    }`}
                  >
                    Get Started With {plan.name.split(' ')[0]}
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Custom Quote Option */}
          <div className="mt-8 p-6 rounded-xl bg-white border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <h3 className="font-display text-base font-bold text-slate-900">
                Need a Single-Channel Audit, Store Redesign, or Custom Enterprise Scope?
              </h3>
              <p className="text-sm text-slate-600">
                Tell us your SKU count, target markets, and bottlenecks for a tailored proposal.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                onNavigate('contact', { prefillService: 'Custom Growth Proposal' })
              }
              className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-slate-900 bg-white border border-slate-300 hover:border-slate-900 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Request a Custom Quote
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* 4. FAQ ACCORDION */}
      <section className="py-16 lg:py-24 bg-white border-b border-slate-200/80">
        <div className="max-w-[900px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-2 mb-10">
            <p className="text-sm font-medium text-[#1E40AF]">Common Questions</p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="divide-y divide-slate-200 border-y border-slate-200">
            {SERVICE_FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={faq.question} className="py-1">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${idx}`}
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="font-display text-base sm:text-lg font-semibold text-slate-900">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-slate-500 shrink-0 transition-transform duration-150 ${
                        isOpen ? 'rotate-180 text-[#1E40AF]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div
                      id={`faq-panel-${idx}`}
                      className="pb-5 pr-8 text-sm sm:text-base text-slate-600 leading-relaxed"
                    >
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. CTA SECTION */}
      <section className="py-16 bg-[#FAFAFA]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl bg-[#0F172A] px-6 py-12 sm:px-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
                Not Sure Which Channel Will Move Revenue Fastest?
              </h2>
              <p className="text-sm sm:text-base text-slate-300">
                Book a free consultation and we will map your highest-leverage 90-day priority.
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
