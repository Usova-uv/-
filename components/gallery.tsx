'use client';

import Image from 'next/image';
import { useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export function Gallery() {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  const images = [
    { src: '/portfolio-1.jpg', alt: 'Портфолио 1' },
    { src: '/portfolio-2.jpg', alt: 'Портфолио 2' },
    { src: '/portfolio-3.jpg', alt: 'Портфолио 3' },
    { src: '/portfolio-1.jpg', alt: 'Портфолио 4' },
    { src: '/portfolio-2.jpg', alt: 'Портфолио 5' },
    { src: '/portfolio-3.jpg', alt: 'Портфолио 6' },
  ];

  const handleNext = () => {
    setSelectedIdx((prev) => (prev === null ? 0 : (prev + 1) % images.length));
  };

  const handlePrev = () => {
    setSelectedIdx((prev) => (prev === null ? 0 : (prev - 1 + images.length) % images.length));
  };

  return (
    <section id="gallery" className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-white text-black border-t border-gray-200">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-light leading-tight mb-4">
          Отзывы и работы
        </h2>
        <p className="text-gray-600 font-light mb-16">
          Результаты тех, кто прошел онлайн-курс
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((image, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedIdx(idx)}
              className="relative aspect-square overflow-hidden group bg-gray-100"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                  <svg className="w-12 h-12 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm3.5-9c.83 0 1.5-.67 1.5-1.5S16.33 8 15.5 8 14 8.67 14 9.5s.67 1.5 1.5 1.5zm-7 0c.83 0 1.5-.67 1.5-1.5S9.33 8 8.5 8 7 8.67 7 9.5 7.67 11 8.5 11zm3.5 6.5c2.33 0 4.31-1.46 5.11-3.5H6.89c.8 2.04 2.78 3.5 5.11 3.5z" />
                  </svg>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selectedIdx !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setSelectedIdx(null)}
        >
          <button
            onClick={() => setSelectedIdx(null)}
            className="absolute top-6 right-6 text-white hover:opacity-60 transition-opacity"
          >
            <X className="w-8 h-8" />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              handlePrev();
            }}
            className="absolute left-6 text-white hover:opacity-60 transition-opacity"
          >
            <ChevronLeft className="w-8 h-8" />
          </button>

          <div className="relative w-full h-full max-w-4xl max-h-[80vh]">
            <Image
              src={images[selectedIdx].src}
              alt={images[selectedIdx].alt}
              fill
              className="object-contain"
              onClick={(e) => e.stopPropagation()}
            />
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              handleNext();
            }}
            className="absolute right-6 text-white hover:opacity-60 transition-opacity"
          >
            <ChevronRight className="w-8 h-8" />
          </button>

          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white font-light text-sm">
            {selectedIdx + 1} / {images.length}
          </div>
        </div>
      )}
    </section>
  );
}
