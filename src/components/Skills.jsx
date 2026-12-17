import React, { useState } from 'react';
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaLinux, FaFigma } from 'react-icons/fa';
import { RiTailwindCssFill } from 'react-icons/ri';
import { IoLogoVue } from 'react-icons/io5';
import { BsTypescript } from 'react-icons/bs';
import { VscVscode } from 'react-icons/vsc';
import { SiNextdotjs } from 'react-icons/si';
import { FiFramer } from 'react-icons/fi';

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Frontend', 'UI & Motion', 'Tools & OS'];

  const skillsData = [
    {
      name: 'HTML5',
      category: 'Frontend',
      level: 'Core',
      icon: FaHtml5,
      iconColor: 'text-orange-600',
      tilt: '-rotate-1',
    },
    {
      name: 'CSS3',
      category: 'Frontend',
      level: 'Core',
      icon: FaCss3Alt,
      iconColor: 'text-blue-600',
      tilt: 'rotate-1',
    },
    {
      name: 'JavaScript',
      category: 'Frontend',
      level: 'Daily',
      icon: FaJs,
      iconColor: 'text-amber-500',
      tilt: '-rotate-2',
    },
    {
      name: 'TypeScript',
      category: 'Frontend',
      level: 'Growing',
      icon: BsTypescript,
      iconColor: 'text-blue-700',
      tilt: 'rotate-1',
    },
    {
      name: 'React',
      category: 'Frontend',
      level: 'Daily',
      icon: FaReact,
      iconColor: 'text-sky-600',
      tilt: '-rotate-1',
    },
    {
      name: 'Next.js',
      category: 'Frontend',
      level: 'Growing',
      icon: SiNextdotjs,
      iconColor: 'text-amber-950',
      tilt: 'rotate-2',
    },
    {
      name: 'Vue',
      category: 'Frontend',
      level: 'Exploring',
      icon: IoLogoVue,
      iconColor: 'text-emerald-600',
      tilt: '-rotate-1',
    },
    {
      name: 'Tailwind CSS',
      category: 'UI & Motion',
      level: 'Daily',
      icon: RiTailwindCssFill,
      iconColor: 'text-cyan-600',
      tilt: 'rotate-1',
    },
    {
      name: 'Figma',
      category: 'UI & Motion',
      level: 'Design',
      icon: FaFigma,
      iconColor: 'text-rose-600',
      tilt: '-rotate-2',
    },
    {
      name: 'Framer',
      category: 'UI & Motion',
      level: 'Motion',
      icon: FiFramer,
      iconColor: 'text-purple-700',
      tilt: 'rotate-1',
    },
    {
      name: 'VS Code',
      category: 'Tools & OS',
      level: 'Daily',
      icon: VscVscode,
      iconColor: 'text-blue-600',
      tilt: '-rotate-1',
    },
    {
      name: 'Linux',
      category: 'Tools & OS',
      level: 'System',
      icon: FaLinux,
      iconColor: 'text-amber-950',
      tilt: 'rotate-2',
    },
  ];

  const filteredSkills =
    activeCategory === 'All'
      ? skillsData
      : skillsData.filter((skill) => skill.category === activeCategory);

  return (
    <section
      id="skills"
      className="relative px-6 sm:px-10 py-16 sm:py-24"
    >
      {/* العنوان */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="relative text-3xl sm:text-4xl font-bold text-amber-950 inline-block">
            Skills Index
            <span className="absolute left-0 -bottom-1 w-full h-3 bg-red-300/60 -z-10 -rotate-1 rounded-xs" />
          </h2>
          <p className="text-sm sm:text-base text-amber-900/75 mt-3">
            Filter tabs to flip through my stack &amp; tools.
          </p>
        </div>

        <span className="px-3 py-1 text-xs font-mono font-bold bg-amber-100/90 border border-amber-900/20 text-amber-900 rounded-xs">
          {filteredSkills.length} {filteredSkills.length === 1 ? 'ITEM' : 'ITEMS'}
        </span>
      </div>

      {/* أزرار التصفية بستايل فواصل الفهرس */}
      <div className="flex flex-wrap gap-2.5 mb-10 pb-3 border-b-2 border-dashed border-amber-900/20">
        {categories.map((category) => {
          const isActive = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-1.5 text-sm font-bold rounded-t-md border-2 transition-all cursor-pointer ${
                isActive
                  ? 'bg-amber-950 text-[#fefce8] border-amber-950 -translate-y-0.5 shadow-md'
                  : 'bg-[#fffdf4] text-amber-950/80 border-amber-900/20 hover:bg-amber-100/80 hover:text-amber-950'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* شبكة بطاقات المهارات */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-5">
        {filteredSkills.map((skill) => {
          const IconComponent = skill.icon;
          return (
            <div
              key={skill.name}
              className={`group relative bg-[#fffdf4] p-4 rounded-xs border-2 border-amber-900/20 shadow-md hover:shadow-lg hover:rotate-0 hover:-translate-y-1 transition-all duration-200 ${skill.tilt}`}
            >
              {/* شريط لاصق صغير في الأعلى */}
              <span className="absolute -top-2 left-1/2 -translate-x-1/2 w-10 h-3 bg-amber-200/75 border border-amber-900/10 rotate-1" />

              <div className="flex items-center justify-between mb-3 pt-1">
                <IconComponent
                  className={`text-3xl ${skill.iconColor} group-hover:scale-110 transition-transform`}
                />
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-xs bg-amber-100/80 text-amber-900/80 border border-amber-900/15">
                  {skill.level}
                </span>
              </div>

              <h3 className="font-bold text-amber-950 text-base">
                {skill.name}
              </h3>
              <p className="text-xs text-amber-800/70 mt-0.5">
                {skill.category}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Skills;