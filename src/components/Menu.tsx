import React, { useEffect, useRef, useState } from 'react';
import { Star, Clock, Siren as Fire, Award } from 'lucide-react';

const Menu: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeCategory, setActiveCategory] = useState('burgers');
  const [hoveredItem, setHoveredItem] = useState<number | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const menuItems = {
    burgers: [
      {
        name: "Chappa Classic",
        price: "$12.99",
        description: "Juicy beef patty, lettuce, tomato, onion, special sauce",
        image: "https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop",
        rating: 4.8,
        prepTime: "12 min",
        isSpicy: false,
        isPopular: true
      },
      {
        name: "BBQ Beast",
        price: "$14.99",
        description: "Double patty, BBQ sauce, bacon, cheese, crispy onions",
        image: "https://images.pexels.com/photos/2282532/pexels-photo-2282532.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop",
        rating: 4.9,
        prepTime: "15 min",
        isSpicy: false,
        isPopular: false
      },
      {
        name: "Spicy Inferno",
        price: "$13.99",
        description: "Spicy chicken, jalapeños, pepper jack, chipotle mayo",
        image: "https://images.pexels.com/photos/1639565/pexels-photo-1639565.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop",
        rating: 4.7,
        prepTime: "14 min",
        isSpicy: true,
        isPopular: false
      }
    ],
    kothu: [
      {
        name: "Chicken Kothu",
        price: "$11.99",
        description: "Shredded roti, chicken, vegetables, aromatic spices",
        image: "https://images.pexels.com/photos/8477881/pexels-photo-8477881.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop",
        rating: 4.6,
        prepTime: "18 min",
        isSpicy: true,
        isPopular: true
      },
      {
        name: "Beef Kothu",
        price: "$12.99",
        description: "Tender beef, mixed vegetables, traditional spices",
        image: "https://images.pexels.com/photos/4518843/pexels-photo-4518843.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop",
        rating: 4.8,
        prepTime: "20 min",
        isSpicy: true,
        isPopular: false
      }
    ],
    rice: [
      {
        name: "Special Fried Rice",
        price: "$10.99",
        description: "Chicken, prawns, vegetables, egg, soy sauce",
        image: "https://images.pexels.com/photos/2097090/pexels-photo-2097090.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop",
        rating: 4.5,
        prepTime: "16 min",
        isSpicy: false,
        isPopular: true
      },
      {
        name: "Seafood Fried Rice",
        price: "$13.99",
        description: "Mixed seafood, vegetables, aromatic rice",
        image: "https://images.pexels.com/photos/725998/pexels-photo-725998.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop",
        rating: 4.7,
        prepTime: "18 min",
        isSpicy: false,
        isPopular: false
      }
    ],
    subs: [
      {
        name: "Italian Supreme",
        price: "$9.99",
        description: "Salami, ham, cheese, lettuce, tomato, Italian herbs",
        image: "https://images.pexels.com/photos/7474289/pexels-photo-7474289.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop",
        rating: 4.4,
        prepTime: "10 min",
        isSpicy: false,
        isPopular: false
      },
      {
        name: "Chicken Teriyaki",
        price: "$10.99",
        description: "Grilled chicken, teriyaki sauce, vegetables",
        image: "https://images.pexels.com/photos/7474292/pexels-photo-7474292.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop",
        rating: 4.6,
        prepTime: "12 min",
        isSpicy: false,
        isPopular: true
      }
    ]
  };

  const categories = [
    { id: 'burgers', name: 'Burgers' },
    { id: 'kothu', name: 'Kothu' },
    { id: 'rice', name: 'Fried Rice' },
    { id: 'subs', name: 'Subs' }
  ];

  return (
    <section id="menu" ref={sectionRef} className="py-20 bg-black">
      <div className="container mx-auto px-4">
        <div className={`text-center mb-16 transform transition-all duration-1000 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
        }`}>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Our <span className="text-amber-400">Menu</span>
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Discover our signature dishes crafted with passion and served with pride
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center mb-12 gap-4">
          {categories.map((category, index) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-8 py-3 rounded-lg font-medium transition-all duration-300 transform hover:scale-105 ${
                activeCategory === category.id
                  ? 'bg-amber-500 text-black'
                  : 'bg-gray-800 text-white hover:bg-gray-700'
              } ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Menu Items */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {menuItems[activeCategory as keyof typeof menuItems].map((item, index) => (
            <div
              key={index}
              onMouseEnter={() => setHoveredItem(index)}
              onMouseLeave={() => setHoveredItem(null)}
              className={`bg-gray-900 rounded-lg overflow-hidden border border-amber-400/20 transform transition-all duration-700 hover:scale-105 hover:border-amber-400/50 hover:shadow-2xl ${
                isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
              }`}
              style={{ transitionDelay: `${index * 200}ms` }}
            >
              <div className="relative h-48 overflow-hidden">
                {/* Popular Badge */}
                {item.isPopular && (
                  <div className="absolute top-3 left-3 z-10 bg-gradient-to-r from-amber-500 to-amber-600 text-black text-xs font-bold px-3 py-1 rounded-full flex items-center space-x-1 animate-pulse">
                    <Award className="w-3 h-3" />
                    <span>Popular</span>
                  </div>
                )}
                
                {/* Spicy Indicator */}
                {item.isSpicy && (
                  <div className="absolute top-3 right-3 z-10 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full flex items-center space-x-1">
                    <Fire className="w-3 h-3" />
                    <span>Spicy</span>
                  </div>
                )}
                
                <img
                  src={item.image}
                  alt={item.name}
                  className={`w-full h-full object-cover transition-all duration-700 ${
                    hoveredItem === index ? 'scale-110 brightness-110' : 'scale-100'
                  }`}
                />
                
                {/* Overlay with enhanced animations */}
                <div className={`absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent transition-all duration-500 flex items-center justify-center ${
                  hoveredItem === index ? 'opacity-100' : 'opacity-0'
                }`}>
                  <button className="bg-gradient-to-r from-amber-500 to-amber-600 text-black px-6 py-3 rounded-full font-bold hover:from-amber-600 hover:to-amber-700 transition-all duration-300 transform hover:scale-110 shadow-lg">
                    Order Now
                  </button>
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-xl font-bold text-white">{item.name}</h3>
                  <span className="text-amber-400 font-bold text-xl bg-amber-400/10 px-3 py-1 rounded-full">{item.price}</span>
                </div>
                
                {/* Rating and Time */}
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 text-amber-400 fill-current" />
                    <span className="text-amber-400 font-medium">{item.rating}</span>
                  </div>
                  <div className="flex items-center space-x-1 text-gray-400">
                    <Clock className="w-4 h-4" />
                    <span className="text-sm">{item.prepTime}</span>
                  </div>
                </div>
                
                <p className="text-gray-300 text-sm">{item.description}</p>
                
                {/* Add to Cart Button */}
                <button className="w-full mt-4 bg-transparent border border-amber-400/30 text-amber-400 py-2 rounded-lg hover:bg-amber-400 hover:text-black transition-all duration-300 font-medium">
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Menu;