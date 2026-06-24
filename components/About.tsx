'use client';

import { useTranslations } from 'next-intl';
import { Milk, Flame, Wine, ChefHat } from 'lucide-react';
import Reveal from './ui/Reveal';
import Sprig from './ui/Sprig';

const CARDS: { key: string; Icon: typeof Milk; accent?: boolean }[] = [
  { key: 'dairy', Icon: Milk },
  { key: 'oven', Icon: Flame },
  { key: 'breakfast', Icon: Wine, accent: true },
  { key: 'author', Icon: ChefHat },
];

export default function About() {
  const t = useTranslations('about');

  return (
    <section id="about" className="section bg-grain">
      <Sprig className="pointer-events-none absolute left-0 top-10 hidden h-48 w-32 -scale-x-100 text-lilac/10 lg:block" />
      <div className="container-x">
        <Reveal className="mb-14 text-center">
          <span className="kicker">{t('kicker')}</span>
          <h2 className="heading text-3xl sm:text-5xl">{t('title')}</h2>
          <p className="mx-auto mt-4 max-w-2xl font-light text-cream/60">{t('subtitle')}</p>
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CARDS.map(({ key, Icon, accent }, i) => (
            <Reveal key={key} delay={i * 0.08}>
              <div
                className={`card-surface group h-full p-7 transition-all duration-300 hover:-translate-y-1.5 ${
                  accent
                    ? 'border-gold/30 bg-gradient-to-b from-gold/10 to-midnight-800/70 hover:shadow-glowGold'
                    : 'hover:border-lilac/40 hover:shadow-glowLilac'
                }`}
              >
                <div
                  className={`mb-6 flex h-14 w-14 items-center justify-center rounded-full transition-transform duration-300 group-hover:scale-110 ${
                    accent ? 'bg-gold/15 text-gold' : 'bg-lilac/15 text-lilac'
                  }`}
                >
                  <Icon className="h-7 w-7" strokeWidth={1.5} />
                </div>
                <h3 className="font-heading text-lg font-medium uppercase tracking-wide text-cream">
                  {t(`cards.${key}.title`)}
                </h3>
                <p className="mt-3 text-sm font-light leading-relaxed text-cream/55">
                  {t(`cards.${key}.text`)}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
