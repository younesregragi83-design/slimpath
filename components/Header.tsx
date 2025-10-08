import React, { useState } from 'react';
import Logo from './Logo';

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onNavigate: (view: 'articles' | 'main') => void;
}

const Header: React.FC<HeaderProps> = ({ searchQuery, onSearchChange, onNavigate }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  type NavLink = {
    label: string;
    href?: string;
    action?: () => void;
  };

  const navLinks: NavLink[] = [
    { label: 'Home', action: () => onNavigate('main') },
    { href: '#about', label: 'About' },
    { label: 'Articles', action: () => onNavigate('articles') },
    { href: '#faq', label: 'FAQ' },
  ];

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, link: NavLink) => {
    if (link.action) {
      e.preventDefault();
      link.action();
      return;
    }
    if (link.href && link.href.startsWith('#')) {
      e.preventDefault();
      // Only scroll if on the main page
      onNavigate('main');
      setTimeout(() => {
        const targetId = link.href.substring(1);
        const targetElement = document.getElementById(targetId);
        if (targetElement) {
          targetElement.scrollIntoView({ behavior: 'smooth' });
        }
      }, 0);
    }
  };


  return (
    <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50 shadow-sm">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <a href="#" onClick={(e) => { e.preventDefault(); onNavigate('main'); }} className="cursor-pointer">
          <Logo className="text-2xl" />
        </a>

        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a 
              key={link.label} 
              href={link.href || '#'} 
              onClick={(e) => handleClick(e, link)} 
              className="text-wellness-charcoal hover:text-wellness-green transition-colors duration-300 font-medium cursor-pointer"
            >
              {link.label}
            </a>
          ))}
          <div className="relative">
            <input
              type="search"
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="pl-10 pr-4 py-2 w-48 border border-slate-300 rounded-full focus:ring-2 focus:ring-wellness-green/50 focus:outline-none transition-all"
            />
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
            </svg>
          </div>
        </nav>

        <div className="md:hidden">
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-wellness-charcoal focus:outline-none">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isMenuOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16m-7 6h7'}></path>
            </svg>
          </button>
        </div>
      </div>
      {isMenuOpen && (
        <div className="md:hidden bg-white pb-4">
          <div className="px-6 mb-4">
            <div className="relative">
              <input
                type="search"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-full focus:ring-2 focus:ring-wellness-green/50 focus:outline-none"
              />
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
              </svg>
            </div>
          </div>
          <nav className="flex flex-col items-center space-y-4">
            {navLinks.map((link) => (
              <a 
                key={link.label} 
                href={link.href || '#'} 
                onClick={(e) => { handleClick(e, link); setIsMenuOpen(false); }} 
                className="text-wellness-charcoal hover:text-wellness-green transition-colors duration-300 font-medium cursor-pointer"
                >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;