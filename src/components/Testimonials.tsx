import { useCallback } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { motion } from 'motion/react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

export default function Testimonials() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'start' });

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  const testimonials = [
    {
      name: 'Aarav Patel',
      role: 'Member since 2022',
      image: 'https://i.pravatar.cc/150?img=11',
      text: 'The best gym in Chandigarh! The equipment is top-notch, and the trainers are incredibly supportive. The pool is always clean and well-maintained.',
      rating: 5,
    },
    {
      name: 'Sneha Kapoor',
      role: 'Member since 2023',
      image: 'https://i.pravatar.cc/150?img=5',
      text: 'I love the group classes here. The energy is amazing, and I have seen great results in just a few months. Highly recommend the premium membership.',
      rating: 5,
    },
    {
      name: 'Rohan Mehta',
      role: 'Member since 2021',
      image: 'https://i.pravatar.cc/150?img=8',
      text: 'The swimming pool is fantastic. It is rare to find such a clean and well-managed pool in the city. The staff is also very polite and helpful.',
      rating: 4,
    },
    {
      name: 'Kavita Singh',
      role: 'Member since 2024',
      image: 'https://i.pravatar.cc/150?img=9',
      text: 'Joined recently and I am already impressed. The personal training sessions are intense but rewarding. The facility is luxurious and hygienic.',
      rating: 5,
    },
  ];

  return (
    <section className="py-24 bg-[#F5F7FA] relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#1CA7A6]/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-bold font-heading mb-6 text-[#1E1E1E]"
            >
              What Our <span className="text-[#1CA7A6]">Members Say</span>
            </motion.h2>
            <p className="text-gray-600 text-lg">
              Don't just take our word for it. Hear from the people who have transformed their lives with us.
            </p>
          </div>

          {/* Carousel Controls */}
          <div className="flex gap-4">
            <button
              onClick={scrollPrev}
              className="w-12 h-12 rounded-full bg-white shadow-sm border border-gray-100 flex items-center justify-center text-[#1E1E1E] hover:bg-[#1CA7A6] hover:text-white hover:border-[#1CA7A6] transition-all duration-300"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={scrollNext}
              className="w-12 h-12 rounded-full bg-white shadow-sm border border-gray-100 flex items-center justify-center text-[#1E1E1E] hover:bg-[#1CA7A6] hover:text-white hover:border-[#1CA7A6] transition-all duration-300"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>

        {/* Embla Carousel */}
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex gap-6">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="flex-[0_0_100%] min-w-0 sm:flex-[0_0_50%] lg:flex-[0_0_33.333%] pl-4 first:pl-0"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className="glass-card p-8 rounded-3xl h-full border-gray-100 hover:border-[#1CA7A6]/30 transition-colors duration-300 relative bg-white"
                >
                  <Quote className="absolute top-6 right-6 text-[#1CA7A6]/10" size={48} />
                  
                  <div className="flex gap-1 mb-6">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={18}
                        className={i < testimonial.rating ? 'text-yellow-500 fill-yellow-500' : 'text-gray-300'}
                      />
                    ))}
                  </div>

                  <p className="text-gray-600 text-lg mb-8 leading-relaxed italic">
                    "{testimonial.text}"
                  </p>

                  <div className="flex items-center gap-4 mt-auto">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-14 h-14 rounded-full object-cover border-2 border-white shadow-sm"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <h4 className="font-bold text-[#1E1E1E] font-heading">{testimonial.name}</h4>
                      <p className="text-sm text-[#1CA7A6]">{testimonial.role}</p>
                    </div>
                  </div>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
