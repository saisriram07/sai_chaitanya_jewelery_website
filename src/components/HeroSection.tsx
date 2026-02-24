
import { Button } from "@/components/ui/button";
import { ArrowRight, Phone, TrendingUp } from 'lucide-react';

const HeroSection = () => {
  const handleGoldPriceClick = () => {
    window.open('http://dpgold.com/', '_blank');
  };

  return (
    <section id="home" className="relative h-screen overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
          alt="Exquisite bridal gold jewellery"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-royal-gold/20 to-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex items-center justify-center">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-playfair font-bold text-royal-white mb-6 animate-fade-in">
            Tradition in Every Gram
          </h1>
          <p className="text-xl md:text-2xl text-royal-cream font-inter font-light mb-4 animate-fade-in [animation-delay:200ms]">
            Crafting Purity Since Generations
          </p>
          <p className="text-lg text-royal-cream/90 font-inter mb-10 max-w-2xl mx-auto animate-fade-in [animation-delay:400ms]">
            Experience the finest collection of handcrafted gold and silver jewellery, 
            where tradition meets contemporary elegance.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in [animation-delay:600ms]">
            <Button 
              size="lg" 
              onClick={handleGoldPriceClick}
              className="bg-royal-gold hover:bg-royal-gold-dark text-royal-white font-inter font-semibold px-8 py-4 text-lg transition-all duration-300 transform hover:scale-105"
            >
              <TrendingUp className="mr-2 h-5 w-5" />
              Gold Price
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <a href="tel:7893013473">
              <Button 
                size="lg" 
                className="bg-royal-gold hover:bg-royal-gold-dark text-royal-white font-inter font-semibold px-8 py-4 text-lg transition-all duration-300 transform hover:scale-105"
              >
                <Phone className="mr-2 h-5 w-5" />
                Call Now
              </Button>
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-royal-white rounded-full flex justify-center">
          <div className="w-1 h-3 bg-royal-white rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
