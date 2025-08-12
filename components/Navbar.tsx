'use client';
import { useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';

interface ThemeLink {
  name: string;
  href: string;
  colorClass: string;
}

const Navbar: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (path: string) => pathname === path;

  const themes: ThemeLink[] = [
    {
      name: 'Theme 1',
      href: '/allExclusiveDeals/theme-1',
      colorClass: 'bg-blue-500 hover:bg-blue-600',
    },
    {
      name: 'Theme 2',
      href: '/allExclusiveDeals/theme-2',
      colorClass: 'bg-green-500 hover:bg-green-600',
    },
    {
      name: 'Theme 3',
      href: '/allExclusiveDeals/theme-3',
      colorClass: 'bg-red-500 hover:bg-red-600',
    },
    {
      name: 'Theme 4',
      href: '/allExclusiveDeals/theme-4',
      colorClass: 'bg-yellow-500 hover:bg-yellow-600 text-black',
    },
    {
      name: 'Theme 5',
      href: '/allExclusiveDeals/theme-5',
      colorClass: 'bg-purple-500 hover:bg-purple-600',
    },
  ];

  return (
    <nav className="bg-green-50 shadow-lg flex items-center justify-center">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-4">
            {themes.map((theme) => (
              <Link
                key={theme.name}
                href={theme.href}
                className={`px-4 py-2 rounded-md text-sm font-medium transition duration-200 text-white ${
                  isActive(theme.href)
                    ? `${theme.colorClass} shadow-lg`
                    : `${theme.colorClass}`
                }`}>
                {theme.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
