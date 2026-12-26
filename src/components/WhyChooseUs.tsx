import {
  MonitorSmartphone,
  BadgeCheck,
  MessagesSquare,
  Workflow,
  ListChecks,
  Clock,
  Wallet,
} from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { SectionHeading } from '@/components/SectionHeading';
import { useEnquiryModal } from '@/components/Modal';

const REASONS = [
  {
    icon: <MonitorSmartphone className="h-6 w-6" aria-hidden="true" />,
    title: 'Modern, professional designs',
    text: 'Clean, contemporary website designs that make your business look established and credible.',
  },
  {
    icon: <BadgeCheck className="h-6 w-6" aria-hidden="true" />,
    title: 'Quality-focused implementation',
    text: 'Careful attention to detail in every build — structure, performance, accessibility and polish.',
  },
  {
    icon: <MessagesSquare className="h-6 w-6" aria-hidden="true" />,
    title: 'Clear communication',
    text: 'Straightforward updates and honest guidance throughout your project, with no jargon or guesswork.',
  },
  {
    icon: <Workflow className="h-6 w-6" aria-hidden="true" />,
    title: 'Flexible project collaboration',
    text: 'We adapt to how you like to work — full projects, phased builds or ongoing development support.',
  },
  {
    icon: <ListChecks className="h-6 w-6" aria-hidden="true" />,
    title: 'Attention to project requirements',
    text: 'We take your requirements seriously and build to them — every page, every feature, every detail.',
  },
  {
    icon: <Clock className="h-6 w-6" aria-hidden="true" />,
    title: 'Commitment to deadlines',
    text: 'Agreed timelines are respected. We plan realistically and deliver when we say we will.',
  },
  {
    icon: <Wallet className="h-6 w-6" aria-hidden="true" />,
    title: 'Competitive project quotations',
    text: 'Professional quality at fair, competitive rates — with a tailored quotation for every project.',
  },
];

export function WhyChooseUs() {
  const { openModal } = useEnquiryModal();

  return (
    <section id="why-us" className="section-pad bg-white" aria-labelledby="why-us-title">
      <div className="container-site">
        <SectionHeading
          eyebrow="Why Choose Swiftsite Studio?"
          title="A Development Partner You Can Actually Rely On."
          description="Whether you are a business owner commissioning a website or an agency handing off development work, the same things matter: quality, communication and delivery you can count on."
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {REASONS.map((reason, i) => (
            <Reveal key={reason.title} delay={i * 60} className="h-full">
              <article className="card h-full p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-navy-900 text-electric-300">
                  {reason.icon}
                </span>
                <h3 className="mt-5 text-base font-semibold text-navy-900">{reason.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-600">{reason.text}</p>
              </article>
            </Reveal>
          ))}
          <Reveal delay={420} className="h-full">
            <button
              type="button"
              onClick={() => openModal('business')}
              className="group flex h-full min-h-[180px] w-full flex-col justify-between rounded-2xl bg-gradient-to-br from-electric-600 to-navy-900 p-7 text-left text-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
            >
              <h3 className="text-lg font-semibold">Let's talk about your project</h3>
              <p className="mt-2 text-sm leading-relaxed text-electric-100">
                Tell us what you need and we'll respond with clear next steps and a
                tailored quotation.
              </p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold">
                Get in touch
                <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
              </span>
            </button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
