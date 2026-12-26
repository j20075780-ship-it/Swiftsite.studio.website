import { useEffect, useState, FormEvent } from 'react';
import { Send, Loader2, CheckCircle2, AlertCircle, MessageCircle, Mail } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { CONTACT_EMAIL, WHATSAPP_NUMBER, WHATSAPP_URL } from '@/lib/site';

export type EnquiryVariant = 'business' | 'agency' | 'quote';

type Status = 'idle' | 'submitting' | 'success' | 'error';

interface FieldProps {
  id: string;
  label: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
}

function Field({ id, label, error, required, children }: FieldProps) {
  return (
    <div>
      <label htmlFor={id} className="field-label">
        {label}
        {required && <span className="text-electric-600"> *</span>}
        {!required && <span className="text-navy-400"> (optional)</span>}
      </label>
      {children}
      {error && (
        <p className="field-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export const WEBSITE_TYPES = [
  'Business website',
  'Landing page',
  'E-commerce store',
  'Website redesign',
  'Custom / other',
];

export const PARTNERSHIP_TYPES = [
  'White-label development',
  'Overflow project support',
  'Frontend development support',
  'Ongoing development partnership',
  'Other arrangement',
];

export const SUPPORT_TYPES = [
  'Full website development',
  'Frontend implementation',
  'Responsive implementation',
  'Website updates / improvements',
  'Multiple / ongoing projects',
];

interface FormValues {
  fullName: string;
  email: string;
  businessName: string;
  websiteType: string;
  partnershipType: string;
  supportRequired: string;
  budget: string;
  projectDescription: string;
}

const emptyValues: FormValues = {
  fullName: '',
  email: '',
  businessName: '',
  websiteType: WEBSITE_TYPES[0],
  partnershipType: PARTNERSHIP_TYPES[0],
  supportRequired: SUPPORT_TYPES[0],
  budget: '',
  projectDescription: '',
};

function validate(values: FormValues, variant: EnquiryVariant) {
  const errors: Partial<Record<keyof FormValues, string>> = {};
  if (!values.fullName.trim()) errors.fullName = 'Please enter your full name.';
  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (variant !== 'business' && !values.businessName.trim()) {
    errors.businessName = 'Please enter your business name.';
  }
  if (!values.projectDescription.trim()) {
    errors.projectDescription = 'Please describe your project.';
  } else if (values.projectDescription.trim().length < 20) {
    errors.projectDescription = 'Please give a little more detail (at least 20 characters).';
  }
  return errors;
}

const DB_TYPE: Record<EnquiryVariant, 'business' | 'agency'> = {
  business: 'business',
  quote: 'business',
  agency: 'agency',
};

const COPY: Record<EnquiryVariant, { title: string; description: string; button: string }> = {
  business: {
    title: 'Start Your Project',
    description:
      'Tell us about your business and the website you need — we’ll respond with clear next steps.',
    button: 'Send Project Enquiry',
  },
  quote: {
    title: 'Request a Custom Quote',
    description:
      'Every project receives its own tailored quotation. Share a few details and we’ll price yours accurately.',
    button: 'Request Quote',
  },
  agency: {
    title: 'Become a Development Partner',
    description:
      'Tell us about your agency and the development support you need — we’ll get right back to you.',
    button: 'Send Partnership Enquiry',
  },
};

interface EnquiryFormProps {
  variant: EnquiryVariant;
  onSubmitted?: () => void;
  compact?: boolean;
}

export function EnquiryForm({ variant, onSubmitted, compact = false }: EnquiryFormProps) {
  const [values, setValues] = useState<FormValues>(emptyValues);
  const [errors, setErrors] = useState<Partial<Record<keyof FormValues, string>>>({});
  const [status, setStatus] = useState<Status>('idle');
  const [serverError, setServerError] = useState('');

  const isBusiness = variant !== 'agency';
  const copy = COPY[variant];

  useEffect(() => {
    setValues(emptyValues);
    setErrors({});
    setStatus('idle');
    setServerError('');
  }, [variant]);

  const set =
    (key: keyof FormValues) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      setValues((v) => ({ ...v, [key]: e.target.value }));
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    };

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === 'submitting') return;
    setServerError('');
    const nextErrors = validate(values, variant);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setStatus('submitting');
    const payload = {
      type: DB_TYPE[variant],
      full_name: values.fullName.trim(),
      email: values.email.trim(),
      business_name: values.businessName.trim() || null,
      website_type: isBusiness ? values.websiteType : null,
      partnership_type: isBusiness ? null : values.partnershipType,
      support_required: isBusiness ? null : values.supportRequired,
      budget: isBusiness ? values.budget.trim() || null : null,
      project_description: values.projectDescription.trim(),
    };

    const { error } = await supabase.from('enquiries').insert(payload);

    if (error) {
      setServerError(
        'Something went wrong and your enquiry could not be sent. Please try again, or reach us directly on WhatsApp or by email.'
      );
      setStatus('error');
      return;
    }

    setStatus('success');
    setValues(emptyValues);
    onSubmitted?.();
  }

  if (status === 'success') {
    return (
      <div className="flex min-h-[280px] flex-col items-center justify-center rounded-2xl border border-emerald-200 bg-emerald-50 p-8 text-center">
        <CheckCircle2 className="h-12 w-12 text-emerald-600" aria-hidden="true" />
        <h3 className="mt-4 text-lg font-semibold text-navy-900">Enquiry sent successfully</h3>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-navy-600">
          Thank you — your enquiry has been received. We'll get back to you at the email
          address you provided.
        </p>
        <button type="button" onClick={() => setStatus('idle')} className="btn-secondary mt-6 !py-2.5">
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={compact ? 'space-y-4' : 'space-y-5'}
      aria-label={copy.title}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id={`${variant}-name`} label="Full name" required error={errors.fullName}>
          <input
            id={`${variant}-name`}
            name="fullName"
            type="text"
            autoComplete="name"
            className="field-input"
            placeholder="Jane Doe"
            value={values.fullName}
            onChange={set('fullName')}
            aria-invalid={Boolean(errors.fullName)}
          />
        </Field>
        <Field id={`${variant}-email`} label="Email address" required error={errors.email}>
          <input
            id={`${variant}-email`}
            name="email"
            type="email"
            autoComplete="email"
            className="field-input"
            placeholder="jane@company.com"
            value={values.email}
            onChange={set('email')}
            aria-invalid={Boolean(errors.email)}
          />
        </Field>
      </div>

      <Field
        id={`${variant}-business`}
        label={variant === 'agency' ? 'Agency or studio name' : 'Business name'}
        required={variant === 'agency'}
        error={errors.businessName}
      >
        <input
          id={`${variant}-business`}
          name="businessName"
          type="text"
          autoComplete="organization"
          className="field-input"
          placeholder={variant === 'agency' ? 'Your agency or studio' : 'Your business name'}
          value={values.businessName}
          onChange={set('businessName')}
          aria-invalid={Boolean(errors.businessName)}
        />
      </Field>

      {isBusiness ? (
        <div className="grid gap-4 sm:grid-cols-2">
          <Field id={`${variant}-type`} label="Website type" required>
            <select
              id={`${variant}-type`}
              name="websiteType"
              className="field-input"
              value={values.websiteType}
              onChange={set('websiteType')}
            >
              {WEBSITE_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </Field>
          <Field id={`${variant}-budget`} label="Estimated budget">
            <input
              id={`${variant}-budget`}
              name="budget"
              type="text"
              className="field-input"
              placeholder="Range or amount you have in mind"
              value={values.budget}
              onChange={set('budget')}
            />
          </Field>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          <Field id={`${variant}-partnership`} label="Type of partnership" required>
            <select
              id={`${variant}-partnership`}
              name="partnershipType"
              className="field-input"
              value={values.partnershipType}
              onChange={set('partnershipType')}
            >
              {PARTNERSHIP_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </Field>
          <Field id={`${variant}-support`} label="Development support required" required>
            <select
              id={`${variant}-support`}
              name="supportRequired"
              className="field-input"
              value={values.supportRequired}
              onChange={set('supportRequired')}
            >
              {SUPPORT_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </Field>
        </div>
      )}

      <Field
        id={`${variant}-description`}
        label="Project description"
        required
        error={errors.projectDescription}
      >
        <textarea
          id={`${variant}-description`}
          name="projectDescription"
          rows={compact ? 4 : 5}
          className="field-input resize-y"
          placeholder={
            isBusiness
              ? 'Tell us about your business, what you need the website to do and anything else that matters.'
              : 'Tell us about the project or support you need — scope, technologies, timeline and how you like to collaborate.'
          }
          value={values.projectDescription}
          onChange={set('projectDescription')}
          aria-invalid={Boolean(errors.projectDescription)}
        />
      </Field>

      {status === 'error' && serverError && (
        <div
          className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3"
          role="alert"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" aria-hidden="true" />
          <p className="text-sm text-red-700">{serverError}</p>
        </div>
      )}

      <p className="text-xs leading-relaxed text-navy-500">
        Your details are used only to respond to this enquiry and are never sold or shared
        with third parties.
      </p>

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === 'submitting' ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            Sending…
          </>
        ) : (
          <>
            <Send className="h-4 w-4" aria-hidden="true" />
            {copy.button}
          </>
        )}
      </button>
    </form>
  );
}

export function ContactChannels() {
  return (
    <div className="space-y-3">
      <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-whatsapp w-full">
        <MessageCircle className="h-4 w-4" aria-hidden="true" />
        WhatsApp: {WHATSAPP_NUMBER}
      </a>
      <a href={`mailto:${CONTACT_EMAIL}`} className="btn-secondary w-full">
        <Mail className="h-4 w-4" aria-hidden="true" />
        {CONTACT_EMAIL}
      </a>
    </div>
  );
}
