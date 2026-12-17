import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App = () => {
  return (
    <div className="min-h-screen pb-16">
      <div className="relative w-full px-4 pt-16">
        <div className="relative w-full max-w-5xl mx-auto">
          {/* ظل الدفتر الخلفي */}
          <div className="absolute inset-0 bg-black/30 blur-2xl translate-y-12 -z-10 rounded-lg" />

          {/* ورقة الدفتر الرئيسية */}
          <div className="relative bg-[#fefce8] rounded-lg shadow-2xl overflow-hidden">
            {/* الهامش الأحمر وحلقات السلك على اليسار */}
            <div className="absolute left-0 top-0 bottom-0 w-16 bg-red-100/50 border-r-2 border-red-400/60 z-10">
              <div className="h-full flex flex-col justify-around items-center py-4">
                {[...Array(45)].map((_, i) => (
                  <div
                    key={i}
                    className="w-6 h-6 rounded-full bg-[#8B6F47] shadow-inner border-2 border-amber-900/40"
                  />
                ))}
              </div>
            </div>

            {/* خطوط الدفتر ومحتوى الصفحة */}
            <div className="relative pl-16 min-h-screen">
              <div className="absolute inset-0 bg-notebook-lines opacity-100 pointer-events-none" />
              <div className="relative z-10">
                <Navbar />
                <Hero />
                <About />
                <Services />
                <Projects />
                <Skills />
                <Contact />
                <Footer />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;