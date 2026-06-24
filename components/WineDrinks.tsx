'use client';

import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { Wine, Crown, Beer, ArrowRight } from 'lucide-react';
import Reveal from './ui/Reveal';
import {
  wineByGlass,
  drinkGroups,
  premiumSpirits,
  beerCider,
  IMG,
  type MenuItem,
} from '@/lib/menu';
import { formatPrice } from '@/lib/format';
import { restaurant } from '@/lib/restaurant';

function MiniRow({ item }: { item: MenuItem }) {
  const tc = useTranslations('common');
  return (
    <li className="flex items-baseline justify-between gap-3 border-b border-cream/8 py-2">
      <div className="min-w-0">
        <span className="font-display text-base font-medium text-cream">{item.name}</span>
        {item.note && (
          <span className="ml-2 text-[10px] uppercase tracking-wide text-cream/35">
            {item.note}
          </span>
        )}
      </div>
      <span className="shrink-0 text-sm font-bold text-lilac">
        {formatPrice(item.price)} <span className="text-[10px] text-cream/40">{tc('currency')}</span>
      </span>
    </li>
  );
}

export default function WineDrinks() {
  const t = useTranslations('wine');
  const tc = useTranslations('common');

  return (
    <section id="wine" className="section overflow-hidden">
      <div className="pointer-events-none absolute -left-24 top-1/3 h-80 w-80 rounded-full bg-lilac/10 blur-[120px]" />
      <div className="container-x relative">
        <Reveal className="mb-12 text-center">
          <span className="kicker justify-center">
            <Wine className="h-3.5 w-3.5" />
            {t('kicker')}
          </span>
          <h2 className="heading text-3xl sm:text-5xl">{t('title')}</h2>
          <p className="mx-auto mt-4 max-w-2xl font-light text-cream/60">{t('subtitle')}</p>
        </Reveal>

        {/* Wine by the glass */}
        <div className="grid gap-5 sm:grid-cols-3">
          {wineByGlass.map((group, i) => (
            <Reveal key={group.titleKey} delay={i * 0.08}>
              <div className="card-surface h-full p-6">
                <h3 className="mb-3 font-heading text-base font-medium uppercase tracking-wide text-lilac">
                  {t(`groups.${group.titleKey}`)}
                </h3>
                <ul>
                  {group.items.map((item) => (
                    <MiniRow key={item.name + item.note} item={item} />
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Coffee / tea / cold / cocktails */}
        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {drinkGroups.map((group, i) => (
            <Reveal key={group.titleKey} delay={i * 0.06}>
              <div className="card-surface h-full p-6">
                <h3 className="mb-3 font-heading text-base font-medium uppercase tracking-wide text-cream">
                  {t(`groups.${group.titleKey}`)}
                </h3>
                <ul>
                  {group.items.map((item) => (
                    <MiniRow key={item.name} item={item} />
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Premium collection + beer */}
        <div className="mt-5 grid gap-5 lg:grid-cols-[1.3fr_1fr]">
          <Reveal>
            <div className="relative h-full overflow-hidden rounded-3xl border border-gold/30 p-7 sm:p-9">
              <Image
                src={IMG.wine}
                alt=""
                fill
                sizes="60vw"
                className="object-cover opacity-25"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-midnight via-midnight/85 to-midnight/40" />
              <div className="relative">
                <span className="badge-premium mb-3">
                  <Crown className="h-3 w-3" />
                  {t('premiumTitle')}
                </span>
                <p className="mb-5 max-w-md text-sm font-light text-cream/65">
                  {t('premiumSubtitle')}
                </p>
                <ul className="grid gap-x-8 sm:grid-cols-2">
                  {premiumSpirits.map((item) => (
                    <li
                      key={item.name}
                      className="flex items-baseline justify-between gap-3 border-b border-gold/15 py-2.5"
                    >
                      <div>
                        <span className="font-display text-base font-medium text-gradient-gold">
                          {item.name}
                        </span>
                        {item.desc && (
                          <span className="ml-2 text-[10px] uppercase tracking-wide text-cream/35">
                            {item.desc}
                          </span>
                        )}
                      </div>
                      <span className="shrink-0 text-sm font-bold text-gold">
                        {formatPrice(item.price)} {tc('currency')}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="card-surface h-full p-6">
              <h3 className="mb-3 flex items-center gap-2 font-heading text-base font-medium uppercase tracking-wide text-cream">
                <Beer className="h-4 w-4 text-lilac" />
                {t('beerTitle')}
              </h3>
              <ul>
                {beerCider.map((item) => (
                  <MiniRow key={item.name} item={item} />
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        {/* Full wine card teaser */}
        <Reveal>
          <a
            href={restaurant.links.twogis}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-5 flex flex-col items-start justify-between gap-4 rounded-3xl border border-lilac/30 bg-gradient-to-r from-lilac/10 to-transparent p-7 transition-colors hover:border-lilac/60 sm:flex-row sm:items-center sm:p-9"
          >
            <div>
              <h3 className="font-heading text-xl font-medium uppercase tracking-wide text-cream sm:text-2xl">
                {t('fullCardTitle')}
              </h3>
              <p className="mt-2 max-w-xl text-sm font-light text-cream/60">
                {t('fullCardText')}
              </p>
            </div>
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-lilac text-midnight transition-transform group-hover:translate-x-1">
              <ArrowRight className="h-5 w-5" />
            </span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
