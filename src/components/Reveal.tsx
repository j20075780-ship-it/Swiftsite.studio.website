import { ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { useReveal } from '@/lib/useReveal';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: 'div' | 'section' | 'article' | 'li';
}

export function Reveal({ children, className, delay = 0, as = 'div' }: RevealProps) {
  const { ref, visible } = useReveal();
  const Tag = as;
  return (
    <Tag
      ref={ref as never}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      className={cn('animate-fade-up', visible && 'is-visible', className)}
    >
      {children}
    </Tag>
  );
}
