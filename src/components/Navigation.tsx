
import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Menu, X, Phone } from 'lucide-react';

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Gold Price', href: 'http://dpgold.com/', external: true },
    { name: 'Custom Design', href: '#custom' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleNavClick = (item: any) => {
    if (item.external) {
      window.open(item.href, '_blank');
    }
    setIsOpen(false);
  };

  return (
    <nav className="fixed top-0 w-full bg-royal-white/95 backdrop-blur-md z-50 border-b border-royal-gold/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <h1 className="text-2xl md:text-3xl font-playfair font-bold text-royal-gold">
              Sai Chaitanya
              <span className="block text-sm font-inter font-normal text-royal-red tracking-wider">
                JEWELLERY
              </span>
            </h1>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {navItems.map((item) => (
                item.external ? (
                  <button
                    key={item.name}
                    onClick={() => handleNavClick(item)}
                    className="text-royal-gray hover:text-royal-gold px-3 py-2 text-sm font-inter font-medium transition-colors duration-300 relative group cursor-pointer"
                  >
                    {item.name}
                    <span className="absolute inset-x-0 bottom-0 h-0.5 bg-royal-gold transform scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"></span>
                  </button>
                ) : (
                  <a
                    key={item.name}
                    href={item.href}
                    className="text-royal-gray hover:text-royal-gold px-3 py-2 text-sm font-inter font-medium transition-colors duration-300 relative group"
                  >
                    {item.name}
                    <span className="absolute inset-x-0 bottom-0 h-0.5 bg-royal-gold transform scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"></span>
                  </a>
                )
              ))}
            </div>
          </div>

          {/* Call Button */}
          <div className="hidden md:flex items-center space-x-4">
            <a href="tel:7893013473">
              <Button className="bg-royal-red hover:bg-royal-red/90 text-white font-inter font-medium">
                <Phone className="w-4 h-4 mr-2" />
                Call Now
              </Button>
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              onClick={() => setIsOpen(!isOpen)}
              className="text-royal-gold hover:text-royal-gold/80"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-royal-white border-t border-royal-gold/20">
              {navItems.map((item) => (
                item.external ? (
                  <button
                    key={item.name}
                    onClick={() => handleNavClick(item)}
                    className="text-royal-gray hover:text-royal-gold block px-3 py-2 text-base font-inter font-medium transition-colors duration-300 w-full text-left"
                  >
                    {item.name}
                  </button>
                ) : (
                  <a
                    key={item.name}
                    href={item.href}
                    className="text-royal-gray hover:text-royal-gold block px-3 py-2 text-base font-inter font-medium transition-colors duration-300"
                    onClick={() => setIsOpen(false)}
                  >
                    {item.name}
                  </a>
                )
              ))}
              <div className="pt-4">
                <a href="tel:7893013473">
                  <Button className="w-full bg-royal-red hover:bg-royal-red/90 text-white font-inter font-medium">
                    <Phone className="w-4 h-4 mr-2" />
                    Call Now
                  </Button>
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
