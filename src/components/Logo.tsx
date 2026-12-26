import { cn } from '@/lib/cn';

interface LogoProps {
  className?: string;
}

export function Logo({ className }: LogoProps) {
  return (
    <img
      src="/file_00000000c0d882108ebcfe46bb9ded2c.png"
      alt="Swiftsite Studio"
      className={cn('h-12 w-12 shrink-0 object-contain', className)}
    />
  );
}
