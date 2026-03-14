'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';

export function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative w-full min-h-screen flex items-center justify-center bg-white text-black overflow-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-xl font-light tracking-widest uppercase">Ирина Данелия</h1>
          <div className="hidden md:flex gap-8 text-sm font-light">
            <button 
              onClick={() => scrollToSection('for-who')}
              className="hover:opacity-60 transition-opacity"
            >
              Для кого
            </button>
            <button 
              onClick={() => scrollToSection('format')}
              className="hover:opacity-60 transition-opacity"
            >
              Формат
            </button>
            <button 
              onClick={() => scrollToSection('about')}
              className="hover:opacity-60 transition-opacity"
            >
              Обо мне
            </button>
            <button 
              onClick={() => scrollToSection('tariffs')}
              className="hover:opacity-60 transition-opacity"
            >
              Тарифы
            </button>
            <button 
              onClick={() => scrollToSection('contacts')}
              className="hover:opacity-60 transition-opacity"
            >
              Контакты
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Content */}
      <div className="w-full flex flex-col items-center justify-center pt-24 px-4 sm:px-6 lg:px-8 text-center">
        {/* Text Content */}
        <div className="space-y-8 max-w-3xl">
          <div>
            <p className="text-sm font-light text-gray-500 tracking-widest uppercase mb-6">Онлайн-курс</p>
            <h1 className="text-5xl md:text-6xl font-light leading-tight tracking-tight">
              Цветокоррекция<br />и ретушь
            </h1>
          </div>
          <p className="text-xl font-light text-gray-600 leading-relaxed max-w-2xl mx-auto">
            Самый понятный онлайн-курс по цветокоррекции и ретуши, после которого вы выйдете на новый уровень обработки ваших фотографий
          </p>
          <div className="flex gap-6 pt-4 justify-center">
            <Link href="#tariffs" className="px-8 py-3 bg-black text-white text-sm font-light tracking-widest hover:bg-gray-900 transition-colors rounded-full">
              КУПИТЬ
            </Link>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <button
        onClick={() => scrollToSection('about')}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce opacity-60 hover:opacity-100 transition-opacity"
        aria-label="Scroll to next section"
      >
        <ChevronDown className="w-6 h-6" />
      </button>
    </section>
  );
}
