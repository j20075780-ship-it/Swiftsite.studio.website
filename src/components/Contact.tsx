import { useState } from 'react';
import { MessageCircle, Mail } from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { SectionHeading } from '@/components/SectionHeading';
import { EnquiryForm } from '@/components/EnquiryForm';
import { CONTACT_EMAIL, WHATSAPP_NUMBER, WHATSAPP_URL } from '@/lib/site';

function EnquiryTabs() {
  const [tab, setTab] = useState<'business' | 'agency'>('business');

  return (
    <div>
      <div
        role="tablist"
        aria-label="Enquiry type"
        className="grid grid-cols-1 gap-2 rounded-xl bg-navy-100 p-1.5 sm:grid-cols-2"
      >
        {(
          [
            { key: 'business', label: 'Business Project' },
            { key: 'agency', label: 'Agency Partnership' },
          ] as const
        ).map((t) => (
          <button
            key={t.key}
            type="button"
            role="tab"
            aria-selected={tab === t.key}
            onClick={() => setTab(t.key)}
            className={`rounded-lg px-4 py-2.5 text-sm font-semibold transition-all ${
              tab === t.key
                ? 'bg-white text-navy-900 shadow-soft'
                : 'text-navy-500 hover:text-navy-800'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div className="mt-6" role="tabpanel">
        {tab === 'business' ? <EnquiryForm variant="business" /> : <EnquiryForm variant="agency" />}
      </div>
    </div>
  );
}

export function Contact() {
  return (
    <section id="contact" className="section-pad bg-navy-50/50" aria-labelledby="contact-title">
      <div className="container-site">
        <SectionHeading
          eyebrow="Contact"
          title="Let's Build Something Great Together."
          description="Whether you need a website for your business or a development partner for your agency, tell us what you have in mind and we'll respond with clear next steps."
        />

        <div className="mt-10 grid gap-8 lg:grid-cols-5">
          <Reveal className="lg:col-span-2">
            <div className="flex h-full flex-col gap-5">
              <div className="card p-7">
                <h3 className="text-lg font-semibold text-navy-900">Contact directly</h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-600">
                  Prefer to talk first? Reach us on WhatsApp or by email — we're happy to
                  discuss your project or partnership before anything is formal.
                </p>
                <div className="mt-6 flex flex-col gap-3">
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-whatsapp w-full"
                  >
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                    WhatsApp: {WHATSAPP_NUMBER}
                  </a>
                  <a href={`mailto:${CONTACT_EMAIL}`} className="btn-secondary w-full">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                    {CONTACT_EMAIL}
                  </a>
                </div>
              </div>

              <div className="card bg-navy-900 p-7 text-white">
                <h3 className="text-lg font-semibold">What happens next?</h3>
                <ol className="mt-4 space-y-3 text-sm leading-relaxed text-navy-200">
                  <li className="flex gap-3">
                    <span className="font-semibold text-electric-300">1.</span>
                    We review your enquiry and respond promptly.
                  </li>
                  <li className="flex gap-3">
                    <span className="font-semibold text-electric-300">2.</span>
                    A short discovery conversation about your goals and requirements.
                  </li>
                  <li className="flex gap-3">
                    <span className="font-semibold text-electric-300">3.</span>
                    You receive a clear plan and an appropriately tailored quotation.
                  </li>
                </ol>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-3">
            <div className="card p-7 sm:p-9">
              <EnquiryTabs />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
