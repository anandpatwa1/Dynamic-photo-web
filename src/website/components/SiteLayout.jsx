import { useEffect } from 'react';
import { SiteContentProvider, useSiteContent } from '../content/SiteContent';
import { EnquiryProvider } from '../content/EnquiryContext';
import { SiteNav } from './SiteNav';
import { Footer } from '../sections/Footer';
import { MobileActionBar } from './MobileActionBar';
import '../styles/website.css';

const ShellInner = ({ children, forceSolid = true }) => {
  const content = useSiteContent();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  return (
    <div className="site-shell min-h-screen bg-site-paper text-site-ink">
      <SiteNav brand={content?.brand} forceSolid={forceSolid} />
      <main id="main" className="pt-20">
        {children}
      </main>
      <Footer />
      <div className="h-[calc(3.5rem+env(safe-area-inset-bottom))] bg-site-ink md:hidden" aria-hidden="true" />
      <MobileActionBar />
    </div>
  );
};

export const SiteLayout = ({ children, forceSolid = true }) => (
  <SiteContentProvider>
    <EnquiryProvider>
      <ShellInner forceSolid={forceSolid}>
        {children}
      </ShellInner>
    </EnquiryProvider>
  </SiteContentProvider>
);

