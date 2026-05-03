import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight } from '@fortawesome/free-solid-svg-icons';
import { EDENFIELDS_REALTY_DATA } from '../data/data';

const Services = () => {
  const { services } = EDENFIELDS_REALTY_DATA;

  return (
    <section id="services" className="py-20 md:py-28 bg-gray-50">
      <div className="section-padding max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-accent font-semibold text-sm tracking-wider uppercase">What We Offer</span><br />
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-primary mt-2 gold-underline inline-block">
            Our Services
          </h2>
          <p className="text-gray-600 mt-6 max-w-2xl mx-auto text-lg">
            Comprehensive real estate solutions tailored to help you acquire, manage, and grow your property portfolio with confidence.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <div key={service.id} className={`group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-accent/30 ${index === 4 ? 'md:col-span-2 lg:col-span-1' : ''}`}>
              <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                <FontAwesomeIcon icon={service.icon} className="text-2xl text-primary group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-primary mb-3 group-hover:text-button transition-colors">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed mb-4">{service.desc}</p>
              <a href="#contact" className="inline-flex items-center gap-2 text-accent font-semibold text-sm group-hover:gap-3 transition-all">
                Learn More <FontAwesomeIcon icon={faArrowRight} />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;