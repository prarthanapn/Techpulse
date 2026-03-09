'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const HomeIcon = () => (
  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 11l9-8 9 8v9a1 1 0 01-1 1h-6v-6H10v6H4a1 1 0 01-1-1v-9z" />
  </svg>
);

const TrendingIcon = () => (
  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 17l6-6 4 4 8-8M14 7h7v7" />
  </svg>
);

const CategoryIcon = () => (
  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z" />
  </svg>
);

const BellIcon = () => (
  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
  </svg>
);

const ProfileIcon = () => (
  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.1 19a8 8 0 0113.8 0M12 12a4 4 0 100-8 4 4 0 000 8z" />
  </svg>
);

export default function MobileBottomNav() {
  const pathname = usePathname();

  const items = [
    { href: '/', label: 'Home', icon: <HomeIcon /> },
    { href: '/trending', label: 'Trending', icon: <TrendingIcon /> },
    { href: '/categories', label: 'Categories', icon: <CategoryIcon /> },
    { href: '/search', label: 'Search', icon: <BellIcon /> },
    { href: '/profile', label: 'Profile', icon: <ProfileIcon /> },
  ];

  return (
    <div className="bottom-news-nav md:hidden">
      <div className="bottom-nav-inner">
        {items.map((item) => {
          const isActive = item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
          return (
          <Link
            key={item.href}
            href={item.href}
            className={`bottom-nav-link ${isActive ? 'active' : ''}`}
            aria-current={isActive ? 'page' : undefined}
          >
            {item.icon}
            {item.label}
          </Link>
          );
        })}
      </div>
    </div>
  );
}
