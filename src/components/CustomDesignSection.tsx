
import { Button } from "@/components/ui/button";

const CustomDesignSection = () => {
  return (
    <section id="custom" className="py-20 bg-gradient-to-br from-royal-cream to-royal-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-8">
          <div>
            <h2 className="text-4xl lg:text-5xl font-playfair font-bold text-royal-gold mb-4">
              Custom Design Services
            </h2>
            <div className="w-24 h-1 bg-royal-red mb-6"></div>
          </div>

          <div className="space-y-6 text-gray-700 font-inter">
            <p className="text-lg leading-relaxed">
              Bring your dream jewellery to life with our personalized design services. 
              Our master craftsmen work closely with you to create unique pieces that 
              reflect your style and personality.
            </p>

            <div className="space-y-4">
              <div className="flex items-start space-x-4">
                <div className="w-2 h-2 bg-royal-gold rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <h4 className="font-semibold text-royal-red">Personal Consultation</h4>
                  <p className="text-sm text-gray-600">One-on-one design consultation to understand your vision</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-2 h-2 bg-royal-gold rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <h4 className="font-semibold text-royal-red">3D Design Preview</h4>
                  <p className="text-sm text-gray-600">See your design come to life before crafting begins</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-2 h-2 bg-royal-gold rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <h4 className="font-semibold text-royal-red">Expert Craftsmanship</h4>
                  <p className="text-sm text-gray-600">Handcrafted by skilled artisans with attention to detail</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CustomDesignSection;
