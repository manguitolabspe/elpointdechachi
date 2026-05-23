export const CATEGORIES = [
  { id: 'ceviches', label: 'CEVICHES Y LECHES' },
  { id: 'fondos', label: 'PLATOS DE FONDO' },
  { id: 'combos', label: 'COMBOS' },
  { id: 'rondas', label: 'RONDAS' },
  { id: 'guarniciones', label: 'GUARNICIONES' },
  { id: 'chef', label: 'DEL CHEF' },
  { id: 'bebidas', label: 'BEBIDAS' }
];

export const MENU_ITEMS = [
  // CEVICHES
  {
    id: 1,
    categoryId: 'ceviches',
    subCategory: 'Ceviches',
    tag: 'Clásico',
    isTop: true,
    title: 'Ceviche de Pescado (aguja o espada)',
    price: '35.00',
    sizes: [
      { name: 'Fuente Mediana', price: '35.00' },
      { name: 'Fuente Grande', price: '65.00' }
    ],
    description: 'Ceviche fresquísimo preparado al momento con aguja o pescado espada.',
    image: 'https://images.unsplash.com/photo-1626132647523-66f5bf380027?q=80&w=800'
  },
  {
    id: 2,
    categoryId: 'ceviches',
    subCategory: 'Ceviches',
    tag: 'Favorito',
    isTop: true,
    title: 'Ceviche Clásico (pescado + conchas negras)',
    price: '45.00',
    sizes: [
      { name: 'Fuente Mediana', price: '45.00' },
      { name: 'Fuente Grande', price: '75.00' }
    ],
    description: 'Pescado fresco del día realzado con conchas negras de Talara.',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&h=500&q=80'
  },
  {
    id: 3,
    categoryId: 'ceviches',
    subCategory: 'Ceviches',
    tag: 'Sabor Criollo',
    isTop: false,
    title: 'Ceviche Mixto (pescado + mariscos)',
    price: '40.00',
    sizes: [
      { name: 'Fuente Mediana', price: '40.00' },
      { name: 'Fuente Grande', price: '70.00' }
    ],
    description: 'Deliciosa combinación de pescado fresco con mariscos seleccionados.',
    image: 'https://images.unsplash.com/photo-1534080564607-198f9dd5d61a?q=80&w=800'
  },
  {
    id: 4,
    categoryId: 'ceviches',
    subCategory: 'Ceviches',
    tag: 'Energizante',
    isTop: false,
    title: 'Ceviche de Conchas Negras',
    price: '40.00',
    sizes: [
      { name: 'Fuente Mediana', price: '40.00' },
      { name: 'Fuente Grande', price: '70.00' }
    ],
    description: 'Conchas negras frescas de Tumbes al estilo norteño, puro vigor natural.',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&h=500&q=80'
  },
  {
    id: 5,
    categoryId: 'ceviches',
    subCategory: 'Ceviches',
    tag: 'Especial Chachi',
    isTop: true,
    title: 'Ceviche Point de Chachi',
    price: '50.00',
    sizes: [
      { name: 'Fuente Mediana', price: '50.00' },
      { name: 'Fuente Grande', price: '80.00' }
    ],
    description: 'El orgullo de la casa: pescado, mariscos selectos y conchas negras combinados.',
    image: 'https://images.unsplash.com/photo-1626132647523-66f5bf380027?q=80&w=800'
  },
  {
    id: 6,
    categoryId: 'ceviches',
    subCategory: 'Ceviches',
    tag: 'VIP Corona',
    isTop: true,
    title: 'Ceviche Point de Chachi Especial',
    price: '65.00',
    sizes: [
      { name: 'Fuente Mediana', price: '65.00' },
      { name: 'Fuente Grande', price: '95.00' }
    ],
    description: 'Espectacular ceviche mixto con conchas negras y una jugosa langosta en su punto.',
    image: 'https://images.unsplash.com/photo-1626132647523-66f5bf380027?q=80&w=800'
  },
  {
    id: 7,
    categoryId: 'ceviches',
    subCategory: 'Ceviches',
    tag: 'Ahumado',
    isTop: false,
    title: 'Ceviche al Ají Amarillo Ahumado',
    price: '35.00',
    sizes: [
      { name: 'Fuente Mediana', price: '35.00' },
      { name: 'Fuente Grande', price: '65.00' }
    ],
    description: 'Elegante toque de ají amarillo ahumado que resalta un sabor insuperable.',
    image: 'https://images.unsplash.com/photo-1626132647523-66f5bf380027?q=80&w=800'
  },
  {
    id: 8,
    categoryId: 'ceviches',
    subCategory: 'Ceviches',
    tag: 'Para Compartir',
    isTop: false,
    title: 'Patacones Acevichados (10 unid)',
    price: '35.00',
    description: 'Patacones crujientes bañados con nuestro jugoso y cremoso ceviche de la casa.',
    image: 'https://images.unsplash.com/photo-1619603364937-8d7af4160472?q=80&w=800'
  },
  
  // LECHES DE TIGRE Y ASADOS
  {
    id: 9,
    categoryId: 'ceviches',
    subCategory: 'Leches de Tigre y Asados',
    tag: 'Firme',
    isTop: false,
    title: 'Leche de Tigre',
    price: '18.00',
    description: 'Concentrado de ceviche súper refrescante, limón, ají y sazón norteña.',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=800'
  },
  {
    id: 10,
    categoryId: 'ceviches',
    subCategory: 'Leches de Tigre y Asados',
    tag: 'Poderoso',
    isTop: false,
    title: 'Leche de Pantera',
    price: '20.00',
    description: 'El auténtico concentrado con conchas negras fresquísimas, puro vigor natural.',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=800'
  },
  {
    id: 11,
    categoryId: 'ceviches',
    subCategory: 'Leches de Tigre y Asados',
    tag: 'Recomendado',
    isTop: false,
    title: 'Leche de Tigre Especial',
    price: '22.00',
    description: 'Nuestra clásica leche de tigre potenciada con trozos de mariscos y chicharrón de pescado.',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=800'
  },
  {
    id: 12,
    categoryId: 'ceviches',
    subCategory: 'Leches de Tigre y Asados',
    tag: 'Exclusivo',
    isTop: true,
    title: 'Conchas Negras Asadas',
    price: '45.00',
    description: 'Las conchas negras hechas a las brasas con toque norteño, limón e ingredientes secretos.',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&h=500&q=80'
  },

  // PLATOS DE FONDO
  {
    id: 201,
    categoryId: 'fondos',
    subCategory: 'Fondo Arroces',
    tag: 'Favorito',
    isTop: true,
    title: 'Arroz con Mariscos',
    price: '35.00',
    sizes: [
      { name: 'Fuente Mediana / Porción', price: '35.00' },
      { name: 'Fuente Grande', price: '65.00' }
    ],
    description: 'Arroz sazonado cocido con un abundante surtido de mariscos y toques de culantro.',
    image: 'https://images.unsplash.com/photo-1534080564607-198f9dd5d61a?q=80&w=800'
  },
  {
    id: 202,
    categoryId: 'fondos',
    subCategory: 'Fondo Arroces',
    tag: 'Oriental',
    isTop: false,
    title: 'Arroz Chaufa de Mariscos',
    price: '35.00',
    sizes: [
      { name: 'Fuente Mediana', price: '35.00' },
      { name: 'Fuente Grande', price: '65.00' }
    ],
    description: 'Arroz chaufa al wok con mariscos frescos, cebollita china y especias orientales.',
    image: 'https://images.unsplash.com/photo-1534080564607-198f9dd5d61a?q=80&w=800'
  },
  {
    id: 203,
    categoryId: 'fondos',
    subCategory: 'Fondo Arroces',
    tag: 'Al Wok',
    isTop: false,
    title: 'Arroz Chaufa de Pescado',
    price: '35.00',
    sizes: [
      { name: 'Fuente Mediana', price: '35.00' },
      { name: 'Fuente Grande', price: '65.00' }
    ],
    description: 'Fusión criolla con trozados fritos de pescado en chaufa flambeado.',
    image: 'https://images.unsplash.com/photo-1534080564607-198f9dd5d61a?q=80&w=800'
  },
  {
    id: 204,
    categoryId: 'fondos',
    subCategory: 'Fondo Arroces',
    tag: 'Casero',
    isTop: false,
    title: 'Arroz Chaufa de Pollo',
    price: '35.00',
    sizes: [
      { name: 'Fuente Mediana', price: '35.00' },
      { name: 'Fuente Grande', price: '65.00' }
    ],
    description: 'Arroz chaufa clásico con trozos de pechuga de pollo.',
    image: 'https://images.unsplash.com/photo-1534080564607-198f9dd5d61a?q=80&w=800'
  },
  {
    id: 205,
    categoryId: 'fondos',
    subCategory: 'Fondo Arroces',
    tag: 'Mar y Tierra',
    isTop: true,
    title: 'Arroz Chaufa Mar y Tierra (pollo, carne, mariscos)',
    price: '40.00',
    sizes: [
      { name: 'Fuente Mediana', price: '40.00' },
      { name: 'Fuente Grande', price: '70.00' }
    ],
    description: 'Chaufa de la casa con pollo, carne de res tender beef y mariscos flambeados.',
    image: 'https://images.unsplash.com/photo-1534080564607-198f9dd5d61a?q=80&w=800'
  },
  {
    id: 206,
    categoryId: 'fondos',
    subCategory: 'Fondo Arroces',
    tag: 'Conchas Negras',
    isTop: true,
    title: 'Arroz con Conchas Negras',
    price: '45.00',
    sizes: [
      { name: 'Fuente Mediana', price: '45.00' },
      { name: 'Fuente Grande', price: '75.00' }
    ],
    description: 'Arroz graneado cargado con exquisitas conchas negras frescas y especias piuranas.',
    image: 'https://images.unsplash.com/photo-1534080564607-198f9dd5d61a?q=80&w=800'
  },
  {
    id: 207,
    categoryId: 'fondos',
    subCategory: 'Fondo Arroces',
    tag: 'Power',
    isTop: true,
    title: 'Arroz con Mariscos Power (mariscos + conchas negras)',
    price: '45.00',
    sizes: [
      { name: 'Fuente Mediana', price: '45.00' },
      { name: 'Fuente Grande', price: '75.00' }
    ],
    description: 'Arroz con mariscos clásico potenciado con un shot vigoroso de conchas negras líquidas.',
    image: 'https://images.unsplash.com/photo-1534080564607-198f9dd5d61a?q=80&w=800'
  },
  {
    id: 208,
    categoryId: 'fondos',
    subCategory: 'Fondo Arroces',
    tag: 'Sensación',
    isTop: false,
    title: 'Arroz con Langostinos',
    price: '35.00',
    sizes: [
      { name: 'Fuente Mediana', price: '35.00' },
      { name: 'Fuente Grande', price: '65.00' }
    ],
    description: 'Sabroso arroz norteño con langostinos salteados en salsa de especias secretas.',
    image: 'https://images.unsplash.com/photo-1534080564607-198f9dd5d61a?q=80&w=800'
  },
  
  // CHICHARRONES AND NORTHERN PLATES IN FONDO
  {
    id: 209,
    categoryId: 'fondos',
    subCategory: 'Fondo Chicharrones',
    tag: 'Muy Crocante',
    isTop: false,
    title: 'Chicharrón de Pescado',
    price: '40.00',
    sizes: [
      { name: 'Fuente Mediana', price: '40.00' },
      { name: 'Fuente Grande', price: '70.00' }
    ],
    description: 'Trocitos crujientes de pescados frescos, servido con yucas doradas y sarsa.',
    image: 'https://images.unsplash.com/photo-1534080564607-198f9dd5d61a?q=80&w=800'
  },
  {
    id: 210,
    categoryId: 'fondos',
    subCategory: 'Fondo Chicharrones',
    tag: 'Frito Premium',
    isTop: true,
    title: 'Chicharrón Mixto',
    price: '45.00',
    sizes: [
      { name: 'Fuente Mediana', price: '45.00' },
      { name: 'Fuente Grande', price: '75.00' }
    ],
    description: 'Inigualable surtido crocante de pescado con mariscos, yucas fritas y salsa criolla.',
    image: 'https://images.unsplash.com/photo-1534080564607-198f9dd5d61a?q=80&w=800'
  },
  {
    id: 211,
    categoryId: 'fondos',
    subCategory: 'Fondo Chicharrones',
    tag: 'Económico',
    isTop: false,
    title: 'Chicharrón de Pota',
    price: '30.00',
    sizes: [
      { name: 'Fuente Mediana', price: '30.00' },
      { name: 'Fuente Grande', price: '55.00' }
    ],
    description: 'Crocantes aros de pota seleccionada frita, con sarsa y yucas.',
    image: 'https://images.unsplash.com/photo-1534080564607-198f9dd5d61a?q=80&w=800'
  },
  {
    id: 212,
    categoryId: 'fondos',
    subCategory: 'Fondo Chicharrones',
    tag: 'Pristino',
    isTop: false,
    title: 'Chicharrón de Langostinos',
    price: '40.00',
    sizes: [
      { name: 'Fuente Mediana', price: '40.00' },
      { name: 'Fuente Grande', price: '70.00' }
    ],
    description: 'Langostinos frescos de criadero rebosados en panko fritos en aceite limpio.',
    image: 'https://images.unsplash.com/photo-1534080564607-198f9dd5d61a?q=80&w=800'
  },
  {
    id: 213,
    categoryId: 'fondos',
    subCategory: 'Fondo Chicharrones',
    tag: 'Familiar',
    isTop: false,
    title: 'Chicharrón de Pollo',
    price: '40.00',
    sizes: [
      { name: 'Fuente Mediana', price: '40.00' },
      { name: 'Fuente Grande', price: '70.00' }
    ],
    description: 'Pechuga marinada con especias de la casa frita al punto perfecto crocante.',
    image: 'https://images.unsplash.com/photo-1534080564607-198f9dd5d61a?q=80&w=800'
  },
  {
    id: 214,
    categoryId: 'fondos',
    subCategory: 'Fondo Criollos de Talara',
    tag: 'Bandera de Talara',
    isTop: true,
    title: 'Seco de Chabelo',
    price: '35.00',
    sizes: [
      { name: 'Fuente Mediana', price: '35.00' },
      { name: 'Fuente Grande', price: '65.00' }
    ],
    description: 'Plátano verde frito y machacado con jugosa carne de res aliñada al norte extreme.',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&h=500&q=80'
  },
  {
    id: 215,
    categoryId: 'fondos',
    subCategory: 'Fondo Criollos de Talara',
    tag: 'Poder Criollo',
    isTop: true,
    title: 'Majarisco',
    price: '35.00',
    sizes: [
      { name: 'Fuente Mediana', price: '35.00' },
      { name: 'Fuente Grande', price: '65.00' }
    ],
    description: 'Especial norteño de plátano verde machacado cubierto con suntuosa salsa de mariscos rojos con picor.',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&h=500&q=80'
  },
  {
    id: 216,
    categoryId: 'fondos',
    subCategory: 'Fondo Criollos de Talara',
    tag: 'Sabor Tradicional',
    isTop: true,
    title: 'Majado de Yuca c/ Chicharrón de Chancho',
    price: '40.00',
    sizes: [
      { name: 'Fuente Mediana', price: '40.00' },
      { name: 'Fuente Grande', price: '70.00' }
    ],
    description: 'Yucas tiernas machacadas aliñadas y coronadas con chicharrón de cerdo crujiente.',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&h=500&q=80'
  },
  {
    id: 217,
    categoryId: 'fondos',
    subCategory: 'Guisos y Especialidades',
    tag: 'Fusión',
    isTop: false,
    title: 'Patacones c/ Salsa de Mariscos (10 unid.)',
    price: '40.00',
    description: 'Diez patacones gruesos y crujientes cubiertos de suntuosa salsa roja de mariscos.',
    image: 'https://images.unsplash.com/photo-1619603364937-8d7af4160472?q=80&w=800'
  },
  {
    id: 218,
    categoryId: 'fondos',
    subCategory: 'Guisos y Especialidades',
    tag: 'Sabor del Mar',
    isTop: true,
    title: 'Pescado Frito (cabrilla)',
    price: '40.00',
    description: 'Cabrilla entera fresca frita, acompañada de yucas doradas, arroz y sarsa.',
    image: 'https://images.unsplash.com/photo-1534080564607-198f9dd5d61a?q=80&w=800'
  },
  {
    id: 219,
    categoryId: 'fondos',
    subCategory: 'Guisos y Especialidades',
    tag: 'Recomendado',
    isTop: false,
    title: 'Pescado Frito con Salsa de Mariscos',
    price: '50.00',
    description: 'Filete o entero frito bajo una tremenda salsa especial salpicada de mariscos.',
    image: 'https://images.unsplash.com/photo-1534080564607-198f9dd5d61a?q=80&w=800'
  },
  {
    id: 220,
    categoryId: 'fondos',
    subCategory: 'Guisos y Especialidades',
    tag: 'Del mar a la mesa',
    isTop: false,
    title: 'Jalea de Pescado',
    price: '50.00',
    description: 'Filetes fritos montados con sarsa criolla de cebolla morada fresca.',
    image: 'https://images.unsplash.com/photo-1534080564607-198f9dd5d61a?q=80&w=800'
  },
  {
    id: 221,
    categoryId: 'fondos',
    subCategory: 'Guisos y Especialidades',
    tag: 'Marino Extremo',
    isTop: true,
    title: 'Jalea Mixta',
    price: '60.00',
    description: 'Un pilar de frituras marinas crocantes acompañadas de yucas cocidas y sarsa de limón.',
    image: 'https://images.unsplash.com/photo-1534080564607-198f9dd5d61a?q=80&w=800'
  },
  {
    id: 222,
    categoryId: 'fondos',
    subCategory: 'Sopas del Point',
    tag: 'Suave Sabor',
    isTop: true,
    title: 'Sudado de Pescado (cabrilla)',
    price: '40.00',
    description: 'Jugoso sudado hirviendo de cabrilla con ají escabeche y yucas tiernas.',
    image: 'https://images.unsplash.com/photo-1534080564607-198f9dd5d61a?q=80&w=800'
  },
  {
    id: 223,
    categoryId: 'fondos',
    subCategory: 'Sopas del Point',
    tag: 'Exuberante',
    isTop: true,
    title: 'Parihuela',
    price: '60.00',
    description: 'Poderoso concentrado caliente con cangrejo entero, mariscos variados y filete de pescado.',
    image: 'https://images.unsplash.com/photo-1534080564607-198f9dd5d61a?q=80&w=800'
  },
  {
    id: 224,
    categoryId: 'fondos',
    subCategory: 'Sopas del Point',
    tag: 'Chupe Clásico',
    isTop: false,
    title: 'Chupe de Langostinos',
    price: '40.00',
    description: 'Sopa tradicional limeño-norteña con abundantes langostinos, leche, habas picadas y huevo furtivo.',
    image: 'https://images.unsplash.com/photo-1534080564607-198f9dd5d61a?q=80&w=800'
  },
  {
    id: 225,
    categoryId: 'fondos',
    subCategory: 'Sopas del Point',
    tag: 'Caserito',
    isTop: false,
    title: 'Chupe de Pescado',
    price: '45.00',
    description: 'Chupe concentrado con filete de pescado fresco deshuesado y hierbas norteñas.',
    image: 'https://images.unsplash.com/photo-1534080564607-198f9dd5d61a?q=80&w=800'
  },
  {
    id: 226,
    categoryId: 'fondos',
    subCategory: 'Sopas del Point',
    tag: 'Poder Extremo',
    isTop: true,
    title: 'Chupe Mixto (pescado, mariscos, cangrejo ó langosta)',
    price: '60.00',
    description: 'El rey de los chupes con filetes, mariscos y cangrejo o langosta según estacionalidad.',
    image: 'https://images.unsplash.com/photo-1534080564607-198f9dd5d61a?q=80&w=800'
  },
  {
    id: 227,
    categoryId: 'fondos',
    subCategory: 'Guisos y Especialidades',
    tag: 'Fino',
    isTop: false,
    title: 'Pulpo al Olivo',
    price: '40.00',
    description: 'Pulpo tierno cortado en láminas marinadas con limón y cubierto por nuestra rica salsa de aceituna botija.',
    image: 'https://images.unsplash.com/photo-1534080564607-198f9dd5d61a?q=80&w=800'
  },
  {
    id: 228,
    categoryId: 'fondos',
    subCategory: 'Guisos y Especialidades',
    tag: 'Coctel',
    isTop: false,
    title: 'Cóctel de Langostinos',
    price: '30.00',
    description: 'Vasito o copa repleta de langostinos en salsa rosa de la casa con palta.',
    image: 'https://images.unsplash.com/photo-1534080564607-198f9dd5d61a?q=80&w=800'
  },
  {
    id: 229,
    categoryId: 'fondos',
    subCategory: 'Guisos y Especialidades',
    tag: 'Criollo',
    isTop: false,
    title: 'Picante de Mariscos',
    price: '35.00',
    description: 'Mariscos selectos en crema criolla picante con papas sancochadas.',
    image: 'https://images.unsplash.com/photo-1534080564607-198f9dd5d61a?q=80&w=800'
  },
  {
    id: 230,
    categoryId: 'fondos',
    subCategory: 'Guisos y Especialidades',
    tag: 'Económico',
    isTop: false,
    title: 'Milanesa de Pescado',
    price: '35.00',
    description: 'Filete sobrosamente apanado y frito servido con arroz y papas.',
    image: 'https://images.unsplash.com/photo-1534080564607-198f9dd5d61a?q=80&w=800'
  },
  {
    id: 231,
    categoryId: 'fondos',
    subCategory: 'Guisos y Especialidades',
    tag: 'Saludable',
    isTop: false,
    title: 'Pescado a la Plancha',
    price: '30.00',
    description: 'Filete a la plancha perfumado con ajo aceite de oliva, arroz y verduras frescas.',
    image: 'https://images.unsplash.com/photo-1534080564607-198f9dd5d61a?q=80&w=800'
  },
  {
    id: 232,
    categoryId: 'fondos',
    subCategory: 'Guisos y Especialidades',
    tag: 'Ligero',
    isTop: false,
    title: 'Tortilla de Langostinos',
    price: '35.00',
    description: 'Tortilla de huevo esponjosa rellena de langostinos salteados de primera.',
    image: 'https://images.unsplash.com/photo-1534080564607-198f9dd5d61a?q=80&w=800'
  },
  {
    id: 233,
    categoryId: 'fondos',
    subCategory: 'Criollos Tradicionales',
    tag: 'Bandera del Perú',
    isTop: true,
    title: 'Lomo Saltado',
    price: '25.00',
    description: 'Finos trozos de carne de res salteada con cebolla criolla, tomate en gajos y papas fritas generosas.',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&h=500&q=80'
  },
  {
    id: 234,
    categoryId: 'fondos',
    subCategory: 'Criollos Tradicionales',
    tag: 'Recomendación',
    isTop: true,
    title: 'Saltado Mixto (carne+langostino+pulpo)',
    price: '35.00',
    description: 'Firme salteado al wok que combina finos cortes de res, langostino y láminas de pulpo tierno.',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&h=500&q=80'
  },
  {
    id: 235,
    categoryId: 'fondos',
    subCategory: 'Criollos Tradicionales',
    tag: 'Sabor Casero',
    isTop: false,
    title: 'Pollo Saltado',
    price: '25.00',
    description: 'Trozos de pechuga salteados al wok con arroz graneado caliente y papas fritas.',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&h=500&q=80'
  },
  {
    id: 236,
    categoryId: 'fondos',
    subCategory: 'Causas Norteñas',
    tag: 'Fría',
    isTop: false,
    title: 'Causa de Pollo',
    price: '35.00',
    description: 'Masa de papa amarilla al limón y ají rellena de pollo deshilachado y palta.',
    image: 'https://images.unsplash.com/photo-1626132647523-66f5bf380027?q=80&w=800'
  },
  {
    id: 237,
    categoryId: 'fondos',
    subCategory: 'Causas Norteñas',
    tag: 'Favorito',
    isTop: true,
    title: 'Causa Acevichada',
    price: '35.00',
    description: 'Nuestra deliciosa causa de papa amarilla coronada con ceviche norteño de pescado.',
    image: 'https://images.unsplash.com/photo-1626132647523-66f5bf380027?q=80&w=800'
  },
  {
    id: 238,
    categoryId: 'fondos',
    subCategory: 'Causas Norteñas',
    tag: 'Especial',
    isTop: false,
    title: 'Causa de Langostinos',
    price: '35.00',
    description: 'Masa de causa rellena de langostinos en salsa golf y palta cremosa.',
    image: 'https://images.unsplash.com/photo-1626132647523-66f5bf380027?q=80&w=800'
  },
  {
    id: 239,
    categoryId: 'fondos',
    subCategory: 'Causas Norteñas',
    tag: 'Fina',
    isTop: true,
    title: 'Causa de Pulpo al Olivo',
    price: '35.00',
    description: 'Deliciosa causa de la casa vestida con láminas de pulpo marinadas en salsa de aceitunas.',
    image: 'https://images.unsplash.com/photo-1626132647523-66f5bf380027?q=80&w=800'
  },

  // COMBOS
  {
    id: 301,
    categoryId: 'combos',
    tag: 'Súper Promo',
    isTop: true,
    title: 'Dúos Marinos',
    price: '45.00',
    description: 'Elige 2 de estos clásicos: Ceviche de Pescado, Arroz con Mariscos, Chicharrón de Pescado, Chaufa de Mariscos o Majarisco.',
    image: 'https://images.unsplash.com/photo-1534080564607-198f9dd5d61a?q=80&w=800'
  },
  {
    id: 302,
    categoryId: 'combos',
    tag: 'Banquete',
    isTop: true,
    title: 'Tríos Marinos',
    price: '60.00',
    description: 'Combina 3 de estos clásicos: Ceviche de Pescado, Arroz con Mariscos, Chicharrón de Pescado, Chaufa de Mariscos o Majarisco.',
    image: 'https://images.unsplash.com/photo-1534080564607-198f9dd5d61a?q=80&w=800'
  },
  {
    id: 303,
    categoryId: 'combos',
    tag: 'Fusión',
    isTop: false,
    title: 'Combo Mar y Tierra (chaufa de mariscos y lomo saltado)',
    price: '45.00',
    description: 'El cruce marino y terrestre definitivo: Chaufa de mariscos acoplado con jugoso lomo saltado.',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&h=500&q=80'
  },
  {
    id: 304,
    categoryId: 'combos',
    tag: 'Popular',
    isTop: false,
    title: 'Dúo Carretillero (ceviche de pescado + chicharrón de pota)',
    price: '35.00',
    description: 'Asociación carretillera perfecta de ceviche súper helado con chicharrón de pota crujiente.',
    image: 'https://images.unsplash.com/photo-1534080564607-198f9dd5d61a?q=80&w=800'
  },
  {
    id: 305,
    categoryId: 'combos',
    tag: 'Achorado',
    isTop: true,
    title: 'Trío Achorado (ceviche de pescado + chicharrón de pota + causa)',
    price: '50.00',
    description: 'Combinado definitivo: Ceviche de pescado del día + Chicharrón de pota dorado + Causa fría norteña.',
    image: 'https://images.unsplash.com/photo-1534080564607-198f9dd5d61a?q=80&w=800'
  },
  {
    id: 306,
    categoryId: 'combos',
    tag: 'Criollazo',
    isTop: true,
    title: 'Dúo Criollo (seco de chabelo + chicharrón de chancho con majado de yuca)',
    price: '45.00',
    description: 'Auténtico sabor de Talara: Seco de chabelo con chicharrón de chancho con tierno majado de yuca.',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&h=500&q=80'
  },

  // GUARNICIONES
  {
    id: 401,
    categoryId: 'guarniciones',
    tag: 'Extra',
    isTop: false,
    title: 'Arroz',
    price: '5.00',
    description: 'Porción individual de arroz graneado caliente de la casa.',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=800'
  },
  {
    id: 402,
    categoryId: 'guarniciones',
    tag: 'De Piura',
    isTop: false,
    title: 'Chifles',
    price: '5.00',
    description: 'Porción de chifles norteños fritos de plátano verde.',
    image: 'https://images.unsplash.com/photo-1619603364937-8d7af4160472?q=80&w=800'
  },
  {
    id: 403,
    categoryId: 'guarniciones',
    tag: 'Crocante',
    isTop: false,
    title: 'Yucas Fritas',
    price: '8.00',
    description: 'Yucas seleccionadas de la región hervidas y fritas al momento.',
    image: 'https://images.unsplash.com/photo-1619603364937-8d7af4160472?q=80&w=800'
  },
  {
    id: 404,
    categoryId: 'guarniciones',
    tag: 'Tradicional',
    isTop: false,
    title: 'Patacones',
    price: '8.00',
    description: 'Plátanos verdes machacados fritos dos veces, calientes.',
    image: 'https://images.unsplash.com/photo-1619603364937-8d7af4160472?q=80&w=800'
  },

  // RONDAS
  {
    id: 501,
    categoryId: 'rondas',
    tag: 'Para 2 a 3 personas',
    isTop: true,
    title: 'Ronda Marina',
    price: '95.00',
    description: 'El mejor combinado del mar: Ceviche de pescado clásico junto a generoso Arroz con mariscos.',
    image: 'https://images.unsplash.com/photo-1534080564607-198f9dd5d61a?q=80&w=800'
  },
  {
    id: 502,
    categoryId: 'rondas',
    tag: 'Para 3 a 4 personas',
    isTop: true,
    title: 'Ronda Criolla',
    price: '95.00',
    description: 'El gran banquete de tierra: Seco de chabelo, majado de yuca con chicharrón de chancho, carne aliñada, chicharrón de pollo y tamales verdes.',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&h=500&q=80'
  },

  // RECOMENDACIONES DEL CHEF
  {
    id: 601,
    categoryId: 'chef',
    tag: 'Afrodisiaco',
    isTop: true,
    title: 'Dúo Afrodisiaco (ceviche de conchas negras + arroz con conchas negras)',
    price: '55.00',
    description: 'Perfecta unión de nuestro ceviche negro energético junto a un humeante arroz cubierto de conchas negras.',
    image: 'https://images.unsplash.com/photo-1534080564607-198f9dd5d61a?q=80&w=800'
  },
  {
    id: 602,
    categoryId: 'chef',
    tag: 'Fino',
    isTop: false,
    title: 'Filete de Pescado a la Mantequilla y Finas Hierbas',
    price: '45.00',
    description: 'Ligero filete al grill embebido de fina mantequilla derretida de hierbas seleccionadas.',
    image: 'https://images.unsplash.com/photo-1534080564607-198f9dd5d61a?q=80&w=800'
  },
  {
    id: 603,
    categoryId: 'chef',
    tag: 'Elegancia Marina',
    isTop: true,
    title: 'Langosta a la Parrilla en Salsa de Mariscos',
    price: '50.00',
    description: 'Colita de langosta premium a las brasas bañada de salsa de coral y mariscos surtidos.',
    image: 'https://images.unsplash.com/photo-1534080564607-198f9dd5d61a?q=80&w=800'
  },
  {
    id: 604,
    categoryId: 'chef',
    tag: 'Fusión',
    isTop: false,
    title: 'Tacu Tacu en Salsa de Mariscos',
    price: '40.00',
    description: 'Masa frita dorada de frejol con arroz coronado con abundante suntuosidad de mariscos rojos.',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&h=500&q=80'
  },
  {
    id: 605,
    categoryId: 'chef',
    tag: 'Muy Criollo',
    isTop: true,
    title: 'Tacu Tacu con Lomito Saltado',
    price: '40.00',
    description: 'Crujiente tacu tacu bañado con el jugoso flambeado de nuestro lomo saltado.',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&h=500&q=80'
  },

  // BEBIDAS ALCOHOLICAS
  {
    id: 701,
    categoryId: 'bebidas',
    subCategory: 'Bebidas Alcoholicas',
    tag: 'Cerveza',
    isTop: false,
    title: 'Cerveza Corona 355ml',
    price: '10.00',
    description: 'Botella personal fría de Corona.',
    image: 'https://images.unsplash.com/photo-1600788886242-5c96aabe3757?q=80&w=800'
  },
  {
    id: 702,
    categoryId: 'bebidas',
    subCategory: 'Bebidas Alcoholicas',
    tag: 'Cerveza Premium',
    isTop: false,
    title: 'Cerveza Stella Artois 355ml',
    price: '10.00',
    description: 'Refrescante sabor europeo Stella Artois bien helada.',
    image: 'https://images.unsplash.com/photo-1600788886242-5c96aabe3757?q=80&w=800'
  },
  {
    id: 703,
    categoryId: 'bebidas',
    subCategory: 'Bebidas Alcoholicas',
    tag: 'La de Siempre',
    isTop: true,
    title: 'Cerveza Cusqueña (variedad) 620ml',
    price: '11.00',
    description: 'Variedades Cusqueña Dorada, Trigo, Negra o Doble Malta.',
    image: 'https://images.unsplash.com/photo-1600788886242-5c96aabe3757?q=80&w=800'
  },
  {
    id: 704,
    categoryId: 'bebidas',
    subCategory: 'Bebidas Alcoholicas',
    tag: 'De la Casa',
    isTop: false,
    title: 'Cerveza Pilsen Callao 630ml',
    price: '10.00',
    description: 'Clásica Pilsen bien fría para levantar el brindis.',
    image: 'https://images.unsplash.com/photo-1600788886242-5c96aabe3757?q=80&w=800'
  },
  {
    id: 705,
    categoryId: 'bebidas',
    subCategory: 'Bebidas Alcoholicas',
    tag: 'Cerveza',
    isTop: false,
    title: 'Cerveza Cristal 650ml',
    price: '10.00',
    description: 'La cerveza de la tradición Cristal helada.',
    image: 'https://images.unsplash.com/photo-1600788886242-5c96aabe3757?q=80&w=800'
  },

  // BEBIDAS NO ALCOHOLICAS
  {
    id: 706,
    categoryId: 'bebidas',
    subCategory: 'Bebidas No Alcoholicas',
    tag: 'Refresco',
    isTop: false,
    title: 'Agua sin gas personal 600ml',
    price: '3.50',
    description: 'Agua desmineralizada fría de 600ml.',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=800'
  },
  {
    id: 707,
    categoryId: 'bebidas',
    subCategory: 'Bebidas No Alcoholicas',
    tag: 'Gaseosa',
    isTop: false,
    title: 'Gaseosa personal (Inca Kola, Coca Cola, Fanta, Sprite)',
    price: '5.00',
    description: 'Sabor refrescante personalizado en botella de plástico bien templada de refrigeradora.',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=800'
  },
  {
    id: 708,
    categoryId: 'bebidas',
    subCategory: 'Bebidas No Alcoholicas',
    tag: 'Refresco',
    isTop: false,
    title: 'Gaseosa 1Lt (Inca Kola, Coca Cola)',
    price: '8.00',
    description: 'Botella de vidrio o plástico helada ideal para rellenar tus sedes con sabor.',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=800'
  },
  {
    id: 709,
    categoryId: 'bebidas',
    subCategory: 'Bebidas No Alcoholicas',
    tag: 'Familiar',
    isTop: false,
    title: 'Gaseosa 1.5Lt (Inca Kola, Coca Cola)',
    price: '12.00',
    description: 'Tamaño ideal familiar mediano.',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=800'
  },
  {
    id: 710,
    categoryId: 'bebidas',
    subCategory: 'Bebidas No Alcoholicas',
    tag: 'Grande Extra',
    isTop: false,
    title: 'Gaseosa 3Lt (Inca Kola, Coca Cola)',
    price: '20.00',
    description: 'Inmensa botella de 3 litros ideal para grupos de amigos grandes en mesa.',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=800'
  },
  {
    id: 711,
    categoryId: 'bebidas',
    subCategory: 'Bebidas No Alcoholicas',
    tag: 'Power',
    isTop: false,
    title: 'Powerade, Gatorade 500ml',
    price: '4.00',
    description: 'Bebida deportiva rehidratante mineral de 500ml.',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=800'
  },
  {
    id: 712,
    categoryId: 'bebidas',
    subCategory: 'Bebidas No Alcoholicas',
    tag: 'Energía',
    isTop: false,
    title: 'Red Bull / Monster Energy',
    price: '10.00',
    description: 'Shot energético frío para revitalizar tu tarde o noche.',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=800'
  },
  {
    id: 713,
    categoryId: 'bebidas',
    subCategory: 'Bebidas No Alcoholicas',
    tag: 'Limonada',
    isTop: false,
    title: 'Limonada Clásica 1Lt',
    price: '13.00',
    description: 'Frescos limones exprimidos al instante con almíbar de azúcar en jarra de 1 litro.',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=800'
  },
  {
    id: 714,
    categoryId: 'bebidas',
    subCategory: 'Bebidas No Alcoholicas',
    tag: 'Cherry',
    isTop: false,
    title: 'Limonada Cherry 1Lt',
    price: '14.00',
    description: 'Nuestra limonada clásica mezclada con un sutil e imperdible néctar de cerezas rojas.',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=800'
  },
  {
    id: 715,
    categoryId: 'bebidas',
    subCategory: 'Bebidas No Alcoholicas',
    tag: 'La Recomendada',
    isTop: true,
    title: 'Limonada Hierva Buena 1Lt',
    price: '15.00',
    description: 'Limonada fresca macerada con refrescante hierbabuena seleccionada de la casa Chachi.',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=800'
  },
  {
    id: 716,
    categoryId: 'bebidas',
    subCategory: 'Bebidas No Alcoholicas',
    tag: 'Frozen',
    isTop: false,
    title: 'Limonada Frozen 1Lt',
    price: '15.00',
    description: 'Limonada batida vigorosamente con abundante hielo granizado para sofocar el sol.',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=800'
  },
  {
    id: 717,
    categoryId: 'bebidas',
    subCategory: 'Bebidas No Alcoholicas',
    tag: 'Fruta',
    isTop: false,
    title: 'Maracuyá 1Lt',
    price: '15.00',
    description: 'Zumo de maracuyá premium natural licuado al momento con hielo.',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=800'
  },
  {
    id: 718,
    categoryId: 'bebidas',
    subCategory: 'Bebidas No Alcoholicas',
    tag: 'Caserito de la casa',
    isTop: true,
    title: 'Chicha Morada 1Lt',
    price: '15.00',
    description: 'Tradicional chicha morada de maíz hervido con canela, clavo de olor y cáscara de piña real.',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=800'
  }
];

export const HERO_SLIDES = [
  {
    id: 1,
    desktopTitle: 'EL POINT DE CHACHI',
    desktopText: 'El secreto de la mejor cevichería marina de Talara. Sabor de mar fresquísimo y puro estilo norteño.',
    mobileTitle: 'Chachi\'s',
    mobileSubtitle: 'Marino Norteño',
    image: '/banner-1.webp'
  },
  {
    id: 2,
    desktopTitle: 'CONCHAS NEGRAS Y MARISCOS',
    desktopText: 'La sazón costera favorita de la región con los ingredientes del día extraídos del mar de Talara.',
    mobileTitle: 'Frescura',
    mobileSubtitle: 'Sabor del Pacífico',
    image: '/banner-2.webp'
  },
  {
    id: 3,
    desktopTitle: 'TRADICIÓN TALAREÑA',
    desktopText: '¡Descubre el secreto de nuestra barra marina! Platos que conquistan paladares exigentes.',
    mobileTitle: 'Tradición',
    mobileSubtitle: '100% Talareño',
    image: '/banner-3.webp'
  }
];
