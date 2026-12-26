import { FolderOpen, Sparkles, Globe, ShoppingBag, LayoutDashboard } from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { SectionHeading } from '@/components/SectionHeading';
import { useEnquiryModal } from '@/components/Modal';

const PROJECT_TYPES = [
  {
    icon: <Globe className="h-5 w-5" aria-hidden="true" />,
    label: 'Business Websites',
  },
  {
    icon: <LayoutDashboard className="h-5 w-5" aria-hidden="true" />,
    label: 'Landing Pages',
  },
  {
    icon: <ShoppingBag className="h-5 w-5" aria-hidden="true" />,
    label: 'Online Stores',
  },
];

export function Portfolio() {
  const { openModal } = useEnquiryModal();

  return (
    <section
      id="portfolio"
      className="section-pad relative overflow-hidden bg-navy-50/50"
      aria-labelledby="portfolio-title"
    >
      <div
        className="absolute inset-0 -z-10 bg-grid-pattern [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,black,transparent)]"
        aria-hidden="true"
      />
      <div className="container-site">
        <SectionHeading
          eyebrow="Our Work"
          title="A Portfolio Growing With Every Project."
          description="This is where our launched projects will live. As websites are completed and clients approve, new work will be added here."
        />

        <div className="mx-auto mt-10 max-w-4xl">
          <Reveal>
            <div className="card overflow-hidden">
              <div className="flex flex-col items-center gap-5 border-b border-dashed border-navy-200 bg-gradient-to-br from-electric-50 via-white to-navy-50 px-8 py-14 text-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-electric-600 text-white shadow-lift">
                  <FolderOpen className="h-8 w-8" aria-hidden="true" />
                </span>
                <h3 id="portfolio-title" className="text-xl font-semibold text-navy-900">
                  Project showcase coming soon
                </h3>
                <p className="max-w-md text-sm leading-relaxed text-navy-600">
                  More projects coming soon. We're always working on new digital
                  experiences.
                </p>
                <div className="mt-2 flex flex-wrap justify-center gap-2">
                  {PROJECT_TYPES.map((type) => (
                    <span
                      key={type.label}
                      className="inline-flex items-center gap-2 rounded-full border border-navy-200 bg-white px-4 py-2 text-xs font-medium text-navy-700"
                    >
                      {type.icon}
                      {type.label}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex flex-col items-start gap-4 px-8 py-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-3">
                  <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-electric-600" aria-hidden="true" />
                  <p className="text-sm leading-relaxed text-navy-600">
                    Are you a business or agency with a project that could be featured
                    here? We'd be glad to build it with you.
                  </p>
                </div>
                <button type="button" onClick={() => openModal('business')} className="btn-primary shrink-0 !px-5 !py-2.5">
                  Start a Project
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
