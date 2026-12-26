import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { SectionHeading } from '@/components/SectionHeading';
import { CONTACT_EMAIL, WHATSAPP_NUMBER, WHATSAPP_URL } from '@/lib/site';
import { cn } from '@/lib/cn';

const FAQS = [
  {
    q: 'What types of websites does Swiftsite Studio build?',
    a: 'We build a wide range of websites for businesses, entrepreneurs and service providers — business websites, landing pages, custom developed websites and online stores. Every website is designed around your brand, your goals and the people you want to reach.',
  },
  {
    q: 'Do you build e-commerce websites?',
    a: 'Yes. We develop e-commerce websites with online store design, product catalogues, shopping carts, checkout integration and product management functionality — all with a mobile-responsive shopping experience.',
  },
  {
    q: 'Are your websites mobile-friendly?',
    a: 'Always. We build mobile-first, which means the mobile experience is designed and developed from the start rather than added later. Your website will look and work properly on phones, tablets and desktops.',
  },
  {
    q: 'How do I start a website project?',
    a: 'Simply reach out through the contact form on this page, by email or on WhatsApp. We start with a short discovery conversation about your project, then come back with a clear plan and a tailored quotation.',
  },
  {
    q: 'How is website pricing determined?',
    a: 'Pricing depends on the scope, complexity, functionality and specific requirements of your project. Because of that, every project receives its own appropriately tailored quotation rather than a one-size-fits-all price.',
  },
  {
    q: 'Do you work with agencies?',
    a: 'Yes — agency partnerships are a core part of what we do. We work with web design agencies, digital marketing agencies, independent web designers, freelance developers and creative studios as a behind-the-scenes development partner.',
  },
  {
    q: 'What is white-label web development?',
    a: 'White-label development means we build the website for you, but you present the work to your client under your own brand. We stay behind the scenes while you keep the client relationship.',
  },
  {
    q: 'Can you help with overflow projects?',
    a: 'Yes. If your team has more work than it can handle, we can take on entire overflow projects or specific development tasks — helping you keep commitments to your clients without turning work away.',
  },
  {
    q: 'How long does a website project take?',
    a: 'Timelines depend on the size and complexity of the project. After our discovery conversation we agree on a realistic schedule with you, and we are committed to delivering on the deadlines we set together.',
  },
  {
    q: 'How can I contact Swiftsite Studio?',
    a: `You can email us at ${CONTACT_EMAIL}, message us on WhatsApp at ${WHATSAPP_NUMBER}, or use the enquiry forms in the contact section of this website. We respond to every genuine enquiry.`,
  },
];

function FaqItem({ q, a, isOpen, onToggle, index }: {
  q: string;
  a: string;
  isOpen: boolean;
  onToggle: () => void;
  index: number;
}) {
  return (
    <div
      className={cn(
        'card overflow-hidden transition-shadow',
        isOpen && 'shadow-lift ring-1 ring-electric-200'
      )}
    >
      <h3>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-controls={`faq-panel-${index}`}
          id={`faq-button-${index}`}
          className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
        >
          <span className="text-sm font-semibold text-navy-900 sm:text-base">{q}</span>
          <ChevronDown
            className={cn(
              'h-5 w-5 shrink-0 text-electric-600 transition-transform duration-300',
              isOpen && 'rotate-180'
            )}
            aria-hidden="true"
          />
        </button>
      </h3>
      <div
        id={`faq-panel-${index}`}
        role="region"
        aria-labelledby={`faq-button-${index}`}
        className={cn(
          'grid transition-all duration-300 ease-in-out',
          isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        )}
      >
        <div className="overflow-hidden">
          <p className="px-6 pb-6 text-sm leading-relaxed text-navy-600">{a}</p>
        </div>
      </div>
    </div>
  );
}

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="section-pad bg-white" aria-labelledby="faq-title">
      <div className="container-site">
        <SectionHeading
          eyebrow="FAQ"
          title="Frequently Asked Questions."
          description="Straight answers about how we work, what we build and how to get started."
        />
        <div className="mx-auto mt-12 max-w-3xl space-y-4">
          {FAQS.map((faq, i) => (
            <Reveal key={faq.q} delay={i * 40}>
              <FaqItem
                q={faq.q}
                a={faq.a}
                index={i}
                isOpen={openIndex === i}
                onToggle={() => setOpenIndex(openIndex === i ? null : i)}
              />
            </Reveal>
          ))}
        </div>
        <Reveal delay={100}>
          <p className="mt-10 text-center text-sm text-navy-600">
            Have a question we didn't cover?{' '}
            <a href="#contact" className="font-semibold text-electric-700 hover:text-electric-600">
              Send us a message
            </a>{' '}
            and we'll answer it personally.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
