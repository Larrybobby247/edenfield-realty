import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheck, faArrowRight, faMapMarkerAlt } from '@fortawesome/free-solid-svg-icons';
import { EDENFIELDS_REALTY_DATA } from '../data/data';

const Listings = () => {
  const { listings } = EDENFIELDS_REALTY_DATA;

  const listingImages = [
    "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80",
    "https://images.unsplash.com/photo-1449844908441-8829872d2607?w=800&q=80",
    "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
    "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80"
  ];

  return (
    <section id="listings" className="py-20 md:py-28 bg-white">
      <div className="section-padding max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-accent font-semibold text-sm tracking-wider uppercase">Available Properties</span><br />
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-primary mt-2 gold-underline inline-block">
            Featured Listings
          </h2>
          <p className="text-gray-600 mt-6 max-w-2xl mx-auto text-lg">
            Explore our handpicked selection of verified properties with guaranteed titles and excellent ROI potential.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {listings.map((listing, index) => (
            <div key={listing.id} className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100">
              <div className="relative h-56 overflow-hidden">
                <img src={listingImages[index]} alt={listing.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className="bg-accent text-primary text-xs font-bold px-3 py-1 rounded-full">{listing.type}</span>
                </div>
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex items-center gap-1 text-white/90 text-sm">
                    <FontAwesomeIcon icon={faMapMarkerAlt} className="text-accent" />
                    <span>Ibadan, Nigeria</span>
                  </div>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-primary mb-2 group-hover:text-button transition-colors">{listing.name}</h3>
                <div className="text-accent font-bold text-2xl mb-4">{listing.price}</div>
                <div className="space-y-2 mb-6">
                  {listing.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-gray-600 text-sm">
                      <FontAwesomeIcon icon={faCheck} className="text-accent text-xs" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
                <a href="#contact" className="flex items-center justify-center gap-2 w-full bg-primary text-white py-3 rounded-lg font-semibold hover:bg-button transition-colors">
                  Inquire Now <FontAwesomeIcon icon={faArrowRight} />
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-600 mb-4">Looking for something specific?</p>
          <a href="#contact" className="btn-primary inline-flex items-center gap-2">
            Request Custom Search <FontAwesomeIcon icon={faArrowRight} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Listings;