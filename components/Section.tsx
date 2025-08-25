import { ReactNode } from 'react';
import GradientText from './GradientText';

export default function Section({
  id,
  title,
  children,
}: {
  id?: string;
  title?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="mx-auto max-w-5xl px-4 py-16">
      {title && (
        <h2 className="mb-8 text-3xl font-bold">
          <GradientText>{title}</GradientText>
        </h2>
      )}
      {children}
    </section>
  );
}
