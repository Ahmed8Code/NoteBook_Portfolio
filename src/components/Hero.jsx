import React from 'react';
import heroImg from '../Img/Gemini_Generated_Image_1d0f2b978d5663ea.png';

const Hero = () => {
  return (
    <section
      id="home"
      className="relative px-6 sm:px-10 py-14 sm:py-20"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
        {/* القسم الأيسر: النص والأزرار */}
        <div className="md:col-span-7 space-y-5">
          {/* شارة بسيطة كأنها ستيكر */}
          <span className="inline-block px-3 py-1 text-sm font-medium text-amber-900 bg-amber-200/70 border border-amber-900/20 rounded-sm -rotate-1 shadow-sm">
            Welcome to my notebook 📓
          </span>

          <h1 className="text-4xl sm:text-5xl font-bold leading-tight text-amber-950">
            Hi, I&apos;m{' '}
            <span className="relative inline-block">
              Ahmed
              <span className="absolute left-0 bottom-1 w-full h-3 bg-red-300/50 -z-10 -rotate-1 rounded-sm" />
            </span>
          </h1>

          <h2 className="text-xl sm:text-2xl font-medium text-amber-800">
            Front-End Developer &amp; Creative Coder
          </h2>

          <p className="text-base sm:text-lg text-amber-900/80 leading-relaxed max-w-xl">
            I craft clean, responsive websites and interactive interfaces that
            bring ideas to life—turning concepts into smooth digital experiences.
          </p>

          {/* الأزرار */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#projects"
              className="px-6 py-2.5 bg-amber-950 text-[#fefce8] font-medium rounded-md shadow-md hover:bg-amber-900 hover:-translate-y-0.5 transition-all"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="px-6 py-2.5 border-2 border-amber-900/40 text-amber-950 font-medium rounded-md hover:bg-amber-900/10 hover:-translate-y-0.5 transition-all"
            >
              Contact Me
            </a>
          </div>
        </div>

        {/* القسم الأيمن: بطاقة الصورة أو الملاحظة */}
        <div className="md:col-span-5 flex justify-center">
          <div className="relative w-64 sm:w-72 bg-white p-3 pb-10 rounded-sm shadow-lg border border-amber-900/15 rotate-2 hover:rotate-0 transition-transform duration-300">
            {/* شريط لاصق فوق البطاقة */}
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-20 h-6 bg-amber-200/70 border border-amber-900/10 rotate-1 shadow-sm" />

            {/* مكان الصورة (تقدر تستبدله بـ <img>) */}
            <div className="w-full aspect-square bg-amber-100/70 rounded-xs flex flex-col items-center justify-center text-amber-900/60 border border-dashed border-amber-900/30">
              <img
                src={heroImg}
                alt="Ahmed"
                className="w-full h-full object-cover rounded-xs"
              />
            </div>

            <p className="text-center text-sm font-medium text-amber-900/70 mt-4">
              Building cool stuff daily
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;