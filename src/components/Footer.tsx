import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import type { PageId } from '../types';
import { BRAND_CONFIG } from '../data/siteData';

interface FooterProps {
  onNavigate: (page: PageId, options?: { sectionId?: string }) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0F172A] text-slate-300 border-t border-slate-800">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-slate-800">
          {/* Brand Summary */}
          <div className="md:col-span-5 space-y-4">
            <a
              href="#/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="inline-block font-display text-xl font-bold tracking-tight text-white"
            >
              {BRAND_CONFIG.agencyName}
            </a>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              E-commerce performance marketing led by {BRAND_CONFIG.founderName}. Helping Shopify,
              Daraz, Amazon, and WooCommerce stores turn ad spend into repeatable profit.
            </p>
            <p className="text-xs text-slate-400">{BRAND_CONFIG.serviceArea}</p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <h2 className="font-display text-sm font-semibold text-white">Navigation</h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href="#/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('home');
                  }}
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#/services"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('services');
                  }}
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Services & Packages
                </a>
              </li>
              <li>
                <a
                  href="#/about"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('about');
                  }}
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  About Ali Bahadur
                </a>
              </li>
              <li>
                <a
                  href="#/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('contact');
                  }}
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  Book a Free Consultation
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info & Socials */}
          <div className="md:col-span-4 space-y-3">
            <h2 className="font-display text-sm font-semibold text-white">Direct Contact</h2>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 mt-0.5 text-slate-400 shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${BRAND_CONFIG.email}`}
                  className="hover:text-white transition-colors"
                >
                  {BRAND_CONFIG.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 mt-0.5 text-slate-400 shrink-0" aria-hidden="true" />
                <a
                  href={`https://wa.me/${BRAND_CONFIG.whatsappNumberRaw}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors tabular-nums"
                >
                  {BRAND_CONFIG.phoneDisplay} (WhatsApp)
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 mt-0.5 text-slate-400 shrink-0" aria-hidden="true" />
                <span>{BRAND_CONFIG.location}</span>
              </li>
            </ul>

            <div className="pt-3 flex flex-wrap items-center gap-4 text-xs font-medium">
              <a
                href={BRAND_CONFIG.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-slate-400 hover:text-white transition-colors"
              >
                LinkedIn <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <a
                href={BRAND_CONFIG.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-slate-400 hover:text-white transition-colors"
              >
                Instagram <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <a
                href={BRAND_CONFIG.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-slate-400 hover:text-white transition-colors"
              >
                Facebook <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {year} {BRAND_CONFIG.agencyName} · Led by {BRAND_CONFIG.founderName}. All rights
            reserved.
          </p>
          <p>E-Commerce Growth Consultancy · Lahore & Global</p>
        </div>
      </div>
    </footer>
  );
}
