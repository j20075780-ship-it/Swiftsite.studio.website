import { ArrowRight, Building2, Handshake, Briefcase } from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { useEnquiryModal } from '@/components/Modal';

function BrowserMock() {
  return (
    <div className="relative mx-auto w-full max-w-md lg:max-w-none">
      <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-gradient-to-br from-electric-200/40 via-transparent to-navy-200/40 blur-2xl" aria-hidden="true" />
      <div className="overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-lift">
        <div className="flex items-center gap-2 border-b border-navy-100 bg-navy-50 px-4 py-2.5">
          <span className="h-2 w-2 rounded-full bg-red-400" />
          <span className="h-2 w-2 rounded-full bg-amber-400" />
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          <div className="ml-2 flex-1 rounded-md bg-white px-3 py-0.5 text-[10px] text-navy-400 sm:text-[11px]">
            swiftsite.studio
          </div>
        </div>
        <div className="space-y-3 p-4 sm:space-y-4 sm:p-6">
          <div className="h-2.5 w-20 rounded-full bg-electric-200" />
          <div className="h-5 w-4/5 rounded-lg bg-navy-800" />
          <div className="h-5 w-3/5 rounded-lg bg-navy-800" />
          <div className="flex gap-2.5 pt-1">
            <div className="h-8 w-24 rounded-lg bg-electric-500" />
            <div className="h-8 w-24 rounded-lg border border-navy-200" />
          </div>
          <div className="grid grid-cols-3 gap-2.5 pt-2 sm:gap-3">
            <div className="h-14 rounded-xl bg-navy-50 sm:h-20" />
            <div className="h-14 rounded-xl bg-electric-50 sm:h-20" />
            <div className="h-14 rounded-xl bg-navy-100 sm:h-20" />
          </div>
        </div>
      </div>
    </div>
  );
}

const AUDIENCES = [
  {
    icon: <Building2 className="h-5 w-5" aria-hidden="true" />,
    title: 'For Businesses',
    text: 'Professional websites that establish your presence and connect with customers.',
    iconClasses: 'bg-emerald-50 text-emerald-600',
  },
  {
    icon: <Handshake className="h-5 w-5" aria-hidden="true" />,
    title: 'For Agencies',
    text: 'White-label development and overflow support you can rely on.',
    iconClasses: 'bg-electric-50 text-electric-600',
  },
  {
    icon: <Briefcase className="h-5 w-5" aria-hidden="true" />,
    title: 'For Freelancers',
    text: 'Dependable development capacity for your own client projects.',
    iconClasses: 'bg-amber-50 text-amber-600',
  },
];

export function Hero() {
  const { openModal } = useEnquiryModal();

  return (
    <section id="home" className="relative overflow-hidden bg-hero-glow pt-24 sm:pt-28 lg:pt-32">
      <div className="absolute inset-0 -z-10 bg-grid-pattern [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent)]" aria-hidden="true" />
      <div className="container-site grid items-center gap-12 pb-16 pt-6 sm:pb-20 sm:pt-8 lg:grid-cols-2 lg:gap-10 lg:pb-24">
        <div>
          <Reveal>
            <span className="eyebrow">Web Design &amp; Development Studio</span>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="mt-5 text-4xl font-extrabold leading-[1.12] text-navy-900 sm:text-5xl lg:text-[3.4rem]">
              Your Vision.{' '}
              <span className="bg-gradient-to-r from-electric-600 to-electric-400 bg-clip-text text-transparent">
                Our Code.
              </span>{' '}
              Websites That Move Businesses Forward.
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-navy-600 sm:mt-6 sm:text-lg">
              We design and develop modern, responsive websites that help businesses
              establish their online presence, connect with customers and grow. We also
              partner with agencies and freelancers to deliver quality web development
              support.
            </p>
          </Reveal>
          <Reveal delay={300}>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button type="button" onClick={() => openModal('business')} className="btn-primary w-full sm:w-auto">
                Start a Project
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <a href="#services" className="btn-secondary w-full sm:w-auto">
                Explore Our Services
              </a>
            </div>
          </Reveal>
          <Reveal delay={400}>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {AUDIENCES.map((audience) => (
                <div
                  key={audience.title}
                  className="rounded-xl border border-navy-100 bg-white/80 p-4 shadow-soft backdrop-blur"
                >
                  <span className={`flex h-9 w-9 items-center justify-center rounded-lg ${audience.iconClasses}`}>
                    {audience.icon}
                  </span>
                  <p className="mt-3 text-sm font-semibold text-navy-900">{audience.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-navy-600">{audience.text}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
        <Reveal delay={250} className="lg:pl-4">
          <BrowserMock />
        </Reveal>
      </div>
    </section>
  );
}
