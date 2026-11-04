import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CheckCircle2, Clock, Facebook, Instagram, Mail, MapPin, MessageCircle, Phone, Send, Sparkles, Youtube } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { SiteLayout } from '../components/SiteLayout';
import { PageSEO } from '../components/PageSEO';
import { Reveal } from '../components/Reveal';
import { useSection, useSiteContent } from '../content/SiteContent';
import { useEnquiry } from '../content/EnquiryContext';
import { publicApi } from '../api/publicApi';
import { contactLinks } from '../utils/contactLinks';
import { EnquiryFollowUp } from '../components/EnquiryFollowUp';

const SOCIAL_ICONS = { instagram: Instagram, facebook: Facebook, youtube: Youtube };
const EVENT_TYPES = ['Wedding', 'Pre-Wedding', 'Cinematic Film', 'Engagement / Ring Ceremony', 'Reception', 'Other'];

const validate = (values) => {
  const errors = {};
  if (!values.name.trim()) errors.name = 'Please provide your full name.';
  if (!values.phone.trim() && !values.email.trim())
    errors.email = 'Leave a phone number or email so we can reach you.';
  if (values.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
    errors.email = 'Please enter a valid email address.';
  if (values.phone.trim() && values.phone.replace(/\D/g, '').length < 7)
    errors.phone = 'Please enter a valid phone number.';
  return errors;
};

const EMPTY = { name: '', email: '', phone: '', eventType: 'Wedding', eventDate: '', message: '' };

const ContactContent = () => {
  const content = useSiteContent();
  const contact = useSection('contact');
  const packages = useSection('packages');
  const { selectedPackageId, setSelectedPackageId } = useEnquiry();
  const { search } = useLocation();

  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const [followUp, setFollowUp] = useState(null);
  const honeypot = useRef(null);
  const mountedAt = useRef(Date.now());

  // Check query params for package
  useEffect(() => {
    const pkgFromQuery = new URLSearchParams(search).get('package');
    if (pkgFromQuery) {
      setSelectedPackageId(pkgFromQuery);
    }
  }, [search, setSelectedPackageId]);

  const selectedPackage = useMemo(
    () => packages?.items?.find((p) => p.id === selectedPackageId),
    [packages?.items, selectedPackageId],
  );

  const directLinks = useMemo(
    () => contactLinks(contact, values, selectedPackage?.name),
    [contact, values, selectedPackage?.name],
  );

  const update = (field) => (e) => {
    const { value } = e.target;
    setValues((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => (prev[field] ? { ...prev, [field]: undefined } : prev));
  };

  const closeFollowUp = useCallback(() => setFollowUp(null), []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (honeypot.current?.value) return; // bot detected

    const formErrors = validate(values);
    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
      return;
    }

    setStatus('sending');
    try {
      const payload = {
        name: values.name.trim(),
        email: values.email.trim(),
        phone: values.phone.trim(),
        eventType: values.eventType,
        eventDate: values.eventDate,
        message: values.message.trim(),
        packageId: selectedPackageId || undefined,
        formFillDurationMs: Date.now() - mountedAt.current,
      };

      const res = await publicApi.submitEnquiry(payload);
      setStatus('sent');
      setValues(EMPTY);
      setFollowUp(res?.data?.followUp || { title: 'Thank You!', message: 'We have received your enquiry.' });
    } catch (err) {
      setStatus('error');
    }
  };

  const schema = useMemo(() => ({
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: 'Contact Dynamic Photography',
    description: 'Check date availability and inquire about wedding photography and films.',
    url: 'https://dynamic.photography/contact',
    mainEntity: {
      '@type': 'LocalBusiness',
      name: content?.brand?.name || 'Dynamic Photography',
      telephone: contact?.phone || '+91 99939 99939',
      email: contact?.email || 'contact@dynamic.photography',
      address: {
        '@type': 'PostalAddress',
        streetAddress: contact?.address || 'Indore, Madhya Pradesh',
        addressLocality: 'Indore',
        addressRegion: 'Madhya Pradesh',
        addressCountry: 'IN',
      },
    },
  }), [content, contact]);

  return (
    <>
      <PageSEO
        title="Contact Us | Dynamic Photography — Book Wedding Photography"
        description="Get in touch with Dynamic Photography to check date availability, request a wedding quote, or visit our studio in Indore, Madhya Pradesh."
        path="/contact"
        schema={schema}
      />

      {/* Page Header */}
      <section className="bg-site-paper-alt border-b border-site-line/60 py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-5 text-center sm:px-8">
          <Reveal as="p" className="text-site-eyebrow font-medium uppercase tracking-[0.2em] text-site-accent">
            Let's Connect
          </Reveal>
          <Reveal as="h1" delay={80} className="mt-4 font-serif text-4xl sm:text-5xl lg:text-6xl font-light text-site-ink">
            Check Availability For Your Dates
          </Reveal>
          <Reveal as="p" delay={160} className="mx-auto mt-5 max-w-2xl text-site-body text-site-ink/75">
            Wedding dates fill up quickly during peak muhurat seasons.
            Share your details below and our team will get back to you within 24 hours with custom options.
          </Reveal>
        </div>
      </section>

      {/* Main Content: Info & Interactive Form */}
      <section className="bg-site-paper py-16 sm:py-24">
        <div className="mx-auto max-w-8xl px-5 sm:px-8 lg:px-12">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left Column: Direct Studio Information */}
            <div className="lg:col-span-5">
              <span className="text-site-eyebrow font-medium uppercase text-site-accent">
                Direct Contact
              </span>
              <h2 className="mt-3 font-serif text-3xl font-light text-site-ink sm:text-4xl">
                We'd Love to Welcome You
              </h2>
              <p className="mt-4 text-site-body text-site-ink/80 leading-relaxed">
                Whether you are planning a local celebration in Indore or a grand multi-day destination wedding across India, we are excited to be part of your journey.
              </p>

              <div className="mt-8 space-y-6">
                {contact?.phone && (
                  <div className="flex items-start gap-4">
                    <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-site-paper-alt text-site-accent">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-site-muted font-medium">Call Us Directly</p>
                      <a
                        href={`tel:${contact.phone.replace(/\s/g, '')}`}
                        className="mt-1 block font-serif text-xl font-normal text-site-ink hover:text-site-accent transition"
                      >
                        {contact.phone}
                      </a>
                    </div>
                  </div>
                )}

                {directLinks?.whatsapp && (
                  <div className="flex items-start gap-4">
                    <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-emerald-50 text-emerald-600">
                      <MessageCircle className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-site-muted font-medium">Instant WhatsApp Chat</p>
                      <a
                        href={directLinks.whatsapp}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 inline-flex items-center gap-1.5 font-serif text-xl font-normal text-emerald-700 hover:underline"
                      >
                        Chat with our Studio Team
                      </a>
                    </div>
                  </div>
                )}

                {contact?.email && (
                  <div className="flex items-start gap-4">
                    <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-site-paper-alt text-site-accent">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-site-muted font-medium">Email Inquiries</p>
                      <a
                        href={`mailto:${contact.email}`}
                        className="mt-1 block font-serif text-xl font-normal text-site-ink hover:text-site-accent transition break-all"
                      >
                        {contact.email}
                      </a>
                    </div>
                  </div>
                )}

                {contact?.address && (
                  <div className="flex items-start gap-4">
                    <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-site-paper-alt text-site-accent">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-site-muted font-medium">Studio Address</p>
                      <p className="mt-1 text-sm text-site-body leading-relaxed">
                        {contact.address}
                      </p>
                    </div>
                  </div>
                )}

                <div className="flex items-start gap-4">
                  <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-site-paper-alt text-site-accent">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-site-muted font-medium">Studio Hours</p>
                    <p className="mt-1 text-sm text-site-body">
                      Contact the team to arrange a suitable time.
                    </p>
                  </div>
                </div>
              </div>

              {contact?.socials?.length > 0 && (
                <div className="mt-10 border-t border-site-line/60 pt-6">
                  <p className="text-xs uppercase tracking-wider text-site-muted font-medium">Follow Our Stories</p>
                  <div className="mt-4 flex gap-3">
                    {contact.socials.map((social) => {
                      const Icon = SOCIAL_ICONS[social.platform];
                      if (!Icon) return null;
                      return (
                        <a
                          key={social.platform}
                          href={social.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Dynamic Photography on ${social.platform}`}
                          className="grid h-10 w-10 place-items-center rounded-full border border-site-line bg-site-paper-alt text-site-ink transition hover:border-site-accent hover:bg-site-accent hover:text-white"
                        >
                          <Icon className="h-4 w-4" />
                        </a>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Right Column: Interactive Form */}
            <div className="lg:col-span-7">
              <div className="rounded-sm border border-site-line bg-site-paper-alt p-8 sm:p-10 shadow-sm">
                <div className="flex items-center justify-between border-b border-site-line/60 pb-5">
                  <div>
                    <h3 className="font-serif text-2xl font-light text-site-ink">
                      Send an Enquiry
                    </h3>
                    <p className="mt-1 text-xs text-site-muted">
                      Fill out your celebration details below.
                    </p>
                  </div>
                  {selectedPackage && (
                    <span className="rounded-full bg-site-accent/10 px-3 py-1 text-xs font-medium text-site-accent">
                      Package: {selectedPackage.name}
                    </span>
                  )}
                </div>

                {status === 'sent' && (
                  <div className="mt-6 rounded-sm bg-emerald-50 border border-emerald-200 p-6 text-center text-emerald-800">
                    <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" />
                    <h4 className="mt-3 font-serif text-xl font-medium">Enquiry Received!</h4>
                    <p className="mt-2 text-sm">
                      Thank you for reaching out. We have received your details and will get back to you shortly with availability and pricing proposals.
                    </p>
                    <button
                      type="button"
                      onClick={() => setStatus('idle')}
                      className="mt-4 text-xs font-semibold uppercase tracking-wider text-emerald-700 underline"
                    >
                      Send another message
                    </button>
                  </div>
                )}

                {status !== 'sent' && (
                  <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                    {/* Honeypot */}
                    <input
                      ref={honeypot}
                      type="text"
                      name="website_url"
                      tabIndex={-1}
                      autoComplete="off"
                      className="hidden"
                      aria-hidden="true"
                    />

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="contact-name" className="block text-xs font-semibold uppercase tracking-wider text-site-ink">
                          Your Name *
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          value={values.name}
                          onChange={update('name')}
                          placeholder="e.g. Priyal Sharma"
                          className="mt-2 w-full rounded-sm border border-site-line bg-site-paper px-4 py-3 text-sm text-site-ink transition focus:border-site-accent focus:outline-none focus:ring-1 focus:ring-site-accent"
                        />
                        {errors.name && <p className="mt-1 text-xs text-rose-600">{errors.name}</p>}
                      </div>

                      <div>
                        <label htmlFor="contact-phone" className="block text-xs font-semibold uppercase tracking-wider text-site-ink">
                          Phone / WhatsApp *
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          required
                          value={values.phone}
                          onChange={update('phone')}
                          placeholder="e.g. +91 98765 43210"
                          className="mt-2 w-full rounded-sm border border-site-line bg-site-paper px-4 py-3 text-sm text-site-ink transition focus:border-site-accent focus:outline-none focus:ring-1 focus:ring-site-accent"
                        />
                        {errors.phone && <p className="mt-1 text-xs text-rose-600">{errors.phone}</p>}
                      </div>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="contact-email" className="block text-xs font-semibold uppercase tracking-wider text-site-ink">
                          Email Address
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={values.email}
                          onChange={update('email')}
                          placeholder="e.g. priyal@example.com"
                          className="mt-2 w-full rounded-sm border border-site-line bg-site-paper px-4 py-3 text-sm text-site-ink transition focus:border-site-accent focus:outline-none focus:ring-1 focus:ring-site-accent"
                        />
                        {errors.email && <p className="mt-1 text-xs text-rose-600">{errors.email}</p>}
                      </div>

                      <div>
                        <label htmlFor="contact-event-type" className="block text-xs font-semibold uppercase tracking-wider text-site-ink">
                          Type of Event
                        </label>
                        <select
                          id="contact-event-type"
                          value={values.eventType}
                          onChange={update('eventType')}
                          className="mt-2 w-full rounded-sm border border-site-line bg-site-paper px-4 py-3 text-sm text-site-ink transition focus:border-site-accent focus:outline-none focus:ring-1 focus:ring-site-accent"
                        >
                          {EVENT_TYPES.map((type) => (
                            <option key={type} value={type}>
                              {type}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="contact-date" className="block text-xs font-semibold uppercase tracking-wider text-site-ink">
                          Tentative Event Date
                        </label>
                        <input
                          id="contact-date"
                          type="date"
                          value={values.eventDate}
                          onChange={update('eventDate')}
                          className="mt-2 w-full rounded-sm border border-site-line bg-site-paper px-4 py-3 text-sm text-site-ink transition focus:border-site-accent focus:outline-none focus:ring-1 focus:ring-site-accent"
                        />
                      </div>

                      {packages?.items?.length > 0 && (
                        <div>
                          <label htmlFor="contact-package" className="block text-xs font-semibold uppercase tracking-wider text-site-ink">
                            Selected Package
                          </label>
                          <select
                            id="contact-package"
                            value={selectedPackageId || ''}
                            onChange={(e) => setSelectedPackageId(e.target.value)}
                            className="mt-2 w-full rounded-sm border border-site-line bg-site-paper px-4 py-3 text-sm text-site-ink transition focus:border-site-accent focus:outline-none focus:ring-1 focus:ring-site-accent"
                          >
                            <option value="">No specific package selected</option>
                            {packages.items.map((pkg) => (
                              <option key={pkg.id} value={pkg.id}>
                                {pkg.name}
                              </option>
                            ))}
                          </select>
                        </div>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-message" className="block text-xs font-semibold uppercase tracking-wider text-site-ink">
                        Message / Celebration Details
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        value={values.message}
                        onChange={update('message')}
                        placeholder="Tell us about your wedding venues, number of functions, guest expectations, or any specific moments you care about most…"
                        className="mt-2 w-full rounded-sm border border-site-line bg-site-paper px-4 py-3 text-sm text-site-ink transition focus:border-site-accent focus:outline-none focus:ring-1 focus:ring-site-accent"
                      />
                    </div>

                    {status === 'error' && (
                      <p className="text-xs text-rose-600">
                        Could not send your enquiry. Please check your connection or contact us directly on WhatsApp.
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={status === 'sending'}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-site-ink py-4 text-xs font-semibold uppercase tracking-wider text-white shadow transition hover:bg-site-ink-soft disabled:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-site-accent"
                    >
                      {status === 'sending' ? (
                        <>
                          <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                          Sending Enquiry…
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4" /> Submit Wedding Enquiry
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Package Customizer Callout */}
      <section className="bg-site-paper-alt border-t border-site-line/60 py-16">
        <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
          <span className="text-[11px] font-semibold uppercase tracking-widest text-site-accent">
            Instant Estimate
          </span>
          <h2 className="mt-2 font-serif text-3xl font-light text-site-ink sm:text-4xl">
            Want to Configure Every Day of Your Wedding?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-site-body text-site-ink/75">
            Use our interactive Package Customizer to select multiple days, slots, team sizes, and photo albums for an instant customized proposal.
          </p>
          <div className="mt-8">
            <Link
              to="/customize"
              className="inline-flex items-center gap-2 rounded-sm bg-site-accent px-8 py-3.5 text-xs font-semibold uppercase tracking-wider text-white shadow transition hover:bg-site-accent/90"
            >
              <Sparkles className="h-4 w-4" /> Open Package Customizer
            </Link>
          </div>
        </div>
      </section>

      {followUp && <EnquiryFollowUp followUp={followUp} onClose={closeFollowUp} />}
    </>
  );
};

export const ContactPage = () => (
  <SiteLayout forceSolid>
    <ContactContent />
  </SiteLayout>
);

export default ContactPage;

