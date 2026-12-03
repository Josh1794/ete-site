'use client';

import { useEffect, useRef } from 'react';

// The page is pre-built, so a year written at build time would go stale on
// January 1st. This shows the build year first, then the visitor's current year.
export function CurrentYear() {
  const ref = useRef<HTMLSpanElement>(null);
  const buildYear = new Date().getFullYear();

  useEffect(() => {
    if (ref.current) ref.current.textContent = String(new Date().getFullYear());
  }, []);

  return <span ref={ref}>{buildYear}</span>;
}
