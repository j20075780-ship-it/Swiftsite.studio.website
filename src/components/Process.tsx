import { Search, PenTool, Code2, Rocket } from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { SectionHeading } from '@/components/SectionHeading';

const STEPS = [
  {
    icon: <Search className="h-6 w-6" aria-hidden="true" />,
    step: '01',
    title: 'Discovery',
    text: 'Understanding the project and requirements — your goals, your audience and what success looks like.',
  },
  {
    icon: <PenTool className="h-6 w-6" aria-hidden="true" />,
    step: '02',
    title: 'Planning',
    text: 'Defining the design and development approach, structure and timeline before any code is written.',
  },
  {
    icon: <Code2 className="h-6 w-6" aria-hidden="true" />,
    step: '03',
    title: 'Development',
    text: 'Building and refining the website, with regular updates and opportunities for your feedback.',
  },
  {
    icon: <Rocket className="h-6 w-6" aria-hidden="true" />,
    step: '04',
    title: 'Delivery',
    text: 'Testing and handing over the completed project — checked, polished and ready to represent you online.',
  },
];

export function Process() {
  return (
    <section id="process" className="section-pad bg-navy-50/50" aria-labelledby="process-title">
      <div className="container-site">
        <SectionHeading
          eyebrow="Our Work Process"
          title="From First Conversation to Final Handover."
          description="A simple, transparent four-step process keeps every project organised and predictable."
        />
        <ol className="relative mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          <div
            className="absolute left-6 right-6 top-7 hidden h-0.5 bg-gradient-to-r from-electric-200 via-electric-400 to-electric-200 lg:block"
            aria-hidden="true"
          />
          {STEPS.map((step, i) => (
            <Reveal as="li" key={step.title} delay={i * 120} className="relative">
              <div className="flex flex-col items-start lg:items-center lg:text-center">
                <span className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl border border-electric-200 bg-white text-electric-600 shadow-card">
                  {step.icon}
                </span>
                <span className="mt-4 text-xs font-bold uppercase tracking-widest text-electric-600">
                  Step {step.step}
                </span>
                <h3 className="mt-1.5 text-lg font-semibold text-navy-900">{step.title}</h3>
                <p className="mt-2 max-w-xs text-sm leading-relaxed text-navy-600">{step.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
