import { ReactNode } from 'react';

export default function Card({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="rounded-lg border border-neutral-800 bg-neutral-900 p-6">
      <h3 className="mb-2 text-xl font-semibold gradient-text">{title}</h3>
      <p className="text-sm text-neutral-300">{children}</p>
    </div>
  );
}
