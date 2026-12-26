import { Ghost, Layers, Code2, Smartphone, Wrench, Users, Building2, Megaphone, PencilRuler, Lightbulb, Check, ArrowRight } from 'lucide-react';
import { ReactNode } from 'react';
import { Reveal } from '@/components/Reveal';
import { useEnquiryModal } from '@/components/Modal';

const PARTNER_TYPES = [
  { icon: <Building2 className="h-5 w-5" aria-hidden="true" />, label: 'Web design agencies' },
  { icon: <Megaphone className="h-5 w-5" aria-hidden="true" />, label: 'Digital marketing agencies' },
  { icon: <PencilRuler className="h-5 w-5" aria-hidden="true" />, label: 'Independent web designers' },
  { icon: <Code2 className="h-5 w-5" aria-hidden="true" />, label: 'Freelance developers' },
  { icon: <Lightbulb className="h-5 w-5" aria-hidden="true" />, label: 'Creative studios' },
];

const SERVICES: Array<{ icon: ReactNode; label: string }> = [
  { icon: <Ghost className="h-5 w-5" aria-hidden="true" />, label: 'White-label website development' },
  { icon: <Layers className="h-5 w-5" aria-hidden="true" />, label: 'Overflow project assistance' },
  { icon: <Code2 className="h-5 w-5" aria-hidden="true" />, label: 'Frontend development support' },
  { icon: <Smartphone className="h-5 w-5" aria-hidden="true" />, label: 'Responsive website implementation' },
  { icon: <Wrench className="h-5 w-5" aria-hidden="true" />, label: 'Website updates and improvements' },
];

const BENEFITS = [
  'Additional development capacity',
  'Flexible collaboration',
  'Behind-the-scenes delivery',
  'Professional communication',
  'Support for project deadlines',
];

export function AgencyPartnerships() {
  const { openModal } = useEnquiryModal();

  return (
    <section
      id="agencies"
      className="section-pad relative overflow-hidden bg-navy-950 text-white"
      aria-labelledby="agencies-title"
    >
      <div
        className="absolute inset-0 -z-10 bg-grid-pattern-dark [mask-image:radial-gradient(ellipse_70%_70%_at_50%_30%,black,transparent)]"
        aria-hidden="true"
      />
      <div
        className="absolute -top-32 left-1/2 -z-10 h-96 w-[60rem] -translate-x-1/2 rounded-full bg-electric-600/20 blur-3xl"
        aria-hidden="true"
      />
      <div className="container-site">
        <div className="grid gap-14 lg:grid-cols-2 lg:items-center">
          <div>
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-electric-500/40 bg-electric-500/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-widest text-electric-300">
                <Users className="h-3.5 w-3.5" aria-hidden="true" />
                Agency Partnerships
              </span>
            </Reveal>
            <Reveal delay={100}>
              <h2 id="agencies-title" className="mt-5 text-3xl font-bold leading-tight sm:text-4xl">
                Your Behind-the-Scenes Web Development Partner.
              </h2>
            </Reveal>
            <Reveal delay={180}>
              <p className="mt-5 text-base leading-relaxed text-navy-200">
                Need reliable development support for your agency? Swiftsite Studio
                collaborates with agencies, independent designers and freelancers to help
                deliver website projects through flexible white-label and overflow
                development partnerships.
              </p>
            </Reveal>
            <Reveal delay={250}>
              <ul className="mt-8 space-y-3">
                {BENEFITS.map((benefit) => (
                  <li key={benefit} className="flex items-center gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-electric-500/15">
                      <Check className="h-4 w-4 text-electric-300" aria-hidden="true" />
                    </span>
                    <span className="text-sm font-medium text-navy-100">{benefit}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={320}>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <button type="button" onClick={() => openModal('agency')} className="btn-primary">
                  Become a Development Partner
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </Reveal>
          </div>

          <div className="space-y-6">
            <Reveal delay={200}>
              <div className="rounded-2xl border border-navy-700/60 bg-navy-900/70 p-7 backdrop-blur">
                <h3 className="text-sm font-semibold uppercase tracking-widest text-electric-300">
                  Who we partner with
                </h3>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {PARTNER_TYPES.map((type) => (
                    <li
                      key={type.label}
                      className="flex items-center gap-3 rounded-xl border border-navy-700/60 bg-navy-800/50 px-4 py-3 text-sm text-navy-100"
                    >
                      <span className="text-electric-300">{type.icon}</span>
                      {type.label}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={280}>
              <div className="rounded-2xl border border-navy-700/60 bg-navy-900/70 p-7 backdrop-blur">
                <h3 className="text-sm font-semibold uppercase tracking-widest text-electric-300">
                  What we deliver
                </h3>
                <ul className="mt-5 space-y-3">
                  {SERVICES.map((service) => (
                    <li
                      key={service.label}
                      className="flex items-center gap-3 text-sm text-navy-100"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-electric-500/10 text-electric-300">
                        {service.icon}
                      </span>
                      {service.label}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
