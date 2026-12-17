import React, { useState } from 'react';

const About = () => {
  const [activeNote, setActiveNote] = useState('story');

  const notes = {
    story: {
      title: 'The Story',
      badge: '01 / Origin',
      color: 'bg-amber-200/80 border-amber-900/20',
      content:
        "I'm Ahmed — a developer who treats every website like a blank notebook page. I enjoy turning rough ideas into responsive, tactile interfaces that actually feel good to use, not just look pretty.",
      highlights: ['Clean Code', 'Responsive First', 'Attention to Detail'],
    },
    mindset: {
      title: 'How I Work',
      badge: '02 / Process',
      color: 'bg-red-200/75 border-red-900/20',
      content:
        'I sketch fast, test on real screen sizes early, and obsess over the tiny details—spacing, shadows, and smooth interactions that make a site feel alive.',
      highlights: ['Sketch -> Build', 'Iterate Fast', 'Pixel-Conscious'],
    },
    offduty: {
      title: 'Beyond Code',
      badge: '03 / Vibe',
      color: 'bg-emerald-200/70 border-emerald-900/20',
      content:
        'When I step away from the editor, I love exploring custom themes, tweaking UI layouts, and chasing the kind of inspiration that ends up in my next side project.',
      highlights: ['UI Experiments', 'Custom Themes', 'Always Learning'],
    },
  };

  const current = notes[activeNote];

  return (
    <section
      id="about"
      className="relative px-6 sm:px-10 py-16 sm:py-24"
    >
      {/* عنوان القسم بستايل شريط ماركر */}
      <div className="mb-12 flex items-center gap-4">
        <h2 className="relative text-3xl sm:text-4xl font-bold text-amber-950 inline-block">
          About Me
          <span className="absolute left-0 -bottom-1 w-full h-3 bg-amber-300/70 -z-10 -rotate-1 rounded-xs" />
        </h2>
        <span className="hidden sm:inline-block px-3 py-1 text-xs font-bold uppercase tracking-widest text-red-700 border-2 border-red-500/70 rounded-sm rotate-3 opacity-80">
          Dossier #01
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* اليسار: بطاقة الملف الرئيسي */}
        <div className="lg:col-span-7 relative bg-[#fffdf4] p-6 sm:p-8 rounded-sm border-2 border-amber-900/20 shadow-lg -rotate-1 hover:rotate-0 transition-transform duration-300">
          {/* شريط لاصق في الزاوية */}
          <div className="absolute -top-3 left-8 w-24 h-6 bg-amber-200/70 border border-amber-900/15 rotate-2 shadow-sm" />

          {/* ختم مائل */}
          <div className="absolute top-4 right-5 px-2.5 py-1 border-2 border-red-600/50 text-red-700/70 text-[11px] font-bold uppercase tracking-wider -rotate-12 select-none">
            Verified
          </div>

          <span className="text-xs font-bold uppercase tracking-widest text-amber-800/70">
            {current.badge}
          </span>

          <h3 className="text-2xl sm:text-3xl font-bold text-amber-950 mt-2 mb-4">
            {current.title}
          </h3>

          <p className="text-base sm:text-lg text-amber-950/85 leading-relaxed mb-6">
            {current.content}
          </p>

          {/* وسوم مكتوبة كأنها قصاصات */}
          <div className="flex flex-wrap gap-2.5 pt-2 border-t border-dashed border-amber-900/20">
            {current.highlights.map((item) => (
              <span
                key={item}
                className="px-3 py-1 text-sm font-medium text-amber-950 bg-amber-100/90 border border-amber-900/20 rounded-xs shadow-xs"
              >
                # {item}
              </span>
            ))}
          </div>
        </div>

        {/* اليمين: 3 ستيكرات تفاعلية لتغيير المحتوى */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <p className="text-sm font-medium text-amber-900/70 mb-1">
            Pick a sticky note to flip the page:
          </p>

          {Object.entries(notes).map(([key, note], idx) => {
            const isActive = activeNote === key;
            const tilt =
              idx === 0 ? 'rotate-1' : idx === 1 ? '-rotate-2' : 'rotate-2';

            return (
              <button
                key={key}
                type="button"
                onClick={() => setActiveNote(key)}
                className={`relative text-left p-4 rounded-xs border shadow-md transition-all duration-200 cursor-pointer ${note.color} ${tilt} ${
                  isActive
                    ? 'scale-[1.03] ring-2 ring-amber-950/60 shadow-lg'
                    : 'opacity-80 hover:opacity-100 hover:scale-[1.01]'
                }`}
              >
                {/* دبوس صغير */}
                <span className="absolute -top-2 right-5 w-3.5 h-3.5 rounded-full bg-red-600/80 border border-red-950/40 shadow-xs" />

                <div className="flex items-center justify-between">
                  <span className="font-bold text-amber-950 text-lg">
                    {note.title}
                  </span>
                  <span className="text-xs font-bold text-amber-900/60">
                    {isActive ? 'OPEN' : 'VIEW'}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default About;