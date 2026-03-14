'use client';

import Link from 'next/link';
import { Instagram, Mail, Phone } from 'lucide-react';

export function Contacts() {
  const socialLinks = [
    { icon: Instagram, label: 'Instagram', href: 'https://instagram.com', color: 'hover:text-pink-600' },
  ];

  return (
    <section id="contacts" className="w-full py-20 px-4 sm:px-6 lg:px-8 bg-white text-black border-t border-gray-200">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-light leading-tight mb-4">
            Ирина
          </h2>
          <p className="text-lg font-light text-gray-600 mb-2">
            Консультант и создатель контента.
          </p>
          <p className="text-lg font-light text-gray-600">
            По любым возникшим вопросам, включая оплату из-за рубежа, вы можете написать мне в Телеграм
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
          {/* Contact Info */}
          <div className="space-y-8">
            {/* Telegram */}
            <div>
              <p className="text-sm font-light text-gray-500 tracking-widest uppercase mb-3">Телеграм</p>
              <Link
                href="https://t.me/irinadaneliya"
                target="_blank"
                rel="noopener noreferrer"
                className="text-lg font-light hover:opacity-60 transition-opacity"
              >
                @irinadaneliya
              </Link>
            </div>

            {/* Phone */}
            <div>
              <p className="text-sm font-light text-gray-500 tracking-widest uppercase mb-3">Телефон</p>
              <Link
                href="tel:+79645825354"
                className="text-lg font-light hover:opacity-60 transition-opacity flex items-center gap-3"
              >
                <Phone className="w-5 h-5" />
                +7 (964) 582-53-54
              </Link>
            </div>

            {/* Email */}
            <div>
              <p className="text-sm font-light text-gray-500 tracking-widest uppercase mb-3">Email</p>
              <Link
                href="mailto:biryukova.8888@gmail.com"
                className="text-lg font-light hover:opacity-60 transition-opacity flex items-center gap-3"
              >
                <Mail className="w-5 h-5" />
                biryukova.8888@gmail.com
              </Link>
            </div>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="text-sm font-light text-gray-500 tracking-widest uppercase mb-6">
              Мои соцсети
            </h3>
            <div className="flex gap-8">
              {socialLinks.map(({ icon: Icon, label, href }) => (
                <Link
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-black hover:opacity-60 transition-opacity"
                  aria-label={label}
                  title={label}
                >
                  <Icon className="w-6 h-6" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
