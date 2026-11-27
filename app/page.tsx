'use client';

import dynamic from 'next/dynamic';

const GradeCalculatorApp = dynamic(() => import('@/components/GradeCalculatorApp'), {
  ssr: false,
  loading: () => (
    <div
      className="min-h-screen flex items-center justify-center bg-background text-foreground"
      suppressHydrationWarning
    >
      <div className="flex flex-col items-center gap-3" suppressHydrationWarning>
        <div className="w-9 h-9 border-4 border-primary border-t-transparent rounded-full animate-spin" />
        <span className="text-xs font-semibold text-muted-foreground tracking-wider uppercase">
          Loading GradeMaster BS...
        </span>
      </div>
    </div>
  ),
});

export default function Home() {
  return <GradeCalculatorApp />;
}
