import { Suspense } from 'react';

export default function SearchLayout({ children }) {
  return <Suspense fallback={null}>{children}</Suspense>;
}
