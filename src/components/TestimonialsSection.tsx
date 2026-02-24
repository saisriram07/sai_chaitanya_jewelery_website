
import { Star } from 'lucide-react';

const TestimonialsSection = () => {
  const testimonials = [
    {
      name: "Priya Sharma",
      location: "Hyderabad",
      image: "/lovable-uploads/a2eb6acd-5178-492c-8a1f-baea879b4603.png",
      text: "Absolutely stunning bridal set! The craftsmanship is exceptional and the gold purity is exactly as promised. Sai Chaitanya Jewellery made my wedding day even more special.",
      rating: 5
    },
    {
      name: "Rajesh Kumar",
      location: "Bangalore",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&q=80",
      text: "I've been buying from them for over 3 years. Their custom design service is fantastic, and they always deliver exactly what we envision. Trustworthy and reliable!",
      rating: 5
    },
    {
      name: "Meera Reddy",
      location: "Chennai",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=200&q=80",
      text: "The silver collection is beautiful and reasonably priced. The family has been so helpful throughout the selection process. Highly recommend for quality jewellery!",
      rating: 5
    }
  ];

  return (
    <section id="testimonials" className="py-20 bg-royal-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-playfair font-bold text-royal-gold mb-4">
            What Our Customers Say
          </h2>
          <div className="w-24 h-1 bg-royal-red mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 font-inter max-w-2xl mx-auto">
            Hear from our satisfied customers who have made us part of their special moments.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="bg-royal-cream p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-1"
            >
              {/* Stars */}
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-royal-gold text-royal-gold" />
                ))}
              </div>

              {/* Testimonial Text */}
              <p className="text-gray-700 font-inter italic mb-6 leading-relaxed">
                "{testimonial.text}"
              </p>

              {/* Customer Info */}
              <div className="flex items-center">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover mr-4"
                />
                <div>
                  <h4 className="font-playfair font-semibold text-royal-red">
                    {testimonial.name}
                  </h4>
                  <p className="text-sm text-gray-600 font-inter">
                    {testimonial.location}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
