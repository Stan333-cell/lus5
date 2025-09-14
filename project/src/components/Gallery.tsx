import React, { useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const galleryImages = [
    {
      src: 'https://images.pexels.com/photos/5214044/pexels-photo-5214044.jpeg?auto=compress&cs=tinysrgb&w=800',
      alt: 'Paint correction - before and after',
      caption: 'Correzione vopsea în 2 pași',
    },
    {
      src: 'https://images.pexels.com/photos/6872665/pexels-photo-6872665.jpeg?auto=compress&cs=tinysrgb&w=800',
      alt: 'Interior detailing result',
      caption: 'Detailing interior complet',
    },
    {
      src: 'https://images.pexels.com/photos/3862618/pexels-photo-3862618.jpeg?auto=compress&cs=tinysrgb&w=800',
      alt: 'Ceramic coating application',
      caption: 'Aplicare ceramic coating',
    },
    {
      src: 'https://images.pexels.com/photos/13065690/pexels-photo-13065690.jpeg?auto=compress&cs=tinysrgb&w=800',
      alt: 'Headlights restoration',
      caption: 'Restaurare faruri în 2 pași',
    },
    {
      src: 'https://images.pexels.com/photos/5214061/pexels-photo-5214061.jpeg?auto=compress&cs=tinysrgb&w=800',
      alt: 'Engine bay detailing',
      caption: 'Detailing compartiment motor',
    },
    {
      src: 'https://images.pexels.com/photos/3612194/pexels-photo-3612194.jpeg?auto=compress&cs=tinysrgb&w=800',
      alt: 'Full exterior detailing',
      caption: 'Detailing exterior complet',
    },
  ];

  const openLightbox = (index: number) => {
    setSelectedImage(index);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  const nextImage = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage + 1) % galleryImages.length);
    }
  };

  const prevImage = () => {
    if (selectedImage !== null) {
      setSelectedImage(selectedImage === 0 ? galleryImages.length - 1 : selectedImage - 1);
    }
  };

  return (
    <section id="gallery" className="py-20 bg-gradient-to-b from-dark-card to-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-poppins font-bold text-4xl md:text-5xl mb-6">
            Galeria <span className="text-primary">Lucrărilor</span>
          </h2>
          <p className="font-inter text-lg text-text-muted max-w-2xl mx-auto">
            Vezi transformările spectaculoase ale mașinilor clienților noștri
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {galleryImages.map((image, index) => (
            <div 
              key={index}
              className="relative group cursor-pointer overflow-hidden rounded-2xl shadow-dark hover:shadow-gold transition-all duration-300"
              onClick={() => openLightbox(index)}
            >
              <img 
                src={image.src}
                alt={image.alt}
                className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                <div className="p-6">
                  <p className="text-white font-inter font-medium">{image.caption}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox */}
        {selectedImage !== null && (
          <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4">
            <button
              onClick={closeLightbox}
              className="absolute top-4 right-4 text-white hover:text-primary transition-colors duration-200"
            >
              <X className="w-8 h-8" />
            </button>
            
            <button
              onClick={prevImage}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white hover:text-primary transition-colors duration-200"
            >
              <ChevronLeft className="w-8 h-8" />
            </button>
            
            <button
              onClick={nextImage}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white hover:text-primary transition-colors duration-200"
            >
              <ChevronRight className="w-8 h-8" />
            </button>

            <div className="max-w-4xl max-h-full">
              <img 
                src={galleryImages[selectedImage].src}
                alt={galleryImages[selectedImage].alt}
                className="max-w-full max-h-full object-contain rounded-xl"
              />
              <p className="text-center text-white font-inter mt-4">
                {galleryImages[selectedImage].caption}
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Gallery;