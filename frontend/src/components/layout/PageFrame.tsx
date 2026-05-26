import type { ReactNode } from 'react';
import { AlgorithmSidebar } from './AlgorithmSidebar';

type PageFrameProps = {
  children: ReactNode;
};

export function PageFrame({ children }: PageFrameProps) {
  return (
    <div className="mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:px-6 lg:grid-cols-[320px_minmax(0,1fr)] lg:px-8">
      <div className="hidden lg:block">
        <AlgorithmSidebar />
      </div>
      <main className="space-y-8">{children}</main>
    </div>
  );
}
