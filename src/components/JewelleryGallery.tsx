
import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { ArrowLeft, ExternalLink } from 'lucide-react';

interface JewelleryItem {
  id: number;
  image: string;
  title: string;
  brand: string;
  price: string;
  link: string;
}

interface JewelleryGalleryProps {
  category: string;
  onBack: () => void;
}

const JewelleryGallery = ({ category, onBack }: JewelleryGalleryProps) => {
  const [items] = useState<JewelleryItem[]>([
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      title: "Traditional Bridal Set",
      brand: "Heritage Collection",
      price: "₹2,50,000",
      link: "#"
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1611652017774-218595297830?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      title: "Gold Temple Necklace",
      brand: "Divine Series",
      price: "₹1,80,000",
      link: "#"
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      title: "Silver Oxidized Earrings",
      brand: "Contemporary",
      price: "₹15,000",
      link: "#"
    },
    {
      id: 4,
      image: "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      title: "Designer Gold Bangles",
      brand: "Royal Collection",
      price: "₹95,000",
      link: "#"
    },
    {
      id: 5,
      image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      title: "Antique Choker Set",
      brand: "Vintage Series",
      price: "₹3,20,000",
      link: "#"
    },
    {
      id: 6,
      image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      title: "Diamond Pendant",
      brand: "Sparkle Collection",
      price: "₹1,25,000",
      link: "#"
    }
  ]);

  return (
    <div className="min-h-screen bg-royal-cream py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center mb-8">
          <Button 
            onClick={onBack}
            variant="outline"
            className="mr-4"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Collections
          </Button>
          <h1 className="text-3xl font-playfair font-bold text-royal-gold">
            {category} Gallery
          </h1>
        </div>

        {/* Pinterest-style Grid */}
        <div className="columns-1 md:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6">
          {items.map((item) => (
            <div 
              key={item.id}
              className="break-inside-avoid bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 group"
            >
              <div className="relative overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center">
                  <Button
                    size="sm"
                    className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-royal-gold hover:bg-royal-gold-dark"
                  >
                    <ExternalLink className="h-4 w-4 mr-2" />
                    View Details
                  </Button>
                </div>
              </div>
              
              <div className="p-4">
                <h3 className="font-playfair font-semibold text-lg text-gray-900 mb-1">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-600 font-inter mb-2">
                  {item.brand}
                </p>
                <p className="text-royal-gold font-inter font-semibold text-lg">
                  {item.price}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default JewelleryGallery;
