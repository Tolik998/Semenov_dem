'use client';

import { useTranslations } from 'next-intl';
import { MapPin, Phone, Clock, Star, MessageCircle, Send, ExternalLink } from 'lucide-react';
import Reveal from './ui/Reveal';
import { restaurant, whatsappLink } from '@/lib/restaurant';

export default function Contact() {
  const t = useTranslations('contact');

  const rows = [
    { Icon: MapPin, label: t('addressLabel'), value: restaurant.addressFull },
    { Icon: Phone, label: t('phoneLabel'), value: restaurant.phone, href: `tel:${restaurant.phoneRaw}` },
    { Icon: Clock, label: t('hoursLabel'), value: restaurant.hours.label },
    {
      Icon: Star,
      label: t('ratingLabel'),
      value: `${restaurant.rating.value} · ${restaurant.rating.count} · ${restaurant.award}`,
    },
  ];

  return (
    <section id="contact" className="section">
      <div className="container-x">
        <Reveal className="mb-12 text-center">
          <span className="kicker">{t('kicker')}</span>
          <h2 className="heading text-3xl sm:text-5xl">{t('title')}</h2>
          <p className="mx-auto mt-4 max-w-2xl font-light text-cream/60">{t('subtitle')}</p>
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="card-surface flex h-full flex-col p-7 sm:p-9">
              <ul className="space-y-5">
                {rows.map(({ Icon, label, value, href }) => (
                  <li key={label} className="flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-lilac/15 text-lilac">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-widest2 text-cream/40">
                        {label}
                      </p>
                      {href ? (
                        <a href={href} className="font-display text-lg font-medium text-cream hover:text-lilac">
                          {value}
                        </a>
                      ) : (
                        <p className="font-display text-lg font-medium text-cream">{value}</p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary flex-1"
                >
                  <MessageCircle className="h-4 w-4" />
                  {t('whatsappCta')}
                </a>
                <a
                  href={restaurant.links.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost flex-1"
                >
                  <Send className="h-4 w-4" />
                  {t('telegramCta')}
                </a>
              </div>
              <a
                href={restaurant.links.twogis}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-widest2 text-cream/50 transition-colors hover:text-lilac"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                {t('twogisCta')}
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="card-surface relative h-full min-h-[22rem] overflow-hidden">
              {/* TODO: заменить на реальный iframe карты */}
              <iframe
                title={t('mapNote')}
                className="absolute inset-0 h-full w-full"
                style={{ filter: 'invert(0.9) hue-rotate(180deg) saturate(0.7)' }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src={`https://maps.google.com/maps?q=${restaurant.geo.lat},${restaurant.geo.lng}&z=15&output=embed`}
              />
              <div className="pointer-events-none absolute bottom-4 left-4 flex items-center gap-2 rounded-full bg-midnight/90 px-4 py-2 backdrop-blur">
                <MapPin className="h-4 w-4 text-lilac" />
                <span className="text-sm font-semibold text-cream">{restaurant.address}</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
