import { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import {
  BRAND_CONFIG,
  CONTACT_NEXT_STEPS,
  SERVICES_LIST,
} from '../data/siteData';

interface ContactPageProps {
  prefillService?: string;
}

interface FormValues {
  name: string;
  email: string;
  phone: string;
  businessType: string;
  service: string;
  budget: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  businessType?: string;
  service?: string;
  budget?: string;
  message?: string;
}

const BUSINESS_TYPES = [
  'Shopify Store',
  'Daraz Seller / Mall',
  'Amazon Seller',
  'WooCommerce Store',
  'Multi-Channel / Launching Soon',
];

const BUDGET_RANGES = [
  'Under $1,000 / mo (Under PKR 280k)',
  '$1,000 – $2,500 / mo (PKR 280k – 700k)',
  '$2,500 – $5,000 / mo (PKR 700k – 1.4M)',
  '$5,000+ / mo (PKR 1.4M+)',
];

const SERVICE_OPTIONS = [
  ...SERVICES_LIST.map((s) => s.title),
  'Starter Growth Package',
  'Scale Partner Package',
  'Full-Stack Omnichannel Package',
  'Custom Growth Proposal',
];

export function ContactPage({ prefillService }: ContactPageProps) {
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    phone: '',
    businessType: 'Shopify Store',
    service: prefillService || SERVICES_LIST[0].title,
    budget: BUDGET_RANGES[1],
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState<FormValues | null>(null);

  useEffect(() => {
    if (prefillService) {
      setValues((prev) => ({ ...prev, service: prefillService }));
    }
  }, [prefillService]);

  const validate = (form: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim() || !emailRegex.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid work or store email address.';
    }

    const digitsOnly = form.phone.replace(/\D/g, '');
    if (!form.phone.trim() || digitsOnly.length < 7) {
      nextErrors.phone = 'Please enter a valid phone or WhatsApp number with country code.';
    }

    if (!form.message.trim() || form.message.trim().length < 15) {
      nextErrors.message =
        'Please share your store URL and main growth goal (at least 15 characters).';
    }

    return nextErrors;
  };

  const handleChange = (
    field: keyof FormValues,
    value: string
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    // Simulate clean form submission handoff (replace with Formspree / API endpoint if desired)
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmittedData(values);
    }, 350);
  };

  const handleReset = () => {
    setSubmittedData(null);
    setValues({
      name: '',
      email: '',
      phone: '',
      businessType: 'Shopify Store',
      service: SERVICES_LIST[0].title,
      budget: BUDGET_RANGES[1],
      message: '',
    });
    setErrors({});
  };

  return (
    <main>
      {/* 1. PAGE HEADER */}
      <section className="pt-14 pb-12 lg:pt-20 lg:pb-16 bg-[#FAFAFA] border-b border-slate-200/80">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-sm font-medium text-[#1E40AF]">
              Book a Free Consultation
            </p>
            <h1 className="font-display font-bold tracking-tight text-slate-900 leading-[1.1] text-[clamp(2.25rem,4vw,3.25rem)]">
              Tell Us About Your Store and Target Revenue.
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              Share your storefront details below. {BRAND_CONFIG.founderName} reviews every inquiry
              personally and replies within 12 business hours with initial audit notes.
            </p>
          </div>
        </div>
      </section>

      {/* 2. FORM & CONTACT DETAILS GRID */}
      <section className="py-16 lg:py-24 bg-white border-b border-slate-200/80">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Column: Validated Lead Form */}
            <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 rounded-xl border border-slate-200 bg-[#FAFAFA]">
              {submittedData ? (
                <div className="space-y-6 py-4" role="status" aria-live="polite">
                  <div className="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700">
                    <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <div className="space-y-2">
                    <h2 className="font-display text-2xl font-bold text-slate-900">
                      Consultation Request Received
                    </h2>
                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                      Thank you, <span className="font-semibold text-slate-900">{submittedData.name}</span>.
                      We have logged your request for{' '}
                      <span className="font-semibold text-slate-900">{submittedData.service}</span> and
                      will reach out via{' '}
                      <span className="font-semibold text-slate-900">{submittedData.email}</span> or
                      WhatsApp ({submittedData.phone}) within 12 business hours.
                    </p>
                  </div>

                  <div className="p-5 rounded-lg bg-white border border-slate-200 space-y-2 text-sm text-slate-600">
                    <div>
                      <span className="font-medium text-slate-900">Store Platform:</span>{' '}
                      {submittedData.businessType}
                    </div>
                    <div>
                      <span className="font-medium text-slate-900">Estimated Budget:</span>{' '}
                      {submittedData.budget}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <a
                      href={`https://wa.me/${BRAND_CONFIG.whatsappNumberRaw}?text=${encodeURIComponent(
                        `Hi ${BRAND_CONFIG.founderName}, I just submitted a consultation form for ${submittedData.service} (${submittedData.businessType}).`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#1E40AF] hover:bg-[#1D4ED8] rounded-lg transition-colors"
                    >
                      Continue on WhatsApp
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-5 py-3 text-sm font-semibold text-slate-700 bg-white border border-slate-300 hover:border-slate-900 rounded-lg transition-colors cursor-pointer"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="space-y-1 mb-6">
                    <h2 className="font-display text-2xl font-bold text-slate-900">
                      Request Your Free Audit &amp; Quote
                    </h2>
                    <p className="text-sm text-slate-600">
                      Fields marked with * are required.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Full Name */}
                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-medium text-slate-900"
                      >
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={values.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        aria-invalid={Boolean(errors.name)}
                        placeholder="e.g., Bilal Ahmed"
                        className={`w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-white rounded-lg border transition-colors ${
                          errors.name
                            ? 'border-red-600 text-slate-900'
                            : 'border-slate-300 focus:border-[#1E40AF]'
                        }`}
                      />
                      {errors.name && (
                        <p className="flex items-center gap-1.5 text-xs text-red-700 font-medium">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-medium text-slate-900"
                      >
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={values.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        aria-invalid={Boolean(errors.email)}
                        placeholder="you@yourstore.com"
                        className={`w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-white rounded-lg border transition-colors ${
                          errors.email
                            ? 'border-red-600 text-slate-900'
                            : 'border-slate-300 focus:border-[#1E40AF]'
                        }`}
                      />
                      {errors.email && (
                        <p className="flex items-center gap-1.5 text-xs text-red-700 font-medium">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Phone / WhatsApp */}
                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-phone"
                        className="block text-sm font-medium text-slate-900"
                      >
                        Phone / WhatsApp Number *
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={values.phone}
                        onChange={(e) => handleChange('phone', e.target.value)}
                        aria-invalid={Boolean(errors.phone)}
                        placeholder="+92 300 1234567"
                        className={`w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-white rounded-lg border transition-colors ${
                          errors.phone
                            ? 'border-red-600 text-slate-900'
                            : 'border-slate-300 focus:border-[#1E40AF]'
                        }`}
                      />
                      {errors.phone && (
                        <p className="flex items-center gap-1.5 text-xs text-red-700 font-medium">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>

                    {/* Business Type */}
                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-business"
                        className="block text-sm font-medium text-slate-900"
                      >
                        Store / Business Platform
                      </label>
                      <select
                        id="contact-business"
                        value={values.businessType}
                        onChange={(e) => handleChange('businessType', e.target.value)}
                        className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-white rounded-lg border border-slate-300 focus:border-[#1E40AF]"
                      >
                        {BUSINESS_TYPES.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Service Interested In */}
                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-service"
                        className="block text-sm font-medium text-slate-900"
                      >
                        Service Interested In
                      </label>
                      <select
                        id="contact-service"
                        value={values.service}
                        onChange={(e) => handleChange('service', e.target.value)}
                        className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-white rounded-lg border border-slate-300 focus:border-[#1E40AF]"
                      >
                        {SERVICE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Budget Range */}
                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-budget"
                        className="block text-sm font-medium text-slate-900"
                      >
                        Monthly Marketing Budget
                      </label>
                      <select
                        id="contact-budget"
                        value={values.budget}
                        onChange={(e) => handleChange('budget', e.target.value)}
                        className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-white rounded-lg border border-slate-300 focus:border-[#1E40AF]"
                      >
                        {BUDGET_RANGES.map((range) => (
                          <option key={range} value={range}>
                            {range}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Message */}
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium text-slate-900"
                    >
                      Store Link &amp; Primary Growth Goal *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={values.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      aria-invalid={Boolean(errors.message)}
                      placeholder="Share your website/Daraz link, current monthly orders, and your biggest bottleneck..."
                      className={`w-full px-3.5 py-2.5 text-sm bg-white rounded-lg border transition-colors ${
                        errors.message
                          ? 'border-red-600 text-slate-900'
                          : 'border-slate-300 focus:border-[#1E40AF]'
                      }`}
                    />
                    {errors.message && (
                      <p className="flex items-center gap-1.5 text-xs text-red-700 font-medium">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold text-white bg-[#1E40AF] hover:bg-[#1D4ED8] disabled:opacity-60 rounded-lg transition-colors cursor-pointer"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    {isSubmitting ? 'Submitting Request...' : 'Book a Free Consultation'}
                  </button>
                </form>
              )}
            </div>

            {/* Right Column: Contact Details + Map Placeholder */}
            <div className="lg:col-span-5 space-y-6">
              <div className="p-6 sm:p-8 rounded-xl border border-slate-200 bg-white space-y-6">
                <h2 className="font-display text-xl font-bold text-slate-900">
                  Direct Contact Details
                </h2>

                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-[#1E40AF] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <div className="font-medium text-slate-900">Email</div>
                      <a
                        href={`mailto:${BRAND_CONFIG.email}`}
                        className="text-slate-600 hover:text-[#1E40AF] transition-colors"
                      >
                        {BRAND_CONFIG.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-[#1E40AF] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <div className="font-medium text-slate-900">Phone &amp; WhatsApp</div>
                      <a
                        href={`https://wa.me/${BRAND_CONFIG.whatsappNumberRaw}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-slate-600 hover:text-[#1E40AF] transition-colors tabular-nums"
                      >
                        {BRAND_CONFIG.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#1E40AF] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <div className="font-medium text-slate-900">Office Location</div>
                      <div className="text-slate-600">{BRAND_CONFIG.location}</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-[#1E40AF] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <div className="font-medium text-slate-900">Working Hours</div>
                      <div className="text-slate-600">{BRAND_CONFIG.workingHours}</div>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200 flex flex-wrap gap-4 text-xs font-semibold">
                  <a
                    href={BRAND_CONFIG.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-slate-700 hover:text-[#1E40AF]"
                  >
                    LinkedIn <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={BRAND_CONFIG.socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-slate-700 hover:text-[#1E40AF]"
                  >
                    Instagram <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={BRAND_CONFIG.socials.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-slate-700 hover:text-[#1E40AF]"
                  >
                    Facebook <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={BRAND_CONFIG.socials.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-slate-700 hover:text-[#1E40AF]"
                  >
                    YouTube <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Architectural Map Placeholder (Zero external iframe dependency) */}
              <div className="rounded-xl border border-slate-200 overflow-hidden bg-[#FAFAFA]">
                <div className="relative h-52 w-full bg-slate-100">
                  <svg
                    viewBox="0 0 400 220"
                    className="w-full h-full"
                    role="img"
                    aria-label="Map illustration showing Gulberg III, Lahore office district"
                  >
                    <rect width="400" height="220" fill="#F1F5F9" />
                    <path
                      d="M0 55 H400 M0 115 H400 M0 175 H400 M70 0 V220 M165 0 V220 M265 0 V220 M340 0 V220"
                      stroke="#E2E8F0"
                      strokeWidth="2"
                    />
                    <path
                      d="M0 140 L400 75"
                      stroke="#CBD5E1"
                      strokeWidth="8"
                      strokeLinecap="round"
                    />
                    <path
                      d="M165 0 L215 220"
                      stroke="#CBD5E1"
                      strokeWidth="6"
                      strokeLinecap="round"
                    />
                    <rect x="180" y="96" width="28" height="20" rx="3" fill="#CBD5E1" />
                    <circle cx="194" cy="106" r="14" fill="#1E40AF" fillOpacity="0.18" />
                    <circle cx="194" cy="106" r="6" fill="#1E40AF" />
                  </svg>
                  <div className="absolute bottom-3 left-3 right-3 px-3.5 py-2 rounded-lg bg-white/95 border border-slate-200 flex items-center justify-between gap-2 text-xs">
                    <span className="font-medium text-slate-900 truncate">
                      Gulberg III, Lahore (Map Placeholder)
                    </span>
                    <span className="text-slate-500 shrink-0">Remote &amp; In-Person</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. WHAT HAPPENS NEXT */}
      <section className="py-16 lg:py-20 bg-[#FAFAFA]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-2 mb-10">
            <p className="text-sm font-medium text-[#1E40AF]">After You Submit</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              What Happens Next.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CONTACT_NEXT_STEPS.map((item) => (
              <div
                key={item.step}
                className="p-6 rounded-xl bg-white border border-slate-200 space-y-2.5"
              >
                <div className="font-mono text-xs font-semibold text-[#1E40AF] tabular-nums">
                  {item.step}
                </div>
                <h3 className="font-display text-lg font-semibold text-slate-900">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
