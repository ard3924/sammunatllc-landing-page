export default function Navbar() {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="fixed w-full z-50 top-0 start-0 border-b border-gray-100 bg-white/90 backdrop-blur-md transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <span 
          className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600 cursor-pointer"
          onClick={() => scrollToSection('hero')}
        >
          Sammunat
        </span>
        <div className="hidden md:flex items-center space-x-8">
          <button onClick={() => scrollToSection('features')} className="text-gray-600 hover:text-indigo-600 font-medium transition-colors">Features</button>
          <button onClick={() => scrollToSection('testimonials')} className="text-gray-600 hover:text-indigo-600 font-medium transition-colors">Testimonials</button>
          <button onClick={() => scrollToSection('cta')} className="text-gray-600 hover:text-indigo-600 font-medium transition-colors">Contact</button>
          <button onClick={() => scrollToSection('cta')} className="px-5 py-2.5 text-sm font-semibold text-white bg-indigo-600 rounded-full hover:bg-indigo-700 transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5">
            Get Started
          </button>
        </div>
      </div>
    </nav>
  );
}
