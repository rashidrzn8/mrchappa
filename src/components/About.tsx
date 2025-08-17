import React, { useEffect, useRef, useState } from 'react';
import { Award, Clock, Heart, Users, ChefHat, Sparkles } from 'lucide-react';

const About: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [counters, setCounters] = useState({ customers: 0, years: 0, dishes: 0 });
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          // Animate counters
          const animateCounter = (target: number, key: keyof typeof counters) => {
            let current = 0;
            const increment = target / 50;
            const timer = setInterval(() => {
              current += increment;
              if (current >= target) {
                current = target;
                clearInterval(timer);
              }
              setCounters(prev => ({ ...prev, [key]: Math.floor(current) }));
            }, 50);
          };
          
          setTimeout(() => {
            animateCounter(1000, 'customers');
            animateCounter(4, 'years');
            animateCounter(50, 'dishes');
          }, 500);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const features = [
    {
      icon: <Heart className="w-8 h-8 text-amber-400 animate-pulse" />,
      title: "Made with Love",
      description: "Every dish is crafted with passion and the finest ingredients",
      gradient: "from-red-500/20 to-pink-500/20"
    },
    {
      icon: <Clock className="w-8 h-8 text-amber-400 animate-spin-slow" />,
      title: "Fast Service",
      description: "Quick preparation without compromising on quality",
      gradient: "from-blue-500/20 to-cyan-500/20"
    },
    {
      icon: <Award className="w-8 h-8 text-amber-400 animate-bounce-slow" />,
      title: "Award Winning",
      description: "Recognized for excellence in taste and service",
      gradient: "from-amber-500/20 to-yellow-500/20"
    }
  ];

  return (
    <section id="about" ref={sectionRef} className="py-20 bg-gray-900 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-32 h-32 bg-amber-400 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-amber-600 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>
      
      <div className="container mx-auto px-4">
        {/* Stats Section */}
        <div className={`grid grid-cols-3 gap-8 mb-16 transform transition-all duration-1000 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
        }`}>
          <div className="text-center">
            <div className="relative">
              <Users className="w-12 h-12 text-amber-400 mx-auto mb-2 animate-bounce-slow" />
              <div className="text-4xl font-bold text-white mb-2">{counters.customers}+</div>
              <div className="text-gray-400">Happy Customers</div>
            </div>
          </div>
          <div className="text-center">
            <div className="relative">
              <ChefHat className="w-12 h-12 text-amber-400 mx-auto mb-2 animate-bounce-slow" style={{ animationDelay: '0.5s' }} />
              <div className="text-4xl font-bold text-white mb-2">{counters.years}+</div>
              <div className="text-gray-400">Years Experience</div>
            </div>
          </div>
          <div className="text-center">
            <div className="relative">
              <Sparkles className="w-12 h-12 text-amber-400 mx-auto mb-2 animate-bounce-slow" style={{ animationDelay: '1s' }} />
              <div className="text-4xl font-bold text-white mb-2">{counters.dishes}+</div>
              <div className="text-gray-400">Menu Items</div>
            </div>
          </div>
        </div>
        
        <div className={`text-center mb-16 transform transition-all duration-1000 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
        }`}>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            About <span className="text-amber-400">Mr.Chappa</span>
          </h2>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Born from a passion for exceptional flavors, Mr.Chappa has been serving the community 
            with mouth-watering burgers, authentic kothu, aromatic fried rice, and delicious subs. 
            Our commitment to quality ingredients and bold flavors makes every bite an unforgettable experience.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`text-center p-8 bg-black/50 rounded-lg border border-amber-400/20 transform transition-all duration-1000 hover:scale-105 hover:border-amber-400/50 ${
                isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
              } relative overflow-hidden group`}
              style={{ transitionDelay: `${index * 200}ms` }}
            >
              {/* Gradient Background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
              
              <div className="relative z-10">
              <div className="flex justify-center mb-4">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
              <p className="text-gray-300">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;