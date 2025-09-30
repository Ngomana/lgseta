// src/components/providers/trpc-error-boundary.tsx
'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export function TRPCErrorBoundary({ children }: { children: React.ReactNode }) {
  const router = useRouter();

  useEffect(() => {
    // Listen for unhandled TRPC errors
    const handleError = (event: any) => {
      if (event.reason?.data?.code === 'UNAUTHORIZED') {
        router.replace('/');
      }
    };

    window.addEventListener('unhandledrejection', handleError);
    return () => window.removeEventListener('unhandledrejection', handleError);
  }, [router]);

  return <>{children}</>;
}