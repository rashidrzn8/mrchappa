import React, { useEffect, useState } from 'react';
import { ChevronDown, Play, Star } from 'lucide-react';

const Hero: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    setIsVisible(true);
    
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const scrollToMenu = () => {
    const menuElement = document.getElementById('menu');
    if (menuElement) {
      menuElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Background Particles */}
      <div className="absolute inset-0 z-0">
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-amber-400 rounded-full animate-pulse opacity-30"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 3}s`
            }}
          />
        ))}
      </div>
      
      {/* Floating Elements */}
      <div 
        className="absolute inset-0 z-5 pointer-events-none"
        style={{
          transform: `translate(${mousePosition.x * 0.01}px, ${mousePosition.y * 0.01}px)`
        }}
      >
        <div className="absolute top-20 left-10 w-20 h-20 border border-amber-400/20 rounded-full animate-spin-slow"></div>
        <div className="absolute top-40 right-20 w-16 h-16 border border-amber-400/30 rounded-lg rotate-45 animate-bounce-slow"></div>
        <div className="absolute bottom-40 left-20 w-12 h-12 bg-amber-400/10 rounded-full animate-pulse"></div>
      </div>

      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          muted
          loop
          className="w-full h-full object-cover opacity-30"
          poster="https://images.pexels.com/photos/1639562/pexels-photo-1639562.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop"
        >
          <source src="https://assets.mixkit.co/videos/preview/mixkit-person-cooking-a-burger-on-a-grill-44568-large.mp4" type="video/mp4" />
        </video>
      </div>
      
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/60 to-black/80 z-10"></div>
      
      {/* Content */}
      <div className={`relative z-20 text-center px-4 transform transition-all duration-1000 ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
      }`}>
        {/* Premium Badge */}
        <div className="inline-flex items-center space-x-2 bg-amber-500/20 backdrop-blur-sm border border-amber-400/30 rounded-full px-6 py-2 mb-6 animate-slide-down">
          <Star className="w-4 h-4 text-amber-400 fill-current" />
          <span className="text-amber-400 text-sm font-medium">Premium Quality Since 2020</span>
          <Star className="w-4 h-4 text-amber-400 fill-current" />
        </div>
        
        <h1 className="text-6xl md:text-8xl font-bold text-white mb-4 animate-fade-in relative">
          <span className="text-amber-400 drop-shadow-2xl animate-glow">Mr.</span>
          <span className="drop-shadow-2xl">Chappa</span>
          <div className="absolute -inset-1 bg-gradient-to-r from-amber-400/20 to-transparent blur-xl animate-pulse"></div>
        </h1>
        
        <p className="text-xl md:text-2xl text-gray-300 mb-8 animate-slide-up font-light">
          Crafting Extraordinary Flavors Since Day One
        </p>
        
        {/* Animated Stats */}
        <div className="flex justify-center space-x-8 mb-8 animate-slide-up" style={{ animationDelay: '0.8s' }}>
          <div className="text-center">
            <div className="text-2xl font-bold text-amber-400 animate-count-up">1000+</div>
            <div className="text-sm text-gray-400">Happy Customers</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-amber-400 animate-count-up">50+</div>
            <div className="text-sm text-gray-400">Menu Items</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-amber-400 animate-count-up">4.9</div>
            <div className="text-sm text-gray-400">Rating</div>
          </div>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button
            onClick={scrollToMenu}
            className="group bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-black font-bold py-4 px-10 rounded-full transition-all duration-500 transform hover:scale-110 hover:shadow-2xl hover:shadow-amber-500/25 relative overflow-hidden"
          >
            <span className="relative z-10 flex items-center space-x-2">
              <Play className="w-5 h-5 group-hover:animate-pulse" />
              <span>Explore Menu</span>
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
          </button>
          <button className="group border-2 border-amber-400 text-amber-400 hover:bg-amber-400 hover:text-black font-bold py-4 px-10 rounded-full transition-all duration-500 transform hover:scale-110 hover:shadow-2xl hover:shadow-amber-400/25 relative overflow-hidden">
            <span className="relative z-10">Order Now</span>
            <div className="absolute inset-0 bg-amber-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
          </button>
        </div>
        
        {/* Floating Action Hint */}
        <div className="mt-8 animate-slide-up" style={{ animationDelay: '1.2s' }}>
          <div className="inline-flex items-center space-x-2 text-gray-400 text-sm">
            <div className="w-2 h-2 bg-amber-400 rounded-full animate-ping"></div>
            <span>Scroll down to discover our amazing menu</span>
          </div>
        </div>
      </div>

      {/* Enhanced Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20">
        <div className="flex flex-col items-center space-y-2 animate-bounce-slow">
          <div className="w-6 h-10 border-2 border-amber-400 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-amber-400 rounded-full mt-2 animate-scroll-indicator"></div>
          </div>
          <ChevronDown className="text-amber-400 animate-pulse" size={24} />
        </div>
      </div>
      
      {/* Side Navigation Dots */}
      <div className="fixed right-8 top-1/2 transform -translate-y-1/2 z-30 space-y-4">
        {['home', 'about', 'menu', 'contact'].map((section, index) => (
          <button
            key={section}
            onClick={() => {
              const element = document.getElementById(section);
              if (element) element.scrollIntoView({ behavior: 'smooth' });
            }}
            className="w-3 h-3 rounded-full border-2 border-amber-400/50 hover:bg-amber-400 transition-all duration-300 hover:scale-125"
            title={section.charAt(0).toUpperCase() + section.slice(1)}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;