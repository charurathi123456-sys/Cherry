import { FormEvent, MouseEvent, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { ASSETS, SubmittedQuery } from '../data/catalog';
import { CONTACT_FAQS } from '../data/faqs';
import { FaqSection } from './FaqSection';
import { SmartImage } from './SmartImage';

interface ContactUsPageProps {
  onSubmitQuery: (entry: Omit<SubmittedQuery, 'id' | 'createdAt'>) => SubmittedQuery;
  onShowToast: (message: string) => void;
  onNavigatePath: (path: string) => void;
}

const CONTACT_TOPICS = [
  'Shade Match',
  'Order & Delivery',
  'Refill Pods',
  'Wholesale',
] as const;

export function ContactUsPage({
  onSubmitQuery,
  onShowToast,
  onNavigatePath,
}: ContactUsPageProps) {
  const handleLinkClick = (e: MouseEvent<HTMLAnchorElement>, path: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigatePath(path);
  };
  const [selectedTopic, setSelectedTopic] = useState<string>(CONTACT_TOPICS[0]);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submittedReceipt, setSubmittedReceipt] = useState<SubmittedQuery | null>(
    null
  );

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!message.trim()) {
      setError('Please write a short message so our studio can help.');
      return;
    }
    setError('');
    const contactValue = phone.trim()
      ? `${email.trim()} · ${phone.trim()}`
      : email.trim();

    const receipt = onSubmitQuery({
      customerName: fullName.trim(),
      contact: contactValue,
      subject: selectedTopic,
      message: message.trim(),
    });

    setSubmittedReceipt(receipt);
    setFullName('');
    setEmail('');
    setPhone('');
    setMessage('');
    onShowToast(`Message sent (${receipt.id})`);
  };

  return (
    <main className="flex-1">
      {/* Warm Beige Header Band */}
      <section className="bg-[#D5C4B2] py-8 md:py-10 border-b border-[#DFBFBD]">
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 flex flex-col gap-2">
          <span className="font-label text-[12px] leading-[16px] uppercase tracking-[0.12em] font-semibold text-[#7D111B]">
            Get In Touch
          </span>
          <h1 className="font-display font-semibold text-[32px] md:text-[48px] lg:text-[52px] leading-[1.1] tracking-[-1px] text-[#231A0F] text-balance">
            Need help choosing a shade, refill, or order?
          </h1>
          <p className="font-body text-[16px] leading-[24px] text-[#231A0F] max-w-prose">
            Our beauty specialists in Mumbai reply within one business day. Before writing, you can also explore our{' '}
            <a
              href="/blog/makeup"
              onClick={(e) => handleLinkClick(e, '/blog/makeup')}
              className="font-semibold text-[#7D111B] underline underline-offset-4 decoration-[#7D111B]/40 hover:decoration-[#7D111B]"
            >
              skin-tone shade guide
            </a>{' '}
            or browse{' '}
            <a
              href="/shop"
              onClick={(e) => handleLinkClick(e, '/shop')}
              className="font-semibold text-[#7D111B] underline underline-offset-4 decoration-[#7D111B]/40 hover:decoration-[#7D111B]"
            >
              all Cherry products
            </a>
            .
          </p>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section
        aria-label="Contact form and studio details"
        className="max-w-[1200px] mx-auto px-4 md:px-6 py-16"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Left: Inquiry Form */}
          <div className="md:col-span-7 rounded-[28px] bg-white p-6 md:p-8 flex flex-col gap-6">
            <div className="flex flex-col gap-1">
              <span className="font-label text-[12px] leading-[16px] uppercase tracking-[0.12em] font-semibold text-[#7D111B]">
                Send A Message
              </span>
              <h2 className="font-display font-medium text-[28px] leading-[34px] text-[#231A0F]">
                How can we help?
              </h2>
            </div>

            {/* Topic Selector Pills */}
            <div className="flex flex-col gap-2">
              <span className="font-label text-[14px] leading-[20px] font-semibold text-[#231A0F]">
                Topic
              </span>
              <div
                role="radiogroup"
                aria-label="Inquiry topic"
                className="flex flex-wrap items-center gap-2"
              >
                {CONTACT_TOPICS.map((topic) => {
                  const isActive = selectedTopic === topic;
                  return (
                    <button
                      key={topic}
                      type="button"
                      role="radio"
                      aria-checked={isActive}
                      onClick={() => setSelectedTopic(topic)}
                      className={`px-4 py-2 rounded-full font-label text-[14px] leading-[20px] font-semibold transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7D111B] ${
                        isActive
                          ? 'bg-[#7D111B] text-white'
                          : 'bg-[#F4F0E8] text-[#231A0F] hover:bg-[#D5C4B2]'
                      }`}
                    >
                      {topic}
                    </button>
                  );
                })}
              </div>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
              {error && (
                <div
                  role="alert"
                  className="rounded-[12px] bg-[#FFDAD8] text-[#59000C] px-4 py-2.5 text-[13px] font-medium"
                >
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-name"
                    className="font-label text-[14px] leading-[20px] font-semibold text-[#231A0F]"
                  >
                    Full name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Kavya Mehta"
                    className="rounded-[16px] border border-[#DFBFBD] bg-[#FAF6EE] px-4 py-2.5 font-body text-[14px] text-[#231A0F] placeholder:text-[#8B716F] focus:outline-none focus:ring-2 focus:ring-[#7D111B] focus:border-[#7D111B]"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-email"
                    className="font-label text-[14px] leading-[20px] font-semibold text-[#231A0F]"
                  >
                    Email address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="kavya@example.in"
                    className="rounded-[16px] border border-[#DFBFBD] bg-[#FAF6EE] px-4 py-2.5 font-body text-[14px] text-[#231A0F] placeholder:text-[#8B716F] focus:outline-none focus:ring-2 focus:ring-[#7D111B] focus:border-[#7D111B]"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="contact-phone"
                  className="font-label text-[14px] leading-[20px] font-semibold text-[#231A0F]"
                >
                  Phone or WhatsApp (optional)
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98201 00412"
                  className="rounded-[16px] border border-[#DFBFBD] bg-[#FAF6EE] px-4 py-2.5 font-body text-[14px] text-[#231A0F] placeholder:text-[#8B716F] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#7D111B] focus:border-[#7D111B]"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="contact-message"
                  className="font-label text-[14px] leading-[20px] font-semibold text-[#231A0F]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us your undertone, order number, or question..."
                  className="rounded-[16px] border border-[#DFBFBD] bg-[#FAF6EE] px-4 py-2.5 font-body text-[14px] text-[#231A0F] placeholder:text-[#8B716F] focus:outline-none focus:ring-2 focus:ring-[#7D111B] focus:border-[#7D111B] resize-y"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-[#7D111B] text-white font-label text-[14px] leading-[20px] font-semibold hover:bg-[#59000C] transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7D111B] focus-visible:ring-offset-2"
                >
                  <span>Send message</span>
                  <ArrowRight className="w-[18px] h-[18px]" aria-hidden="true" />
                </button>
              </div>
            </form>

            {submittedReceipt && (
              <div
                role="status"
                aria-live="polite"
                className="rounded-[20px] bg-[#F2E0CD] border border-[#D5C4B2] p-4 flex items-start gap-3 animate-fade-slide-up"
              >
                <CheckCircle2
                  className="w-5 h-5 text-[#7D111B] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="text-[14px] leading-[21px] text-[#231A0F]">
                  <span className="font-semibold">Message received.</span> Reference{' '}
                  <span className="font-semibold tabular-nums">{submittedReceipt.id}</span>{' '}
                  is saved—our Mumbai studio team will reply within 24 hours.
                </div>
              </div>
            )}
          </div>

          {/* Right: Studio Details & Editorial Visual */}
          <div className="md:col-span-5 flex flex-col gap-6">
            <div className="rounded-[28px] bg-[#F4F0E8] p-6 md:p-8 flex flex-col gap-5">
              <div className="flex flex-col gap-1">
                <span className="font-label text-[12px] leading-[16px] uppercase tracking-[0.12em] font-semibold text-[#7D111B]">
                  Mumbai Atelier
                </span>
                <h2 className="font-display font-medium text-[28px] leading-[34px] text-[#231A0F]">
                  Visit or write directly
                </h2>
              </div>

              <div className="flex flex-col gap-4 pt-1">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="w-5 h-5 text-[#7D111B] shrink-0 mt-0.5"
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                  <div className="flex flex-col">
                    <span className="font-title text-[16px] leading-[24px] font-semibold text-[#231A0F]">
                      Flagship Studio
                    </span>
                    <span className="font-body text-[14px] leading-[21px] text-[#584140]">
                      14, Kala Ghoda Lane, Fort, Mumbai 400001
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock
                    className="w-5 h-5 text-[#7D111B] shrink-0 mt-0.5"
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                  <div className="flex flex-col">
                    <span className="font-title text-[16px] leading-[24px] font-semibold text-[#231A0F]">
                      Studio Hours
                    </span>
                    <span className="font-body text-[14px] leading-[21px] text-[#584140] tabular-nums">
                      Mon–Sat · 10:00 AM – 7:00 PM IST
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail
                    className="w-5 h-5 text-[#7D111B] shrink-0 mt-0.5"
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                  <div className="flex flex-col">
                    <span className="font-title text-[16px] leading-[24px] font-semibold text-[#231A0F]">
                      Email
                    </span>
                    <a
                      href="mailto:hello@cherrybeauty.in"
                      className="font-body text-[14px] leading-[21px] text-[#584140] hover:text-[#7D111B] transition-colors"
                    >
                      hello@cherrybeauty.in
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone
                    className="w-5 h-5 text-[#7D111B] shrink-0 mt-0.5"
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                  <div className="flex flex-col">
                    <span className="font-title text-[16px] leading-[24px] font-semibold text-[#231A0F]">
                      Phone &amp; WhatsApp
                    </span>
                    <a
                      href="tel:+912248901120"
                      className="font-body text-[14px] leading-[21px] text-[#584140] hover:text-[#7D111B] transition-colors tabular-nums"
                    >
                      +91 22 4890 1120
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-[28px] overflow-hidden bg-[#F4F0E8]">
              <SmartImage
                src={ASSETS.packagingDuo}
                alt="Cherry refillable glass and warm beige products on travertine"
                fallbackLabel="Cherry Atelier"
                className="w-full h-64 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <FaqSection
        id="contact-faqs"
        kicker="Studio & Order FAQs"
        heading="Answers before you write"
        intro="Quick details about shade matching, refill pods, Mumbai atelier visits, and holiday gifting."
        items={CONTACT_FAQS}
        surface="linen"
        onNavigatePath={onNavigatePath}
      />
    </main>
  );
}
