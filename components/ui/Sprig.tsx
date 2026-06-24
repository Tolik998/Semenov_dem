/**
 * Delicate lilac sprig — botanical SVG accent echoing the flowers on the brand
 * logo. Purely decorative, hidden from assistive tech. Use in section corners
 * at low opacity.
 */
export default function Sprig({
  className = '',
  color = 'currentColor',
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 120 160"
      fill="none"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M60 158C58 120 55 96 66 70c8-19 22-31 40-40"
        stroke={color}
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.55"
      />
      <path
        d="M62 120C50 112 40 108 26 110M64 96c-12-8-22-12-38-12M68 74c-8-9-16-14-30-18M72 58c-2-12 0-22 8-34"
        stroke={color}
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.4"
      />
      {/* lilac blossoms */}
      {[
        [26, 110],
        [22, 84],
        [40, 56],
        [80, 24],
        [104, 30],
        [88, 50],
        [60, 70],
      ].map(([cx, cy], i) => (
        <g key={i} opacity="0.7">
          {[0, 72, 144, 216, 288].map((a) => {
            const r = (a * Math.PI) / 180;
            return (
              <circle
                key={a}
                cx={cx + Math.cos(r) * 5}
                cy={cy + Math.sin(r) * 5}
                r="3.2"
                fill={color}
                opacity="0.5"
              />
            );
          })}
          <circle cx={cx} cy={cy} r="2" fill={color} />
        </g>
      ))}
    </svg>
  );
}
