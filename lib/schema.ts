import { restaurant } from './restaurant';

/** JSON-LD structured data (schema.org Restaurant) for SEO / rich results. */
export function restaurantJsonLd(baseUrl = 'https://semenov.rest') {
  return {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    name: restaurant.name,
    description:
      'Ресторан-сыроварня в Петропавловске: собственная сыроварня, пекарня и дровяная печь. Авторская кухня, завтраки с бокалом игристого. Рейтинг 4.9, номинант 2GIS Awards 2026.',
    url: baseUrl,
    telephone: restaurant.phone,
    servesCuisine: ['European', 'Author', 'Italian', 'Grill', 'Cheese'],
    priceRange: '₸₸₸',
    image: [
      'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600&q=80',
    ],
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'ул. Советская, 37',
      addressLocality: restaurant.city,
      addressCountry: restaurant.country,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: restaurant.geo.lat,
      longitude: restaurant.geo.lng,
    },
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
        'Sunday',
      ],
      opens: restaurant.hours.open,
      closes: '00:00',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: restaurant.rating.value,
      reviewCount: restaurant.rating.count,
      bestRating: 5,
    },
    award: restaurant.award,
    acceptsReservations: true,
    sameAs: [restaurant.social.instagram, restaurant.links.twogis],
  };
}
