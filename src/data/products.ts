import { Product, Review } from '../types';

export const CATEGORIES = [
  { id: 'all', label: 'Все товары', labelEn: 'All Furniture' },
  { id: 'living', label: 'Гостиная', labelEn: 'Living Room' },
  { id: 'dining', label: 'Столовая', labelEn: 'Dining Room' },
  { id: 'bedroom', label: 'Спальня', labelEn: 'Bedroom' },
  { id: 'office', label: 'Кабинет', labelEn: 'Home Office' },
  { id: 'lighting', label: 'Освещение', labelEn: 'Lighting' },
];

export const PRODUCTS: Product[] = [
  {
    id: 'svalbard-chair',
    name: 'Кресло Svalbard Lounge',
    category: 'living',
    price: 34900,
    rating: 4.9,
    reviewsCount: 24,
    image: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=1000&q=80',
    images: [
      'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1598191268890-40d12e13f966?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'Лаунж-кресло Svalbard олицетворяет скандинавский минимализм. Выверенный эргономичный наклон спинки, прочный каркас из массива благородного ясеня и премиальная обивка из мягкого фактурного букле кремового оттенка создают уникальную атмосферу уюта и тепла.',
    dimensions: 'Ш: 74 см × Г: 82 см × В: 78 см',
    material: 'Массив качественного ясеня, гипоаллергенное букле',
    finish: 'Матовое защитное масло цельного дерева',
    colorOptions: ['Кремовый букле (Cream)', 'Графитовый велюр (Charcoal)', 'Оливковый лен (Olive)'],
    availability: true,
    designer: 'Ханс Кристиансен (Hans Christiansen)',
    features: [
      'Эргономичный изгиб конструкции для поддержки поясницы',
      'Прочный каркас ручной сборки из массива твердых пород',
      'Износостойкая ткань букле премиум-класса (> 50,000 циклов Мартиндейла)'
    ]
  },
  {
    id: 'nordic-walnut-sofa',
    name: 'Диван Copenhagen Walnut',
    category: 'living',
    price: 124000,
    rating: 4.8,
    reviewsCount: 38,
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1000&q=80',
    images: [
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'Изумительный трехместный диван Copenhagen с утонченными ножками из массива американского темного ореха. Мягкая обивка глубокого изумрудно-зеленого цвета из шелковистого износостойкого велюра с эффектом легкого сияния.',
    dimensions: 'Ш: 220 см × Г: 95 см × В: 82 см',
    material: 'Массив темного американского ореха, износоустойчивый велюр',
    finish: 'Натуральный воск, шелковисто-матовый лак',
    colorOptions: ['Изумрудный велюр (Emerald)', 'Кашемировый серый (Gray)', 'Терракотовый велюр (Rust)'],
    availability: true,
    designer: 'Студия Sorensen Design',
    features: [
      'Наполнитель из многослойного высокоэластичного латекса',
      'Съемные чехлы для простого ухода и химчистки',
      'Две декоративные подушки в комплекте'
    ]
  },
  {
    id: 'japandi-dining-table',
    name: 'Стол обеденный Japandi Round',
    category: 'dining',
    price: 68900,
    rating: 4.9,
    reviewsCount: 16,
    image: 'https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?auto=format&fit=crop&w=1000&q=80',
    images: [
      'https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1611048267451-e6ed903d4a38?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'Обеденный стол Japandi Round гармонично сочетает японское стремление к простоте и функциональный скандинавский уют. Массивная рифленая колонна-основание изготовлена вручную из дубовых реек, удерживая идеально круглую прочную столешницу.',
    dimensions: 'Диаметр: 120 см × В: 75 см (подходит для 4-6 персон)',
    material: 'Натуральный шпон дуба, инженерный массив, рейки из массива ясеня',
    finish: 'Экологичное матовое лаковое покрытие высокой прочности',
    colorOptions: ['Светлый натуральный дуб (Light Oak)', 'Мореный темный дуб (Smoked Oak)'],
    availability: true,
    designer: 'Кендзи Такахаси (Kenji Takahashi)',
    features: [
      'Устойчивый геометрический центр тяжести основания',
      'Экологическая обработка поверхности с влагоотталкивающим эффектом',
      'Идеально скругленные травмобезопасные края'
    ]
  },
  {
    id: 'odin-dining-chair',
    name: 'Стул обеденный Odin Bouclé',
    category: 'dining',
    price: 16500,
    rating: 4.7,
    reviewsCount: 42,
    image: 'https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=1000&q=80',
    images: [
      'https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'Вневременной скульптурный силуэт стула Odin в сочетании с теплой текстурой светлого дерева и приятным тактильным буклированным сиденьем идеально дополнит обеденную группу или стильное рабочее место в гостиной.',
    dimensions: 'Ш: 52 см × Г: 54 см × В: 79 см',
    material: 'Гнуто-клееная фанера ясеня, каркас из массива, букле',
    finish: 'Матовый акриловый лак',
    colorOptions: ['Натуральный ясень (Natural Ash)', 'Черный крашеный ясень (Carbon Black)'],
    availability: true,
    designer: 'Арне Нолан (Arne Nolan)',
    features: [
      'Литой скругленный ложемент спинки превосходно держит осанку',
      'Армированные стальные крепления под каркасом сиденья',
      'Войлочные подпятники для сохранности напольного покрытия'
    ]
  },
  {
    id: 'kobenhavn-credenza',
    name: 'Комод-тумба Kobenhavn Walnut',
    category: 'living',
    price: 79900,
    rating: 4.9,
    reviewsCount: 19,
    image: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1000&q=80',
    images: [
      'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'Низкий дизайнерский медиа-комод Kobenhavn в стиле Mid-Century Modern. Фасады раздвижных дверей украшены тонкими вертикальными деревянными рейками. Изготовлен с безупречным вниманием к текстуре шпона американского ореха.',
    dimensions: 'Ш: 180 см × Г: 45 см × В: 60 см',
    material: 'Американский орех, МДФ высокой плотности',
    finish: 'Комбинация масел и воска Osmo премиум качества',
    colorOptions: ['Натуральный орех (Walnut)', 'Золотистый дуб (Golden Oak)'],
    availability: true,
    designer: 'Франс Хендрикс (Frans Hendriks)',
    features: [
      'Скрытые кабель-каналы для аккуратного размещения медиа-систем',
      'Раздвижные реечные двери с плавным бесшумным ходом',
      'Внутренние регулируемые по высоте полки'
    ]
  },
  {
    id: 'elysian-bed',
    name: 'Кровать Elysian Oak Rattan',
    category: 'bedroom',
    price: 112000,
    rating: 4.9,
    reviewsCount: 11,
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1000&q=80',
    images: [
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1505693395321-883724634266?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'Низкая двуспальная кровать-платформа Elysian из шпонированного ясеня с высоким изголовьем, украшенным вставкой из воздушного натурального ратанга ручного плетения. Легкий эстетичный силуэт парящей конструкции.',
    dimensions: 'Ш: 176 см × Д: 212 см × В изголовья: 110 см (под матрас 160×200)',
    material: 'Качественный ясень, натуральный венский ротанг',
    finish: 'Тонирующее итальянское масло-воск',
    colorOptions: ['Натуральный ясень (Blonde Ash)', 'Миндальный орех (Almond)', 'Матовый угольный (Coal Black)'],
    availability: true,
    designer: 'Лукас Муньес (Lucas Munoz)',
    features: [
      'Ортопедическое анатомическое основание с березовыми ламелями входит в комплект',
      'Центральная стальная царга с регулируемыми опорами стабильности',
      'Полное отсутствие скрипа благодаря стяжным шпилькам Hoffman'
    ]
  },
  {
    id: 'aura-brass-lamp',
    name: 'Подвесной светильник Aura Brass',
    category: 'lighting',
    price: 18900,
    rating: 4.8,
    reviewsCount: 31,
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=1000&q=80',
    images: [
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'Изящный точеный купольный плафон из высококачественной шлифованной латуни. Придает пространству теплую атмосферу благородства. Модель наполняет обеденную зону мягким, направленным рассеянным светом без паразитных бликов.',
    dimensions: 'Диаметр: 38 см, Высота кабеля: регулируемая до 150 см',
    material: 'Латунь, матовый акриловый рассеиватель',
    finish: 'Ручная шлифовка Brushed Brass, антиоксидное атмосферостойкое покрытие',
    colorOptions: ['Шлифованная латунь (Brass)', 'Матовый черный (Black Carbon)', 'Медный блеск (Polished Copper)'],
    availability: true,
    designer: 'Оливия Вест (Olivia West)',
    features: [
      'Патрон стандарта E27 со светодиодной винтажной лампой мощностью 8Вт в комплекте',
      'Премиальный тканевый провод в цвет фурнитуры потолочной чаши',
      'Совместим со всеми видами настенных диммеров'
    ]
  },
  {
    id: 'minimalist-desk',
    name: 'Письменный стол Oslo Minimalist',
    category: 'office',
    price: 49500,
    rating: 4.7,
    reviewsCount: 15,
    image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1000&q=80',
    images: [
      'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'Лаконичный рабочий стол Oslo с двумя выдвижными ящиками скрытого монтажа. Обтекаемые закругленные углы столешницы, выполненные из срощенного ясеня. Превосходный выбор для чистого эстетичного домашнего офиса.',
    dimensions: 'Ш: 130 см × Г: 60 см × В: 75 см',
    material: 'Массив благородного ясеня, качественная березовая фурнитура ящиков',
    finish: 'Масло-воск ультра-матовой структуры',
    colorOptions: ['Светлый матовый ясень (Chalk Ash)', 'Ореховое тонирование (Teak Oil)'],
    availability: true,
    designer: 'Густав Андерсен (Gustav Andersen)',
    features: [
      'Ящики оснащены скрытыми направляющими Blum с механизмом плавного закрывания Soft-Close',
      'Интегрированный эргономичный кабельный лоток в дальней части стола',
      'Высокая боковая устойчивость конструкции благодаря царгам жесткости'
    ]
  },
  {
    id: 'helios-table-lamp',
    name: 'Настольная лампа Helios Travertine',
    category: 'lighting',
    price: 14200,
    rating: 4.9,
    reviewsCount: 22,
    image: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=1000&q=80',
    images: [
      'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'Оригинальный скульптурный светильник. Массивное цилиндрическое основание выполнено из природного необработанного итальянского травертина кремового цвета. Плафон в форме светящегося диска изготовлен из белого гладкого опалового стекла.',
    dimensions: 'Диаметр: 26 см, Высота основания: 35 см',
    material: 'Натуральный цельный камень травертин, опаловое стекло',
    finish: 'Текстурированный природный камень без полировки пор',
    colorOptions: ['Природный крем (Travertine Beige)', 'Серый пористый песчаник (Sandstone Gray)'],
    availability: true,
    designer: 'Марчелло Гатти (Marcello Gatti)',
    features: [
      'Природный рисунок камня делает каждый светильник абсолютно уникальным',
      'Сенсорный диммер яркости на латунном переключателе основания',
      'Тканевая оплетка шнура питания в бежевом оттенке длиной 1.8м'
    ]
  },
  {
    id: 'apex-chair',
    name: 'Кресло рабочее Apex Leather',
    category: 'office',
    price: 52000,
    rating: 4.8,
    reviewsCount: 17,
    image: 'https://images.unsplash.com/photo-1580481072645-022f9a6dbf27?auto=format&fit=crop&w=1000&q=80',
    images: [
      'https://images.unsplash.com/photo-1580481072645-022f9a6dbf27?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=1000&q=80'
    ],
    description: 'Максимальный комфорт для многочасовой продуктивной работы за столом. Офисное кресло Apex обито премиальной натуральной полуанилиновой кожей в благородном песочно-коричневом оттенке. Хромированная крестовина и бесшумные прорезиненные колеса.',
    dimensions: 'Ш: 68 см × Г: 68 см × В: 112–122 см (регулируется по высоте)',
    material: 'Натуральная кожа Madras, высокопрочный авиационный алюминий',
    finish: 'Полированный алюминий, восковая пропитка кожи холста',
    colorOptions: ['Коньячная кожа (Cognac Leather)', 'Угольно-черная кожа (Black Leather)'],
    availability: true,
    designer: 'Dieter Schwarz (Парижское бюро)',
    features: [
      'Многофункциональный механизм качания синхронного типа с фиксацией в 4 положениях',
      'Анатомическая боковая поддержка бедер и поясничного отдела спины',
      'Регулировка высоты сиденья и жесткости динамического отклонения'
    ]
  }
];

export const MOCK_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    userName: 'Михайло К.',
    rating: 5,
    date: '12 травня 2026',
    comment: 'Якість просто дивовижна! Крісло Svalbard виглядає в реальності ще дорожче та благородніше, ніж на фото. Тканина букле дуже приємна на дотик, пружна набивка. Доставка до Києва зайняла всього 3 дні. Планую замовити тут і обідню групу.'
  },
  {
    id: 'rev-2',
    userName: 'Ганна Р.',
    rating: 5,
    date: '3 червня 2026',
    comment: 'Купили стіл обідній Japandi Round. Сім\'я в повному захваті, він ідеально вписався в інтер\'єр. Стільниця надійно захищена матовим лаком, сліди від гарячих чашок не залишаються. Дизайн неймовірний, справжній витвір мистецтва!'
  },
  {
    id: 'rev-3',
    userName: 'Олена Д.',
    rating: 4,
    date: '18 червня 2026',
    comment: 'Чудова лампа Helios, натуральний важкий камінь в основі, матова скляна куля світить бездоганно. Сенсорне регулювання яскравості зручне. Зняла одну зірку за невелику затримку кур\'єрської служби "Нова Пошта" під час доставки.'
  }
];
