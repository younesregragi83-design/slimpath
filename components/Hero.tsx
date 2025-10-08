import React from 'react';

const Hero: React.FC = () => {
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <section
        className="relative bg-cover bg-center text-white"
        style={{ backgroundImage: "url('https://i.ytimg.com/vi/x41o8tJ3Q6o/maxresdefault.jpg')" }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent" aria-hidden="true"></div>
        <div className="container mx-auto px-6 py-24 md:py-40 relative z-10 text-center flex flex-col items-center">
          <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-4 max-w-4xl opacity-0 animate-fade-in-up">
            Start Your Path to Lasting Wellness
          </h1>
          <p className="text-lg md:text-xl text-slate-200 mb-8 max-w-3xl mx-auto opacity-0 animate-fade-in-up animation-delay-200">
            Discover simple, science-backed tips for healthy weight loss. Build better habits, feel confident, and live your best life with SlimPath.
          </p>
          <div className="opacity-0 animate-fade-in-up animation-delay-400">
            <a
              href="#products"
              onClick={(e) => handleScroll(e, 'products')}
              className="inline-block bg-emerald-500 text-white font-bold text-lg px-8 py-4 rounded-full hover:bg-emerald-600 transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Start Your Journey
            </a>
          </div>
        </div>
      </section>
      <style>{`
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
          animation: fade-in-up 1s ease-out forwards;
        }
        .animation-delay-200 {
          animation-delay: 200ms;
        }
        .animation-delay-400 {
          animation-delay: 400ms;
        }
      `}</style>
    </>
  );
};

export default Hero;