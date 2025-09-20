import React from 'react';
import { Button } from './ui/button';
import { restaurantData } from '../data/mock';

const About = () => {
  return (
    <section className="py-20 bg-stone-50">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-light mb-8 text-gray-900">
            <span className="font-serif italic">La Perla</span>, trattoria autentica
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Text Content */}
          <div className="space-y-6">
            <p className="text-lg leading-relaxed text-gray-700">
              {restaurantData.description}
            </p>
            
            <p className="text-lg leading-relaxed text-gray-700">
              {restaurantData.secondDescription}
            </p>
            
            <p className="text-lg leading-relaxed text-gray-700">
              {restaurantData.thirdDescription}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-8">
              <Button 
                className="bg-gray-900 hover:bg-gray-800 text-white px-8 py-3 text-lg font-medium transition-colors duration-200"
              >
                Menü
              </Button>
              <Button 
                variant="outline"
                className="border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white px-8 py-3 text-lg font-medium transition-all duration-200"
              >
                Reservieren
              </Button>
            </div>
          </div>

          {/* Featured Image */}
          <div className="relative">
            <div className="aspect-[4/5] rounded-lg overflow-hidden shadow-2xl">
              <img
                src={restaurantData.galleryImages[1].url}
                alt={restaurantData.galleryImages[1].alt}
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>
            
            {/* Decorative Element */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-amber-100 rounded-full -z-10"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;