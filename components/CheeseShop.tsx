'use client';

import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { Wheat, MessageCircle } from 'lucide-react';
import Reveal from './ui/Reveal';
import Sprig from './ui/Sprig';
import { cheeseFresh, cheeseAged, IMG, type CheeseItem } from '@/lib/menu';
import { formatPrice } from '@/lib/format';
import { whatsappLink } from '@/lib/restaurant';

function CheeseList({ items }: { items: CheeseItem[] }) {
  const t = useTranslations('cheese');
  const tc = useTranslations('common');
  return (
    <ul>
      {items.map((c) => (
        <li key={c.name} className="price-row">
          <div className="min-w-0">
            <h4 className="font-display text-lg font-medium leading-tight text-cream">
              {c.name}
            </h4>
            <span className="text-[11px] font-light text-cream/40">{c.unit}</span>
          </div>
          <div className="shrink-0 text-right">
            <div className="font-bold text-lilac">
              {formatPrice(c.price)}{' '}
              <span className="text-xs font-medium text-cream/40">{tc('currency')}</span>
            </div>
            {c.plate && (
              <div className="text-[11px] font-medium text-gold">
                {t('perPlateNote')} {formatPrice(c.plate)}
              </div>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}

export default function CheeseShop() {
  const t = useTranslations('cheese');

  return (
    <section id="cheese" className="section overflow-hidden bg-midnight-800/60">
      <Sprig className="pointer-events-none absolute right-0 top-0 hidden h-56 w-40 text-lilac/10 lg:block" />
      <div className="container-x relative">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          {/* Feature image */}
          <Reveal>
            <div className="relative">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-cream/10 shadow-soft">
                <Image
                  src={IMG.cheeseBoard}
                  alt="Сырная тарелка СЕМЁНОВ"
                  fill
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-midnight/60 to-transparent" />
              </div>
              <div className="absolute -bottom-5 left-5 right-5 rounded-2xl border border-gold/30 bg-midnight/90 p-4 backdrop-blur sm:left-8 sm:right-8">
                <a
                  href={whatsappLink('Здравствуйте! Хочу заказать сырную тарелку.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold w-full"
                >
                  <MessageCircle className="h-4 w-4" />
                  {t('cta')}
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <span className="kicker">
              <Wheat className="h-3.5 w-3.5" />
              {t('kicker')}
            </span>
            <h2 className="heading text-3xl sm:text-5xl">{t('title')}</h2>
            <p className="mt-4 max-w-xl font-light leading-relaxed text-cream/60">
              {t('subtitle')}
            </p>

            <div className="mt-8 grid gap-8 sm:grid-cols-2">
              <div>
                <h3 className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-widest2 text-lilac">
                  <span className="h-2 w-2 rounded-full bg-lilac" />
                  {t('fresh')}
                </h3>
                <CheeseList items={cheeseFresh} />
              </div>
              <div>
                <h3 className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-widest2 text-gold">
                  <span className="h-2 w-2 rounded-full bg-gold" />
                  {t('aged')}
                </h3>
                <CheeseList items={cheeseAged} />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
