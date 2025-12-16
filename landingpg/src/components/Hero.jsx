import { useState } from 'react';

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);

  const handleGetStarted = () => {
    const ctaSection = document.getElementById('cta');
    if (ctaSection) {
      ctaSection.scrollIntoView({ behavior: 'smooth' });
    }
    setIsVisible(true);
    setTimeout(() => setIsVisible(false), 3000); // Hide after 3 seconds
  };

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-gray-50">
      {/* Abstract Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[30%] -left-[10%] w-[70%] h-[70%] rounded-full bg-purple-200/30 blur-3xl animate-pulse"></div>
        <div className="absolute top-[20%] -right-[10%] w-[60%] h-[60%] rounded-full bg-indigo-200/30 blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute -bottom-[20%] left-[20%] w-[50%] h-[50%] rounded-full bg-blue-200/30 blur-3xl animate-pulse delay-2000"></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        <div className="inline-block mb-6 px-4 py-1.5 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 text-sm font-semibold tracking-wide uppercase animate-fade-in-up">
          Innovate • Grow • Succeed
        </div>
        <h1 className="text-5xl md:text-7xl font-extrabold leading-tight text-gray-900 tracking-tight mb-8 animate-fade-in-up delay-100">
          Empowering Businesses with <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">Digital Excellence</span>
        </h1>
        <p className="mt-6 text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed animate-fade-in-up delay-200">
          At Sammunat, we transform ideas into reality with cutting-edge web technologies, scalable architectures, and data-driven strategies that drive growth.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4 animate-fade-in-up delay-300">
          <button
            onClick={handleGetStarted}
            className="px-8 py-4 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-indigo-500/30 font-semibold text-lg"
          >
            Start Your Journey
          </button>
          <button
            onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-4 bg-white text-gray-700 border border-gray-200 rounded-full hover:bg-gray-50 hover:border-gray-300 transition-all duration-300 font-semibold text-lg"
          >
            Learn More
          </button>
          {isVisible && (
            <div className="mt-6 inline-block px-6 py-3 bg-green-100 border border-green-200 text-green-700 rounded-lg animate-bounce shadow-sm">
              Welcome! Let's build something amazing together.
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
