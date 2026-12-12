import { useCallback, useEffect, useState } from 'react';
import type { PageId } from './types';
import { PAGE_META } from './data/siteData';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';

function parseHashToPage(): PageId {
  const hash = window.location.hash.replace('#', '').toLowerCase();
  if (hash.startsWith('/services')) return 'services';
  if (hash.startsWith('/about')) return 'about';
  if (hash.startsWith('/contact')) return 'contact';
  return 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>(() => parseHashToPage());
  const [prefillService, setPrefillService] = useState<string | undefined>(undefined);

  // Sync browser back/forward navigation with URL hash
  useEffect(() => {
    const onHashChange = () => {
      setCurrentPage(parseHashToPage());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Update document title & meta description dynamically per route for SEO
  useEffect(() => {
    const meta = PAGE_META[currentPage];
    document.title = meta.title;
    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) {
      descTag.setAttribute('content', meta.description);
    }
  }, [currentPage]);

  const handleNavigate = useCallback(
    (
      page: PageId,
      options?: { sectionId?: string; prefillService?: string }
    ) => {
      if (options?.prefillService) {
        setPrefillService(options.prefillService);
      }

      const targetHash = page === 'home' ? '#/' : `#/${page}`;
      if (window.location.hash !== targetHash) {
        window.location.hash = targetHash;
      }

      setCurrentPage(page);

      if (options?.sectionId) {
        setTimeout(() => {
          const el = document.getElementById(options.sectionId!);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 60);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    []
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA] text-[#0F172A]">
      <Navbar currentPage={currentPage} onNavigate={handleNavigate} />

      <div className="flex-1">
        {currentPage === 'home' && <HomePage onNavigate={handleNavigate} />}
        {currentPage === 'services' && <ServicesPage onNavigate={handleNavigate} />}
        {currentPage === 'about' && <AboutPage onNavigate={handleNavigate} />}
        {currentPage === 'contact' && <ContactPage prefillService={prefillService} />}
      </div>

      <Footer onNavigate={handleNavigate} />
      <FloatingWhatsApp />
    </div>
  );
}
