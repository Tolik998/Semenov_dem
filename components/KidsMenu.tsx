'use client';

import { useTranslations } from 'next-intl';
import { Baby } from 'lucide-react';
import Reveal from './ui/Reveal';
import { kidsGroups, type MenuItem } from '@/lib/menu';
import { formatPrice } from '@/lib/format';

function KidRow({ item }: { item: MenuItem }) {
  const tc = useTranslations('common');
  return (
    <li className="flex items-baseline justify-between gap-3 border-b border-cream/8 py-2">
      <span className="font-display text-base font-medium text-cream">
        {item.name}
        {item.note && (
          <span className="ml-2 text-[10px] uppercase tracking-wide text-cream/35">
            {item.note}
          </span>
        )}
      </span>
      <span className="shrink-0 text-sm font-bold text-lilac">
        {formatPrice(item.price)} <span className="text-[10px] text-cream/40">{tc('currency')}</span>
      </span>
    </li>
  );
}

export default function KidsMenu() {
  const t = useTranslations('kids');

  return (
    <section id="kids" className="section bg-midnight-800/60">
      <div className="container-x">
        <Reveal className="mb-12 text-center">
          <span className="kicker justify-center">
            <Baby className="h-3.5 w-3.5" />
            {t('kicker')}
          </span>
          <h2 className="heading text-3xl sm:text-5xl">{t('title')}</h2>
          <p className="mx-auto mt-4 max-w-2xl font-light text-cream/60">{t('subtitle')}</p>
        </Reveal>

        <div className="grid gap-5 lg:grid-cols-3">
          {kidsGroups.map((group, i) => (
            <Reveal key={group.titleKey} delay={i * 0.08}>
              <div className="card-surface h-full p-6">
                <h3 className="mb-3 font-heading text-base font-medium uppercase tracking-wide text-lilac">
                  {t(`groups.${group.titleKey}`)}
                </h3>
                <ul>
                  {group.items.map((item) => (
                    <KidRow key={item.name} item={item} />
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
