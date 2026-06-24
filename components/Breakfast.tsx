'use client';

import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { Wine, Clock, MessageCircle } from 'lucide-react';
import Reveal from './ui/Reveal';
import {
  breakfastSignature,
  breakfastGroups,
  type MenuItem,
} from '@/lib/menu';
import { formatPrice } from '@/lib/format';
import { whatsappLink } from '@/lib/restaurant';

function BreakfastRow({ item }: { item: MenuItem }) {
  return (
    <li className="flex items-baseline justify-between gap-4 border-b border-midnight/10 py-2.5">
      <div className="min-w-0">
        <span className="font-display text-base font-medium text-midnight-800">
          {item.name}
        </span>
        {item.desc && (
          <span className="block text-[11px] font-light text-midnight/50">{item.desc}</span>
        )}
      </div>
      <span className="shrink-0 text-sm font-bold text-lilac-deep">
        {item.note ?? formatPrice(item.price)}
        {!item.note && ' тг'}
      </span>
    </li>
  );
}

export default function Breakfast() {
  const t = useTranslations('breakfast');
  const tc = useTranslations('common');

  return (
    <section id="breakfast" className="section section-light overflow-hidden">
      <div className="container-x">
        <Reveal className="mb-10 text-center">
          <span className="kicker justify-center">
            <Clock className="h-3.5 w-3.5" />
            {t('kicker')}
          </span>
          <h2 className="heading text-3xl sm:text-5xl">{t('title')}</h2>
          <p className="mx-auto mt-4 max-w-2xl font-light text-midnight/60">
            {t('subtitle')}
          </p>
        </Reveal>

        {/* Sparkling gift banner — the marketing hook */}
        <Reveal>
          <div className="mx-auto mb-12 flex max-w-3xl items-center justify-center gap-3 rounded-full border border-lilac-deep/30 bg-gradient-to-r from-lilac/15 via-lilac-light/25 to-lilac/15 px-6 py-4 text-center">
            <Wine className="h-6 w-6 shrink-0 text-lilac-deep" />
            <p className="font-display text-lg font-semibold text-lilac-deep sm:text-xl">
              {t('gift')}
            </p>
          </div>
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:items-start">
          {/* Signature breakfast feature */}
          <Reveal>
            <article className="group relative overflow-hidden rounded-3xl shadow-soft">
              <div className="relative aspect-[4/3]">
                <Image
                  src={breakfastSignature.image!}
                  alt={breakfastSignature.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-midnight via-midnight/20 to-transparent" />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                <span className="badge-premium mb-3">{t('signatureBadge')}</span>
                <h3 className="font-heading text-2xl font-medium uppercase tracking-wide text-cream">
                  {breakfastSignature.name}
                </h3>
                <p className="mt-2 max-w-md text-sm font-light text-cream/75">
                  {breakfastSignature.desc}
                </p>
                <p className="mt-3 text-xl font-bold text-lilac-light">
                  {formatPrice(breakfastSignature.price)} {tc('currency')}
                </p>
              </div>
            </article>
            <a
              href={whatsappLink('Здравствуйте! Хочу забронировать столик на завтрак.')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary mt-5 w-full !bg-lilac-deep !text-cream hover:!bg-lilac"
            >
              <MessageCircle className="h-4 w-4" />
              {t('cta')}
            </a>
          </Reveal>

          {/* Breakfast groups */}
          <Reveal delay={0.1}>
            <div className="space-y-7">
              {breakfastGroups.map((group) => (
                <div key={group.titleKey}>
                  <h3 className="mb-1 font-heading text-lg font-medium uppercase tracking-wide text-midnight-800">
                    {t(`groups.${group.titleKey}`)}
                  </h3>
                  <ul>
                    {group.items.map((item) => (
                      <BreakfastRow key={item.name} item={item} />
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
