import { CheckCircle2 } from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { SectionHeading } from '@/components/SectionHeading';

const COMMITMENTS = [
  'Quality website development',
  'Modern and responsive design',
  'Clear communication',
  'Reliable project delivery',
  'Long-term professional partnerships',
];

export function About() {
  return (
    <section id="about" className="section-pad bg-white" aria-labelledby="about-title">
      <div className="container-site">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading
              align="left"
              eyebrow="About Us"
              title="Building Digital Experiences That Matter."
              description="Swiftsite Studio is a modern web design and development studio focused on helping businesses establish their online presence while supporting other digital professionals through collaborative development partnerships."
            />
            <Reveal delay={150}>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-navy-600">
                Every project we take on is treated as a partnership. We listen carefully,
                plan carefully and build carefully — so the finished website reflects your
                goals, represents your brand properly and works beautifully on every device.
              </p>
            </Reveal>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {COMMITMENTS.map((item, i) => (
                <Reveal key={item} as="li" delay={i * 80}>
                  <span className="flex items-start gap-3 rounded-xl border border-navy-100 bg-navy-50/60 px-4 py-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-electric-600" aria-hidden="true" />
                    <span className="text-sm font-medium text-navy-800">{item}</span>
                  </span>
                </Reveal>
              ))}
            </ul>
          </div>

          <Reveal delay={200}>
            <div className="relative">
              <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-gradient-to-br from-electric-100 via-white to-navy-100" aria-hidden="true" />
              <div className="grid gap-4">
                <div className="card p-7">
                  <h3 className="text-lg font-semibold text-navy-900">What we do</h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy-600">
                    We design and develop websites directly for businesses, entrepreneurs
                    and service providers — from a first landing page to a full online store.
                  </p>
                </div>
                <div className="card p-7">
                  <h3 className="text-lg font-semibold text-navy-900">Who we work with</h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy-600">
                    We also work behind the scenes with agencies, independent designers and
                    freelance developers who need dependable development capacity they can
                    put their own name on.
                  </p>
                </div>
                <div className="card bg-navy-900 p-7 text-white">
                  <h3 className="text-lg font-semibold">How we work</h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy-200">
                    Clear communication, honest guidance and steady delivery — one reliable
                    point of contact from first conversation to final handover.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
