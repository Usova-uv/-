'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

const faqItems: FAQItem[] = [
  {
    question: 'Я фотограф-новичок. Подойдет ли мне онлайн-курс по мобильной ретуши и обработке?',
    answer: 'Да, я подробно рассказываю и показываю наглядно каждое действие, а также отвечаю в чате курса в тарифе с обратной связью при любых трудностях'
  },
  {
    question: 'Если я снимаю на профессиональную камеру, подойдет ли мне данный курс?',
    answer: 'Да, у меня очень много учеников применяют знания на исходниках, снятых на профессиональную камеру, но все обучение строится вокруг обработки на телефоне'
  },
  {
    question: 'Нужен ли будет компьютер?',
    answer: 'Нет, вся ретушь и цветокоррекция происходит на телефоне'
  },
  {
    question: 'Могу ли я оплатить онлайн-курс из-за границы?',
    answer: 'Да, оплата возможна из любой точки мира'
  },
  {
    question: 'На какой платформе размещены уроки?',
    answer: 'Уроки и все дополнительные материалы размещены в закрытом телеграм-канале, доступ бессрочный'
  },
  {
    question: 'Предусмотрена ли обратная связь?',
    answer: 'Обратная связь предусмотрена в чате курса только на тарифе «Для фотографов и ретушеров». Отвечаю лично я, поэтому вы можете не переживать, что вам что-то будет непонятно или у вас что-то не получится'
  },
  {
    question: 'Смогу ли я после этого курса быть ретушером?',
    answer: 'Да, после данного курса вы сможете предоставлять услуги мобильного ретушера и обрабатывать кадры вашим клиентам'
  },
  {
    question: 'Нужно ли мне будет устанавливать платные приложения на телефон для прохождения обучения?',
    answer: 'Да, основная часть приложений для обработки будут именно платной версии, так как там больше возможностей в работе'
  }
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-white text-black border-t border-gray-200">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-light leading-tight">
            Часто задаваемые вопросы
          </h2>
        </div>

        <div className="space-y-4">
          {faqItems.map((item, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-lg overflow-hidden hover:border-gray-300 transition-colors"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-4 md:py-5 flex items-start justify-between gap-4 hover:bg-gray-50 transition-colors text-left"
              >
                <span className="text-base md:text-lg font-light text-gray-900 leading-relaxed">
                  {item.question}
                </span>
                <ChevronDown
                  className={`w-5 h-5 flex-shrink-0 text-gray-500 transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {openIndex === index && (
                <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
                  <p className="text-base font-light text-gray-700 leading-relaxed">
                    {item.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
