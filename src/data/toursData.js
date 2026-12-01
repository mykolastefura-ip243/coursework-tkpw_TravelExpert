export const TRIP_CATEGORIES_I18N = {
  uk: {
    active: 'Активний туризм та гори',
    beach: 'Пляжний відпочинок',
    excursion: 'Екскурсійний та культурний',
    wellness: 'Оздоровчий та SPA'
  },
  en: {
    active: 'Active Tourism & Mountains',
    beach: 'Beach Vacation',
    excursion: 'Excursion & Cultural',
    wellness: 'Wellness & SPA'
  }
};

export const getTripCategories = (lang = 'uk') =>
  TRIP_CATEGORIES_I18N[lang] || TRIP_CATEGORIES_I18N.uk;

export const MONTHS_I18N = {
  uk: [
    { value: 1, label: 'Січень' },
    { value: 2, label: 'Лютий' },
    { value: 3, label: 'Березень' },
    { value: 4, label: 'Квітень' },
    { value: 5, label: 'Травень' },
    { value: 6, label: 'Червень' },
    { value: 7, label: 'Липень' },
    { value: 8, label: 'Серпень' },
    { value: 9, label: 'Вересень' },
    { value: 10, label: 'Жовтень' },
    { value: 11, label: 'Листопад' },
    { value: 12, label: 'Грудень' }
  ],
  en: [
    { value: 1, label: 'January' },
    { value: 2, label: 'February' },
    { value: 3, label: 'March' },
    { value: 4, label: 'April' },
    { value: 5, label: 'May' },
    { value: 6, label: 'June' },
    { value: 7, label: 'July' },
    { value: 8, label: 'August' },
    { value: 9, label: 'September' },
    { value: 10, label: 'October' },
    { value: 11, label: 'November' },
    { value: 12, label: 'December' }
  ]
};

export const getMonths = (lang = 'uk') => MONTHS_I18N[lang] || MONTHS_I18N.uk;

export const toursData = [
  {
    id: 'tour-001',
    title: 'Карпатський трекінг: Говерла та Петрос',
    title_en: 'Carpathian Trekking: Hoverla & Petros',
    region: 'Івано-Франківська обл.',
    region_en: 'Ivano-Frankivsk Oblast',
    category: 'active',
    basePricePerDay: 1600,
    recommendedDays: 4,
    season: 'Травень – Жовтень',
    season_en: 'May – October',
    validMonths: [5, 6, 7, 8, 9, 10],
    difficulty: 'Висока',
    difficulty_en: 'High',
    rating: 4.9,
    guideIncluded: true,
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=80',
    highlights: ['Сходження на 2061 м', 'Кемпінг у горах', 'Страхування включено'],
    highlights_en: ['2,061 m Summit Climb', 'Mountain Camping', 'Insurance Included'],
    description:
      'Сходження на найвищі вершини Українських Карпат у супроводі сертифікованого гірського гіда, ночівля в кемпінгах та страхування.',
    description_en:
      'Ascent to the highest peaks of the Ukrainian Carpathians accompanied by a certified mountain guide, camping overnight stays, and full insurance.'
  },
  {
    id: 'tour-002',
    title: 'Термальні джерела та виноробні Закарпаття',
    title_en: 'Thermal Springs & Wineries of Zakarpattia',
    region: 'Закарпатська обл.',
    region_en: 'Zakarpattia Oblast',
    category: 'wellness',
    basePricePerDay: 2200,
    recommendedDays: 5,
    season: 'Цілорічно',
    season_en: 'Year-round',
    validMonths: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    difficulty: 'Легка',
    difficulty_en: 'Easy',
    rating: 4.8,
    guideIncluded: false,
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=900&q=80',
    highlights: ['Термальні басейни', 'Дегустація вин', 'SPA-релакс'],
    highlights_en: ['Thermal Pools', 'Wine Tasting', 'SPA Relaxation'],
    description:
      'Відпочинок у термальних комплексах Косино та Берегове, SPA-процедури та дегустація крафтових закарпатських вин.',
    description_en:
      'Relaxation in Kosyno and Berehove thermal resorts, SPA treatments, and tasting of authentic local Zakarpattian wines.'
  },
  {
    id: 'tour-003',
    title: 'Гастрономічний та історичний вікенд у Львові',
    title_en: 'Gastronomic & Historical Weekend in Lviv',
    region: 'Львівська обл.',
    region_en: 'Lviv Oblast',
    category: 'excursion',
    basePricePerDay: 1900,
    recommendedDays: 3,
    season: 'Цілорічно',
    season_en: 'Year-round',
    validMonths: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    difficulty: 'Легка',
    difficulty_en: 'Easy',
    rating: 4.9,
    guideIncluded: true,
    image: 'https://images.unsplash.com/photo-1513622470522-26c3c8a854bc?auto=format&fit=crop&w=900&q=80',
    highlights: ['Історичний центр', 'Кавові мануфактури', 'Авторські маршрути'],
    highlights_en: ['Historic Old Town', 'Coffee Roasteries', 'Author Routes'],
    description:
      'Авторські екскурсії підземемеллями, кавовими мануфактурами, оперним театром та дегустація галицької кухні.',
    description_en:
      'Author-guided tours through historic dungeons, coffee manufactories, the Opera House, and traditional Galician cuisine tastings.'
  },
  {
    id: 'tour-004',
    title: 'Сонячне узбережжя Затоки та Аккерманська фортеця',
    title_en: 'Sunny Zatoka Coast & Akkerman Fortress',
    region: 'Одеська обл.',
    region_en: 'Odesa Oblast',
    category: 'beach',
    basePricePerDay: 1750,
    recommendedDays: 7,
    season: 'Червень – Вересень',
    season_en: 'June – September',
    validMonths: [6, 7, 8, 9],
    difficulty: 'Легка',
    difficulty_en: 'Easy',
    rating: 4.6,
    guideIncluded: false,
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80',
    highlights: ['Перша лінія моря', 'Екскурсія у фортецю', 'Сімейний формат'],
    highlights_en: ['Beachfront Stay', 'Fortress Excursion', 'Family Friendly'],
    description:
      'Комфортний пляжний відпочинок на першій лінії моря з можливістю відвідати середньовічну Білгород-Дністровську фортецю.',
    description_en:
      'Comfortable beachfront vacation with optional excursions to the medieval Bilhorod-Dnistrovskyi Fortress.'
  },
  {
    id: 'tour-005',
    title: 'Сплав Дністровським каньйоном на байдарках',
    title_en: 'Kayaking Expedition in Dniester Canyon',
    region: 'Тернопільська / Івано-Франківська обл.',
    region_en: 'Ternopil / Ivano-Frankivsk Oblasts',
    category: 'active',
    basePricePerDay: 1450,
    recommendedDays: 3,
    season: 'Червень – Серпень',
    season_en: 'June – August',
    validMonths: [6, 7, 8],
    difficulty: 'Середня',
    difficulty_en: 'Medium',
    rating: 4.8,
    guideIncluded: true,
    image: 'https://images.unsplash.com/photo-1501555088652-021faa106b9b?auto=format&fit=crop&w=900&q=80',
    highlights: ['Водоспади та гроти', 'Спорядження в ціні', 'Супровід інструктора'],
    highlights_en: ['Waterfalls & Caves', 'Gear Included', 'Instructor Support'],
    description:
      'Водний маршрут мальовничим каньйоном із зупинками біля водоспадів, печер та руїн замків у супроводі інструктора.',
    description_en:
      'Scenic river route through Dniester Canyon with stops at waterfalls, caves, and castle ruins led by a certified instructor.'
  },
  {
    id: 'tour-006',
    title: 'Спадщина Поділля: Кам’янець-Подільський та Хотин',
    title_en: 'Podillia Heritage: Kamianets-Podilskyi & Khotyn',
    region: 'Хмельницька обл.',
    region_en: 'Khmelnytskyi Oblast',
    category: 'excursion',
    basePricePerDay: 1550,
    recommendedDays: 2,
    season: 'Квітень – Листопад',
    season_en: 'April – November',
    validMonths: [4, 5, 6, 7, 8, 9, 10, 11],
    difficulty: 'Легка',
    difficulty_en: 'Easy',
    rating: 4.7,
    guideIncluded: true,
    image: 'https://images.unsplash.com/photo-1533154683836-84ea7a0bc310?auto=format&fit=crop&w=900&q=80',
    highlights: ['Дві середньовічні фортеці', 'Смотрицький каньйон', 'Вечірня підсвітка'],
    highlights_en: ['Two Medieval Fortresses', 'Smotrych Canyon', 'Evening Illumination'],
    description:
      'Екскурсійний тур середньовічними фортецями України, прогулянка каньйоном річки Смотрич та вечірня підсвітка замку.',
    description_en:
      'Guided tour of Ukraine’s iconic medieval fortresses, Smotrych River Canyon walk, and evening castle illumination.'
  }
];

export function localizeTour(tour, lang = 'uk') {
  if (lang !== 'en') return tour;
  return {
    ...tour,
    title: tour.title_en || tour.title,
    region: tour.region_en || tour.region,
    season: tour.season_en || tour.season,
    difficulty: tour.difficulty_en || tour.difficulty,
    highlights: tour.highlights_en || tour.highlights,
    description: tour.description_en || tour.description
  };
}