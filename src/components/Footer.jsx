import React from 'react';
import { FaArrowUp, FaHeart } from 'react-icons/fa';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative px-6 sm:px-10 pt-8 pb-10 mt-6 border-t-2 border-dashed border-amber-900/25">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-amber-900/80">
        {/* توقيع وحقوق النشر */}
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-1.5 font-medium">
          <span>© 2026 Ahmed Almaghrabi.</span>
          <span className="inline-flex items-center gap-1">
            Crafted with <FaHeart className="text-red-500 inline text-xs" /> in a
            notebook.
          </span>
        </div>

        {/* وسم نهاية الصفحة + زر العودة للأعلى */}
        <div className="flex items-center gap-4">
          <span className="hidden sm:inline-block px-2.5 py-0.5 text-[11px] font-mono uppercase tracking-widest border border-amber-900/25 rounded-xs text-amber-900/65">
            — End of Page —
          </span>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider bg-[#fffdf4] text-amber-950 border-2 border-amber-900/25 rounded-xs shadow-xs hover:bg-amber-950 hover:text-[#fefce8] transition-colors cursor-pointer"
          >
            <span>Top</span>
            <FaArrowUp className="text-[10px]" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;