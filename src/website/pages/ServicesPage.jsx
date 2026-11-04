import { dynamicPhotography as business } from '../../../../shared/dynamicPhotography';
import { useMemo } from 'react';
import { ArrowRight, BookOpen, Camera, Check, Film, Heart, Plane, Radio, Shield, Sparkles, Video } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SiteLayout } from '../components/SiteLayout';
import { PageSEO } from '../components/PageSEO';
import { Reveal } from '../components/Reveal';

const SERVICES = [
  { id: 'wedding', title: 'Wedding Photography', eyebrow: 'Your celebration', icon: Camera,
    desc: 'Wedding photography in Indore and across our service areas. Share your dates, venue and events so we can discuss coverage for your celebration.',
    deliverables: ['Discuss your wedding events', 'Choose coverage through your package'] },
  { id: 'candid', title: 'Candid Wedding Photography', eyebrow: 'People & moments', icon: Heart,
    desc: 'Candid shoots focused on the people and moments of your wedding. Arpit handles candid photography within our team.',
    deliverables: ['Candid photography', 'Coverage agreed in your booking'] },
  { id: 'cinematic', title: 'Wedding Cinematography', eyebrow: 'Wedding films', icon: Film,
    desc: 'Wedding cinematography with Kapil Rathod. Explore our uploaded films and discuss the film coverage you want for your events.',
    deliverables: ['Cinematography', 'Film duration and delivery agreed with your package'] },
  { id: 'pre-wedding', title: 'Pre-Wedding Photography', eyebrow: 'Before the wedding', icon: Camera,
    desc: 'Pre-wedding photography and cinematic video. Our featured pre-wedding offer combines edited photos, countdown and save the date photos, a reel and a short film.',
    deliverables: business.preWeddingOffer.includes },
];

const STEPS = [
  { num: '01', title: 'Share your plans', desc: 'Tell us your dates, venue, events and preferred services.' },
  { num: '02', title: 'Choose a package', desc: 'Review coverage and inclusions, or request a custom package.' },
  { num: '03', title: 'Confirm your booking', desc: 'Confirm availability, payment terms and deliverables with the team.' },
  { num: '04', title: 'Your shoot', desc: 'Our team covers the services agreed for your celebration.' },
  { num: '05', title: 'Delivery', desc: 'Delivery timing and format are confirmed for your booking.' },
];

const ServicesContent = () => {
  const schema = useMemo(() => ({
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: 'Dynamic Photography Services',
    description: 'Wedding photography, pre-wedding photography, candid shoots and cinematography.',
    url: 'https://dynamic.photography/services',
    serviceType: business.services,
    areaServed: business.areas,
  }), []);

  return (
    <>
      <PageSEO
        title="Wedding Photography & Cinematography Services | Dynamic Photography"
        description="Wedding photography, pre-wedding photography, candid shoots and cinematography in Indore, Bhopal, Madhya Pradesh, Rajasthan and across India."
        path="/services"
        schema={schema}
      />

      {/* Page Header */}
      <section className="bg-site-paper-alt border-b border-site-line/60 py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-5 text-center sm:px-8">
          <Reveal as="p" className="text-site-eyebrow font-medium uppercase tracking-[0.2em] text-site-accent">
            What We Offer
          </Reveal>
          <Reveal as="h1" delay={80} className="mt-4 font-serif text-4xl sm:text-5xl lg:text-6xl font-light text-site-ink">
            Complete Wedding Visual Services
          </Reveal>
          <Reveal as="p" delay={160} className="mx-auto mt-5 max-w-2xl text-site-body text-site-ink/75">
            We offer wedding photography, pre-wedding photography, candid shoots and cinematography in Indore, Bhopal, Madhya Pradesh, Rajasthan and across India.
          </Reveal>
        </div>
      </section>

      {/* Services Grid */}
      <section className="bg-site-paper py-16 sm:py-24">
        <div className="mx-auto max-w-8xl px-5 sm:px-8 lg:px-12">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((srv, idx) => {
              const Icon = srv.icon;
              return (
                <Reveal
                  key={srv.id}
                  delay={(idx % 3) * 80}
                  className="flex flex-col justify-between rounded-sm border border-site-line bg-site-paper-alt p-8 transition hover:border-site-accent/40 hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="grid h-12 w-12 place-items-center rounded-full bg-site-sand text-site-accent">
                        <Icon className="h-6 w-6" strokeWidth={1.5} />
                      </div>
                      <span className="text-[11px] font-semibold uppercase tracking-widest text-site-muted">
                        {srv.eyebrow}
                      </span>
                    </div>

                    <h2 className="mt-6 font-serif text-2xl font-light text-site-ink">
                      {srv.title}
                    </h2>

                    <p className="mt-3 text-sm leading-relaxed text-site-body">
                      {srv.desc}
                    </p>

                    <div className="mt-6 border-t border-site-line/60 pt-6">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-site-accent">
                        Key Deliverables
                      </p>
                      <ul className="mt-3 space-y-2 text-xs text-site-ink/80">
                        {srv.deliverables.map((d, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-site-accent" />
                            <span>{d}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-8 pt-4">
                    <Link
                      to="/customize"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-site-ink transition hover:text-site-accent"
                    >
                      Include in Package <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5-Step Process */}
      <section className="bg-site-paper-alt py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="text-center">
            <p className="text-site-eyebrow font-medium uppercase text-site-accent">How We Work</p>
            <h2 className="mt-3 font-serif text-3xl font-light text-site-ink sm:text-4xl">
              Our 5-Step Creative Workflow
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-site-muted">
              From your first enquiry to delivery of the services agreed in your package.
            </p>
          </div>

          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
            {STEPS.map((step, i) => (
              <div key={i} className="relative flex flex-col rounded-sm border border-site-line bg-site-paper p-6">
                <span className="font-serif text-3xl font-light text-site-accent/70">
                  {step.num}
                </span>
                <h3 className="mt-4 font-serif text-lg font-medium text-site-ink">
                  {step.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-site-body">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Package Customizer CTA Banner */}
      <section className="bg-site-sand py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
          <h2 className="font-serif text-3xl font-light text-site-ink sm:text-4xl">
            Mix & Match Services With Our Package Customizer
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-site-body text-site-ink/70">
            Choose wedding photography, candid shoots and cinematography for your dates. Check your selected package for inclusions.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/customize"
              className="inline-flex items-center gap-2 bg-site-accent px-8 py-3.5 text-xs font-semibold uppercase tracking-wider text-white shadow-md transition hover:bg-site-accent/90"
            >
              <Sparkles className="h-4 w-4" /> Build Custom Package
            </Link>
            <Link
              to="/contact"
              className="inline-block bg-site-ink px-8 py-3.5 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-site-ink-soft"
            >
              Check Date Availability
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export const ServicesPage = () => (
  <SiteLayout forceSolid>
    <ServicesContent />
  </SiteLayout>
);

export default ServicesPage;

