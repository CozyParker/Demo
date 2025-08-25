import Link from 'next/link';
import { ReactNode } from 'react';

export default function CTA({
  href,
  children,
  variant = 'primary',
}: {
  href: string;
  children: ReactNode;
  variant?: 'primary' | 'secondary';
}) {
  const base = 'rounded-md px-6 py-3 text-sm font-medium';
  const styles =
    variant === 'primary'
      ? 'bg-gradient-to-r from-cyan-400 to-emerald-400 text-black'
      : 'border border-neutral-700 text-white hover:bg-neutral-800';
  return (
    <Link href={href} className={`${base} ${styles}`}>
      {children}
    </Link>
  );
}
