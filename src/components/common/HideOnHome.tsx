'use client';

import { usePathname } from 'next/navigation';
import React from 'react';

// The home page ships its own navigation and footer, so the shared chrome hides there.
export default function HideOnHome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (pathname === '/') return null;
  return <>{children}</>;
}
