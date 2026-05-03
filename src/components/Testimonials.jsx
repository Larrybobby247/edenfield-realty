import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faStar, faQuoteLeft, faChevronLeft, faChevronRight } from '@fortawesome/free-solid-svg-icons';
import { EDENFIELDS_REALTY_DATA } from '../data/data';

const Testimonials = () => {
  const { testimonials } = EDENFIELDS_REALTY_DATA;
  const [activeIndex, setActiveIndex] = useState(0);

  const nextSlide = () => setActiveIndex((prev) => (prev + 1) % testimonials.length);
  const prevSlide = () => setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section id="testimonials" className="py-20 md:py-28 bg-primary relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-64 h-64 border border-white rounded-full" />
        <div className="absolute bottom-10 right-10 w-96 h-96 border border-white rounded-full" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-white rounded-full" />
      </div>

      <div className="section-padding max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <span className="text-accent font-semibold text-sm tracking-wider uppercase">Testimonials</span><br />
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-white mt-2 gold-underline inline-block">
            What Our Clients Say
          </h2>
        </div>

        <div className="hidden lg:grid grid-cols-2 gap-8">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-8 hover:bg-white/15 transition-all duration-300">
              <FontAwesomeIcon icon={faQuoteLeft} className="text-accent text-3xl mb-4 opacity-60" />
              <p className="text-white/90 text-lg leading-relaxed mb-6 italic">"{testimonial.text}"</p>
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-white font-bold text-lg">{testimonial.name}</h4>
                  <p className="text-accent text-sm">{testimonial.role}</p>
                </div>
                <div className="flex gap-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <FontAwesomeIcon key={i} icon={faStar} className="text-accent text-sm" />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="lg:hidden">
          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-8">
            <FontAwesomeIcon icon={faQuoteLeft} className="text-accent text-3xl mb-4 opacity-60" />
            <p className="text-white/90 text-lg leading-relaxed mb-6 italic">"{testimonials[activeIndex].text}"</p>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h4 className="text-white font-bold text-lg">{testimonials[activeIndex].name}</h4>
                <p className="text-accent text-sm">{testimonials[activeIndex].role}</p>
              </div>
              <div className="flex gap-1">
                {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                  <FontAwesomeIcon key={i} icon={faStar} className="text-accent text-sm" />
                ))}
              </div>
            </div>
            <div className="flex items-center justify-between">
              <button onClick={prevSlide} className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-white hover:bg-accent hover:text-primary transition-colors">
                <FontAwesomeIcon icon={faChevronLeft} />
              </button>
              <div className="flex gap-2">
                {testimonials.map((_, idx) => (
                  <button key={idx} onClick={() => setActiveIndex(idx)} className={`w-2.5 h-2.5 rounded-full transition-all ${idx === activeIndex ? 'bg-accent w-8' : 'bg-white/40'}`} />
                ))}
              </div>
              <button onClick={nextSlide} className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-white hover:bg-accent hover:text-primary transition-colors">
                <FontAwesomeIcon icon={faChevronRight} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;