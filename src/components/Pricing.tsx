import { Check, Handshake } from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { SectionHeading } from '@/components/SectionHeading';
import { useEnquiryModal } from '@/components/Modal';

interface Package {
  name: string;
  audience: string;
  features: string[];
  featured?: boolean;
}

const packages: Package[] = [
  {
    name: 'Starter Website Package',
    audience: 'For startups, small businesses and entrepreneurs who need a professional online presence.',
    features: [
      'Professional website design',
      'Responsive mobile-friendly layout',
      'Essential business pages',
      'Contact information and enquiry functionality',
      'Basic SEO setup',
    ],
  },
  {
    name: 'Business Growth Package',
    audience: 'For established businesses that need a more comprehensive website.',
    features: [
      'Custom website design',
      'Multiple website pages',
      'Advanced functionality',
      'Enhanced SEO setup',
      'Contact and enquiry integration',
      'Additional customization',
    ],
    featured: true,
  },
  {
    name: 'E-commerce Package',
    audience: 'For businesses looking to sell products online.',
    features: [
      'Online store design',
      'Product catalogue',
      'Shopping cart',
      'Checkout integration',
      'Product management functionality',
      'Mobile-responsive shopping experience',
    ],
  },
];

function PriceCard({ pkg, delay }: { pkg: Package; delay: number }) {
  const { openModal } = useEnquiryModal();

  return (
    <Reveal delay={delay} className="h-full">
      <article
        className={`relative flex h-full flex-col rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1 ${
          pkg.featured
            ? 'bg-navy-900 text-white shadow-lift ring-1 ring-electric-500/40'
            : 'card hover:shadow-lift'
        }`}
      >
        {pkg.featured && (
          <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-electric-500 px-4 py-1 text-xs font-semibold text-white shadow-soft">
            Most Popular
          </span>
        )}
        <h3 className={`text-xl font-semibold ${pkg.featured ? 'text-white' : 'text-navy-900'}`}>
          {pkg.name}
        </h3>
        <p className={`mt-2 text-sm leading-relaxed ${pkg.featured ? 'text-navy-200' : 'text-navy-600'}`}>
          {pkg.audience}
        </p>
        <p className={`mt-6 text-sm font-semibold uppercase tracking-widest ${pkg.featured ? 'text-electric-300' : 'text-electric-700'}`}>
          Custom Quotation
        </p>
        <ul className="mt-5 flex-1 space-y-3">
          {pkg.features.map((feature) => (
            <li key={feature} className="flex items-start gap-3">
              <Check
                className={`mt-0.5 h-5 w-5 shrink-0 ${pkg.featured ? 'text-electric-300' : 'text-electric-600'}`}
                aria-hidden="true"
              />
              <span className={`text-sm ${pkg.featured ? 'text-navy-100' : 'text-navy-700'}`}>
                {feature}
              </span>
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={() => openModal('quote')}
          className={`mt-8 w-full ${pkg.featured ? 'btn-primary' : 'btn-secondary'}`}
        >
          Request a Custom Quote
        </button>
      </article>
    </Reveal>
  );
}

export function Pricing() {
  const { openModal } = useEnquiryModal();

  return (
    <section id="pricing" className="section-pad bg-white" aria-labelledby="pricing-title">
      <div className="container-site">
        <SectionHeading
          eyebrow="Pricing & Packages"
          title="Tailored Quotations, Professional Quality."
          description="We don't publish fixed prices because every project is different. Your quotation is shaped by your project's scope, complexity, functionality and requirements — so you pay for exactly what your project needs, at competitive professional rates."
        />
        <div className="mt-10 grid gap-8 lg:grid-cols-3">
          {packages.map((pkg, i) => (
            <PriceCard key={pkg.name} pkg={pkg} delay={i * 100} />
          ))}
        </div>

        <Reveal delay={150}>
          <div className="mt-12 overflow-hidden rounded-2xl bg-gradient-to-r from-navy-900 via-navy-900 to-electric-800 shadow-lift">
            <div className="flex flex-col gap-8 p-8 sm:p-10 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex items-start gap-5">
                <span className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-electric-500/20 text-electric-300 sm:flex">
                  <Handshake className="h-7 w-7" aria-hidden="true" />
                </span>
                <div>
                  <h3 id="pricing-title" className="text-xl font-semibold text-white sm:text-2xl">
                    Agencies &amp; White-label Partnerships
                  </h3>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-navy-200">
                    Agency and white-label development work is quoted per partnership
                    arrangement — by individual project, a recurring support arrangement or
                    a flexible ongoing capacity agreement. Tell us how you like to work and
                    we'll structure a quotation that fits.
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                    {['Per-project quotations', 'Recurring support arrangements', 'Flexible capacity agreements'].map(
                      (item) => (
                        <li key={item} className="flex items-center gap-2 text-xs font-medium text-electric-300">
                          <Check className="h-4 w-4" aria-hidden="true" />
                          {item}
                        </li>
                      )
                    )}
                  </ul>
                </div>
              </div>
              <button type="button" onClick={() => openModal('agency')} className="btn-primary shrink-0">
                Request a Custom Quote
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
