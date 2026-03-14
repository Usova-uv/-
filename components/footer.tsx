'use client';

import Link from 'next/link';

export function Footer() {
  return (
    <footer className="w-full bg-black text-white py-12 px-4 sm:px-6 lg:px-8 border-t border-gray-800">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-xl font-light tracking-widest uppercase mb-4">Ирина</h3>
            <p className="text-sm font-light text-gray-400 leading-relaxed">
              Консультант и создатель контента.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-sm font-light tracking-widest uppercase text-gray-300 mb-6">Навигация</h4>
            <div className="space-y-3 text-sm font-light text-gray-400">
              <p><Link href="#for-who" className="hover:text-white transition-colors">Для кого</Link></p>
              <p><Link href="#format" className="hover:text-white transition-colors">Формат</Link></p>
              <p><Link href="#about" className="hover:text-white transition-colors">Обо мне</Link></p>
              <p><Link href="#tariffs" className="hover:text-white transition-colors">Тарифы</Link></p>
            </div>
          </div>

          {/* Program */}
          <div>
            <h4 className="text-sm font-light tracking-widest uppercase text-gray-300 mb-6">Программа</h4>
            <div className="space-y-3 text-sm font-light text-gray-400">
              <p>Основы цветокоррекции</p>
              <p>Техники ретуши</p>
              <p>Работа с пресетами</p>
              <p>Обработка портретов</p>
            </div>
          </div>

          {/* Info */}
          <div>
            <h4 className="text-sm font-light tracking-widest uppercase text-gray-300 mb-6">Контакты</h4>
            <div className="space-y-3 text-sm font-light text-gray-400">
              <p>biryukova.8888@gmail.com</p>
              <p>+7 (964) 582-53-54</p>
              <p>Москва, Россия</p>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm font-light text-gray-500">
          <p>&copy; 2026 Ирина Данелия. Все права защищены.</p>
        </div>
      </div>
    </footer>
  );
}
