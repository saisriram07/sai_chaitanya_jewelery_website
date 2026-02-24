const AboutSection = () => {
  return (
    <section id="about" className="py-20 bg-royal-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1573408301185-9146fe634ad0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
              alt="Traditional jewellery craftsmanship"
              className="w-full h-96 lg:h-[500px] object-cover rounded-lg shadow-2xl transform hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-royal-gold/20 to-transparent rounded-lg"></div>
          </div>

          {/* Content */}
          <div className="space-y-8">
            <div>
              <h2 className="text-4xl lg:text-5xl font-playfair font-bold text-royal-gold mb-4">
                Our Heritage
              </h2>
              <div className="w-24 h-1 bg-royal-red mb-6"></div>
            </div>

            <div className="space-y-6 text-gray-700 font-inter">
              <p className="text-lg leading-relaxed">
                For generations, <span className="font-semibold text-royal-gold">Sai Chaitanya Jewellery</span> has been 
                synonymous with trust, purity, and exquisite craftsmanship. Our family-run business has been crafting 
                timeless pieces that celebrate India's rich jewellery heritage.
              </p>
              
              <p className="text-lg leading-relaxed">
                Every piece of jewellery that leaves our workshop carries the essence of traditional artistry 
                combined with contemporary design sensibilities. We believe in creating not just ornaments, 
                but heirlooms that will be treasured for generations.
              </p>

              <div className="grid grid-cols-2 gap-6 pt-6">
                <div className="text-center">
                  <div className="text-3xl font-playfair font-bold text-royal-red">4+</div>
                  <div className="text-sm font-inter text-gray-600 mt-1">Years of Excellence</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-playfair font-bold text-royal-red">5,000+</div>
                  <div className="text-sm font-inter text-gray-600 mt-1">Happy Customers</div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 pt-6">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-royal-gold rounded-full"></div>
                <span className="text-sm font-inter font-medium">BIS Hallmark Certified</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-royal-gold rounded-full"></div>
                <span className="text-sm font-inter font-medium">100% Pure Gold & Silver</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-royal-gold rounded-full"></div>
                <span className="text-sm font-inter font-medium">Lifetime Guarantee</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
