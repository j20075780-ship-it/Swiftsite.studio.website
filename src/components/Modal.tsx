import { createContext, useCallback, useContext, useEffect, useRef, useState, ReactNode } from 'react';
import { X, CheckCircle2 } from 'lucide-react';
import { ContactChannels, EnquiryForm } from '@/components/EnquiryForm';

interface ModalProps {
  open: boolean;
  onClose: () => void;
  labelledBy: string;
  children: ReactNode;
}

export function Modal({ open, onClose, labelledBy, children }: ModalProps) {
  const panelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);

    const focusables = panelRef.current?.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    focusables?.[0]?.focus();

    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKeyDown);
      previouslyFocused?.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end justify-center p-0 sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby={labelledBy}
    >
      <button
        type="button"
        aria-label="Close dialog"
        onClick={onClose}
        className="absolute inset-0 h-full w-full cursor-default bg-navy-950/60 backdrop-blur-sm"
        tabIndex={-1}
      />
      <div
        ref={panelRef}
        className="relative max-h-[92dvh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-white shadow-lift animate-modal-in sm:rounded-3xl"
      >
        {children}
      </div>
    </div>
  );
}

export function ModalHeader({
  id,
  title,
  description,
  onClose,
}: {
  id: string;
  title: string;
  description: string;
  onClose: () => void;
}) {
  return (
    <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-navy-100 bg-white/95 px-6 py-5 backdrop-blur sm:px-8">
      <div>
        <h3 id={id} className="text-xl font-semibold text-navy-900">
          {title}
        </h3>
        <p className="mt-1 text-sm leading-relaxed text-navy-600">{description}</p>
      </div>
      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="rounded-lg p-2 text-navy-500 transition-colors hover:bg-navy-50 hover:text-navy-800"
      >
        <X className="h-5 w-5" aria-hidden="true" />
      </button>
    </div>
  );
}

type ModalKind = 'business' | 'quote' | 'agency' | 'contact' | null;

interface EnquiryModalContextValue {
  openModal: (kind: Exclude<ModalKind, null>) => void;
}

const EnquiryModalContext = createContext<EnquiryModalContextValue | null>(null);

export function useEnquiryModal() {
  const ctx = useContext(EnquiryModalContext);
  if (!ctx) throw new Error('useEnquiryModal must be used within EnquiryModalProvider');
  return ctx;
}

const MODAL_COPY = {
  business: {
    title: 'Start Your Project',
    description:
      'Tell us about your business and the website you need — we’ll respond with clear next steps.',
  },
  quote: {
    title: 'Request a Custom Quote',
    description:
      'Every project receives its own tailored quotation based on scope, complexity and functionality.',
  },
  agency: {
    title: 'Become a Development Partner',
    description:
      'Tell us about your agency and the development support you need — we’ll get right back to you.',
  },
  contact: {
    title: 'Get In Touch',
    description: 'Choose the fastest way to reach us, or send an enquiry straight from here.',
  },
} as const;

export function EnquiryModalProvider({ children }: { children: ReactNode }) {
  const [kind, setKind] = useState<ModalKind>(null);
  const [submitted, setSubmitted] = useState(false);
  const close = useCallback(() => setKind(null), []);

  useEffect(() => {
    if (!kind) setSubmitted(false);
  }, [kind]);

  const value = { openModal: (k: Exclude<ModalKind, null>) => setKind(k) };

  return (
    <EnquiryModalContext.Provider value={value}>
      {children}
      {kind && (
        <Modal open onClose={close} labelledBy="enquiry-modal-title">
          <ModalHeader
            id="enquiry-modal-title"
            title={MODAL_COPY[kind].title}
            description={MODAL_COPY[kind].description}
            onClose={close}
          />
          <div className="px-6 py-6 sm:px-8">
            {kind === 'contact' ? (
              <div className="space-y-6">
                <ContactChannels />
                <div className="border-t border-navy-100 pt-6">
                  <p className="mb-4 text-sm font-medium text-navy-800">
                    Prefer to send a message? Use the enquiry form:
                  </p>
                  <EnquiryForm variant="business" onSubmitted={() => setSubmitted(true)} compact />
                </div>
              </div>
            ) : (
              <EnquiryForm
                variant={kind}
                onSubmitted={() => setSubmitted(true)}
                compact
              />
            )}
          </div>
        </Modal>
      )}
      {submitted && !kind && <SuccessToast />}
    </EnquiryModalContext.Provider>
  );
}

function SuccessToast() {
  return (
    <div
      role="status"
      className="fixed bottom-6 left-1/2 z-[110] flex w-[calc(100%-2.5rem)] max-w-sm -translate-x-1/2 items-center gap-3 rounded-xl bg-navy-900 px-5 py-4 text-white shadow-lift"
    >
      <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" aria-hidden="true" />
      <p className="text-sm">Your enquiry was sent — we'll be in touch shortly.</p>
    </div>
  );
}
