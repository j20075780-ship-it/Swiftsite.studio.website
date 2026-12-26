import {
  Building2,
  Code2,
  MousePointerClick,
  ShoppingCart,
  Paintbrush,
  Smartphone,
  Ghost,
  Layers,
  ArrowRight,
} from 'lucide-react';
import { ReactNode } from 'react';
import { Reveal } from '@/components/Reveal';
import { SectionHeading } from '@/components/SectionHeading';
import { useEnquiryModal } from '@/components/Modal';

interface Service {
  icon: ReactNode;
  title: string;
  description: string;
  cta: string;
  href: string;
}

const agencyHrefs = new Set(['#agencies']);

const businessServices: Service[] = [
  {
    icon: <Building2 className="h-6 w-6" aria-hidden="true" />,
    title: 'Business Website Design',
    description:
      'Professional, brand-aligned website design that presents your business clearly and builds trust with the people who visit it.',
    cta: 'Design My Website',
    href: '#contact',
  },
  {
    icon: <Code2 className="h-6 w-6" aria-hidden="true" />,
    title: 'Custom Website Development',
    description:
      'Tailor-built websites developed around your exact requirements, functionality and goals — no one-size-fits-all templates.',
    cta: 'Build Custom',
    href: '#contact',
  },
  {
    icon: <MousePointerClick className="h-6 w-6" aria-hidden="true" />,
    title: 'Landing Page Development',
    description:
      'Focused, conversion-oriented landing pages for campaigns, launches and offers that need a single clear call to action.',
    cta: 'Launch a Page',
    href: '#contact',
  },
  {
    icon: <ShoppingCart className="h-6 w-6" aria-hidden="true" />,
    title: 'E-commerce Website Development',
    description:
      'Online stores with product catalogues, carts and checkout flows that make selling online simple and dependable.',
    cta: 'Sell Online',
    href: '#contact',
  },
  {
    icon: <Paintbrush className="h-6 w-6" aria-hidden="true" />,
    title: 'Website Redesign',
    description:
      'A modern refresh of an outdated website — better structure, better visuals and a better experience on every device.',
    cta: 'Refresh My Site',
    href: '#contact',
  },
  {
    icon: <Smartphone className="h-6 w-6" aria-hidden="true" />,
    title: 'Responsive Web Development',
    description:
      'Mobile-first development that keeps your website fast, readable and fully functional on phones, tablets and desktops.',
    cta: 'Go Responsive',
    href: '#contact',
  },
];

const agencyServices: Service[] = [
  {
    icon: <Ghost className="h-6 w-6" aria-hidden="true" />,
    title: 'White-label Development',
    description:
      'Complete website development delivered under your brand. You own the client relationship; we work quietly behind the scenes.',
    cta: 'Partner With Us',
    href: '#contact',
  },
  {
    icon: <Layers className="h-6 w-6" aria-hidden="true" />,
    title: 'Overflow Project Support',
    description:
      'Extra development capacity when your plate is full. Hand us a full project or individual tasks and keep your deadlines safe.',
    cta: 'Get Support',
    href: '#contact',
  },
];

function ServiceCard({ service, delay }: { service: Service; delay: number }) {
  const { openModal } = useEnquiryModal();
  const modalKind = agencyHrefs.has(service.href) ? 'agency' : 'business';

  return (
    <Reveal delay={delay} className="h-full">
      <article className="card group flex h-full flex-col p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-electric-50 text-electric-600 transition-colors group-hover:bg-electric-600 group-hover:text-white">
          {service.icon}
        </span>
        <h3 className="mt-5 text-lg font-semibold text-navy-900">{service.title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-navy-600">
          {service.description}
        </p>
        <button
          type="button"
          onClick={() => openModal(modalKind)}
          className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-electric-700 transition-colors hover:text-electric-600"
        >
          {service.cta}
          <ArrowRight
            className="h-4 w-4 transition-transform group-hover:translate-x-1"
            aria-hidden="true"
          />
        </button>
      </article>
    </Reveal>
  );
}

export function Services() {
  return (
    <section id="services" className="section-pad bg-navy-50/50" aria-labelledby="services-title">
      <div className="container-site">
        <SectionHeading
          eyebrow="Our Services"
          title="Everything You Need to Be Online — and More."
          description="Two clear ways to work with us: complete websites for businesses, and dependable development support for agencies and freelance professionals."
        />

        <div className="mt-10">
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-electric-600 text-white">
                <Building2 className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 id="services-title" className="text-xl font-semibold text-navy-900">
                Business Solutions
              </h3>
            </div>
          </Reveal>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {businessServices.map((service, i) => (
              <ServiceCard key={service.title} service={service} delay={i * 70} />
            ))}
          </div>
        </div>

        <div className="mt-12">
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-navy-900 text-white">
                <HandshakeIcon />
              </span>
              <h3 className="text-xl font-semibold text-navy-900">
                Agency Development Partnerships
              </h3>
            </div>
          </Reveal>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            {agencyServices.map((service, i) => (
              <ServiceCard key={service.title} service={service} delay={i * 70} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function HandshakeIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
      aria-hidden="true"
    >
      <path d="m11 17 2 2a1 1 0 1 0 3-3" />
      <path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4" />
      <path d="m21 3 1 11h-2" />
      <path d="M3 3 2 14l6 6" />
      <path d="M3 4h8" />
    </svg>
  );
}
