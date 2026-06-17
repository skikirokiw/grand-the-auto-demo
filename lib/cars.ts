export type CarStatus = 'available' | 'order' | 'top'

export type Car = {
  id: string
  brand: string
  model: string
  title: string
  name: string
  year: string
  mileage: string
  engine: string
  transmission: string
  drive: string
  price: string
  priceNumber: number | null
  oldPrice?: string
  body: string
  status: CarStatus
  location: string
  vin?: string
  image: string
  isTop: boolean
  description: string
  features: string[]
}

export const statusMeta: Record<CarStatus, { label: string; className: string }> = {
  available: {
    label: 'В наявності',
    className: 'border-accent/50 bg-accent/15 text-accent',
  },
  order: {
    label: 'Під замовлення',
    className: 'border-border bg-background/80 text-foreground',
  },
  top: {
    label: 'Топ',
    className: 'border-accent bg-accent text-accent-foreground',
  },
}

export const cars: Car[] = [
  {
    id: 'mercedes-g63-amg-2022',
    brand: 'Mercedes-Benz',
    model: 'G63 AMG',
    title: 'Mercedes-Benz G63 AMG',
    name: 'Mercedes-Benz G63 AMG',
    year: '2022',
    mileage: '65 000 км',
    engine: '4.0 бензин',
    transmission: 'Автомат',
    drive: 'Повний привід',
    price: '$188 000',
    priceNumber: 188000,
    body: 'Позашляховик',
    status: 'top',
    location: 'Майданчик',
    vin: 'W1N4632761X425318',
    image: '/images/g63.jpg',
    isTop: true,
    description:
      'Офіційне авто. Без ДТП. Не фарбоване. Обслуговування на офіційному сервісі. Готове до будь-яких перевірок.',
    features: [
      'Диски R22',
      'Нова гума Pirelli',
      'AMG кермо з юнітами',
      'Камери 360',
      'Парктроніки по колу',
      'Датчики сліпих зон',
      'Асистенти водія',
      'Утримання в смузі',
      'Масаж сидінь',
      'Підігрів і вентиляція сидінь',
      'Ambient-підсвітка',
      'Burmester 3D',
      'Стеля з алькантари',
      'Люк',
      'Бронеплівка',
    ],
  },
  {
    id: 'audi-q8-50-tdi-2020',
    brand: 'Audi',
    model: 'Q8 50 TDI',
    title: 'Audi Q8 50 TDI',
    name: 'Audi Q8 50 TDI',
    year: '2020/21',
    mileage: '45 000 км',
    engine: '3.0 дизель',
    transmission: 'Автомат',
    drive: 'Quattro',
    price: '$63 000',
    priceNumber: 63000,
    body: 'Кросовер',
    status: 'available',
    location: 'Майданчик',
    vin: 'WAUZZZF10MD012629',
    image: '/images/audi-q8.jpg',
    isTop: false,
    description: 'Офіційне авто. Без ДТП. Обслуговування на дилері. Mild Hybrid.',
    features: [
      'Пневматична підвіска',
      'Камера заднього виду',
      'Парктроніки по колу',
      'Диски R21 Audi Sport',
      'Нова гума Goodyear',
      'Безключовий доступ',
      'Доводчики дверей',
      'Virtual cockpit',
      'Ambient-підсвітка',
      'Вентиляція сидінь',
      'Памʼять сидінь',
      'Apple CarPlay',
      'Електропривід багажника',
    ],
  },
  {
    id: 'audi-rs3-2024',
    brand: 'Audi',
    model: 'RS3',
    title: 'Audi RS3',
    name: 'Audi RS3',
    year: '2024',
    mileage: '3 000 км',
    engine: '2.5 бензин · 400 к.с.',
    transmission: 'Автомат',
    drive: 'Повний привід',
    oldPrice: '$73 000',
    price: '$59 990',
    priceNumber: 59990,
    body: 'Седан',
    status: 'top',
    location: 'Майданчик',
    vin: 'WUAG4DGY0RA911607',
    image: '/images/audi-rs3.jpg',
    isTop: true,
    description: 'Доглянуте обслужене авто у хорошій комплектації. Готове до будь-яких перевірок.',
    features: [
      'Шкіра Valcona',
      'Памʼять сидінь',
      'Диски R19 RS',
      'Кермо RS',
      'RS sport seats',
      'Проекція на лобове скло',
      'Камера заднього виду',
      'Парктроніки по колу',
      'Безключовий доступ',
      'Адаптивний круїз-контроль',
      'Панорамний люк',
      'Bang&Olufsen',
      'Matrix-Laser фари',
      'CarPlay',
      'Ambient-підсвітка',
      'Оздоблення матовим карбоном',
    ],
  },
  {
    id: 'bmw-x6m-2019',
    brand: 'BMW',
    model: 'X6M',
    title: 'BMW X6M',
    name: 'BMW X6M',
    year: '2019',
    mileage: '78 000 км',
    engine: '4.4 бензин',
    transmission: 'Автомат',
    drive: 'Повний привід',
    price: 'За запитом',
    priceNumber: null,
    body: 'Кросовер',
    status: 'available',
    location: 'Майданчик',
    vin: 'WBSKW810500W23675',
    image: '/images/bmw-x6m.jpg',
    isTop: false,
    description:
      'Офіційне авто. Не фарбоване. Доглянуте обслужене авто у хорошій комплектації. 2 ключі.',
    features: [
      'Безключовий доступ',
      'Дотяжки дверей',
      'Adaptive LED фари',
      'Проекційний дисплей',
      'Камери 360',
      'Парктроніки по колу',
      'Адаптивний круїз-контроль',
      'Датчики сліпих зон',
      'M-диски R20',
      'M-ковші',
      'Карбонові елементи салону',
      'Bang&Olufsen',
      'CarPlay',
      'Підігрів і вентиляція сидінь',
      'Люк',
      'Алькантара',
    ],
  },
  {
    id: 'range-rover-evoque-cabriolet-2017',
    brand: 'Land Rover',
    model: 'Range Rover Evoque Cabriolet',
    title: 'Range Rover Evoque Cabriolet',
    name: 'Range Rover Evoque Cabriolet',
    year: '2017',
    mileage: '110 000 км',
    engine: '2.0 дизель',
    transmission: 'Автомат',
    drive: 'Повний привід',
    oldPrice: '$31 500',
    price: '$25 000',
    priceNumber: 25000,
    body: 'Кабріолет',
    status: 'available',
    location: 'Майданчик',
    image: '/images/range-evoque.jpg',
    isTop: false,
    description:
      'Доглянуте обслужене авто у максимальній комплектації. Готове до будь-яких перевірок.',
    features: [
      'LED-фари',
      'Парктроніки по колу',
      'Безключовий доступ',
      'Задня камера',
      'Памʼять сидінь',
      'Підігрів сидінь',
      'Підігрів керма',
      '2-зонний клімат-контроль',
      'Цифрова панель приладів',
      'Meridian',
      'Проекційний дисплей',
      'Асистенти водія',
      'Утримання в смузі',
      'Датчики сліпих зон',
      'Електропривід багажника',
    ],
  },
  {
    id: 'alfa-romeo-giulia-2020',
    brand: 'Alfa Romeo',
    model: 'Giulia',
    title: 'Alfa Romeo Giulia',
    name: 'Alfa Romeo Giulia',
    year: '2020',
    mileage: '55 000 км',
    engine: '2.0 бензин · 280 к.с.',
    transmission: 'Автомат',
    drive: 'Задній привід',
    oldPrice: '$22 500',
    price: '$19 999',
    priceNumber: 19999,
    body: 'Седан',
    status: 'available',
    location: 'Майданчик',
    vin: 'ZARFAMANXL7631865',
    image: '/images/alfa-giulia.jpg',
    isTop: false,
    description: 'Рестайлінг. Доглянуте обслужене авто в комплектації Veloce.',
    features: [
      'Безключовий доступ',
      'Диски R19',
      'LED оптика',
      'Парктроніки',
      'Камера заднього виду',
      'Електрорегулювання сидінь',
      'Памʼять сидінь',
      'Підігрів сидінь',
      '2-зонний клімат-контроль',
      'Сенсорний монітор',
      'Вибір режимів руху',
      'CarPlay',
    ],
  },
]

export const featuredCarIds = [
  'mercedes-g63-amg-2022',
  'audi-rs3-2024',
  'audi-q8-50-tdi-2020',
  'bmw-x6m-2019',
  'range-rover-evoque-cabriolet-2017',
  'alfa-romeo-giulia-2020',
]

export function getFeaturedCars(): Car[] {
  return featuredCarIds
    .map((id) => cars.find((car) => car.id === id))
    .filter((car): car is Car => car !== undefined)
}

export function parseCarYear(year: string): { min: number; max: number } {
  const parts = year.split('/').map((part) => Number(part.trim()))
  const valid = parts.filter((part) => !Number.isNaN(part))
  if (valid.length === 0) return { min: 0, max: 0 }
  return { min: Math.min(...valid), max: Math.max(...valid) }
}

export function matchesYearFilter(year: string, filter: string): boolean {
  const { min, max } = parseCarYear(year)

  if (filter === 'до 2019') return max <= 2019
  if (filter === '2020–2021') return min <= 2021 && max >= 2020
  if (filter === '2022+') return min >= 2022 && max < 2024
  if (filter === '2024') return min <= 2024 && max >= 2024

  return true
}

export function matchesBudgetFilter(priceNumber: number | null, filter: string): boolean {
  if (filter === 'За запитом') return priceNumber === null

  if (priceNumber === null) return false

  if (filter === 'до $25 000') return priceNumber <= 25000
  if (filter === '$25 000 – $50 000') return priceNumber >= 25000 && priceNumber <= 50000
  if (filter === '$50 000 – $75 000') return priceNumber >= 50000 && priceNumber <= 75000
  if (filter === '$75 000 – $150 000') return priceNumber >= 75000 && priceNumber <= 150000
  if (filter === '$150 000+') return priceNumber >= 150000

  return true
}
