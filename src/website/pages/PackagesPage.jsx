import { dynamicPhotography as business } from '../../../../shared/dynamicPhotography';
import { useMemo, useState } from 'react';
import { ArrowRight, Check, ChevronDown, ChevronUp, Clock, HelpCircle, ShieldCheck, Sparkles } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { SiteLayout } from '../components/SiteLayout';
import { PageSEO } from '../components/PageSEO';
import { Reveal } from '../components/Reveal';
import { SmoothImage } from '../components/SmoothImage';
import { useSection } from '../content/SiteContent';
import { useEnquiry } from '../content/EnquiryContext';
import { SITE_ICONS } from '../sections/Stats';

const FAQS = [
  {
    q: 'How far in advance should we book our wedding dates?',
    a: 'Share your event dates and venue with our team to check availability and confirm booking terms.',
  },
  {
    q: 'Do you travel across India for destination weddings?',
    a: 'We serve Indore, Bhopal, Madhya Pradesh, Rajasthan and across India. Confirm any travel and accommodation charges in your quote.',
  },
  {
    q: 'What is the delivery timeline for our wedding photos and films?',
    a: 'Please confirm the delivery timeline for photos and films with our team before booking. It is agreed for your selected package.',
  },
  {
    q: 'Can we build a custom package tailored to our exact events and timings?',
    a: 'Yes! We have a dedicated interactive Wedding Package Customizer where you can pick your exact function dates, choose specific candid and film crew requirements, and customize your album options.',
  },
  {
    q: 'Do we get raw unedited photos and video footage?',
    a: 'Our featured pre-wedding offer includes unlimited raw photos. Raw video footage and file formats are not specified in that offer; please confirm these with the team for your package.',
  },
];

const PackagesContent = () => {
  const packages = useSection('packages');
  const { enquireAbout } = useEnquiry();
  const navigate = useNavigate();
  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const handleEnquire = (packageId) => {
    enquireAbout(packageId);
    navigate(`/contact?package=${packageId}`);
  };

  const schema = useMemo(() => ({
    '@context': 'https://schema.org',
    '@type': 'OfferCatalog',
    name: 'Wedding Photography Packages | Dynamic Photography',
    description: 'Transparent wedding photography and cinematography packages by Dynamic Photography.',
    url: 'https://dynamic.photography/packages',
    itemListElement: (packages?.items || []).map((pkg, idx) => ({
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service',
        name: pkg.name,
        description: pkg.description,
      },
      position: idx + 1,
    })),
  }), [packages?.items]);

  return (
    <>
      <PageSEO
        title="Wedding Photography Packages & Pricing | Dynamic Photography"
        description="Explore transparent wedding photography and cinematography packages. Candid photography, cinematic wedding films, drone coverage, and luxury photo albums."
        path="/packages"
        schema={schema}
      />

      <section aria-label="Featured pre-wedding offer" className="bg-site-sand px-5 py-10 text-center">
        <h2 className="font-serif text-3xl text-site-ink">Pre-wedding photography & cinematic video</h2>
        <p className="mt-3 text-lg text-site-ink">Special offer: ₹{business.preWeddingOffer.price.toLocaleString('en-IN')} <span className="ml-2 text-sm">Regular price: <s>₹{business.preWeddingOffer.regularPrice.toLocaleString('en-IN')}</s></span></p>
        <ul className="mx-auto mt-5 max-w-lg space-y-2 text-site-body">
          {business.preWeddingOffer.includes.map(inclusion => <li key={inclusion}>{inclusion}</li>)}
        </ul>
        <p className="mx-auto mt-5 max-w-xl text-sm text-site-muted">Contact the team to confirm availability, location charges, booking terms and delivery timing.</p>
        <Link to="/contact" className="mt-5 inline-block underline text-site-accent">Enquire about this pre-wedding offer</Link>
      </section>

      {/* Page Header */}
      <section className="bg-site-paper-alt border-b border-site-line/60 py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-5 text-center sm:px-8">
          <Reveal as="p" className="text-site-eyebrow font-medium uppercase tracking-[0.2em] text-site-accent">
            Investment & Collections
          </Reveal>
          <Reveal as="h1" delay={80} className="mt-4 font-serif text-4xl sm:text-5xl lg:text-6xl font-light text-site-ink">
            Wedding Packages Designed Around You
          </Reveal>
          <Reveal as="p" delay={160} className="mx-auto mt-5 max-w-2xl text-site-body text-site-ink/75">
            Transparent, comprehensive, and tailored to your celebration.
            Choose one of our signature packages or customize every element with our online builder.
          </Reveal>
        </div>
      </section>

      {/* Studio Pillars */}
      {packages?.pillars?.length > 0 && (
        <section className="border-b border-site-line/40 bg-site-paper py-12">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
            <ul className="grid grid-cols-1 gap-8 sm:grid-cols-3">
              {packages.pillars.map((pillar, i) => {
                const Icon = SITE_ICONS[pillar.icon] ?? Sparkles;
                return (
                  <Reveal
                    as="li"
                    key={pillar.title}
                    delay={i * 80}
                    className="flex flex-col items-center text-center"
                  >
                    <div className="grid h-12 w-12 place-items-center rounded-full bg-site-paper-alt text-site-accent">
                      <Icon className="h-6 w-6" strokeWidth={1.5} />
                    </div>
                    <h3 className="mt-4 text-xs font-semibold uppercase tracking-wider text-site-ink">
                      {pillar.title}
                    </h3>
                  </Reveal>
                );
              })}
            </ul>
          </div>
        </section>
      )}

      {/* Signature Packages Grid */}
      <section className="bg-site-paper py-16 sm:py-24">
        <div className="mx-auto max-w-8xl px-5 sm:px-8 lg:px-12">
          <div className="text-center">
            <Reveal as="p" className="text-site-eyebrow font-medium uppercase text-site-accent">
              Curated Collections
            </Reveal>
            <Reveal as="h2" delay={60} className="mt-3 font-serif text-3xl font-light text-site-ink sm:text-4xl">
              Signature Wedding Collections
            </Reveal>
            <Reveal as="p" delay={120} className="mx-auto mt-3 max-w-xl text-sm text-site-muted">
              Thoughtfully curated to cover every essential ritual, candid smile, and cinematic moment.
            </Reveal>
          </div>

          <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {packages?.items?.map((item, i) => (
              <Reveal
                as="li"
                key={item.id}
                delay={i * 100}
                className="flex flex-col overflow-hidden rounded-sm border border-site-line bg-site-paper shadow-sm transition hover:shadow-lg"
              >
                <div className="overflow-hidden">
                  <SmoothImage
                    asset={item.image}
                    alt={`${item.name} wedding photography package`}
                    ratio="4 / 3"
                    className="transition-transform duration-700 ease-smooth hover:scale-105"
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  />
                </div>

                <div className="flex flex-1 flex-col p-7 text-center">
                  <span className="text-xs font-bold uppercase tracking-widest text-site-accent">
                    {item.name}
                  </span>
                  <h3 className="mt-3 font-serif text-2xl font-light text-site-ink">
                    {item.description}
                  </h3>

                  {item.features?.length > 0 && (
                    <ul className="mt-6 space-y-3 text-left">
                      {item.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-3 text-sm text-site-ink/80 leading-relaxed">
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-site-accent"
                            strokeWidth={2}
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="mt-8 flex-1" />

                  <button
                    type="button"
                    onClick={() => handleEnquire(item.id)}
                    className="w-full rounded-sm bg-site-ink py-3 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-site-ink-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-site-accent"
                  >
                    Enquire for this Package
                  </button>
                </div>
              </Reveal>
            ))}
          </ul>

          {/* Interactive Customizer Spotlight Banner */}
          <Reveal className="mt-16 overflow-hidden rounded-sm border border-site-accent/40 bg-gradient-to-br from-site-paper-alt via-site-paper to-site-sand/30 p-8 shadow-sm sm:p-12">
            <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-site-accent/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-site-accent">
                  <Sparkles className="h-3.5 w-3.5" /> Bespoke Order Customizer
                </span>
                <h3 className="mt-3 font-serif text-3xl font-light text-site-ink sm:text-4xl">
                  Prefer to Build Your Own Custom Package?
                </h3>
                <p className="mt-3 text-site-body text-site-ink/75">
                  Pick your exact wedding functions, select candid photographers, cinematic drone pilots,
                  and custom flush-mount album deliverables to generate an instant quotation proposal.
                </p>
              </div>

              <Link
                to="/customize"
                className="inline-flex shrink-0 items-center gap-2 rounded-sm bg-site-accent px-8 py-4 text-xs font-semibold uppercase tracking-wider text-white shadow-md transition hover:bg-site-accent/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-site-accent"
              >
                <Sparkles className="h-4 w-4" /> Open Package Customizer
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* What's Always Included Section */}
      <section className="bg-site-paper-alt py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="text-center">
            <p className="text-site-eyebrow font-medium uppercase text-site-accent">The Dynamic Standard</p>
            <h2 className="mt-2 font-serif text-3xl font-light text-site-ink sm:text-4xl">
              What Is Always Included
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-site-muted">
              Every package comes backed by our strict quality commitments and seasoned crew.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: 'High-Res Edited Photos',
                desc: 'Color-corrected, retouched high-resolution images ready for heirloom printing and sharing.',
                icon: ShieldCheck,
              },
              {
                title: 'Private Cloud Gallery',
                desc: 'An encrypted, beautifully designed online gallery accessible to you and your guests anywhere.',
                icon: Sparkles,
              },
              {
                title: 'Fast Sneak Peeks',
                desc: 'Curated 40-60 photographs delivered within 72 hours for your immediate social announcements.',
                icon: Clock,
              },
              {
                title: 'Triple-Data Backup',
                desc: 'Dual-card recording on set and immediate off-site cloud backups to guarantee memory safety.',
                icon: Check,
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className="rounded-sm border border-site-line bg-site-paper p-6">
                  <div className="grid h-10 w-10 place-items-center rounded-full bg-site-paper-alt text-site-accent">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-serif text-lg font-medium text-site-ink">{item.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-site-body">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="bg-site-paper py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <div className="text-center">
            <div className="mx-auto grid h-10 w-10 place-items-center rounded-full bg-site-paper-alt text-site-accent">
              <HelpCircle className="h-5 w-5" />
            </div>
            <h2 className="mt-3 font-serif text-3xl font-light text-site-ink sm:text-4xl">
              Frequently Asked Questions
            </h2>
            <p className="mt-2 text-sm text-site-muted">
              Have questions regarding booking, deliverables, or team requirements?
            </p>
          </div>

          <div className="mt-10 space-y-4">
            {FAQS.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div
                  key={index}
                  className="overflow-hidden rounded-sm border border-site-line bg-site-paper-alt transition"
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(index)}
                    className="flex w-full items-center justify-between gap-4 p-5 text-left font-serif text-lg font-light text-site-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-site-accent"
                    aria-expanded={isOpen}
                  >
                    <span>{faq.q}</span>
                    <span className="shrink-0 text-site-muted">
                      {isOpen ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="border-t border-site-line/60 bg-site-paper px-5 py-4 text-sm leading-relaxed text-site-body">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-12 text-center">
            <p className="text-sm text-site-muted">Still have a specific question about your dates?</p>
            <Link
              to="/contact"
              className="mt-3 inline-flex items-center gap-1.5 font-medium text-site-accent hover:underline"
            >
              Contact our studio team <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Call to Action Banner */}
      <section className="bg-site-sand py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
          <h2 className="font-serif text-3xl font-light text-site-ink sm:text-4xl">
            Book Your Wedding Dates With Confidence
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-site-body text-site-ink/70">
            Let's discuss your wedding itinerary and create a customized proposal matching your exact vision.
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

export const PackagesPage = () => (
  <SiteLayout forceSolid>
    <PackagesContent />
  </SiteLayout>
);

export default PackagesPage;

