import React, { useState } from 'react';

const Services = () => {
  const [selected, setSelected] = useState(null);

  const services = [
    {
      id: '01',
      title: 'Web Development',
      subtitle: 'React • Tailwind • Vite',
      priceTag: 'CUSTOM',
      desc: 'Building fast, responsive, and modern websites from scratch—focused on clean code and smooth performance across every device.',
      deliverables: ['Responsive Layout', 'Interactive UI', 'Clean Source Code'],
      tilt: '-rotate-1',
      bg: 'bg-[#fffdf4]',
      tape: 'bg-amber-200/70',
    },
    {
      id: '02',
      title: 'UI / UX Crafting',
      subtitle: 'Creative & Tactile Design',
      priceTag: 'BESPOKE',
      desc: 'Turning rough concepts into memorable interfaces with unique themes, thoughtful spacing, and micro-interactions that stand out.',
      deliverables: ['Custom Aesthetics', 'Mobile-First Design', 'Smooth Animations'],
      tilt: 'rotate-1',
      bg: 'bg-[#fef9e7]',
      tape: 'bg-red-200/70',
    },
    {
      id: '03',
      title: 'Bug Fixing & Polish',
      subtitle: 'Optimization • Styling',
      priceTag: 'EXPRESS',
      desc: 'Fixing broken layouts, squashing CSS/JS bugs, and polishing existing sites so they look sharp and load lightning fast.',
      deliverables: ['Layout Fixes', 'Speed Optimization', 'Cross-Browser Check'],
      tilt: '-rotate-2',
      bg: 'bg-[#fffdf4]',
      tape: 'bg-emerald-200/70',
    },
  ];

  return (
    <section
      id="services"
      className="relative px-6 sm:px-10 py-16 sm:py-24"
    >
      {/* عنوان القسم */}
      <div className="mb-12 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="relative text-3xl sm:text-4xl font-bold text-amber-950 inline-block">
            Services Menu
            <span className="absolute left-0 -bottom-1 w-full h-3 bg-red-300/60 -z-10 -rotate-1 rounded-xs" />
          </h2>
          <p className="text-sm sm:text-base text-amber-900/70 mt-3">
            Pick a ticket to inspect what&apos;s included.
          </p>
        </div>

        <span className="px-3 py-1 text-xs font-bold uppercase tracking-widest text-amber-950 bg-amber-200/80 border border-amber-900/25 rounded-xs shadow-xs rotate-2">
          Available for Work ✓
        </span>
      </div>

      {/* شبكة البطاقات (التذاكر) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {services.map((service) => {
          const isSelected = selected === service.id;

          return (
            <div
              key={service.id}
              onClick={() => setSelected(isSelected ? null : service.id)}
              className={`relative cursor-pointer p-6 rounded-xs border-2 border-amber-900/20 shadow-md transition-all duration-300 ${service.bg} ${
                isSelected
                  ? 'rotate-0 scale-[1.03] shadow-xl ring-2 ring-amber-950/60 z-20'
                  : `${service.tilt} hover:rotate-0 hover:-translate-y-1 hover:shadow-lg`
              }`}
            >
              {/* الشريط اللاصق في الأعلى */}
              <div
                className={`absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-5 ${service.tape} border border-amber-900/15 shadow-xs -rotate-1`}
              />

              {/* رأس التذكرة */}
              <div className="flex items-start justify-between border-b-2 border-dashed border-amber-900/20 pb-3 mb-4">
                <span className="text-2xl font-black text-amber-900/30 font-mono">
                  #{service.id}
                </span>
                <span className="px-2 py-0.5 text-[10px] font-bold tracking-widest uppercase border border-red-600/50 text-red-700 rounded-xs -rotate-2">
                  {service.priceTag}
                </span>
              </div>

              {/* العنوان والوصف */}
              <h3 className="text-xl font-bold text-amber-950">
                {service.title}
              </h3>
              <p className="text-xs font-semibold text-amber-800/80 uppercase tracking-wider mt-1 mb-3">
                {service.subtitle}
              </p>
              <p className="text-sm text-amber-950/80 leading-relaxed mb-5">
                {service.desc}
              </p>

              {/* قسم المخرجات (كأنه جزء قابل للقص أسفل التذكرة) */}
              <div className="pt-4 border-t-2 border-dashed border-amber-900/20">
                <p className="text-xs font-bold uppercase tracking-wider text-amber-900/60 mb-2">
                  Includes:
                </p>
                <ul className="space-y-1.5 text-sm text-amber-950/90">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-500/80" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Services;