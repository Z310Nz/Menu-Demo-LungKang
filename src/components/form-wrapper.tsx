import type { ReactNode } from 'react';

export function FormWrapper({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-2xl bg-card p-6 text-card-foreground shadow-md md:p-8">
      {children}
    </div>
  );
}
