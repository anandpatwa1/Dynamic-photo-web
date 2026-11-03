import { useMemo } from 'react';
import { ArrowRight, BookOpen, Camera, Check, Film, Heart, Plane, Radio, Shield, Sparkles, Video } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SiteLayout } from '../components/SiteLayout';
import { PageSEO } from '../components/PageSEO';
import { Reveal } from '../components/Reveal';

const SERVICES = [
  {
    id: 'candid',
    title: 'Candid Wedding Photography',
    eyebrow: 'Spontaneous & Emotional',
    icon: Camera,
    desc: 'Unscripted, raw emotions captured as they unfold. We blend into your celebrations to document tearful smiles, heartfelt hugs, and spontaneous bursts of laughter without stiff posing.',
    deliverables: [
      'High-resolution color-graded master images',
      'Artistic black & white portraits',
      'Unobtrusive, multi-angle coverage',
      'Private online gallery with instant downloads',
    ],
  },
  {
    id: 'cinematic',
    title: 'Cinematic Wedding Films',
    eyebrow: 'Motion & Storytelling',
    icon: Film,
    desc: 'Feature-film quality wedding documentaries shot on high-end cinema cameras. Featuring licensed music scores, natural audio captures of vows and speeches, and rich color grading.',
    deliverables: [
      '3-5 minute Cinematic Teaser / Trailer',
      '20-40 minute Extended Wedding Documentary',
      'Ultra HD 4K master delivery',
      'Vertical Instagram Reels delivered within 48 hours',
    ],
  },
  {
    id: 'pre-wedding',
    title: 'Pre-Wedding & Couple Portraits',
    eyebrow: 'Intimate & Scenic',
    icon: Heart,
    desc: 'A relaxed session before the wedding frenzy to capture your unique chemistry in breathtaking locations — from heritage palaces to scenic nature reserves and modern architectural backdrops.',
    deliverables: [
      'Multi-outfit creative portrait sessions',
      'Scenic destination photography & film teaser',
      'Save-the-date digital invitations',
      'Display print portraits for wedding entrance',
    ],
  },
  {
    id: 'drone',
    title: 'Drone Aerial Cinematography',
    eyebrow: 'Sweeping Perspectives',
    icon: Plane,
    desc: 'Elevate your visual memories with sweeping 4K aerial shots of your wedding palace, baraat processions, fireworks, and open-air ceremonies piloted by certified drone operators.',
    deliverables: [
      '4K 60fps aerial cinema footage',
      'Grand venue establishers & guest arrivals',
      'Synchronized with ground cinematic cameras',
      'Strict safety and weather compliance',
    ],
  },
  {
    id: 'traditional',
    title: 'Traditional Photography & 4K Video',
    eyebrow: 'Comprehensive Heritage',
    icon: Video,
    desc: 'Ensures no ritual or elder blessing goes undocumented. Complete, clear stage documentation, family group portraits, and sacred rituals recorded from start to finish.',
    deliverables: [
      'Complete sequence of rituals documented',
      'Organized family portraits & guest coverage',
      'Full-length ceremony recordings',
      'Crystal-clear lighting setups for large halls',
    ],
  },
  {
    id: 'albums',
    title: 'Handcrafted Heirloom Albums',
    eyebrow: 'Tangible Keepsakes',
    icon: BookOpen,
    desc: 'Physical memories built to last generations. Premium flush-mount wedding albums handcrafted with Italian leatherette, velvet covers, metallic embossing, and archival museum-grade lay-flat paper.',
    deliverables: [
      'Flush-mount lay-flat panoramic spreads',
      'Custom embossed leatherette or velvet covers',
      'Scratch & moisture resistant archival sheets',
      'Parent pocket albums & luxury presentation box',
    ],
  },
  {
    id: 'live',
    title: 'Multi-Camera Live Streaming',
    eyebrow: 'Global Reach',
    icon: Radio,
    desc: 'Connect family members and friends across the globe in real time. Private, high-definition broadcast of your pheras and reception with pristine direct audio feeds.',
    deliverables: [
      'Multi-camera switcher broadcast with graphics',
      'Private password-protected YouTube / Web link',
      'Direct soundboard audio integration',
      'Full live recording delivered immediately',
    ],
  },
];

const STEPS = [
  {
    num: '01',
    title: 'Discovery & Consultation',
    desc: 'We discuss your wedding itinerary, decor themes, family dynamics, and preferred visual aesthetics.',
  },
  {
    num: '02',
    title: 'Bespoke Package & Planning',
    desc: 'Select services or configure a custom package via our customizer with transparent pricing and deliverables.',
  },
  {
    num: '03',
    title: 'Event Day Mastery',
    desc: 'Our senior crew arrives with top-tier cinema and photo equipment, executing without intruding on rituals.',
  },
  {
    num: '04',
    title: 'Color Grading & Sound Mixing',
    desc: 'Photos undergo meticulous color correction; films are edited with customized music and audio mastering.',
  },
  {
    num: '05',
    title: 'Keepsake Delivery',
    desc: 'Enjoy your cloud gallery, master high-res files, and luxury handcrafted photo books delivered to your door.',
  },
];

const ServicesContent = () => {
  const schema = useMemo(() => ({
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: 'Dynamic Photography Services',
    description: 'Comprehensive wedding photography, cinematic films, pre-wedding shoots, and luxury photo books.',
    url: 'https://dynamic.photography/services',
    serviceType: [
      'Wedding Photography',
      'Cinematic Wedding Films',
      'Pre-Wedding Photography',
      'Drone Aerial Cinematography',
      'Traditional Photography & Videography',
      'Handcrafted Wedding Albums',
    ],
    areaServed: 'India',
  }), []);

  return (
    <>
      <PageSEO
        title="Wedding Photography & Cinematography Services | Dynamic Photography"
        description="Comprehensive wedding visual services: Candid Photography, 4K Cinematic Films, Pre-Wedding Shoots, Drone Aerial Coverage, Traditional Video, and Luxury Wedding Albums."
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
            Every celebration deserves timeless preservation.
            We blend technical camera precision with deep storytelling to give your memories the majesty they deserve.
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
              From our first conversation to delivering your final handcrafted heirloom album.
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
            Combine candid photography, cinematic films, drone footage, and luxury albums tailored to your exact dates.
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

