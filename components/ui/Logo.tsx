/* TODO: заменить на реальный логотип */
export default function Logo({
  variant = 'light',
}: {
  variant?: 'light' | 'dark';
}) {
  const ring =
    variant === 'light'
      ? 'border-cream/70 text-cream'
      : 'border-midnight/70 text-midnight';
  const word = variant === 'light' ? 'text-cream' : 'text-midnight';
  return (
    <span className="flex select-none items-center gap-3" aria-label="СЕМЁНОВ">
      {/* Midnight medallion with elegant monogram */}
      <span
        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border bg-midnight-800 ${ring}`}
      >
        <span className="font-heading text-lg font-semibold tracking-tight">S</span>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-heading text-lg font-medium uppercase tracking-[0.28em] ${word}`}
        >
          СЕМ<span className="text-lilac">Ё</span>НОВ
        </span>
        <span className="mt-1 text-[9px] uppercase tracking-[0.3em] text-lilac/80">
          Ресторан · Сыроварня
        </span>
      </span>
    </span>
  );
}
