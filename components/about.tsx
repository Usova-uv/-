'use client';

export function About() {
  return (
    <section id="about" className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-white text-black border-t border-gray-200">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-light leading-tight mb-12 text-center">
          Меня зовут Ирина Данелия
        </h2>
        
        <div className="space-y-12">
          <div className="space-y-6 text-gray-700 font-light leading-relaxed text-lg">
            <p>
              Я снимаю на iPhone уже больше трёх лет. Начинала с iPhone 13 — просто брала телефон и шла снимать. Со временем эти кадры начали набирать сотни тысяч просмотров. Потом миллионы. Именно тогда я поняла, что дело точно не в камере.
            </p>
            <p>
              За три года — 750 съёмок и 100 учеников. Каждый из них пришёл с чужими пресетами, а ушёл со своим стилем. Не похожим на мой. Не похожим ни на кого.
            </p>
          </div>

          <div className="border-t border-b border-gray-200 py-8">
            <h3 className="text-2xl md:text-3xl font-light mb-6 leading-tight">
              Этому я и учу
            </h3>
            <div className="space-y-6 text-gray-700 font-light leading-relaxed text-lg">
              <p>
                Помогаю найти ваш собственный стиль. Не копировать, а создавать. Каждый кадр — это ваша история, ваше видение мира, рассказанное именно вашим языком.
              </p>
              <p>
                На этом курсе вы научитесь профессионально обрабатывать фото, создавать уникальный контент и выстраивать свой визуальный язык.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
