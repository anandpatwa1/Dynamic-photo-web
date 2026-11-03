import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight, Film, Sparkles } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/utils/cn';
import { SiteLayout } from '../components/SiteLayout';
import { PageSEO } from '../components/PageSEO';
import { Reveal } from '../components/Reveal';
import { SmoothImage } from '../components/SmoothImage';
import { useSection } from '../content/SiteContent';
import { portfolioView } from '../utils/portfolioView';

const RATIOS = { tall: '3 / 4', wide: '4 / 3', std: '4 / 5' };

const PortfolioContent = () => {
  const portfolio = useSection('portfolio');
  const { search } = useLocation();
  const [active, setActive] = useState('all');

  const categories = useMemo(() => {
    const list = portfolio?.categories ?? [];
    if (list.length > 0) return list;
    return [
      { id: 'all', label: 'All Stories' },
      { id: 'wedding', label: 'Weddings' },
      { id: 'pre-wedding', label: 'Pre-Wedding' },
      { id: 'films', label: 'Cinematic Films' },
      { id: 'reception', label: 'Receptions' },
    ];
  }, [portfolio?.categories]);

  useEffect(() => {
    const selected = new URLSearchParams(search).get('category');
    if (selected && categories.some((c) => c.id === selected)) {
      setActive(selected);
    } else {
      setActive('all');
    }
  }, [search, categories]);

  const { items } = useMemo(
    () => portfolioView(portfolio?.items, active, true),
    [portfolio?.items, active],
  );

  const schema = useMemo(() => ({
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Wedding Photography Portfolio | Dynamic Photography',
    description: 'Explore candid wedding moments, cinematic films, and pre-wedding stories by Dynamic Photography.',
    url: 'https://dynamic.photography/portfolio',
    provider: {
      '@type': 'LocalBusiness',
      name: 'Dynamic Photography',
      telephone: '+91 99939 99939',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Indore',
        addressRegion: 'Madhya Pradesh',
        addressCountry: 'IN',
      },
    },
    hasPart: (items || []).slice(0, 10).map((item) => ({
      '@type': 'CreativeWork',
      name: item.title,
      url: `https://dynamic.photography/${item.slug}`,
      image: item.image?.url,
    })),
  }), [items]);

  return (
    <>
      <PageSEO
        title="Portfolio — Wedding & Pre-Wedding Stories | Dynamic Photography"
        description="Explore our portfolio of candid wedding photography, cinematic wedding films, royal ceremonies, and romantic pre-wedding shoots across India by Dynamic Photography."
        path="/portfolio"
        schema={schema}
      />

      {/* Page Header */}
      <section className="bg-site-paper-alt border-b border-site-line/60 py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-5 text-center sm:px-8">
          <Reveal as="p" className="text-site-eyebrow font-medium uppercase tracking-[0.2em] text-site-accent">
            Curated Stories & Moments
          </Reveal>
          <Reveal as="h1" delay={80} className="mt-4 font-serif text-4xl sm:text-5xl lg:text-6xl font-light text-site-ink">
            Visual Stories of Love & Togetherness
          </Reveal>
          <Reveal as="p" delay={160} className="mx-auto mt-5 max-w-2xl text-site-body text-site-ink/75">
            Every celebration carries its own rhythm, heartfelt glances, and unscripted joy.
            Browse our complete portfolio of candid photographs, pre-wedding journeys, and cinematic wedding films.
          </Reveal>
        </div>
      </section>

      {/* Category Filter & Portfolio Grid */}
      <section className="bg-site-paper py-12 sm:py-20">
        <div className="mx-auto max-w-8xl px-5 sm:px-8 lg:px-12">
          {/* Category Pills */}
          {categories.length > 1 && (
            <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-3 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:justify-center sm:gap-3 sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden">
              {categories.map((category) => {
                const isActive = active === category.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActive(category.id)}
                    className={cn(
                      'min-h-[44px] shrink-0 whitespace-nowrap rounded-full px-6 py-2.5 text-xs font-semibold uppercase tracking-wider transition-all duration-300',
                      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-site-accent',
                      isActive
                        ? 'bg-site-ink text-white shadow-md'
                        : 'bg-site-paper-alt text-site-muted hover:bg-site-sand hover:text-site-ink',
                    )}
                  >
                    {category.label}
                  </button>
                );
              })}
            </div>
          )}

          {/* Grid of items */}
          {items.length > 0 ? (
            <ul className="mt-10 sm:mt-14 gap-5 [column-count:1] sm:gap-6 sm:[column-count:2] lg:[column-count:3] [column-gap:1.25rem]">
              {items.map((item, index) => (
                <Reveal
                  as="li"
                  key={item.id || item.slug || index}
                  delay={(index % 3) * 80}
                  className="group/tile mb-6 break-inside-avoid overflow-hidden rounded-sm bg-site-paper-alt shadow-sm transition-shadow hover:shadow-md"
                >
                  <Link
                    to={`/${item.slug}`}
                    aria-label={`View story: ${item.title}`}
                    className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-site-accent"
                  >
                    <div className="overflow-hidden">
                      <SmoothImage
                        asset={item.image}
                        alt={`${item.title} wedding story photo`}
                        ratio={RATIOS[item.span] ?? RATIOS.std}
                        className="w-full transition-transform duration-700 ease-smooth group-hover/tile:scale-105"
                        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      />
                    </div>
                    <div className="flex items-start justify-between gap-3 p-5">
                      <div className="min-w-0">
                        <h2 className="break-words font-serif text-2xl font-light text-site-ink group-hover/tile:text-site-accent transition-colors">
                          {item.title}
                        </h2>
                        <p className="mt-1.5 text-xs uppercase tracking-[0.16em] text-site-muted">
                          {categories.find((c) => c.id === item.category)?.label || item.category?.replace(/-/g, ' ')}
                        </p>
                      </div>
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-site-paper text-site-ink transition-transform group-hover/tile:-translate-y-1 group-hover/tile:translate-x-1 group-hover/tile:bg-site-accent group-hover/tile:text-white">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </ul>
          ) : (
            <div className="my-20 text-center">
              <p className="font-serif text-2xl text-site-ink">No stories in this collection yet</p>
              <p className="mt-2 text-sm text-site-muted">Please check another category or browse all stories.</p>
              <button
                type="button"
                onClick={() => setActive('all')}
                className="mt-6 inline-block rounded-full bg-site-ink px-6 py-2.5 text-xs font-medium uppercase tracking-wider text-white"
              >
                View All Stories
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Cinematic Films Feature Banner */}
      <section className="bg-site-ink py-16 text-white sm:py-20">
        <div className="mx-auto max-w-5xl px-5 text-center sm:px-8">
          <div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-site-accent/20 text-site-accent-soft">
            <Film className="h-6 w-6" />
          </div>
          <h2 className="mt-5 font-serif text-3xl font-light sm:text-4xl">
            Cinematic Wedding Documentaries
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-site-body text-white/70">
            Beyond photography, our cinematography team produces feature-grade wedding films with cinema color grading, custom soundscapes, and intimate vows.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 border border-white/30 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-white hover:text-site-ink"
            >
              Explore Film Services <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/customize"
              className="inline-flex items-center gap-2 bg-site-accent px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white shadow-lg transition hover:bg-site-accent/90"
            >
              <Sparkles className="h-4 w-4" /> Build Custom Package
            </Link>
          </div>
        </div>
      </section>

      {/* Call to Action Banner */}
      <section className="bg-site-sand py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
          <h2 className="font-serif text-3xl font-light text-site-ink sm:text-4xl">
            Ready to Begin Your Story With Us?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-site-body text-site-ink/70">
            Tell us about your wedding dates, venues, and dreams. We'd love to craft memories that stay with you forever.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/contact"
              className="inline-block bg-site-ink px-8 py-3.5 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-site-ink-soft"
            >
              Check Availability & Enquire
            </Link>
            <Link
              to="/packages"
              className="inline-block border border-site-ink/30 px-8 py-3.5 text-xs font-semibold uppercase tracking-wider text-site-ink transition hover:bg-site-ink hover:text-white"
            >
              View Packages
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export const PortfolioPage = () => (
  <SiteLayout forceSolid>
    <PortfolioContent />
  </SiteLayout>
);

export default PortfolioPage;

