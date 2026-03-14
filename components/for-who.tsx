'use client';

export function ForWho() {
  const categories = [
    {
      number: '01',
      title: 'Для блогеров/экспертов',
      description: 'которые ведут свои блоги и хотят иметь красивый контент и эстетичную ленту'
    },
    {
      number: '02',
      title: 'Для фотографов',
      description: 'начинающих/действующих, которые сидят часами над обработкой, не могут найти свой стиль и клиентов'
    },
    {
      number: '03',
      title: 'Для экспертов из бьюти индустрии',
      description: 'которые хотят, чтобы их портфолио выделялось среди конкурентов'
    },
    {
      number: '04',
      title: 'Для себя',
      description: 'если вам хочется научиться самому себя фотографировать и уметь красиво обрабатывать кадры'
    }
  ];

  return (
    <section id="for-who" className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 text-black border-t border-gray-200">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-light leading-tight mb-16 text-center">
          Для кого этот курс
        </h2>

        <div className="space-y-8">
          {categories.map((cat, idx) => (
            <div key={idx} className="bg-white p-8 border border-gray-200 hover:border-black transition-colors">
              <div className="flex gap-6">
                <p className="text-4xl font-light text-gray-400">{cat.number}</p>
                <div>
                  <h3 className="text-xl font-light mb-2">{cat.title}</h3>
                  <p className="text-gray-600 font-light">{cat.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
