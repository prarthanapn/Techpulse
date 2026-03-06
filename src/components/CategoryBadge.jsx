'use client';

import Link from 'next/link';

export default function CategoryBadge({ category, variant = 'default', href }) {
  const baseClass = 'px-3 py-1 rounded-full text-xs font-semibold border transition-all tag-glow';

  if (href) {
    return (
      <Link href={href} className={`${baseClass} hover:shadow-md`}>
        {category}
      </Link>
    );
  }

  return <span className={baseClass}>{category}</span>;
}
