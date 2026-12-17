import React, { useState } from 'react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Projects', href: '#projects' },
    { name: 'Skills', href: '#skills' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className="relative w-full px-6 sm:px-10 py-5 border-b border-amber-900/15">
      <div className="flex items-center justify-between">
        {/* الشعار / الاسم */}
        <a
          href="#home"
          className="text-2xl font-bold tracking-wide text-amber-950 hover:text-amber-800 transition-colors"
        >
          Ahmed<span className="text-red-500">.Dev</span>
        </a>

        {/* روابط الديسكتوب */}
        <ul className="hidden md:flex items-center gap-7 text-base font-medium text-amber-900/90">
          {navLinks.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                className="relative hover:text-amber-950 transition-colors after:content-[''] after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-0.5 after:bg-red-400 after:transition-all hover:after:w-full"
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>

        {/* زر القائمة للجوال */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 rounded-md text-amber-950 hover:bg-amber-900/10 transition-colors"
          aria-label="Toggle Menu"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {isOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {/* قائمة الجوال المنسدلة */}
      {isOpen && (
        <ul className="md:hidden mt-4 pt-3 border-t border-amber-900/10 flex flex-col gap-3 text-amber-900/90 font-medium">
          {navLinks.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block py-1 hover:text-amber-950 hover:translate-x-1 transition-all"
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
};

export default Navbar;