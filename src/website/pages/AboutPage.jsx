import { dynamicPhotography as business } from '../content/dynamicPhotography.js';
import { useMemo } from 'react';
import { Award, Camera, Heart, ShieldCheck, Sparkles, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SiteLayout } from '../components/SiteLayout';
import { PageSEO } from '../components/PageSEO';
import { Reveal } from '../components/Reveal';
import { SmoothImage } from '../components/SmoothImage';
import { useSection, useSiteContent } from '../content/SiteContent';
import { SITE_ICONS } from '../sections/Stats';

const AboutContent = () => {
  const content = useSiteContent();
  const about = useSection('about');
  const stats = useSection('stats');
  const testimonials = useSection('testimonials');

  const schema = useMemo(() => ({
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: 'About Dynamic Photography',
    description: 'The story, philosophy, and team behind Dynamic Photography.',
    url: 'https://dynamic.photography/about',
    mainEntity: {
      '@type': 'LocalBusiness',
      name: content?.brand?.name || 'Dynamic Photography',
      description: business.introduction,
      '@id': 'https://dynamic.photography/#business',
      founder: { '@type': 'Person', name: business.founder },
      sameAs: [business.instagram],
      areaServed: business.areas,
      telephone: content?.contact?.phone,
      email: content?.contact?.email,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Indore',
        addressRegion: 'Madhya Pradesh',
        addressCountry: 'IN',
      },
    },
  }), [content, about]);

  return (
    <>
      <PageSEO
        title="About Us | Dynamic Photography — Wedding Photographers in Indore"
        description="Discover the story behind Dynamic Photography. Meet our passionate team of wedding photographers and cinematographers dedicated to capturing heartfelt celebrations."
        path="/about"
        schema={schema}
      />

      {/* Page Header */}
      <section className="bg-site-paper-alt border-b border-site-line/60 py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-5 text-center sm:px-8">
          <Reveal as="p" className="text-site-eyebrow font-medium uppercase tracking-[0.2em] text-site-accent">
            {about?.eyebrow || 'Our Story & Philosophy'}
          </Reveal>
          <Reveal as="h1" delay={80} className="mt-4 font-serif text-4xl sm:text-5xl lg:text-6xl font-light text-site-ink">
            {about?.title || 'Preserving Memories That Become Family Heirlooms'}
          </Reveal>
          <Reveal as="p" delay={160} className="mx-auto mt-5 max-w-2xl text-site-body text-site-ink/75">
            We believe wedding photography is not merely recording an event; it is preserving the emotional heartbeat of your family's history.
          </Reveal>
        </div>
      </section>

      {/* Main Story & Founder Section */}
      <section className="bg-site-paper py-16 sm:py-24">
        <div className="mx-auto max-w-8xl px-5 sm:px-8 lg:px-12">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <p className="text-site-eyebrow font-medium uppercase text-site-accent">
                Our Artistic Vision
              </p>
              <h2 className="mt-4 font-serif text-3xl sm:text-4xl font-light text-site-ink leading-tight">
                Authentic, Unscripted & Deeply Emotional
              </h2>
              <div className="mt-6 space-y-4 text-site-body leading-relaxed text-site-ink/80">
                <p>
                  {business.introduction}
                </p>
                <p>
                  On your wedding day, you shouldn't feel like you are on a movie set with directors shouting instructions. Our photographers integrate seamlessly into the celebration, capturing glances, shared laughter, and Vedic rituals with reverence and artistry.
                </p>
              </div>

              {business.founder && (
                <div className="mt-8 border-t border-site-line/60 pt-6">
                  <p className="font-script text-3xl text-site-accent">
                    {business.founder}
                  </p>
                  <p className="mt-1 text-xs uppercase tracking-wider text-site-muted">
                    Founder
                  </p>
                </div>
              )}

              <div className="mt-9 flex flex-wrap gap-4">
                <Link
                  to="/portfolio"
                  className="rounded-sm bg-site-ink px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-site-ink-soft"
                >
                  View Our Portfolio
                </Link>
                <Link
                  to="/contact"
                  className="rounded-sm border border-site-ink/30 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-site-ink transition hover:bg-site-ink hover:text-white"
                >
                  Talk About Your Shoot
                </Link>
              </div>
            </div>

            <div className="relative">
              <div className="overflow-hidden rounded-sm border border-site-line shadow-lg">
                <SmoothImage
                  asset={about?.portrait}
                  alt={about?.portrait?.alt || 'Dynamic Photography studio team'}
                  ratio="4 / 5"
                  className="w-full"
                  sizes="(min-width: 1024px) 45vw, 100vw"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 hidden rounded-sm bg-site-ink p-6 text-white shadow-xl sm:block max-w-xs">
                <p className="font-serif text-lg font-light text-site-accent-soft">
                  "Every photograph we capture is an ode to timeless love."
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-site-paper-alt py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="font-serif text-3xl text-site-ink">Meet the team</h2>
          <p className="mt-3 text-site-body">Our team includes 10+ members, with photography, film and drone roles.</p>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {business.team.map(member => <li key={member.name} className="border border-site-line p-6">
              <h3 className="font-serif text-xl text-site-ink">{member.name}</h3>
              <p className="mt-2 text-site-muted">{member.role}</p>
            </li>)}
          </ul>
          <p className="mt-8 text-site-body">Service areas: {business.areas.join(', ')}.</p>
          <a href={business.instagram} target="_blank" rel="noreferrer" className="mt-4 inline-block text-site-accent underline">Dynamic Photography on Instagram — @dynamic.photography_studio</a>
        </div>
      </section>

      {/* Studio Pillars */}
      {about?.pillars?.length > 0 && (
        <section className="bg-site-ink text-white py-16 sm:py-20">
          <div className="mx-auto max-w-8xl px-5 sm:px-8 lg:px-12">
            <div className="text-center">
              <p className="text-site-eyebrow font-medium uppercase text-site-accent-soft">Our Guiding Values</p>
              <h2 className="mt-2 font-serif text-3xl font-light sm:text-4xl">What Drives Our Work</h2>
            </div>

            <ul className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {about.pillars.map((pillar, i) => {
                const Icon = SITE_ICONS[pillar.icon] ?? Sparkles;
                return (
                  <Reveal
                    as="li"
                    key={pillar.title}
                    delay={i * 80}
                    className="flex flex-col items-center rounded-sm border border-white/10 bg-white/5 p-8 text-center backdrop-blur-sm"
                  >
                    <div className="grid h-12 w-12 place-items-center rounded-full bg-site-accent/20 text-site-accent-soft">
                      <Icon className="h-6 w-6" strokeWidth={1.5} />
                    </div>
                    <h3 className="mt-5 text-sm font-semibold uppercase tracking-wider text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-3 text-xs leading-relaxed text-white/70">
                      {pillar.description || 'Committed to excellence in every single photograph and film we create.'}
                    </p>
                  </Reveal>
                );
              })}
            </ul>
          </div>
        </section>
      )}

      {/* Stats Section */}
      {stats?.items?.length > 0 && (
        <section className="bg-site-paper-alt border-y border-site-line/60 py-16">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
            <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
              {stats.items.map((item, idx) => (
                <div key={idx} className="text-center">
                  <p className="font-serif text-4xl sm:text-5xl font-light text-site-accent">
                    {item.value}
                  </p>
                  <p className="mt-2 text-xs uppercase tracking-wider text-site-ink/75 font-medium">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Testimonials Preview */}
      {testimonials?.items?.length > 0 && (
        <section className="bg-site-paper py-16 sm:py-24">
          <div className="mx-auto max-w-5xl px-5 text-center sm:px-8">
            <p className="text-site-eyebrow font-medium uppercase text-site-accent">Words of Love</p>
            <h2 className="mt-2 font-serif text-3xl font-light text-site-ink sm:text-4xl">
              What Our Couples Say
            </h2>

            <div className="mt-12 grid gap-8 sm:grid-cols-2">
              {testimonials.items.slice(0, 2).map((t, idx) => (
                <div key={idx} className="rounded-sm border border-site-line bg-site-paper-alt p-8 text-left shadow-sm">
                  <p className="font-serif text-lg font-light italic text-site-ink/90 leading-relaxed">
                    "{t.quote}"
                  </p>
                  <div className="mt-6 border-t border-site-line/60 pt-4">
                    <p className="font-serif font-medium text-site-ink">{t.author}</p>
                    <p className="text-xs uppercase tracking-wider text-site-muted">{t.event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Call to Action Banner */}
      <section className="bg-site-sand py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
          <h2 className="font-serif text-3xl font-light text-site-ink sm:text-4xl">
            Let's Tell Your Story Together
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-site-body text-site-ink/70">
            Every couple is unique, and we treat every wedding as a work of art.
            Let's discuss how we can document your celebration.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/contact"
              className="inline-block bg-site-ink px-8 py-3.5 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-site-ink-soft"
            >
              Get In Touch
            </Link>
            <Link
              to="/customize"
              className="inline-flex items-center gap-2 bg-site-accent px-8 py-3.5 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-site-accent/90"
            >
              <Sparkles className="h-4 w-4" /> Customize Package
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export const AboutPage = () => (
  <SiteLayout forceSolid>
    <AboutContent />
  </SiteLayout>
);

export default AboutPage;

