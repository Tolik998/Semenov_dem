/**
 * Central configuration for the "СЕМЁНОВ" restaurant & cheese dairy.
 * Single source of truth for contacts, social links, geo, hours, rating, awards.
 */

export const restaurant = {
  name: 'СЕМЁНОВ',
  nameLatin: 'SEMÉNOV',
  kind: 'Ресторан-сыроварня',
  city: 'Петропавловск',
  country: 'KZ',
  address: 'ул. Советская, 37, Петропавловск',
  addressFull: 'ул. Советская, 37, Петропавловск, Казахстан',

  phone: '+7 705 890 00 00',
  phoneRaw: '77058900000',

  hours: {
    open: '10:00',
    close: '24:00',
    label: 'Ежедневно 10:00–24:00',
  },

  breakfastHours: '10:00–14:00',

  rating: {
    value: 4.9,
    count: 1323,
    source: '2GIS',
  },

  award: '2GIS Awards 2026',

  // Petropavlovsk centre, near ул. Советская — placeholder for the map embed.
  geo: {
    lat: 54.8731,
    lng: 69.1497,
  },

  social: {
    instagram: 'https://www.instagram.com/semenov.rest',
    instagramHandle: '@semenov.rest',
  },

  links: {
    whatsapp:
      'https://api.whatsapp.com/send/?phone=77058900000&text=Здравствуйте!%20Хочу%20забронировать%20столик.',
    telegram: 'https://t.me/+77058900000',
    twogis: 'https://2gis.kz/petropavlovsk/firm/70000001059958589',
  },
} as const;

/** WhatsApp deep link with an optional pre-filled message. */
export function whatsappLink(message?: string): string {
  const text = message ?? 'Здравствуйте! Хочу забронировать столик.';
  return `https://api.whatsapp.com/send/?phone=${restaurant.phoneRaw}&text=${encodeURIComponent(
    text,
  )}`;
}

export const WHATSAPP_DEFAULT = whatsappLink();
