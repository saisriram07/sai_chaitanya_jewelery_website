
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Phone, MapPin, Clock, MessageCircle } from 'lucide-react';
import { useState } from "react";

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Contact form submitted:', formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-royal-cream to-royal-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-playfair font-bold text-royal-gold mb-4">
            Get In Touch
          </h2>
          <div className="w-24 h-1 bg-royal-red mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 font-inter max-w-2xl mx-auto">
            Visit our store or reach out to us for any queries. We're here to help you find the perfect piece.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-playfair font-semibold text-royal-gold mb-6">
                Contact Information
              </h3>
              
              <div className="space-y-6">
                {/* Phone */}
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-royal-gold rounded-full flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-inter font-semibold text-royal-red mb-1">Phone</h4>
                    <a href="tel:7893013473" className="text-gray-700 hover:text-royal-gold transition-colors">
                      +91 78930 13473
                    </a>
                  </div>
                </div>

                {/* WhatsApp */}
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-royal-gold rounded-full flex items-center justify-center flex-shrink-0">
                    <MessageCircle className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-inter font-semibold text-royal-red mb-1">WhatsApp</h4>
                    <a 
                      href="https://wa.me/917893013473" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-gray-700 hover:text-royal-gold transition-colors"
                    >
                      Chat with us instantly
                    </a>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-royal-gold rounded-full flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-inter font-semibold text-royal-red mb-1">Store Location</h4>
                    <p className="text-gray-700">Visit our showroom</p>
                    <a 
                      href="https://maps.app.goo.gl/HdzXRyx5SrJcsgoC6?g_st=com.google.maps.preview.copy"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-royal-gold hover:text-royal-gold-dark transition-colors text-sm"
                    >
                      View on Google Maps
                    </a>
                  </div>
                </div>

                {/* Business Hours */}
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-royal-gold rounded-full flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-inter font-semibold text-royal-red mb-1">Business Hours</h4>
                    <div className="text-gray-700 text-sm space-y-1">
                      <p>Monday - Saturday: 10:00 AM - 8:00 PM</p>
                      <p>Sunday: 11:00 AM - 6:00 PM</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-royal-white p-6 rounded-lg shadow-lg">
              <h4 className="font-playfair font-semibold text-royal-gold mb-4">Quick Actions</h4>
              <div className="space-y-3">
                <a href="tel:7893013473">
                  <Button className="w-full bg-royal-red hover:bg-royal-red/90 text-white font-inter">
                    <Phone className="mr-2 h-4 w-4" />
                    Call Now
                  </Button>
                </a>
                <a 
                  href="https://wa.me/917893013473" 
                  target="_blank" 
                  rel="noopener noreferrer"
                >
                  <Button variant="outline" className="w-full border-royal-gold text-royal-gold hover:bg-royal-gold hover:text-white font-inter">
                    <MessageCircle className="mr-2 h-4 w-4" />
                    WhatsApp
                  </Button>
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-royal-white p-8 rounded-lg shadow-xl">
            <h3 className="text-2xl font-playfair font-semibold text-royal-gold mb-6">
              Send us a Message
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  className="border-royal-gold/30 focus:border-royal-gold font-inter"
                  required
                />
              </div>
              
              <div>
                <Input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number"
                  value={formData.phone}
                  onChange={handleChange}
                  className="border-royal-gold/30 focus:border-royal-gold font-inter"
                  required
                />
              </div>
              
              <div>
                <Input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={handleChange}
                  className="border-royal-gold/30 focus:border-royal-gold font-inter"
                  required
                />
              </div>
              
              <div>
                <Textarea
                  name="message"
                  placeholder="Your message..."
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  className="border-royal-gold/30 focus:border-royal-gold font-inter resize-none"
                  required
                />
              </div>
              
              <Button 
                type="submit"
                className="w-full bg-royal-gold hover:bg-royal-gold-dark text-royal-white font-inter font-semibold py-3"
              >
                Send Message
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
