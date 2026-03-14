'use client';

export function Format() {
  const formats = [
    {
      number: '01',
      title: 'Закрытый телеграм-канал',
    },
    {
      number: '02',
      title: 'Онлайн-уроки в записи с доступом навсегда',
    },
    {
      number: '03',
      title: 'Гайды с подборками приложений и дополнительной информацией',
    },
    {
      number: '04',
      title: 'Подкасты с глубинными пояснениями на самые наболевшие темы фотографов',
    },
    {
      number: '05',
      title: 'Обратная связь в чате на одном из тарифов',
    },
    {
      number: '06',
      title: 'Доступ к материалам сразу после оплаты',
    }
  ];

  return (
    <section id="format" className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-white text-black border-t border-gray-200">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-light leading-tight mb-16 text-center">
          Формат курса
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {formats.map((format, idx) => (
            <div key={idx} className="flex gap-4">
              <p className="text-3xl font-light text-gray-400 flex-shrink-0">{format.number}</p>
              <p className="text-lg font-light text-gray-700 leading-relaxed">{format.title}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
