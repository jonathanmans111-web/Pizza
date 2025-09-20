import React, { useState } from 'react';
import { X } from 'lucide-react';
import { restaurantData } from '../data/mock';

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  const openLightbox = (image) => {
    setSelectedImage(image);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  return (
    <section className="py-20 bg-stone-100">
      <div className="container mx-auto px-6">
        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {restaurantData.galleryImages.map((image, index) => (
            <div
              key={image.id}
              className={`relative overflow-hidden rounded-lg shadow-lg cursor-pointer group ${
                index === 2 ? 'md:col-span-2 lg:col-span-1' : ''
              } ${index === 0 ? 'lg:row-span-2' : ''}`}
            >
              <div 
                className={`aspect-square ${index === 0 ? 'lg:aspect-[4/5]' : ''} ${
                  index === 2 ? 'md:aspect-[2/1] lg:aspect-square' : ''
                }`}
              >
                <img
                  src={image.url}
                  alt={image.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  onClick={() => openLightbox(image)}
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300"></div>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox */}
        {selectedImage && (
          <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4">
            <div className="relative max-w-4xl max-h-full">
              <button
                onClick={closeLightbox}
                className="absolute -top-12 right-0 text-white hover:text-gray-300 transition-colors duration-200"
                aria-label="Close lightbox"
              >
                <X size={32} />
              </button>
              
              <img
                src={selectedImage.url}
                alt={selectedImage.alt}
                className="max-w-full max-h-full object-contain rounded-lg"
              />
            </div>
            
            {/* Backdrop click to close */}
            <div
              className="absolute inset-0 -z-10"
              onClick={closeLightbox}
            ></div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Gallery;