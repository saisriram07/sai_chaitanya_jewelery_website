import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { ArrowRight, Phone, User, Users } from 'lucide-react';
import JewelleryGallery from './JewelleryGallery';

const CollectionsSection = () => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const collections = [
    {
      name: "Fingers Rings",
      image: "/lovable-uploads/b169f771-3610-4515-9892-4afdee2ab9e3.png",
      description: "Elegant rings for every finger and occasion",
      hasGenderOptions: true,
      maleLink: "https://in.pinterest.com/search/pins/?q=male%20rings%20fingers&rs=ac&len=18&source_id=ac_eYWQTW1B&eq=Fingers%20Rings%20male&etslf=5443",
      femaleLink: "https://in.pinterest.com/search/pins/?q=Female%20rings%20fingers&rs=typed",
      hideViewMore: true
    },
    {
      name: "Gold Necklaces",
      image: "/lovable-uploads/28d44dcd-0225-4992-8db5-e36e517eebd4.png",
      description: "Traditional and contemporary necklace designs",
      hasGenderOptions: false,
      directLink: "https://in.pinterest.com/search/pins/?q=gold%20necklaces%20women%20indian&rs=ac&len=14&source_id=ac_x1iu4lfT&eq=Gold%20Necklaces&etslf=3600"
    },
    {
      name: "Silver Jewellery",
      image: "/lovable-uploads/58ac42e4-c6b3-4779-8b49-821658663d36.png",
      description: "Pure silver ornaments with intricate detailing",
      hasGenderOptions: false,
      directLink: "https://in.pinterest.com/search/pins/?q=Silver%20Jewellery%20all%20items%20for%20man%20and%20female&rs=typo_auto_original&auto_correction_disabled=true"
    },
    {
      name: "Gold Bangles",
      image: "/lovable-uploads/c150daec-e953-4285-a40c-66d9733e0dd3.png",
      description: "Elegant bangles for every occasion",
      hasGenderOptions: false,
      directLink: "https://in.pinterest.com/search/pins/?q=gold%20bangles%20design%20latest%20modern&rs=typed"
    },
    {
      name: "Gold Chains",
      image: "/lovable-uploads/ec85db99-4b2b-4285-82c1-125619d67b55.png",
      description: "Premium gold chains for men and women",
      hasGenderOptions: true,
      maleLink: "https://in.pinterest.com/search/pins/?q=gold%20chains%20for%20men&rs=ac&len=11&source_id=ac_TDmBs3ca&eq=Gold%20Chains&etslf=5217",
      femaleLink: "https://in.pinterest.com/search/pins/?q=gold%20chains%20for%20women%20design&rs=ac&len=15&source_id=ac_dzBjlsw2&eq=gold%20chains%20for&etslf=4001",
      hideViewMore: true
    },
    {
      name: "Ear Rings",
      image: "/lovable-uploads/d9afccc7-e3bc-4a6d-85d0-6e7b925679b9.png",
      description: "Beautiful earrings for every style",
      hasGenderOptions: false,
      directLink: "https://in.pinterest.com/search/pins/?q=gold%20ear%20rings%20for%20women%20design&rs=typed"
    }
  ];

  const handleGetQuote = () => {
    const phoneNumber = "7893013473";
    const message = "Hi! I'm interested in getting a quote for jewellery from Sai Chaitanya Jewellery.";
    const whatsappUrl = `https://wa.me/91${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleViewMore = (collection: any) => {
    if (collection.directLink) {
      window.open(collection.directLink, '_blank');
    } else {
      setSelectedCategory(collection.name);
    }
  };

  const handleGenderLink = (link: string) => {
    window.open(link, '_blank');
  };

  if (selectedCategory) {
    return (
      <JewelleryGallery 
        category={selectedCategory} 
        onBack={() => setSelectedCategory(null)} 
      />
    );
  }

  return (
    <section id="collections" className="py-20 bg-royal-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-playfair font-bold text-royal-gold mb-4">
            Our Collections
          </h2>
          <div className="w-24 h-1 bg-royal-red mx-auto mb-6"></div>
          <p className="text-lg text-royal-gray font-inter max-w-2xl mx-auto">
            Discover our exquisite range of handcrafted jewellery, each piece telling a story of tradition and elegance.
          </p>
        </div>

        {/* Collections Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {collections.map((collection, index) => (
            <div 
              key={collection.name}
              className="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
            >
              {/* Image */}
              <div className="relative h-80 overflow-hidden">
                <img
                  src={collection.image}
                  alt={collection.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-royal-gray/80 via-transparent to-transparent group-hover:from-royal-gray/90 transition-all duration-300"></div>
              </div>

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className="text-xl font-playfair font-semibold mb-2 group-hover:text-royal-gold transition-colors duration-300">
                  {collection.name}
                </h3>
                <p className="text-sm font-inter text-royal-cream mb-4">
                  {collection.description}
                </p>
                
                {/* Buttons Container */}
                <div className="flex flex-wrap gap-2">
                  {!collection.hideViewMore && (
                    <Button 
                      size="sm" 
                      onClick={() => handleViewMore(collection)}
                      className="bg-royal-gold hover:bg-royal-gold-dark text-royal-gray font-inter opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300"
                    >
                      View More
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  )}
                  
                  {collection.hasGenderOptions && (
                    <>
                      <Button 
                        size="sm" 
                        onClick={() => handleGenderLink(collection.maleLink!)}
                        className="bg-royal-red hover:bg-royal-red/80 text-white font-inter opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 delay-75"
                      >
                        <User className="mr-1 h-3 w-3" />
                        Male
                      </Button>
                      <Button 
                        size="sm" 
                        onClick={() => handleGenderLink(collection.femaleLink!)}
                        className="bg-royal-red hover:bg-royal-red/80 text-white font-inter opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 delay-100"
                      >
                        <Users className="mr-1 h-3 w-3" />
                        Female
                      </Button>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <Button 
            size="lg" 
            onClick={handleGetQuote}
            className="bg-royal-red hover:bg-royal-red/90 text-white font-inter font-semibold px-8 py-4"
          >
            <Phone className="mr-2 h-5 w-5" />
            Get a Quote
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CollectionsSection;
