import React, { useState } from 'react';
import { FaGithub, FaInstagram, FaEnvelope, FaPaperPlane } from 'react-icons/fa';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section
      id="contact"
      className="relative px-6 sm:px-10 py-16 sm:py-24"
    >
      {/* عنوان القسم */}
      <div className="mb-10">
        <h2 className="relative text-3xl sm:text-4xl font-bold text-amber-950 inline-block">
          Send a Postcard
          <span className="absolute left-0 -bottom-1 w-full h-3 bg-amber-300/75 -z-10 -rotate-1 rounded-xs" />
        </h2>
        <p className="text-sm sm:text-base text-amber-900/75 mt-3">
          Got a project idea, question, or just want to say hi? Drop a note.
        </p>
      </div>

      {/* البطاقة البريدية */}
      <div className="relative bg-[#fffdf4] rounded-xs border-2 border-amber-900/25 shadow-xl p-6 sm:p-10 -rotate-[0.5deg] hover:rotate-0 transition-transform duration-300">
        {/* شريط لاصق في الزاوية */}
        <div className="absolute -top-3 left-10 w-24 h-6 bg-amber-200/75 border border-amber-900/15 rotate-2 shadow-sm" />

        {/* الطابع البريدي */}
        <div className="hidden sm:flex absolute top-6 right-6 w-20 h-24 bg-red-100/80 border-2 border-dashed border-red-400/80 flex-col items-center justify-center text-red-700 rotate-3 shadow-xs select-none">
          <FaPaperPlane className="text-2xl mb-1" />
          <span className="text-[10px] font-bold uppercase tracking-widest">
            Air Mail
          </span>
          <span className="text-[9px] font-mono mt-0.5">2026</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10">
          {/* اليسار: فورم الرسالة */}
          <div className="md:col-span-7 md:pr-8 md:border-r-2 md:border-dashed md:border-amber-900/20">
            {sent ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-10 space-y-4">
                <div className="px-4 py-1 border-2 border-emerald-700/70 text-emerald-800 font-bold uppercase tracking-widest text-sm -rotate-3">
                  Note Received ✓
                </div>
                <p className="text-amber-950/85 max-w-sm">
                  Thanks for reaching out! I&apos;ll read your message and get
                  back to you soon.
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="text-sm font-bold text-red-700 underline underline-offset-4 hover:text-red-900 cursor-pointer"
                >
                  Write another note
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-xs font-bold uppercase tracking-wider text-amber-900/70 mb-1"
                  >
                    From (Your Name)
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. Ali Ahmed"
                    className="w-full bg-transparent border-b-2 border-amber-900/25 focus:border-red-500 outline-none py-2 text-amber-950 placeholder:text-amber-900/35 transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-bold uppercase tracking-wider text-amber-900/70 mb-1"
                  >
                    Reply-To (Email)
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full bg-transparent border-b-2 border-amber-900/25 focus:border-red-500 outline-none py-2 text-amber-950 placeholder:text-amber-900/35 transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs font-bold uppercase tracking-wider text-amber-900/70 mb-1"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="4"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Write your note here..."
                    className="w-full bg-transparent border-b-2 border-amber-900/25 focus:border-red-500 outline-none py-2 text-amber-950 placeholder:text-amber-900/35 resize-none transition-colors"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-2.5 bg-amber-950 text-[#fefce8] font-bold rounded-xs shadow-md hover:bg-amber-900 hover:-translate-y-0.5 transition-all cursor-pointer"
                >
                  <span>Send Note</span>
                  <FaPaperPlane className="text-sm" />
                </button>
              </form>
            )}
          </div>

          {/* اليمين: العنوان وروابط التواصل */}
          <div className="md:col-span-5 flex flex-col justify-end space-y-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-amber-900/60 mb-2">
                To:
              </p>
              <p className="text-xl font-bold text-amber-950">
                Ahmed Almaghrabi
              </p>
              <p className="text-sm text-amber-900/75 mt-1">
                Front-End Developer &amp; UI Builder
              </p>
            </div>

            <div className="space-y-3 pt-4 border-t border-dashed border-amber-900/20">
              <a
                href="mailto:hello@example.com"
                className="flex items-center gap-3 text-sm font-medium text-amber-950 hover:text-red-700 transition-colors"
              >
                <FaEnvelope className="text-lg text-amber-800" />
                <span>hello@example.com</span>
              </a>
              <a
                href="https://github.com/Ahmed8Code"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 text-sm font-medium text-amber-950 hover:text-red-700 transition-colors"
              >
                <FaGithub className="text-lg text-amber-800" />
                <span>github.com/yourusername</span>
              </a>
              <a
                href="https://instagram.com/ams111.dev"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 text-sm font-medium text-amber-950 hover:text-red-700 transition-colors"
              >
                <FaInstagram className="text-lg text-amber-800" />
                <span>instagram.com/ams111.dev</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;