import { Reveal } from '@/components/Reveal';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  dark?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  dark = false,
}: SectionHeadingProps) {
  return (
    <Reveal
      className={
        align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl text-left'
      }
    >
      <span className="eyebrow">{eyebrow}</span>
      <h2
        className={`mt-4 text-3xl font-bold leading-tight sm:text-4xl ${
          dark ? 'text-white' : 'text-navy-900'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p className={`mt-4 text-base leading-relaxed ${dark ? 'text-navy-200' : 'text-navy-600'}`}>
          {description}
        </p>
      )}
    </Reveal>
  );
}
