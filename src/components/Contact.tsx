import React, { useEffect, useRef, useState } from 'react';
import { MapPin, Phone, Clock, Mail, Send, MessageCircle } from 'lucide-react';

const Contact: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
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

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsSubmitting(false);
    setFormData({ name: '', email: '', phone: '', message: '' });
    alert('Message sent successfully!');
  };

  const contactInfo = [
    {
      icon: <MapPin className="w-6 h-6 text-amber-400 animate-pulse" />,
      title: "Location",
      details: "123 Food Street, City Center, State 12345",
      gradient: "from-green-500/20 to-emerald-500/20"
    },
    {
      icon: <Phone className="w-6 h-6 text-amber-400 animate-bounce-slow" />,
      title: "Phone",
      details: "(555) 123-4567",
      gradient: "from-blue-500/20 to-cyan-500/20"
    },
    {
      icon: <Clock className="w-6 h-6 text-amber-400 animate-spin-slow" />,
      title: "Hours",
      details: "Mon-Sun: 11AM - 11PM",
      gradient: "from-purple-500/20 to-pink-500/20"
    },
    {
      icon: <Mail className="w-6 h-6 text-amber-400 animate-pulse" />,
      title: "Email",
      details: "info@mrchappa.com",
      gradient: "from-orange-500/20 to-red-500/20"
    }
  ];

  return (
    <section id="contact" ref={sectionRef} className="py-20 bg-gray-900 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-20 w-64 h-64 bg-amber-400 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-20 w-48 h-48 bg-amber-600 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
      </div>
      
      <div className="container mx-auto px-4">
        <div className={`text-center mb-16 transform transition-all duration-1000 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
        }`}>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Get In <span className="text-amber-400">Touch</span>
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Visit us today or get in touch to experience the amazing flavors of Mr.Chappa
          </p>
          
          {/* Quick Action Buttons */}
          <div className="flex justify-center space-x-4 mt-8">
            <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-full font-medium transition-all duration-300 transform hover:scale-105 flex items-center space-x-2">
              <MessageCircle className="w-5 h-5" />
              <span>WhatsApp</span>
            </button>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-full font-medium transition-all duration-300 transform hover:scale-105 flex items-center space-x-2">
              <Phone className="w-5 h-5" />
              <span>Call Now</span>
            </button>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-8">
            {contactInfo.map((info, index) => (
              <div
                key={index}
                className={`flex items-start space-x-4 p-6 bg-black/50 rounded-lg border border-amber-400/20 transform transition-all duration-700 hover:border-amber-400/50 hover:scale-105 relative overflow-hidden group ${
                  isVisible ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'
                }`}
                style={{ transitionDelay: `${index * 200}ms` }}
              >
                {/* Gradient Background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${info.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
                
                <div className="relative z-10 flex items-start space-x-4 w-full">
                <div className="flex-shrink-0">
                  {info.icon}
                </div>
                <div>
                  <h3 className="text-white font-bold text-lg mb-1">{info.title}</h3>
                  <p className="text-gray-300">{info.details}</p>
                </div>
                </div>
              </div>
            ))}
          </div>

          {/* Contact Form */}
          <div className={`transform transition-all duration-1000 ${
            isVisible ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'
          }`} style={{ transitionDelay: '400ms' }}>
            <form onSubmit={handleSubmit} className="space-y-6 bg-black/50 p-8 rounded-lg border border-amber-400/20 backdrop-blur-sm">
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-white mb-2">Send us a Message</h3>
                <p className="text-gray-400">We'd love to hear from you!</p>
              </div>
              
              <div>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Your Name"
                  required
                  className="w-full px-4 py-3 bg-gray-800/50 text-white border border-gray-700 rounded-lg focus:border-amber-400 focus:outline-none transition-all duration-300 focus:bg-gray-800 focus:shadow-lg"
                />
              </div>
              <div>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="Your Email"
                  required
                  className="w-full px-4 py-3 bg-gray-800/50 text-white border border-gray-700 rounded-lg focus:border-amber-400 focus:outline-none transition-all duration-300 focus:bg-gray-800 focus:shadow-lg"
                />
              </div>
              <div>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="Your Phone"
                  className="w-full px-4 py-3 bg-gray-800/50 text-white border border-gray-700 rounded-lg focus:border-amber-400 focus:outline-none transition-all duration-300 focus:bg-gray-800 focus:shadow-lg"
                />
              </div>
              <div>
                <textarea
                  rows={4}
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Your Message"
                  required
                  className="w-full px-4 py-3 bg-gray-800/50 text-white border border-gray-700 rounded-lg focus:border-amber-400 focus:outline-none transition-all duration-300 resize-none focus:bg-gray-800 focus:shadow-lg"
                ></textarea>
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-black font-bold py-4 rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-2xl flex items-center justify-center space-x-2 ${
                  isSubmitting ? 'opacity-75 cursor-not-allowed' : ''
                }`}
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;