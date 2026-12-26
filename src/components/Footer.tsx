import { Mail, MessageCircle, ArrowUpRight } from 'lucide-react';
import { Logo } from '@/components/Logo';
import { CONTACT_EMAIL, FOOTER_SERVICE_LINKS, NAV_LINKS, WHATSAPP_URL, WHATSAPP_NUMBER } from '@/lib/site';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy-950 text-navy-100">
      <div className="bg-grid-pattern-dark">
        <div className="container-site grid gap-12 py-14 sm:py-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="inline-flex rounded-xl bg-white px-4 py-3">
              <Logo className="h-9" />
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-navy-200">
              A modern web design and development studio building responsive,
              quality-focused websites for businesses — and partnering with agencies,
              designers and freelancers as their behind-the-scenes development team.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-whatsapp !py-2.5 !px-5">
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                {WHATSAPP_NUMBER}
              </a>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-navy-700 bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-electric-500 hover:text-electric-300"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                {CONTACT_EMAIL}
              </a>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold uppercase tracking-widest text-electric-300">
              Navigate
            </h3>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-navy-200 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold uppercase tracking-widest text-electric-300">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_SERVICE_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-navy-200 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold uppercase tracking-widest text-electric-300">
              Work With Us
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-navy-200">
              Ready to launch your website or need development capacity for your agency?
              Tell us about your project.
            </p>
            <a
              href="#contact"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-electric-300 transition-colors hover:text-electric-200"
            >
              Start a conversation
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-navy-800">
        <div className="container-site flex flex-col items-center justify-between gap-3 py-6 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-navy-300">
            &copy; {year} Swiftsite Studio. All rights reserved.
          </p>
          <p className="text-xs text-navy-400">
            Details you share through our enquiry forms are used only to respond to your
            request and are never sold or shared.
          </p>
        </div>
      </div>
    </footer>
  );
}
