'use client';

import { CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

export function Tariffs() {
  const tariff1Items = [
    'Какие нужны настройки на телефоне для качественных фото/видео',
    'Что такое экспозиция и как она влияет на фотографии',
    'Как перестать делать плоские и блеклые фотографии',
    'Как ретушировать свои фото на телефоне без потери качества',
    'Как убрать прыщики/незаметно проработать фигуру',
    'Как подправить свой макияж и добавить объем укладке',
    'Разбор лучших платных и бесплатных приложений',
    'Как сделать самую трендовую цветокоррекцию фото',
    'Какой лучше выбрать штатив и оборудование',
    'Гайд со списком всех необходимых приложений',
    '5 авторских пресетов для ваших фото'
  ];

  const tariff2Items = [
    'Как сделать аккуратную ретушь без эффекта "фейсапа"',
    'Как работать с более сложной кожей (акне/прыщики)',
    'Как незаметно проработать фигуру и формы',
    'Разбор лучших приложений для естественной ретуши',
    '3 варианта быстрой чистки циклеромы',
    'Нюансы работы со светлой и темной циклеромой',
    'Как изменить цвет фона за 2 клика',
    'Как использовать готовые авторские пресеты',
    'Как создавать свои пресеты и найти авторский стиль',
    'Все фишки и нюансы при работе с Lightroom',
    'Как накладывать текстуры на фото/винтажная обработка',
    'Как создавать дорогую "обработку без обработки"',
    'Подкасты с глубинными пояснениями',
    'Гайды с подборками приложений',
    '17 авторских пресетов для Lightroom',
    'Текстуры/пленки/тексты для журнальной обработки',
    'Разноплановые исходники для отработки',
    'Обратная связь в чате'
  ];

  return (
    <section id="tariffs" className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 text-black border-t border-gray-200">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-light leading-tight mb-4 text-center">
          Программа и тарифы
        </h2>
        <p className="text-center text-gray-600 font-light mb-16">
          Выберите подходящий вам уровень обучения
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Tariff 1 */}
          <div className="bg-white border border-gray-200 p-8">
            <h3 className="text-2xl font-light mb-2">Тариф «ДЛЯ СЕБЯ»</h3>
            <p className="text-3xl font-light mb-8 text-black">2.990 <span className="text-lg">руб.</span></p>
            <p className="text-sm text-gray-500 mb-6 pb-6 border-b border-gray-200">
              * Обратная связь на данном тарифе не предусмотрена
            </p>

            <div className="space-y-3 mb-8">
              {tariff1Items.map((item, idx) => (
                <div key={idx} className="flex gap-3">
                  <CheckCircle2 className="w-5 h-5 flex-shrink-0 text-black mt-0.5" />
                  <span className="text-sm font-light text-gray-700">{item}</span>
                </div>
              ))}
            </div>

            <Link href="https://t.me/irinadaneliya" target="_blank" rel="noopener noreferrer" className="w-full block text-center px-8 py-3 bg-[#8B1A2D] text-white text-sm font-light tracking-widest hover:opacity-90 transition-opacity rounded-full">
              ХОЧУ ЭТОТ ТАРИФ
            </Link>
          </div>

          {/* Tariff 2 */}
          <div className="bg-black text-white border border-black p-8">
            <h3 className="text-2xl font-light mb-2">Тариф «ДЛЯ ФОТОГРАФОВ И РЕТУШЕРОВ»</h3>
            <p className="text-3xl font-light mb-8">6.590 <span className="text-lg">руб.</span></p>
            <p className="text-sm text-gray-400 mb-6 pb-6 border-b border-gray-700">
              Полный доступ со всеми материалами и обратной связью
            </p>

            <div className="space-y-3 mb-8">
              {tariff2Items.map((item, idx) => (
                <div key={idx} className="flex gap-3">
                  <CheckCircle2 className="w-5 h-5 flex-shrink-0 text-white mt-0.5" />
                  <span className="text-sm font-light text-gray-300">{item}</span>
                </div>
              ))}
            </div>

            <Link href="https://t.me/irinadaneliya" target="_blank" rel="noopener noreferrer" className="w-full block text-center px-8 py-3 bg-[#8B1A2D] text-white text-sm font-light tracking-widest hover:opacity-90 transition-opacity rounded-full">
              ХОЧУ ЭТОТ ТАРИФ
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
