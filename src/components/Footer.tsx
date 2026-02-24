
import { Instagram, Phone, MapPin, Clock, Award } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-royal-gold text-royal-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-6">
            <div>
              <h3 className="text-2xl font-playfair font-bold">
                Sai Chaitanya
              </h3>
              <p className="text-sm font-inter tracking-wider opacity-90">
                JEWELLERY
              </p>
            </div>
            <p className="text-sm font-inter leading-relaxed opacity-90">
              Crafting purity since generations. Your trusted partner for 
              exquisite gold and silver jewellery with traditional artistry 
              and contemporary designs.
            </p>
            <div className="flex items-center space-x-2">
              <Award className="w-5 h-5" />
              <span className="text-sm font-inter">BIS Hallmark Certified</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h4 className="text-lg font-playfair font-semibold">Quick Links</h4>
            <div className="space-y-3 text-sm font-inter">
              <a href="#home" className="block hover:text-royal-cream transition-colors">Home</a>
              <a href="#about" className="block hover:text-royal-cream transition-colors">About Us</a>
              <a href="#collections" className="block hover:text-royal-cream transition-colors">Collections</a>
              <a href="#custom" className="block hover:text-royal-cream transition-colors">Custom Design</a>
              <a href="#testimonials" className="block hover:text-royal-cream transition-colors">Testimonials</a>
              <a href="#contact" className="block hover:text-royal-cream transition-colors">Contact</a>
            </div>
          </div>

          {/* Collections */}
          <div className="space-y-6">
            <h4 className="text-lg font-playfair font-semibold">Our Collections</h4>
            <div className="space-y-3 text-sm font-inter">
              <p className="hover:text-royal-cream transition-colors cursor-pointer">Bridal Collection</p>
              <p className="hover:text-royal-cream transition-colors cursor-pointer">Gold Necklaces</p>
              <p className="hover:text-royal-cream transition-colors cursor-pointer">Silver Jewellery</p>
              <p className="hover:text-royal-cream transition-colors cursor-pointer">Gold Bangles</p>
              <p className="hover:text-royal-cream transition-colors cursor-pointer">Diamond Rings</p>
              <p className="hover:text-royal-cream transition-colors cursor-pointer">Custom Orders</p>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <h4 className="text-lg font-playfair font-semibold">Contact Info</h4>
            <div className="space-y-4 text-sm font-inter">
              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 flex-shrink-0" />
                <a href="tel:7893013473" className="hover:text-royal-cream transition-colors">
                  +91 78930 13473
                </a>
              </div>
              
              <div className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <div>
                  <p>Visit our showroom</p>
                  <a 
                    href="https://maps.app.goo.gl/HdzXRyx5SrJcsgoC6?g_st=com.google.maps.preview.copy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-royal-cream hover:text-white transition-colors"
                  >
                    View on Maps
                  </a>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <Clock className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <div>
                  <p>Mon-Sat: 10 AM - 9 PM</p>
                  <p>Sunday: 11 AM - 6 PM</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-royal-gold-light/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            {/* Copyright */}
            <div className="text-sm font-inter opacity-90">
              © 2024 Sai Chaitanya Jewellery. All rights reserved.
            </div>

            {/* Social Media */}
            <div className="flex items-center space-x-6">
              <a 
                href="https://www.instagram.com/krishnachaitanya808?igsh=MzdycDI1dm53NHBh"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-royal-cream transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <span className="text-sm font-inter opacity-75">Follow us on Instagram</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
