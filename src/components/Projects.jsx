import React, { useState } from 'react';

const Projects = () => {
  const [mode, setMode] = useState('sketch'); // 'sketch' | 'preview'
  const [selectedId, setSelectedId] = useState(null);

  const projects = [
    {
      id: 'prj-01',
      code: 'FIG-01',
      title: 'Notebook Portfolio',
      tag: 'React • Tailwind • Vite',
      summary:
        'A tactile notebook-inspired developer portfolio built with CSS ruled lines, binding rings, and interactive paper components.',
      highlights: ['Custom Ruled CSS', 'Interactive Notes', 'Responsive Grid'],
      liveUrl: '#home',
      repoUrl: '#projects',
      accent: 'border-red-400/70',
      badgeBg: 'bg-red-200/70 text-red-900',
    },
    {
      id: 'prj-02',
      code: 'FIG-02',
      title: 'Telemetry & Lap Tracker',
      tag: 'Dashboard • UI • Data',
      summary:
        'Clean racing & lap-time telemetry board designed for quick glance readability during practice sessions and setup tuning.',
      highlights: ['Sector Splits', 'Tire & Setup Notes', 'Zero Clutter'],
      liveUrl: '#projects',
      repoUrl: '#projects',
      accent: 'border-amber-600/60',
      badgeBg: 'bg-amber-200/80 text-amber-950',
    },
    {
      id: 'prj-03',
      code: 'FIG-03',
      title: 'Custom Editor Theme',
      tag: 'Theme • Color System • DX',
      summary:
        'High-contrast, low-fatigue code editor color palette crafted for long night coding sessions with clear syntax hierarchy.',
      highlights: ['Balanced Contrast', 'Crisp Tokens', 'Packaged & Ready'],
      liveUrl: '#projects',
      repoUrl: '#projects',
      accent: 'border-emerald-600/60',
      badgeBg: 'bg-emerald-200/75 text-emerald-950',
    },
  ];

  const renderDiagram = (project) => {
    if (mode === 'sketch') {
      return (
        <svg
          viewBox="0 0 320 150"
          className="w-full h-36 select-none"
          aria-label={`${project.title} wireframe sketch`}
        >
          {/* شبكة هندسية خفيفة خلف السكتش */}
          <defs>
            <pattern
              id={`grid-${project.id}`}
              width="16"
              height="16"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 16 0 L 0 0 0 16"
                fill="none"
                stroke="rgba(120, 53, 15, 0.08)"
                strokeWidth="0.7"
              />
            </pattern>
          </defs>
          <rect width="320" height="150" fill={`url(#grid-${project.id})`} />

          {/* إطار شاشة مرسوم باليد */}
          <rect
            x="18"
            y="14"
            width="284"
            height="122"
            rx="6"
            fill="#fffdf4"
            stroke="#451a03"
            strokeWidth="1.8"
            strokeDasharray="5 3"
          />

          {/* شريط علوي */}
          <circle cx="32" cy="26" r="3" fill="#ef4444" opacity="0.7" />
          <circle cx="42" cy="26" r="3" fill="#f59e0b" opacity="0.7" />
          <circle cx="52" cy="26" r="3" fill="#10b981" opacity="0.7" />
          <line
            x1="18"
            y1="35"
            x2="302"
            y2="35"
            stroke="#451a03"
            strokeWidth="1.2"
          />

          {/* مخطط محتوى حسب المشروع */}
          {project.id === 'prj-01' && (
            <>
              <rect
                x="30"
                y="46"
                width="115"
                height="12"
                rx="2"
                fill="#fde68a"
                stroke="#451a03"
                strokeWidth="1.2"
              />
              <line
                x1="30"
                y1="68"
                x2="155"
                y2="68"
                stroke="#78350f"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <line
                x1="30"
                y1="78"
                x2="135"
                y2="78"
                stroke="#78350f"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <rect
                x="175"
                y="46"
                width="112"
                height="78"
                rx="4"
                fill="#fef3c7"
                stroke="#451a03"
                strokeWidth="1.3"
              />
              <path
                d="M 190 105 L 220 75 L 245 92 L 272 62"
                fill="none"
                stroke="#dc2626"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </>
          )}

          {project.id === 'prj-02' && (
            <>
              <circle
                cx="82"
                cy="86"
                r="32"
                fill="#fef3c7"
                stroke="#451a03"
                strokeWidth="1.6"
                strokeDasharray="4 2"
              />
              <path
                d="M 82 86 L 102 68"
                stroke="#dc2626"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <rect
                x="132"
                y="48"
                width="154"
                height="22"
                rx="3"
                fill="#fde68a"
                stroke="#451a03"
                strokeWidth="1.2"
              />
              <rect
                x="132"
                y="78"
                width="154"
                height="44"
                rx="3"
                fill="#fffdf4"
                stroke="#451a03"
                strokeWidth="1.2"
              />
              <path
                d="M 142 108 Q 175 86, 208 104 T 274 90"
                fill="none"
                stroke="#451a03"
                strokeWidth="1.6"
              />
            </>
          )}

          {project.id === 'prj-03' && (
            <>
              <rect
                x="28"
                y="44"
                width="52"
                height="82"
                rx="3"
                fill="#fde68a"
                stroke="#451a03"
                strokeWidth="1.2"
              />
              <rect
                x="88"
                y="44"
                width="202"
                height="82"
                rx="3"
                fill="#451a03"
                opacity="0.9"
              />
              <line
                x1="102"
                y1="62"
                x2="180"
                y2="62"
                stroke="#fcd34d"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <line
                x1="114"
                y1="76"
                x2="245"
                y2="76"
                stroke="#fca5a5"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <line
                x1="114"
                y1="90"
                x2="215"
                y2="90"
                stroke="#6ee7b7"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <line
                x1="102"
                y1="106"
                x2="160"
                y2="106"
                stroke="#fcd34d"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </>
          )}
        </svg>
      );
    }

    return (
      <div className="h-36 p-4 flex flex-col justify-between bg-[#fffdf4] border-b border-dashed border-amber-900/20">
        <div className="flex items-center justify-between text-xs font-bold text-amber-900/70">
          <span>BLUEPRINT SPEC</span>
          <span className="font-mono text-red-700">{project.code}</span>
        </div>
        <div className="space-y-1.5">
          {project.highlights.map((h) => (
            <div
              key={h}
              className="flex items-center gap-2 text-xs font-medium text-amber-950 bg-amber-100/80 px-2.5 py-1 rounded-xs border border-amber-900/15"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
              <span>{h}</span>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <section
      id="projects"
      className="relative px-6 sm:px-10 py-16 sm:py-24"
    >
      {/* العنوان + مبدل وضع السكتش / المواصفات */}
      <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="relative text-3xl sm:text-4xl font-bold text-amber-950 inline-block">
            Sketchbook Projects
            <span className="absolute left-0 -bottom-1 w-full h-3 bg-amber-300/75 -z-10 -rotate-1 rounded-xs" />
          </h2>
          <p className="text-sm sm:text-base text-amber-900/75 mt-3">
            Hand-drawn blueprints — zero mock screenshots needed.
          </p>
        </div>

        {/* زر التبديل بين Sketch و Blueprint */}
        <div className="inline-flex rounded-sm border-2 border-amber-900/25 bg-[#fffdf4] p-1 shadow-xs">
          <button
            type="button"
            onClick={() => setMode('sketch')}
            className={`px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-xs transition-colors cursor-pointer ${
              mode === 'sketch'
                ? 'bg-amber-950 text-[#fefce8]'
                : 'text-amber-900 hover:bg-amber-100'
            }`}
          >
            Sketch
          </button>
          <button
            type="button"
            onClick={() => setMode('preview')}
            className={`px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-xs transition-colors cursor-pointer ${
              mode === 'preview'
                ? 'bg-amber-950 text-[#fefce8]'
                : 'text-amber-900 hover:bg-amber-100'
            }`}
          >
            Specs
          </button>
        </div>
      </div>

      {/* بطاقات المشاريع */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {projects.map((project, idx) => {
          const isOpen = selectedId === project.id;
          const tilt =
            idx === 0 ? '-rotate-1' : idx === 1 ? 'rotate-1' : '-rotate-2';

          return (
            <article
              key={project.id}
              onClick={() => setSelectedId(isOpen ? null : project.id)}
              className={`relative cursor-pointer bg-[#fffdf4] rounded-xs border-2 border-amber-900/20 shadow-md transition-all duration-300 overflow-hidden ${
                isOpen
                  ? 'rotate-0 scale-[1.02] shadow-xl ring-2 ring-amber-950/60'
                  : `${tilt} hover:rotate-0 hover:-translate-y-1 hover:shadow-lg`
              }`}
            >
              {/* شريط لاصق علوي */}
              <div className="absolute top-2 right-2 z-10 px-2 py-0.5 text-[10px] font-mono font-bold bg-amber-100/90 border border-amber-900/20 text-amber-900 rounded-xs">
                {project.code}
              </div>

              {/* منطقة الرسمة التخطيطية أو المواصفات */}
              <div className="bg-amber-50/70 border-b-2 border-dashed border-amber-900/20">
                {renderDiagram(project)}
              </div>

              {/* تفاصيل المشروع */}
              <div className="p-5">
                <span
                  className={`inline-block px-2.5 py-0.5 text-[11px] font-bold rounded-xs mb-2 ${project.badgeBg}`}
                >
                  {project.tag}
                </span>

                <h3 className="text-xl font-bold text-amber-950 mb-2">
                  {project.title}
                </h3>

                <p className="text-sm text-amber-950/80 leading-relaxed mb-4">
                  {project.summary}
                </p>

                <div className="flex items-center justify-between pt-3 border-t border-dashed border-amber-900/20 text-xs font-bold text-amber-950">
                  <a
                    href={project.liveUrl}
                    onClick={(e) => e.stopPropagation()}
                    className="hover:text-red-600 transition-colors"
                  >
                    Live View ↗
                  </a>
                  <a
                    href={project.repoUrl}
                    onClick={(e) => e.stopPropagation()}
                    className="hover:text-red-600 transition-colors"
                  >
                    Notes / Code →
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};

export default Projects;