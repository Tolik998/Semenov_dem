/**
 * Full menu data for the "СЕМЁНОВ" restaurant-dairy.
 *
 * Dish names/compositions stay in their canonical Russian form (standard for
 * restaurant menus in Kazakhstan); all surrounding UI is fully bilingual via
 * next-intl messages. Prices live here only so the two locales never drift.
 */

export interface MenuItem {
  name: string;
  price: number;
  /** Secondary label: weight, "на тарелку 1500", "300г", price range, etc. */
  note?: string;
  premium?: boolean;
  image?: string;
  desc?: string;
}

export interface MenuCategory {
  id: string;
  /** i18n key under `menu.categories.*` */
  labelKey: string;
  image: string;
  items: MenuItem[];
}

// Curated Unsplash food / restaurant photography (validated after build).
export const IMG = {
  hero: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=80',
  appetizers:
    'https://images.unsplash.com/photo-1505253758473-96b7015fcd40?w=1200&q=80',
  salads:
    'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=1200&q=80',
  soups:
    'https://images.unsplash.com/photo-1547592180-85f173990554?w=1200&q=80',
  pasta:
    'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=1200&q=80',
  hot: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=1200&q=80',
  fire: 'https://images.unsplash.com/photo-1546964124-0cce460f38ef?w=1200&q=80',
  ribeye:
    'https://images.unsplash.com/photo-1600891964092-4316c288032e?w=1200&q=80',
  lamb: 'https://images.unsplash.com/photo-1432139555190-58524dae6a55?w=1200&q=80',
  dorado:
    'https://images.unsplash.com/photo-1535140728325-a4d3707eee61?w=1200&q=80',
  company:
    'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=1200&q=80',
  pizza:
    'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=1200&q=80',
  bread:
    'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=1200&q=80',
  rolls:
    'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=1200&q=80',
  desserts:
    'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=1200&q=80',
  cheeseFresh:
    'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=1200&q=80',
  cheeseAged:
    'https://images.unsplash.com/photo-1452195100486-9cc805987862?w=1200&q=80',
  cheeseBoard:
    'https://images.unsplash.com/photo-1631379578550-7038263db699?w=1400&q=80',
  breakfast:
    'https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?w=1400&q=80',
  breakfastSignature:
    'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=1200&q=80',
  sparkling:
    'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=1200&q=80',
  wine: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=1400&q=80',
  cocktails:
    'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=1200&q=80',
  kids: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=1200&q=80',
  grandCheburek:
    'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=1200&q=80',
  interior:
    'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1400&q=80',
  cheeseDairy:
    'https://images.unsplash.com/photo-1559561853-08451507cbe7?w=1400&q=80',
} as const;

// ─────────────────────────── MAIN MENU ───────────────────────────

export const mainMenu: MenuCategory[] = [
  {
    id: 'appetizers',
    labelKey: 'appetizers',
    image: IMG.appetizers,
    items: [
      { name: 'Малосольные огурчики', price: 1700 },
      { name: 'Копченый чечил', price: 1500, note: '100 г' },
      { name: 'Домашнее лечо', price: 2500 },
      { name: 'Запеченный бри с вялеными томатами', price: 3900 },
      { name: 'Запеченный халуми с ягодой, травами и базиликом', price: 4200 },
      { name: 'Грузди в сметане или с ароматным маслом', price: 4500, note: '100 г' },
      { name: 'Испанские оливки', price: 4500 },
      { name: 'Тартар из лосося с мятым авокадо', price: 4500 },
      { name: 'Картофельные чипсы и томатная сальса', price: 4900 },
      { name: 'Буррата с вялеными томатами и жареным базиликом', price: 5000 },
      { name: 'Свежая зелень, овощи, сыр', price: 5000 },
      { name: 'Холодец из мраморной говядины с горчицей и тартином', price: 5000 },
      { name: 'Хумус с баклажанами и лепешкой из дровяной печи', price: 5200 },
      { name: 'Фритто мисто из креветок, кальмаров, цукини', price: 5300, desc: 'в безглютеновом кляре' },
      { name: 'Креветки к пиву', price: 5500 },
      { name: 'Фреш ролл', price: 5500, desc: 'авокадо, норвежский лосось, шпинат, огурец' },
      { name: 'Бараньи семечки и шичими тогараши', price: 5500, note: '5500 / 5900' },
      { name: 'Тартар из мраморной телятины на бриоши с трюфельным айоли', price: 5600 },
      { name: 'Сыр к вину', price: 7500, desc: '4 вида, вяленые томаты, испанские оливки' },
      { name: 'Креветки ПОПКОРН', price: 8500 },
    ],
  },
  {
    id: 'salads',
    labelKey: 'salads',
    image: IMG.salads,
    items: [
      { name: 'Салат с пшеницей', price: 3400 },
      { name: 'Авторский зелёный', price: 3500 },
      { name: 'Домашний салат из овощей с яйцом', price: 3600 },
      { name: 'Салат со свеклой и куриной печенью', price: 3700 },
      { name: 'Цыпленок гриль с кускусом, томатами кумато и лаймом', price: 4500 },
      { name: 'Кобб салат с креветками', price: 5100 },
      { name: 'Салат с креветками и манго', price: 5300 },
      { name: 'Шуба с норвежским лососем', price: 5500 },
      { name: 'Теплый салат из печеных овощей, мясо, шисо соус', price: 5500 },
      { name: 'Не Греческий', price: 5500 },
      { name: 'Буррата с томатами', price: 5700 },
      { name: 'Авторский Цезарь с Грана Падано', price: 5900, desc: 'креветки / курица' },
      { name: 'Стейк салат с мраморной говядиной, авокадо, трюфельным айоли', price: 7100 },
    ],
  },
  {
    id: 'soups',
    labelKey: 'soups',
    image: IMG.soups,
    items: [
      { name: 'Похлебка из форели и свежей зелени', price: 3800 },
      { name: 'Зелёные щи с мясом бычка', price: 3900 },
      { name: 'Домашняя куриная лапша с картофелем', price: 4000 },
      { name: 'Классическая окрошка на тане', price: 4500, desc: 'мортаделла / мясо бычка' },
      { name: 'Домашний борщ с мясом ребра', price: 4700 },
    ],
  },
  {
    id: 'pasta',
    labelKey: 'pasta',
    image: IMG.pasta,
    items: [
      { name: 'Паккери в томатном соусе', price: 3000 },
      { name: 'Паккери Cacio e pepe', price: 4100 },
      { name: 'Спагетти с лососем, оливками и перцем Рамиро', price: 4800 },
      { name: 'Спагетти Болоньезе', price: 4900 },
      { name: 'Фетучини с цыпленком корнишон', price: 5200 },
      { name: 'Фетучини с запеченным лососем и соусом кимчи', price: 5300 },
      { name: 'Карбонара с говяжьим беконом', price: 5500 },
      { name: 'Фетучини, лосось и икра сига', price: 5500 },
      { name: 'Фетучини со стейком пиканья', price: 5500 },
      { name: 'Спагетти с креветками, оливками и перцем Рамиро', price: 5500 },
      { name: 'Лазанья', price: 6000 },
    ],
  },
  {
    id: 'hot',
    labelKey: 'hot',
    image: IMG.hot,
    items: [
      { name: 'Вареники с луком', price: 3500 },
      { name: 'Чебуреки с брынзой и зеленью', price: 3600 },
      { name: 'Китайские чебуреки с уткой', price: 3700 },
      { name: 'Пельмени с бульоном и зеленью', price: 3900 },
      { name: 'Котлеты из мраморной говядины с паккери и пармезаном', price: 3900 },
      { name: 'Рыбные котлеты с диким рисом', price: 4100 },
      { name: 'Грудка цыплёнка с грибами', price: 4500 },
      { name: 'Сочная куриная грудка с овощами из печи', price: 4800 },
      { name: 'Гранд чебурек «СЕМЕНОВ»', price: 5300, image: IMG.grandCheburek },
      { name: 'Голубцы, запеченные в печи', price: 5300 },
      { name: 'Шницель из индейки с шалфеем и травами', price: 5500 },
      { name: 'Котлета Пожарского с картофельным пюре', price: 5600 },
      { name: 'Дорадо, печенная в конверте с пикантными овощами', price: 7200 },
      { name: 'Лосось с овощами на гриле', price: 7500 },
    ],
  },
  {
    id: 'fire',
    labelKey: 'fire',
    image: IMG.fire,
    items: [
      { name: 'Говядина на огне с курдюком', price: 5800 },
      { name: 'Тушенка с жареной картошкой', price: 6000 },
      { name: 'Большая котлета из мраморной говядины с пюре и чипсами', price: 6800 },
      { name: 'Свинина из печи с картофелем фри и сырным соусом', price: 7500 },
      { name: 'Люля-кебаб из баранины', price: 7800 },
      { name: 'Язык на гриле с трюфельным пюре и печеными перцами', price: 7900 },
      { name: 'Стейк Пиканья под соусом хойсин с рисовыми токпоками', price: 7900 },
      { name: 'Баранина на огне с курдюком', price: 10500 },
      { name: 'Целая Дорадо на огне', price: 12000, premium: true, image: IMG.dorado },
      { name: 'Каре ягненка с луком-порей, картофелем и шпинатом', price: 15000, premium: true, image: IMG.lamb },
      { name: 'Стейк Рибай прайм', price: 26000, premium: true, note: '300 г', image: IMG.ribeye },
    ],
  },
  {
    id: 'company',
    labelKey: 'company',
    image: IMG.company,
    items: [
      { name: 'Пол утки из печи с картофелем, пита, соус хойсин', price: 14000 },
      { name: 'Шея барана с овощами, пита, соус сальса', price: 15000 },
      { name: 'Нога барана, запечённая в печи', price: 18000, note: 'за 1 кг' },
    ],
  },
  {
    id: 'pizza',
    labelKey: 'pizza',
    image: IMG.pizza,
    items: [
      { name: 'Фокаччино с цыпленком', price: 4000 },
      { name: 'Маргарита', price: 4400 },
      { name: 'Фокаччино с мортаделлой', price: 4700 },
      { name: 'Груша Дорблю', price: 5000 },
      { name: 'С бурратой и кукурузой', price: 5000 },
      { name: 'Салями', price: 5100 },
      { name: 'Грибная с курицей', price: 5200 },
      { name: 'С ветчиной и трюфельным маслом', price: 5400 },
      { name: 'Пепперони', price: 5500 },
      { name: '4 сыра', price: 5500 },
      { name: 'Сальмоне', price: 5500 },
      { name: 'С артишоками', price: 5500 },
      { name: 'Семенов', price: 5700 },
      { name: 'Кальцоне', price: 6000 },
      { name: 'С лососем и шпинатом', price: 6500 },
      { name: 'С курицей, рваной говядиной и песто', price: 6600 },
      { name: 'Морская с морепродуктами', price: 6600 },
    ],
  },
  {
    id: 'bread',
    labelKey: 'bread',
    image: IMG.bread,
    items: [
      { name: 'Гриссини', price: 900 },
      { name: 'Бородинский', price: 1400 },
      { name: 'Чиабатта', price: 1800 },
      { name: 'Домашний хлеб с цитрусовым маслом и четверговой солью', price: 2000 },
      { name: 'Фокачча из печи с бурратой / моцареллой / песто', price: 3000 },
    ],
  },
  {
    id: 'rolls',
    labelKey: 'rolls',
    image: IMG.rolls,
    items: [
      { name: 'Ролл креветка / клубника', price: 5200 },
      { name: 'Калифорния / огурец / шичими тогараши', price: 5400 },
      { name: 'Ролл с тартаром из форели', price: 6500 },
      { name: 'Канада / лосось / семена кунжута', price: 6800 },
      { name: 'Филадельфия / авокадо / красная икра', price: 6900 },
    ],
  },
  {
    id: 'desserts',
    labelKey: 'desserts',
    image: IMG.desserts,
    items: [
      { name: 'Ягодный сорбет', price: 1200 },
      { name: 'Круассан миндальный', price: 2100 },
      { name: 'Медовик', price: 2300, note: '100 г' },
      { name: 'Орешки с домашней сгущенкой', price: 2500 },
      { name: 'Моти ягодная', price: 2800, desc: 'манго / клубника / чёрная смородина' },
      { name: 'Финики в шоколаде', price: 3000 },
      { name: 'Чурросы с карамелью', price: 3000 },
      { name: 'Молочная девочка', price: 3200 },
      { name: 'Сырники из творога с тартаром из клубники и сметаной', price: 3200 },
      { name: 'Торт чёрный трюфель', price: 3300 },
      { name: 'Фондан с клубникой и пломбиром', price: 3500 },
      { name: 'Десерт Семёнов', price: 3700 },
      { name: 'Павлова с ягодами', price: 3700 },
      { name: 'Пицца Дольче', price: 5500, desc: 'нутелла, свежие ягоды' },
    ],
  },
];

// ─────────────────────────── CHEESE SHOP ───────────────────────────

export interface CheeseItem {
  name: string;
  price: number;
  unit: string; // "за 100 г" / "1 шт"
  plate?: number; // "на тарелку"
}

export const cheeseFresh: CheeseItem[] = [
  { name: 'Моцарелла', price: 1000, unit: '100 г', plate: 1500 },
  { name: 'Чечил', price: 1100, unit: '100 г', plate: 1500 },
  { name: 'Страчателла', price: 1200, unit: '100 г' },
  { name: 'Халуми', price: 1200, unit: '100 г' },
  { name: 'Бри', price: 1200, unit: '100 г' },
  { name: 'Буррата', price: 3100, unit: '1 шт' },
  { name: 'Рикотта', price: 3100, unit: '1 шт' },
];

export const cheeseAged: CheeseItem[] = [
  { name: 'Гауда', price: 1100, unit: '100 г' },
  { name: 'Качотта классическая / с пажитником', price: 1200, unit: '100 г', plate: 1500 },
  { name: 'Скаморца', price: 1200, unit: '100 г', plate: 1500 },
  { name: 'Азиаго', price: 1200, unit: '100 г' },
  { name: 'Багосс / с шафраном / трюфелем', price: 1200, unit: '100 г', plate: 1500 },
  { name: 'Горгонзола', price: 1300, unit: '100 г', plate: 1500 },
  { name: 'Скаморца копченая', price: 1800, unit: 'на тарелку' },
  { name: 'Белпер Кнолле', price: 2000, unit: '1 шт' },
  { name: 'Пармезан с трюфелем', price: 2700, unit: '100 г' },
];

// ─────────────────────────── BREAKFAST ───────────────────────────

export const breakfastSignature: MenuItem = {
  name: 'СЕМЁНОВ ЗАВТРАК',
  price: 6600,
  desc: 'Яйца на выбор, моцарелла, вешенки, индейка, огурец, блинчики, сметана, яблочное варенье',
  image: IMG.breakfastSignature,
  premium: true,
};

export const breakfastGroups: { titleKey: string; items: MenuItem[] }[] = [
  {
    titleKey: 'fromOven',
    items: [
      { name: 'Форель посола, яйцо пашот, бри', price: 3200 },
      { name: 'Глазунья со шпинатом, мортаделлой и авокадо', price: 3400 },
      { name: 'С авокадо, лососем и мортаделлой', price: 3500 },
    ],
  },
  {
    titleKey: 'author',
    items: [
      { name: 'Скрэмбл / глазунья', price: 2500, note: '2500 / 3700', desc: 'мортаделла / форель' },
      { name: 'Блины с мясом и брусничным джемом', price: 3200 },
      { name: 'Омлет с ветчиной и Grana Padano', price: 3200 },
      { name: 'Скрэмбл с креветками и грибами', price: 3300 },
      { name: 'Йогуртовая пита с лососем', price: 3300 },
      { name: 'Аво тост', price: 3500 },
      { name: 'Шакшука из печи с овощами', price: 3500 },
      { name: 'Завтрак по-азиатски', price: 3600, desc: 'суши-рис, курица по-сычуаньски' },
      { name: 'Домашний омлет с томатами и сулугуни', price: 3600 },
      { name: 'Зелёный омлет', price: 3700 },
      { name: 'Омлет, краб, икра тобико', price: 3800 },
      { name: 'Куриная колбаска с питой и глазуньей', price: 3800 },
      { name: 'Омлет с угрём и имбирным соусом', price: 3900 },
      { name: 'Утренний бифштекс', price: 3900 },
      { name: 'Драник с лососем и яйцом пашот', price: 4100 },
      { name: 'Драники из цуккини с лососем и икрой сига', price: 4300 },
      { name: 'Завтрак с лососем и икрой', price: 4500 },
      { name: 'Шакшука с мясом ребра и моцареллой', price: 4500 },
      { name: 'Сытный завтрак', price: 4700, desc: 'сосиска, картофель, белые грибы' },
      { name: 'Бутерброд с красной икрой', price: 6700 },
    ],
  },
  {
    titleKey: 'porridge',
    items: [
      { name: 'Рисовая каша с изюмом / на кокосовом молоке', price: 2000, note: '2000 / 3300' },
      { name: 'Овсяная каша с манго и клубникой', price: 2800 },
      { name: 'Миндальный круассан', price: 1900 },
      { name: 'Чурросы с карамелью', price: 2800 },
      { name: 'Творожные вафли с кокосовой сгущенкой', price: 3000 },
      { name: 'Блины с вареньем и ягодами', price: 3000 },
      { name: 'Панкейки с нутеллой', price: 3100 },
      { name: 'Сырники из дровяной печи', price: 3100 },
    ],
  },
];

// ─────────────────────────── DRINKS ───────────────────────────

export const drinkGroups: { titleKey: string; items: MenuItem[] }[] = [
  {
    titleKey: 'coffee',
    items: [
      { name: 'Эспрессо', price: 900 },
      { name: 'Доппио', price: 1000 },
      { name: 'Американо', price: 1200 },
      { name: 'Капучино / Латте / Флэт Уайт', price: 1600 },
      { name: 'Латте солёная карамель / Сырный латте', price: 2200, note: '1600–2200' },
      { name: 'Матча', price: 2000 },
      { name: 'Какао / Горячий шоколад', price: 2600, note: '2400–2600' },
      { name: 'Раф классический / цитрусовый', price: 2500 },
      { name: 'Кофе на кокосовом / миндальном молоке', price: 2500 },
    ],
  },
  {
    titleKey: 'tea',
    items: [
      { name: 'Мята марокканская', price: 2000 },
      { name: 'Инглиш брекфест / Эрл грей', price: 2300 },
      { name: 'Зелёный с жасмином / Молочный улун / Сенча', price: 2400 },
      { name: 'Кисловодский Горный с мёдом', price: 2800 },
      { name: 'Домашний чай (клюква / облепиха-розмарин)', price: 2500, note: '0.6 / 0.8 л' },
      { name: 'Авторская массала со специями', price: 3500 },
    ],
  },
  {
    titleKey: 'cold',
    items: [
      { name: 'Лимонады', price: 2200, note: '0.3 / 1 л · 2200 / 3800', desc: 'клубника-гранат, мохито, маракуйя-манго' },
      { name: 'Морсы и узвар', price: 1000, note: '0.2 / 1 л', desc: 'облепиха, ягодный, брусничный' },
      { name: 'Смузи и милкшейки', price: 2600, note: '2400–2900', desc: 'Мистер Грин, банан-арахис, M&M’s' },
      { name: 'Бамбл / Айс латте / клубничный матча', price: 2200 },
    ],
  },
  {
    titleKey: 'cocktails',
    items: [
      { name: 'МУ-МУ с домашней ириской', price: 3100 },
      { name: 'Limoncello Spritz / Жасмин', price: 3200 },
      { name: 'Сангрия', price: 3300 },
      { name: 'Россини / Love is… / Северяне', price: 3500 },
      { name: 'Игристая девочка', price: 3700 },
      { name: 'Беллини', price: 3800 },
      { name: 'Dolce, но пока без Gabbana', price: 3900 },
      { name: 'Aperol Spritz', price: 4200 },
    ],
  },
];

export const wineByGlass: { titleKey: string; items: MenuItem[] }[] = [
  {
    titleKey: 'sparkling',
    items: [
      { name: 'Fiorelli Prosecco / Cinzano', price: 3000, note: '125 мл' },
      { name: 'Prosecco Brut / Rose Ruggeri', price: 3300, note: '125 мл' },
    ],
  },
  {
    titleKey: 'white',
    items: [
      { name: 'Jozeph Verdier', price: 2900, note: '150 мл' },
      { name: 'Le Grand Noir Chardonnay', price: 3100, note: '150 мл' },
    ],
  },
  {
    titleKey: 'red',
    items: [
      { name: 'Jozeph Verdier', price: 2900, note: '150 мл' },
      { name: 'Lagyl Arba Saperavi', price: 3300, note: '150 мл' },
    ],
  },
];

export const premiumSpirits: MenuItem[] = [
  { name: 'The Macallan 12YO', price: 7500, premium: true, desc: 'виски' },
  { name: 'Dalmore 12YO', price: 7500, premium: true, desc: 'виски' },
  { name: 'Hennessy XO', price: 13500, premium: true, desc: 'коньяк' },
  { name: 'Martell XO', price: 13000, premium: true, desc: 'коньяк' },
];

export const beerCider: MenuItem[] = [
  { name: 'Разливное «Семёнов»', price: 1800, note: '0.25 / 0.5 л · 1800 / 2700' },
  { name: 'Paulaner', price: 3700, note: '3700–3900' },
  { name: 'Corona Extra', price: 3800 },
  { name: 'Сидр Loic Raison', price: 8500, note: '750 мл' },
];

// ─────────────────────────── KIDS ───────────────────────────

export const kidsGroups: { titleKey: string; items: MenuItem[] }[] = [
  {
    titleKey: 'kidsHot',
    items: [
      { name: 'Запеченный фри', price: 1500 },
      { name: 'Картофельное пюре', price: 1500 },
      { name: 'Детские пельмешки', price: 1900 },
      { name: 'Паста «Велосипедики» с сыром', price: 2100 },
      { name: 'Куриные наггетсы', price: 2100 },
      { name: 'Куриные котлетки с пюре', price: 2300 },
      { name: 'Мини-пицца (маргарита / куриная)', price: 2400, note: '2400 / 3000' },
      { name: 'Мини бургер', price: 3200 },
      { name: 'Котлетки из кролика с пюре', price: 3400 },
    ],
  },
  {
    titleKey: 'kidsSoup',
    items: [
      { name: 'Овощные брусочки', price: 1500 },
      { name: 'Бульон с фрикадельками', price: 1600 },
      { name: 'Куриный суп', price: 1600 },
    ],
  },
  {
    titleKey: 'kidsSweet',
    items: [
      { name: 'Пончики', price: 1200 },
      { name: 'Сорбет / мороженое', price: 1200 },
      { name: 'Сырники со сметаной', price: 1200 },
      { name: 'Детские молочные коктейли', price: 1200 },
      { name: 'Молоко с Oreo', price: 1500 },
      { name: 'Фреш из зеленого яблока', price: 1500 },
      { name: 'Домашний морс', price: 600 },
    ],
  },
];

// ─────────────────────────── SIGNATURE ───────────────────────────

export interface Signature {
  name: string;
  price: number;
  descKey: string;
  image: string;
  premium?: boolean;
}

export const signatureDishes: Signature[] = [
  { name: 'СЕМЁНОВ ЗАВТРАК', price: 6600, descKey: 'breakfast', image: IMG.breakfastSignature },
  { name: 'Гранд чебурек «СЕМЕНОВ»', price: 5300, descKey: 'cheburek', image: IMG.grandCheburek },
  { name: 'Целая Дорадо на огне', price: 12000, descKey: 'dorado', image: IMG.dorado, premium: true },
  { name: 'Каре ягненка', price: 15000, descKey: 'lamb', image: IMG.lamb, premium: true },
  { name: 'Стейк Рибай прайм', price: 26000, descKey: 'ribeye', image: IMG.ribeye, premium: true },
];
