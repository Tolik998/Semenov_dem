'use client';

import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Menu as MenuIcon, X, CalendarCheck } from 'lucide-react';
import Logo from './ui/Logo';
import LocaleSwitcher from './ui/LocaleSwitcher';
import { restaurant, WHATSAPP_DEFAULT } from '@/lib/restaurant';

const NAV = ['about', 'signature', 'menu', 'cheese', 'breakfast', 'contact'] as const;

export default function Header() {
  const t = useTranslations('nav');
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-cream/10 bg-midnight/85 backdrop-blur-xl'
          : 'bg-gradient-to-b from-midnight/70 to-transparent'
      }`}
    >
      <div className="container-x flex h-16 items-center justify-between gap-4 sm:h-20">
        <a href="#top" className="shrink-0">
          <Logo />
        </a>

        <nav className="hidden items-center gap-7 xl:flex">
          {NAV.map((id) => (
            <a
              key={id}
              href={`#${id}`}
              className="text-[13px] font-semibold uppercase tracking-wide text-cream/70 transition-colors hover:text-lilac"
            >
              {t(id)}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <span className="hidden items-center gap-1.5 rounded-full border border-gold/40 bg-gold/10 px-3 py-1.5 sm:flex">
            <Star className="h-3.5 w-3.5 fill-gold text-gold" />
            <span className="text-xs font-bold text-cream">{restaurant.rating.value}</span>
          </span>
          <LocaleSwitcher />
          <a
            href={WHATSAPP_DEFAULT}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary hidden !px-4 !py-2.5 lg:inline-flex"
          >
            <CalendarCheck className="h-4 w-4" />
            {t('book')}
          </a>
          <button
            className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/15 bg-cream/5 text-cream xl:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
          >
            {open ? <X className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden border-t border-cream/10 bg-midnight/95 backdrop-blur-xl xl:hidden"
          >
            <div className="container-x flex flex-col gap-1 py-4">
              {(['about', 'signature', 'menu', 'cheese', 'breakfast', 'wine', 'gallery', 'contact'] as const).map(
                (id) => (
                  <a
                    key={id}
                    href={`#${id}`}
                    onClick={() => setOpen(false)}
                    className="rounded-xl px-3 py-3 text-sm font-semibold uppercase tracking-wide text-cream/80 transition-colors hover:bg-cream/5 hover:text-lilac"
                  >
                    {t(id)}
                  </a>
                ),
              )}
              <a
                href={WHATSAPP_DEFAULT}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary mt-2"
                onClick={() => setOpen(false)}
              >
                <CalendarCheck className="h-4 w-4" />
                {t('book')}
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
