import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheckCircle } from '@fortawesome/free-solid-svg-icons';
import { EDENFIELDS_REALTY_DATA } from '../data/data';

const About = () => {
  const { about } = EDENFIELDS_REALTY_DATA;

  return (
    <section id="about" className="py-20 md:py-28 bg-white">
      <div className="section-padding max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80" alt="Real estate team" className="w-full h-[400px] md:h-[500px] object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent" />
            </div>
            <div className="absolute -bottom-6 -right-4 md:right-8 bg-accent text-primary p-6 rounded-xl shadow-xl max-w-[200px]">
              <div className="text-3xl font-bold font-display">10+</div>
              <div className="text-sm font-medium">Years of Excellence</div>
            </div>
            <div className="absolute -top-4 -left-4 w-24 h-24 border-4 border-accent/30 rounded-xl -z-10" />
          </div>

          <div>
            <span className="text-accent font-semibold text-sm tracking-wider uppercase">About Us</span><br />
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-primary mt-2 mb-6 gold-underline inline-block">
              Who We Are
            </h2>

            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              {about.shortDescription}
            </p>

            <div className="bg-primary/5 border-l-4 border-accent p-5 rounded-r-lg mb-8">
              <p className="text-primary font-medium italic">"{about.mission}"</p>
            </div>

            <div className="mb-8">
              <h3 className="text-xl font-bold text-primary mb-4">Our Core Values</h3>
              <div className="grid grid-cols-2 gap-3">
                {about.values.map((value, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <FontAwesomeIcon icon={faCheckCircle} className="text-accent" />
                    <span className="text-gray-700 font-medium">{value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-primary text-white p-6 rounded-xl">
              <h3 className="text-lg font-bold mb-2 flex items-center gap-2">
                <FontAwesomeIcon icon={faCheckCircle} className="text-accent" />
                Why Choose Edenfields?
              </h3>
              <p className="text-white/90 leading-relaxed">{about.whyUs}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;