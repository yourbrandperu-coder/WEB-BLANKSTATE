export interface Swatch { name: string; hex: string; }
export interface ColorWithPhotos extends Swatch { photos: string[]; }

export interface Pack {
  num:          string;
  slug:         string;
  badge?:       string;
  name:         string;
  price:        string;
  priceNum:     number;
  qty:          string;
  unitCount:    number;
  unitType?:    string;
  unitLabels?:  string[];
  unitFits?:    (string[] | null)[];
  desc:         string;
  colorsNote?:  string | null;
  colors?:      ColorWithPhotos[] | null;
  swatches?:    Swatch[] | null;
  swatchesByFit?: Record<string, Swatch[]>;
  unitSwatches?: (Swatch[] | null)[];
  wsp:          string;
  thumb?:       string;
}

export interface SizeGuideData {
  note?: string;
  cols:  string[];
  rows:  string[][];
}

export interface SizeGuide {
  note?:  string;
  cols?:  string[];
  rows?:  string[][];
  byFit?: Record<string, SizeGuideData>;
  // Packs con prendas distintas: un cuadro por prenda en el panel.
  // cols/rows siguen definiendo los botones de talla.
  sections?: (SizeGuideData & { title: string })[];
}

// ─── DETALLES DE LA TELA (panel "Detalles" de cada ficha) ────────────────────
// Fuente: catálogos de fábrica (T-shirts, Franela, French Terry, Girl), dic-2026.
// El cuidado de lavado no figura en ningún catálogo: no se publica hasta tener el dato.
const ACABADOS_20 = 'Tapetera de hombro a hombro y cuello de rib de algodón';
const ORIGEN = 'Tela de Cotextsur, hecha en Perú';

export const PACK_DETAILS: Record<string, [string, string][]> = {
  'basicos':       [['Tela', 'Jersey 20/1, 100% algodón peinado reactivo'], ['Peso', '200 g. Liviana y transpirable'], ['Acabados', ACABADOS_20], ['Al tacto', 'Suave y fresca. Para todo el año en Lima'], ['Origen', ORIGEN]],
  'dama':          [['Tela', 'Jersey 20/1, algodón peinado reactivo'], ['Peso', '200 g. Liviana y transpirable'], ['Al tacto', 'Suave, corte dama con caída al cuerpo'],['Origen', ORIGEN]],
  'acid-wash':     [['Tela', 'Jersey 20/1 de algodón, con lavado Acid Wash'], ['Peso', '220 g'], ['Al tacto', 'Suave y lavado. Cada polo sale con un desteñido único'], ['Origen', ORIGEN]],
  'hoodies':       [['Tela', 'Franela 24/1 reactiva peinada, cepillada por dentro'], ['Peso', '320 g. Gramaje pesado'], ['Al tacto', 'Gruesa y abrigadora, más que un jersey'], ['Origen', ORIGEN]],
  'pima':          [['Tela', 'Jersey 24/1, 100% algodón Pima peinado reactivo'], ['Peso', '180 g. Fina y con buena caída'], ['Acabados', 'Tapetera de hombro a hombro'], ['Al tacto', 'Suave desde el primer uso. No encoge ni pierde forma'], ['Origen', 'Algodón peruano de fibra larga']],
  'medium-cotton': [['Tela', 'Jersey 15/1 Medium Cotton'], ['Peso', '280 g. Más densa que un polo de tienda'], ['Al tacto', 'Con estructura y buena caída'], ['Origen', ORIGEN]],
  'high-cotton':   [['Tela', 'Jersey 11/1 High Cotton: el más grueso del catálogo'], ['Peso', '320 g. No se transparenta'], ['Al tacto', 'Con cuerpo y buena caída. Mantiene la forma'], ['Origen', ORIGEN]],
  'invierno':      [['Tela', 'Franela 24/1 reactiva peinada en hoodie y pantalón · polo jersey 20/1 de regalo'], ['Peso', 'Hoodie 320 g · pantalón 350 g · polo 200 g'], ['Al tacto', 'Gruesa y abrigadora. Pantalón de corte recto'], ['Origen', ORIGEN]],
  'casaca-zip':    [['Tela', 'French Terry 3 hilos, algodón peinado reactivo'], ['Peso', '450 g. Gramaje pesado'], ['Corte', 'Boxy: cuadrado, con hombro caído'], ['Cuello', 'Alto, con medio cierre metálico plateado. Se usa parado o doblado'], ['Acabados', 'Puños y pretina anchos en rib']],
};

// Envíos y pago (confirmados por Ozzie, 2026-12-03)
export const SHIPPING_INFO: [string, string][] = [
  ['Lima', 'Pides hoy y te llega en 24–48 h'],
  ['Provincias', 'Envíos a todo el Perú, en 3 a 5 días'],
  ['Pago', 'Yape, Plin o transferencia'],
];

// ─── CATÁLOGO DE PACKS ────────────────────────────────────────────────────────

export const PACKS: Record<string, Pack> = {
  '01': {
    num: '01', slug: 'basicos', badge: 'Más pedido',
    name: 'Pack Básicos',
    price: 'S/ 100', priceNum: 100, qty: '5 polos', unitCount: 5, unitType: 'Polo',
    desc: 'Los cortes que más rotan en el armario: Oversize con hombros caídos y largo generoso, Boxy cuadrado para un look más urbano, y Regular con caída estructurada para el día a día. Tela 20/1, 200g de algodón peinado reactivo — liviana, transpirable, ideal todo el año en Lima. Cinco polos para tener la semana cubierta sin repetir.',
    colorsNote: 'Colores disponibles según stock de temporada — te los confirmamos al pedir.',
    colors: null,
    swatches: [
      { name: 'Blanco',        hex: '#f6f5f6' },
      { name: 'PPT',           hex: '#f2ede3' },
      { name: 'Beige',         hex: '#e2d3bd' },
      { name: 'Verde Manzana', hex: '#abb3a3' },
      { name: 'Cocoa',         hex: '#ccaa8d' },
      { name: 'Plomo Plata',   hex: '#aaaaaa' },
      { name: 'Plomo Escolar', hex: '#343a4a' },
      { name: 'Marrón',        hex: '#503b30' },
      { name: 'Negro',         hex: '#1e1e1d' },
      { name: 'English Blue',  hex: '#295db7' },
      { name: 'Guinda',        hex: '#601822' },
      { name: 'Mauve',         hex: '#d9bdc0' },
      { name: 'Verde Militar', hex: '#a5ab96' },
      { name: 'Verde Botella', hex: '#1e2f27' },
      { name: 'Celeste',       hex: '#cfdbe5' },
      { name: 'Acero',         hex: '#162640' }
    ],
    swatchesByFit: {
      'Oversize': [
        { name: 'Blanco',        hex: '#f6f5f6' },
        { name: 'PPT',           hex: '#f2ede3' },
        { name: 'Beige',         hex: '#e2d3bd' },
        { name: 'Verde Manzana', hex: '#abb3a3' },
        { name: 'Cocoa',         hex: '#ccaa8d' },
        { name: 'Plomo Plata',   hex: '#aaaaaa' },
        { name: 'Plomo Escolar', hex: '#343a4a' },
        { name: 'Marrón',        hex: '#503b30' },
        { name: 'Negro',         hex: '#1e1e1d' },
        { name: 'English Blue',  hex: '#295db7' },
        { name: 'Guinda',        hex: '#601822' },
        { name: 'Mauve',         hex: '#d9bdc0' },
        { name: 'Verde Militar', hex: '#a5ab96' },
        { name: 'Verde Botella', hex: '#1e2f27' },
        { name: 'Celeste',       hex: '#cfdbe5' },
        { name: 'Acero',         hex: '#162640' }
      ],
      'Boxy': [
        { name: 'Blanco',        hex: '#f6f5f6' },
        { name: 'PPT',           hex: '#f2ede3' },
        { name: 'Beige',         hex: '#e2d3bd' },
        { name: 'Plomo Plata',   hex: '#aaaaaa' },
        { name: 'Plomo Escolar', hex: '#343a4a' },
        { name: 'Marrón',        hex: '#503b30' },
        { name: 'Negro',         hex: '#1e1e1d' },
        { name: 'Mauve',         hex: '#d9bdc0' },
        { name: 'Celeste',       hex: '#cfdbe5' },
        { name: 'English Blue',  hex: '#295db7' },
        { name: 'Acero',         hex: '#162640' }
      ],
      'Boxy Largo': [
        { name: 'Blanco',        hex: '#f6f5f6' },
        { name: 'PPT',           hex: '#f2ede3' },
        { name: 'Beige',         hex: '#e2d3bd' },
        { name: 'Plomo Plata',   hex: '#aaaaaa' },
        { name: 'Plomo Escolar', hex: '#343a4a' },
        { name: 'Marrón',        hex: '#503b30' },
        { name: 'Negro',         hex: '#1e1e1d' },
        { name: 'English Blue',  hex: '#295db7' },
        { name: 'Mauve',         hex: '#d9bdc0' },
        { name: 'Verde Militar', hex: '#a5ab96' },
        { name: 'Verde Botella', hex: '#1e2f27' },
        { name: 'Celeste',       hex: '#cfdbe5' },
        { name: 'Acero',         hex: '#162640' }
      ],
      'Regular': [
        { name: 'Blanco',        hex: '#f6f5f6' },
        { name: 'PPT',           hex: '#f2ede3' },
        { name: 'Plomo Plata',   hex: '#aaaaaa' },
        { name: 'Plomo Escolar', hex: '#343a4a' },
        { name: 'Marrón',        hex: '#503b30' },
        { name: 'Negro',         hex: '#1e1e1d' },
        { name: 'English Blue',  hex: '#295db7' },
        { name: 'Beige',         hex: '#e2d3bd' },
        { name: 'Verde Manzana', hex: '#abb3a3' },
        { name: 'Cocoa',         hex: '#ccaa8d' },
        { name: 'Mauve',         hex: '#d9bdc0' },
        { name: 'Verde Militar', hex: '#a5ab96' },
        { name: 'Verde Botella', hex: '#1e2f27' },
        { name: 'Celeste',       hex: '#cfdbe5' },
        { name: 'Acero',         hex: '#162640' },
        { name: 'Guinda',        hex: '#601822' }
      ]
    },
    thumb: '/PRODUCTOS/CATALOGO/OVERSIZE-20/Negro/2x3/1.webp',
    wsp: 'https://wa.me/51942418379?text=Hola%2C+quiero+el+Pack+B%C3%A1sicos+(5+polos+x+S%2F100)'
  },

  '02': {
    num: '02', slug: 'dama',
    name: 'Pack Dama',
    price: 'S/ 100', priceNum: 100, qty: '6 polos', unitCount: 6, unitType: 'Polo',
    desc: 'Seis polos en Corte Dama — entallado, con silueta femenina limpia. Tela 20/1, 200g de algodón peinado. El pack para renovar el armario de una vez — el que más prendas ofrece del catálogo.',
    colorsNote: 'Colores disponibles según stock de temporada.',
    colors: null,
    swatches: [
      { name: 'Negro',         hex: '#1a1a1a' },
      { name: 'Blanco',        hex: '#f5f5f5' },
      { name: 'PPT',           hex: '#EDE5D8' },
      { name: 'Beige Claro',   hex: '#d4c5a9' },
      { name: 'Mauve',         hex: '#c8a0a0' },
      { name: 'Plomo Escolar', hex: '#6b7280' },
      { name: 'English Blue',  hex: '#1e3a5f' },
      { name: 'Guinda',        hex: '#7c1d2e' },
      { name: 'Celeste',       hex: '#88C0D0' },
      { name: 'Verde Manzana', hex: '#7DB868' },
      { name: 'Rosado',        hex: '#f9a8d4' }
    ],
    thumb: '/PRODUCTOS/CATALOGO/DAMA/Negro/2x3/1.webp',
    wsp: 'https://wa.me/51942418379?text=Hola%2C+quiero+el+Pack+Dama+(6+polos+x+S%2F100)'
  },

  '03': {
    num: '03', slug: 'acid-wash', badge: 'Edición especial',
    name: 'Pack Acid Wash',
    price: 'S/ 110', priceNum: 110, qty: '5 polos', unitCount: 5, unitType: 'Polo',
    desc: 'Base Jersey 20/1, 220g con tratamiento Acid Wash. El proceso decolora la tela de forma controlada pero impredecible — cada polo sale con un patrón de desteñido único, ninguno igual. El efecto es sutil y natural, nada recargado. Para quien quiere carácter en el básico sin necesidad de estampado.',
    colorsNote: 'Cada polo es único por el proceso Acid Wash. El color que eliges es el tono base del desteñido.',
    swatches: null,
    colors: [
      { name: 'Negro',       hex: '#1a1a1a', photos: ['/PRODUCTOS/CATALOGO/ACID-WASH/NEGRO/1.webp','/PRODUCTOS/CATALOGO/ACID-WASH/NEGRO/2.webp','/PRODUCTOS/CATALOGO/ACID-WASH/NEGRO/3.webp','/PRODUCTOS/CATALOGO/ACID-WASH/NEGRO/4.webp'] },
      { name: 'Guinda',      hex: '#7c1d2e', photos: ['/PRODUCTOS/CATALOGO/ACID-WASH/GUINDA/1.webp','/PRODUCTOS/CATALOGO/ACID-WASH/GUINDA/2.webp','/PRODUCTOS/CATALOGO/ACID-WASH/GUINDA/3.webp','/PRODUCTOS/CATALOGO/ACID-WASH/GUINDA/4.webp'] },
      { name: 'Rojo',        hex: '#C0392B', photos: ['/PRODUCTOS/CATALOGO/ACID-WASH/ROJO/1.webp','/PRODUCTOS/CATALOGO/ACID-WASH/ROJO/2.webp','/PRODUCTOS/CATALOGO/ACID-WASH/ROJO/3.webp','/PRODUCTOS/CATALOGO/ACID-WASH/ROJO/4.webp'] },
      { name: 'Morado',      hex: '#7c3aed', photos: ['/PRODUCTOS/CATALOGO/ACID-WASH/MORADO/1.webp','/PRODUCTOS/CATALOGO/ACID-WASH/MORADO/2.webp','/PRODUCTOS/CATALOGO/ACID-WASH/MORADO/3.webp','/PRODUCTOS/CATALOGO/ACID-WASH/MORADO/4.webp'] },
      { name: 'Marrón',      hex: '#7c5c3e', photos: ['/PRODUCTOS/CATALOGO/ACID-WASH/MARRON/1.webp','/PRODUCTOS/CATALOGO/ACID-WASH/MARRON/2.webp','/PRODUCTOS/CATALOGO/ACID-WASH/MARRON/3.webp','/PRODUCTOS/CATALOGO/ACID-WASH/MARRON/4.webp'] },
      { name: 'Plomo Plata', hex: '#9FAAB5', photos: ['/PRODUCTOS/CATALOGO/ACID-WASH/PLOMO-PLATA/1.webp','/PRODUCTOS/CATALOGO/ACID-WASH/PLOMO-PLATA/2.webp','/PRODUCTOS/CATALOGO/ACID-WASH/PLOMO-PLATA/3.webp','/PRODUCTOS/CATALOGO/ACID-WASH/PLOMO-PLATA/4.webp'] },
      { name: 'Chicle',      hex: '#f48fb1', photos: ['/PRODUCTOS/CATALOGO/ACID-WASH/CHICLE/1.webp','/PRODUCTOS/CATALOGO/ACID-WASH/CHICLE/2.webp','/PRODUCTOS/CATALOGO/ACID-WASH/CHICLE/3.webp','/PRODUCTOS/CATALOGO/ACID-WASH/CHICLE/4.webp'] },
      { name: 'Gris',        hex: '#9ca3af', photos: ['/PRODUCTOS/CATALOGO/ACID-WASH/GRIS/1.webp','/PRODUCTOS/CATALOGO/ACID-WASH/GRIS/2.webp','/PRODUCTOS/CATALOGO/ACID-WASH/GRIS/3.webp','/PRODUCTOS/CATALOGO/ACID-WASH/GRIS/4.webp'] },
      { name: 'Acero',       hex: '#6B8599', photos: ['/PRODUCTOS/CATALOGO/ACID-WASH/ACERO/1.webp','/PRODUCTOS/CATALOGO/ACID-WASH/ACERO/2.webp','/PRODUCTOS/CATALOGO/ACID-WASH/ACERO/3.webp','/PRODUCTOS/CATALOGO/ACID-WASH/ACERO/4.webp'] },
      { name: 'Verde',       hex: '#4A7C59', photos: ['/PRODUCTOS/CATALOGO/ACID-WASH/VERDE/1.webp','/PRODUCTOS/CATALOGO/ACID-WASH/VERDE/2.webp','/PRODUCTOS/CATALOGO/ACID-WASH/VERDE/3.webp','/PRODUCTOS/CATALOGO/ACID-WASH/VERDE/4.webp'] },
      { name: 'Turquesa',    hex: '#4E9FBF', photos: ['/PRODUCTOS/CATALOGO/ACID-WASH/TURQUEZA/1.webp','/PRODUCTOS/CATALOGO/ACID-WASH/TURQUEZA/2.webp','/PRODUCTOS/CATALOGO/ACID-WASH/TURQUEZA/3.webp','/PRODUCTOS/CATALOGO/ACID-WASH/TURQUEZA/4.webp'] },
      { name: 'Naranja',     hex: '#E8640A', photos: ['/PRODUCTOS/CATALOGO/ACID-WASH/NARANJA/1.webp','/PRODUCTOS/CATALOGO/ACID-WASH/NARANJA/2.webp','/PRODUCTOS/CATALOGO/ACID-WASH/NARANJA/3.webp','/PRODUCTOS/CATALOGO/ACID-WASH/NARANJA/4.webp'] }
    ],
    thumb: '/PRODUCTOS/CATALOGO/ACID-WASH/NEGRO/2x3/1.webp',
    wsp: 'https://wa.me/51942418379?text=Hola%2C+quiero+el+Pack+Acid+Wash+(5+polos+x+S%2F110)'
  },

  '06': {
    num: '06', slug: 'hoodies',
    name: 'Pack Hoodies',
    price: 'S/ 100', priceNum: 100, qty: '2 hoodies', unitCount: 2, unitType: 'Hoodie',
    desc: 'Franela 24/1, 320 gramos — tela cepillada de gramaje pesado. Más abrigo que el jersey estándar, diferente al tacto. Dos cortes: Boxy para un look cuadrado y urbano, Oversize con hombros amplios y largo generoso. La polera para Lima de junio a septiembre.',
    colorsNote: 'Colores disponibles según stock de temporada.',
    colors: null,
    swatches: [
      { name: 'Negro',         hex: '#1a1a1a' },
      { name: 'Plomo Escolar', hex: '#6b7280' },
      { name: 'Plomo Plata',   hex: '#9FAAB5' },
      { name: 'Marrón',        hex: '#795548' },
      { name: 'Verde Botella', hex: '#1f4a2e' },
      { name: 'Acero',         hex: '#2E3F5C' },
      { name: 'Lila 69',       hex: '#C9B1D9' }
    ],
    swatchesByFit: {
      'Boxy': [
        { name: 'Negro',         hex: '#1a1a1a' },
        { name: 'Plomo Escolar', hex: '#6b7280' },
        { name: 'Plomo Plata',   hex: '#9FAAB5' },
        { name: 'Marrón',        hex: '#795548' },
        { name: 'Verde Botella', hex: '#1f4a2e' },
        { name: 'Acero',         hex: '#2E3F5C' },
        { name: 'Lila 69',       hex: '#C9B1D9' },
        { name: 'Celeste',       hex: '#88C0D0' },
        { name: 'Guinda',        hex: '#7c1d2e' }
      ],
      'Oversize': [
        { name: 'Negro',         hex: '#1a1a1a' },
        { name: 'Marrón',        hex: '#795548' },
        { name: 'Plomo Escolar', hex: '#6b7280' },
        { name: 'Plomo Plata',   hex: '#9FAAB5' },
        { name: 'Verde Botella', hex: '#1f4a2e' },
        { name: 'Beige',         hex: '#d4c5a9' },
        { name: 'Acero',         hex: '#2E3F5C' },
        { name: 'Celeste',       hex: '#88C0D0' },
        { name: 'Lila 69',       hex: '#C9B1D9' },
        { name: 'Guinda',        hex: '#7c1d2e' }
      ]
    },
    thumb: '/PRODUCTOS/CATALOGO/HOODIES-BOXY/Negro/2x3/1.webp',
    wsp: 'https://wa.me/51942418379?text=Hola%2C+quiero+el+Pack+Hoodies+(2+hoodies+x+S%2F100)'
  },

  '07': {
    num: '07', slug: 'pima', badge: 'Premium',
    name: 'Pack Pima Slim Fit',
    price: 'S/ 70', priceNum: 70, qty: '2 polos', unitCount: 2, unitType: 'Polo',
    desc: '100% algodón Pima peruano — la fibra larga que produce el mejor algodón del país. Suavidad real desde el primer uso, no encoge con el lavado, no pierde forma. Corte Slim Fit con caída limpia que funciona igual en trabajo o salida. Si usas polos todos los días y quieres sentir la diferencia, este es el punto de partida.',
    colorsNote: null,
    swatches: null,
    colors: [
      {
        name: 'Azul', hex: '#1a3a6e',
        photos: ['/PRODUCTOS/CATALOGO/PIMA%20SLIM%20FIT/AZUL/1.webp','/PRODUCTOS/CATALOGO/PIMA%20SLIM%20FIT/AZUL/2.webp','/PRODUCTOS/CATALOGO/PIMA%20SLIM%20FIT/AZUL/3.webp','/PRODUCTOS/CATALOGO/PIMA%20SLIM%20FIT/AZUL/4.webp']
      },
      {
        name: 'Negro', hex: '#111111',
        photos: ['/PRODUCTOS/CATALOGO/PIMA%20SLIM%20FIT/NEGRO/1.webp','/PRODUCTOS/CATALOGO/PIMA%20SLIM%20FIT/NEGRO/2.webp','/PRODUCTOS/CATALOGO/PIMA%20SLIM%20FIT/NEGRO/3.webp','/PRODUCTOS/CATALOGO/PIMA%20SLIM%20FIT/NEGRO/4.webp']
      }
    ],
    thumb: '/PRODUCTOS/CATALOGO/PIMA%20SLIM%20FIT/AZUL/2x3/1.webp',
    wsp: 'https://wa.me/51942418379?text=Hola%2C+quiero+el+Pack+Pima+Slim+Fit+(2+polos+x+S%2F70)'
  },

  '08': {
    num: '08', slug: 'medium-cotton',
    name: 'Pack Medium Cotton 280g',
    price: 'S/ 100', priceNum: 100, qty: '4 polos', unitCount: 4, unitType: 'Polo',
    desc: 'Tela 15/1, 280 gramos — notablemente más densa que un polo de tienda, con mejor caída y más estructura. Tres cortes en un pack: Oversize suelto, Boxy cuadrado y Regular clásico. Para quien quiere calidad diaria con versatilidad de siluetas.',
    colorsNote: 'Colores disponibles según stock.',
    colors: null,
    swatches: [
      { name: 'Negro',         hex: '#1e1e1d' },
      { name: 'Plomo Plata',   hex: '#aaaaaa' },
      { name: 'Plomo Escolar', hex: '#343a4a' },
      { name: 'Marrón',        hex: '#503b30' },
      { name: 'Verde Botella', hex: '#1e2f27' },
      { name: 'Verde Militar', hex: '#a5ab96' },
      { name: 'Celeste',       hex: '#cfdbe5' },
      { name: 'Blanco',        hex: '#f6f5f6' },
      { name: 'PPT',           hex: '#f2ede3' },
      { name: 'Beige Claro',   hex: '#DDD0B3' },
      { name: 'Acero',         hex: '#162640' },
      { name: 'Guinda',        hex: '#601822' }
    ],
    swatchesByFit: {
      'Oversize': [
        { name: 'Negro',         hex: '#1e1e1d' },
        { name: 'Plomo Plata',   hex: '#aaaaaa' },
        { name: 'Plomo Escolar', hex: '#343a4a' },
        { name: 'Marrón',        hex: '#503b30' },
        { name: 'Verde Botella', hex: '#1e2f27' },
        { name: 'Verde Militar', hex: '#a5ab96' },
        { name: 'Celeste',       hex: '#cfdbe5' },
        { name: 'Blanco',        hex: '#f6f5f6' },
        { name: 'PPT',           hex: '#f2ede3' },
        { name: 'Beige Claro',   hex: '#DDD0B3' },
        { name: 'Acero',         hex: '#162640' },
        { name: 'Guinda',        hex: '#601822' }
      ],
      'Boxy': [
        { name: 'Negro',         hex: '#1e1e1d' },
        { name: 'Plomo Plata',   hex: '#aaaaaa' },
        { name: 'Plomo Escolar', hex: '#343a4a' },
        { name: 'Marrón',        hex: '#503b30' },
        { name: 'Verde Botella', hex: '#1e2f27' },
        { name: 'Verde Militar', hex: '#a5ab96' },
        { name: 'Celeste',       hex: '#cfdbe5' },
        { name: 'Blanco',        hex: '#f6f5f6' },
        { name: 'PPT',           hex: '#f2ede3' },
        { name: 'Beige Claro',   hex: '#DDD0B3' },
        { name: 'Acero',         hex: '#162640' },
        { name: 'Guinda',        hex: '#601822' }
      ],
      'Regular': [
        { name: 'Negro',         hex: '#1e1e1d' },
        { name: 'Beige',         hex: '#e2d3bd' },
        { name: 'Plomo Plata',   hex: '#aaaaaa' },
        { name: 'Plomo Escolar', hex: '#343a4a' },
        { name: 'Marrón',        hex: '#503b30' },
        { name: 'English Blue',  hex: '#295db7' },
        { name: 'Guinda',        hex: '#601822' },
        { name: 'Mauve',         hex: '#d9bdc0' },
        { name: 'Verde Manzana', hex: '#abb3a3' },
        { name: 'Cocoa',         hex: '#ccaa8d' },
        { name: 'Verde Militar', hex: '#a5ab96' },
        { name: 'Verde Botella', hex: '#1e2f27' },
        { name: 'Celeste',       hex: '#cfdbe5' },
        { name: 'Acero',         hex: '#162640' }
      ]
    },
    thumb: '/PRODUCTOS/CATALOGO/OVERSIZE/NEGRO/2x3/1.webp',
    wsp: 'https://wa.me/51942418379?text=Hola%2C+quiero+el+Pack+Medium+Cotton+280g+(4+polos+x+S%2F100)'
  },

  '09': {
    num: '09', slug: 'high-cotton', badge: 'El más grueso',
    name: 'Pack High Cotton 320g',
    price: 'S/ 110', priceNum: 110, qty: '4 polos', unitCount: 4, unitType: 'Polo',
    desc: '11/1 High Cotton, 320 gramos — el jersey más pesado del catálogo. Se nota la diferencia al primer tacto: más cuerpo, mejor caída, no se transparenta, mantiene la forma. Dos cortes en un pack: Oversize suelto y Boxy cuadrado. Para quien no negocia en calidad y quiere un polo que dure años.',
    colorsNote: 'Colores premium disponibles según stock.',
    colors: null,
    swatches: [
      { name: 'Negro',         hex: '#1e1e1d' },
      { name: 'Plomo Plata',   hex: '#aaaaaa' },
      { name: 'Plomo Escolar', hex: '#343a4a' },
      { name: 'Marrón',        hex: '#503b30' },
      { name: 'Acero',         hex: '#162640' },
      { name: 'Blanco',        hex: '#f6f5f6' },
      { name: 'PPT',           hex: '#f2ede3' },
      { name: 'Beige Claro',   hex: '#DDD0B3' },
      { name: 'Celeste',       hex: '#cfdbe5' },
      { name: 'Verde Botella', hex: '#1e2f27' },
      { name: 'Verde Militar', hex: '#a5ab96' },
      { name: 'Guinda',        hex: '#601822' }
    ],
    thumb: '/PRODUCTOS/CATALOGO/BOXY/Negro/2x3/1.webp',
    wsp: 'https://wa.me/51942418379?text=Hola%2C+quiero+el+Pack+High+Cotton+320g+(4+polos+x+S%2F110)'
  },

  '10': {
    num: '10', slug: 'invierno', badge: 'Polo 20/1 de regalo',
    name: 'Pack Invierno',
    price: 'S/ 120', priceNum: 120,
    qty: '2 prendas + polo 20/1 de regalo', unitCount: 2,
    unitLabels: ['Hoodie', 'Pantalón'],
    unitFits: [['Boxy', 'Oversize'], null],
    desc: 'Hoodie franela 24/1 (320g) en corte Boxy o Oversize + pantalón franela 24/1 (350g) corte recto. Las dos prendas en la paleta que elijas. Y de regalo, un polo 20/1 oversize — el color lo coordinas directo en el chat al hacer tu pedido. El look de invierno completo para Lima de junio a septiembre.',
    colorsNote: 'Elige los colores de hoodie y pantalón. El polo de regalo lo coordinas en el chat.',
    colors: null,
    swatches: [
      { name: 'Negro',         hex: '#1a1a1a' },
      { name: 'Plomo Escolar', hex: '#6b7280' },
      { name: 'Plomo Plata',   hex: '#9FAAB5' },
      { name: 'Marrón',        hex: '#795548' },
      { name: 'Verde Botella', hex: '#1f4a2e' },
      { name: 'Acero',         hex: '#2E3F5C' },
      { name: 'Lila 69',       hex: '#C9B1D9' }
    ],
    swatchesByFit: {
      'Boxy': [
        { name: 'Negro',         hex: '#1a1a1a' },
        { name: 'Plomo Escolar', hex: '#6b7280' },
        { name: 'Plomo Plata',   hex: '#9FAAB5' },
        { name: 'Marrón',        hex: '#795548' },
        { name: 'Verde Botella', hex: '#1f4a2e' },
        { name: 'Acero',         hex: '#2E3F5C' },
        { name: 'Lila 69',       hex: '#C9B1D9' },
        { name: 'Celeste',       hex: '#88C0D0' },
        { name: 'Guinda',        hex: '#7c1d2e' }
      ],
      'Oversize': [
        { name: 'Negro',         hex: '#1a1a1a' },
        { name: 'Marrón',        hex: '#795548' },
        { name: 'Plomo Escolar', hex: '#6b7280' },
        { name: 'Plomo Plata',   hex: '#9FAAB5' },
        { name: 'Verde Botella', hex: '#1f4a2e' },
        { name: 'Beige',         hex: '#d4c5a9' },
        { name: 'Acero',         hex: '#2E3F5C' },
        { name: 'Celeste',       hex: '#88C0D0' },
        { name: 'Lila 69',       hex: '#C9B1D9' },
        { name: 'Guinda',        hex: '#7c1d2e' }
      ]
    },
    unitSwatches: [
      null,
      [
        { name: 'Negro',         hex: '#1a1a1a' },
        { name: 'Plomo Escolar', hex: '#6b7280' },
        { name: 'Plomo Plata',   hex: '#9FAAB5' },
        { name: 'Verde Botella', hex: '#1f4a2e' },
        { name: 'Acero',         hex: '#2E3F5C' },
        { name: 'Celeste',       hex: '#88C0D0' },
        { name: 'English Blue',  hex: '#1e3a5f' },
        { name: 'Guinda',        hex: '#7c1d2e' }
      ]
    ],
    thumb: '/PRODUCTOS/PORTADAS-PACKS/invierno-2x3.webp',
    wsp: 'https://wa.me/51942418379?text=Hola%2C+quiero+el+Pack+Invierno+(hoodie+%2B+pantal%C3%B3n+%2B+polo+20%2F1+de+regalo+x+S%2F120)'
  },

  // Se vende por unidad.
  '11': {
    num: '11', slug: 'casaca-zip', badge: 'Nuevo',
    name: 'Casaca Zip',
    price: 'S/ 70', priceNum: 70, qty: '1 casaca', unitCount: 1, unitLabels: ['Casaca'],
    desc: 'Casaca de medio cierre en French Terry 3 hilos de 450 g, corte Boxy, color negro. Cuello alto que se usa parado o doblado, hombro caído, puños y pretina en rib.',
    colorsNote: 'El precio es solo por la casaca.',
    colors: null,
    swatches: [
      { name: 'Negro', hex: '#1a1a1a' }
    ],
    thumb: '/PRODUCTOS/CATALOGO/CASACA-ZIP/Negro/portada-2x3.webp',
    wsp: 'https://wa.me/51942418379?text=Hola%2C+quiero+la+Casaca+Zip+negra+(S%2F+70)'
  }
};

// ─── FITS POR PACK ────────────────────────────────────────────────────────────

export const FITS: Record<string, string[]> = {
  '01': ['Oversize', 'Boxy', 'Boxy Largo', 'Regular'],
  '02': ['Dama'],
  '06': ['Boxy', 'Oversize'],
  '08': ['Oversize', 'Boxy', 'Regular'],
  '09': ['Oversize', 'Boxy'],
  '10': ['Boxy', 'Oversize'],
  '11': ['Boxy']
};

export const DISABLED_FITS: Record<string, string[]> = {
  '01': ['Boxy Largo']
};

// ─── FOTOS POR FIT Y COLOR ────────────────────────────────────────────────────

export const FIT_PHOTOS: Record<string, Record<string, Record<string, string[]>>> = {
  '01': {
    'Oversize': {
      'Blanco':        ['/PRODUCTOS/CATALOGO/OVERSIZE-20/Blanco/1.webp','/PRODUCTOS/CATALOGO/OVERSIZE-20/Blanco/2.webp','/PRODUCTOS/CATALOGO/OVERSIZE-20/Blanco/3.webp','/PRODUCTOS/CATALOGO/OVERSIZE-20/Blanco/4.webp'],
      'PPT':           ['/PRODUCTOS/CATALOGO/OVERSIZE-20/PPT/1.webp','/PRODUCTOS/CATALOGO/OVERSIZE-20/PPT/2.webp','/PRODUCTOS/CATALOGO/OVERSIZE-20/PPT/3.webp','/PRODUCTOS/CATALOGO/OVERSIZE-20/PPT/4.webp'],
      'Beige':         ['/PRODUCTOS/CATALOGO/OVERSIZE-20/Beige/1.webp','/PRODUCTOS/CATALOGO/OVERSIZE-20/Beige/2.webp','/PRODUCTOS/CATALOGO/OVERSIZE-20/Beige/3.webp','/PRODUCTOS/CATALOGO/OVERSIZE-20/Beige/4.webp'],
      'Verde Manzana': ['/PRODUCTOS/CATALOGO/OVERSIZE-20/Verde Manzana/1.webp','/PRODUCTOS/CATALOGO/OVERSIZE-20/Verde Manzana/2.webp','/PRODUCTOS/CATALOGO/OVERSIZE-20/Verde Manzana/3.webp','/PRODUCTOS/CATALOGO/OVERSIZE-20/Verde Manzana/4.webp'],
      'Cocoa':         ['/PRODUCTOS/CATALOGO/OVERSIZE-20/Cocoa/1.webp','/PRODUCTOS/CATALOGO/OVERSIZE-20/Cocoa/2.webp','/PRODUCTOS/CATALOGO/OVERSIZE-20/Cocoa/3.webp','/PRODUCTOS/CATALOGO/OVERSIZE-20/Cocoa/4.webp'],
      'Plomo Plata':   ['/PRODUCTOS/CATALOGO/OVERSIZE-20/Plomo Plata/1.webp','/PRODUCTOS/CATALOGO/OVERSIZE-20/Plomo Plata/2.webp','/PRODUCTOS/CATALOGO/OVERSIZE-20/Plomo Plata/3.webp','/PRODUCTOS/CATALOGO/OVERSIZE-20/Plomo Plata/4.webp'],
      'Plomo Escolar': ['/PRODUCTOS/CATALOGO/OVERSIZE-20/Plomo Escolar/1.webp','/PRODUCTOS/CATALOGO/OVERSIZE-20/Plomo Escolar/2.webp','/PRODUCTOS/CATALOGO/OVERSIZE-20/Plomo Escolar/3.webp','/PRODUCTOS/CATALOGO/OVERSIZE-20/Plomo Escolar/4.webp'],
      'Marrón':        ['/PRODUCTOS/CATALOGO/OVERSIZE-20/Marron/1.webp','/PRODUCTOS/CATALOGO/OVERSIZE-20/Marron/2.webp','/PRODUCTOS/CATALOGO/OVERSIZE-20/Marron/3.webp','/PRODUCTOS/CATALOGO/OVERSIZE-20/Marron/4.webp'],
      'Negro':         ['/PRODUCTOS/CATALOGO/OVERSIZE-20/Negro/1.webp','/PRODUCTOS/CATALOGO/OVERSIZE-20/Negro/2.webp','/PRODUCTOS/CATALOGO/OVERSIZE-20/Negro/3.webp','/PRODUCTOS/CATALOGO/OVERSIZE-20/Negro/4.webp'],
      'English Blue':  ['/PRODUCTOS/CATALOGO/OVERSIZE-20/English Blue/1.webp','/PRODUCTOS/CATALOGO/OVERSIZE-20/English Blue/2.webp','/PRODUCTOS/CATALOGO/OVERSIZE-20/English Blue/3.webp','/PRODUCTOS/CATALOGO/OVERSIZE-20/English Blue/4.webp'],
      'Guinda':        ['/PRODUCTOS/CATALOGO/OVERSIZE-20/Guinda/1.webp','/PRODUCTOS/CATALOGO/OVERSIZE-20/Guinda/2.webp','/PRODUCTOS/CATALOGO/OVERSIZE-20/Guinda/3.webp','/PRODUCTOS/CATALOGO/OVERSIZE-20/Guinda/4.webp'],
      'Mauve':         ['/PRODUCTOS/CATALOGO/OVERSIZE-20/Mauve/1.webp','/PRODUCTOS/CATALOGO/OVERSIZE-20/Mauve/2.webp','/PRODUCTOS/CATALOGO/OVERSIZE-20/Mauve/3.webp','/PRODUCTOS/CATALOGO/OVERSIZE-20/Mauve/4.webp'],
      'Verde Militar': ['/PRODUCTOS/CATALOGO/OVERSIZE-20/Verde Militar/1.webp','/PRODUCTOS/CATALOGO/OVERSIZE-20/Verde Militar/2.webp','/PRODUCTOS/CATALOGO/OVERSIZE-20/Verde Militar/3.webp','/PRODUCTOS/CATALOGO/OVERSIZE-20/Verde Militar/4.webp'],
      'Verde Botella': ['/PRODUCTOS/CATALOGO/OVERSIZE-20/Verde Botella/1.webp','/PRODUCTOS/CATALOGO/OVERSIZE-20/Verde Botella/2.webp','/PRODUCTOS/CATALOGO/OVERSIZE-20/Verde Botella/3.webp','/PRODUCTOS/CATALOGO/OVERSIZE-20/Verde Botella/4.webp'],
      'Celeste':       ['/PRODUCTOS/CATALOGO/OVERSIZE-20/Celeste/1.webp','/PRODUCTOS/CATALOGO/OVERSIZE-20/Celeste/2.webp','/PRODUCTOS/CATALOGO/OVERSIZE-20/Celeste/3.webp','/PRODUCTOS/CATALOGO/OVERSIZE-20/Celeste/4.webp'],
      'Acero':         ['/PRODUCTOS/CATALOGO/OVERSIZE-20/Acero/1.webp','/PRODUCTOS/CATALOGO/OVERSIZE-20/Acero/2.webp','/PRODUCTOS/CATALOGO/OVERSIZE-20/Acero/3.webp','/PRODUCTOS/CATALOGO/OVERSIZE-20/Acero/4.webp']
    },
    'Boxy': {
      'Blanco':        ['/PRODUCTOS/CATALOGO/BOXY/Blanco/1.webp','/PRODUCTOS/CATALOGO/BOXY/Blanco/2.webp','/PRODUCTOS/CATALOGO/BOXY/Blanco/3.webp','/PRODUCTOS/CATALOGO/BOXY/Blanco/4.webp'],
      'PPT':           ['/PRODUCTOS/CATALOGO/BOXY/PPT/1.webp','/PRODUCTOS/CATALOGO/BOXY/PPT/2.webp','/PRODUCTOS/CATALOGO/BOXY/PPT/3.webp','/PRODUCTOS/CATALOGO/BOXY/PPT/4.webp'],
      'Beige':         ['/PRODUCTOS/CATALOGO/BOXY/Beige/1.webp','/PRODUCTOS/CATALOGO/BOXY/Beige/2.webp','/PRODUCTOS/CATALOGO/BOXY/Beige/3.webp','/PRODUCTOS/CATALOGO/BOXY/Beige/4.webp'],
      'Plomo Plata':   ['/PRODUCTOS/CATALOGO/BOXY/Plomo Plata/1.webp','/PRODUCTOS/CATALOGO/BOXY/Plomo Plata/2.webp','/PRODUCTOS/CATALOGO/BOXY/Plomo Plata/3.webp','/PRODUCTOS/CATALOGO/BOXY/Plomo Plata/4.webp'],
      'Plomo Escolar': ['/PRODUCTOS/CATALOGO/BOXY/Plomo Escolar/1.webp','/PRODUCTOS/CATALOGO/BOXY/Plomo Escolar/2.webp','/PRODUCTOS/CATALOGO/BOXY/Plomo Escolar/3.webp','/PRODUCTOS/CATALOGO/BOXY/Plomo Escolar/4.webp'],
      'Marrón':        ['/PRODUCTOS/CATALOGO/BOXY/Marron/1.webp','/PRODUCTOS/CATALOGO/BOXY/Marron/2.webp','/PRODUCTOS/CATALOGO/BOXY/Marron/3.webp','/PRODUCTOS/CATALOGO/BOXY/Marron/4.webp'],
      'Negro':         ['/PRODUCTOS/CATALOGO/BOXY/Negro/1.webp','/PRODUCTOS/CATALOGO/BOXY/Negro/2.webp','/PRODUCTOS/CATALOGO/BOXY/Negro/3.webp','/PRODUCTOS/CATALOGO/BOXY/Negro/4.webp'],
      'Mauve':         ['/PRODUCTOS/CATALOGO/BOXY/Mauve/1.webp','/PRODUCTOS/CATALOGO/BOXY/Mauve/2.webp','/PRODUCTOS/CATALOGO/BOXY/Mauve/3.webp','/PRODUCTOS/CATALOGO/BOXY/Mauve/4.webp'],
      'Celeste':       ['/PRODUCTOS/CATALOGO/BOXY/Celeste/1.webp','/PRODUCTOS/CATALOGO/BOXY/Celeste/2.webp','/PRODUCTOS/CATALOGO/BOXY/Celeste/3.webp','/PRODUCTOS/CATALOGO/BOXY/Celeste/4.webp'],
      'English Blue':  ['/PRODUCTOS/CATALOGO/BOXY/English Blue/1.webp','/PRODUCTOS/CATALOGO/BOXY/English Blue/2.webp','/PRODUCTOS/CATALOGO/BOXY/English Blue/3.webp','/PRODUCTOS/CATALOGO/BOXY/English Blue/4.webp'],
      'Acero':         ['/PRODUCTOS/CATALOGO/BOXY/Acero/1.webp','/PRODUCTOS/CATALOGO/BOXY/Acero/2.webp','/PRODUCTOS/CATALOGO/BOXY/Acero/3.webp','/PRODUCTOS/CATALOGO/BOXY/Acero/4.webp']
    },
    'Regular': {
      'Blanco':        ['/PRODUCTOS/CATALOGO/REGULAR/Blanco/1.webp','/PRODUCTOS/CATALOGO/REGULAR/Blanco/2.webp','/PRODUCTOS/CATALOGO/REGULAR/Blanco/3.webp'],
      'PPT':           ['/PRODUCTOS/CATALOGO/REGULAR/PPT/1.webp','/PRODUCTOS/CATALOGO/REGULAR/PPT/2.webp','/PRODUCTOS/CATALOGO/REGULAR/PPT/3.webp'],
      'Plomo Plata':   ['/PRODUCTOS/CATALOGO/REGULAR/Plomo Plata/1.webp','/PRODUCTOS/CATALOGO/REGULAR/Plomo Plata/2.webp','/PRODUCTOS/CATALOGO/REGULAR/Plomo Plata/3.webp'],
      'Plomo Escolar': ['/PRODUCTOS/CATALOGO/REGULAR/Plomo Escolar/1.webp','/PRODUCTOS/CATALOGO/REGULAR/Plomo Escolar/2.webp','/PRODUCTOS/CATALOGO/REGULAR/Plomo Escolar/3.webp'],
      'Marrón':        ['/PRODUCTOS/CATALOGO/REGULAR/Marron/1.webp','/PRODUCTOS/CATALOGO/REGULAR/Marron/2.webp','/PRODUCTOS/CATALOGO/REGULAR/Marron/3.webp'],
      'Negro':         ['/PRODUCTOS/CATALOGO/REGULAR/Negro/1.webp','/PRODUCTOS/CATALOGO/REGULAR/Negro/2.webp','/PRODUCTOS/CATALOGO/REGULAR/Negro/3.webp'],
      'English Blue':  ['/PRODUCTOS/CATALOGO/REGULAR/English Blue/1.webp','/PRODUCTOS/CATALOGO/REGULAR/English Blue/2.webp','/PRODUCTOS/CATALOGO/REGULAR/English Blue/3.webp'],
      'Beige':         ['/PRODUCTOS/CATALOGO/REGULAR/Beige/1.webp','/PRODUCTOS/CATALOGO/REGULAR/Beige/2.webp','/PRODUCTOS/CATALOGO/REGULAR/Beige/3.webp'],
      'Verde Manzana': ['/PRODUCTOS/CATALOGO/REGULAR/Verde Manzana/1.webp','/PRODUCTOS/CATALOGO/REGULAR/Verde Manzana/2.webp','/PRODUCTOS/CATALOGO/REGULAR/Verde Manzana/3.webp'],
      'Cocoa':         ['/PRODUCTOS/CATALOGO/REGULAR/Cocoa/1.webp','/PRODUCTOS/CATALOGO/REGULAR/Cocoa/2.webp','/PRODUCTOS/CATALOGO/REGULAR/Cocoa/3.webp'],
      'Mauve':         ['/PRODUCTOS/CATALOGO/REGULAR/Mauve/1.webp','/PRODUCTOS/CATALOGO/REGULAR/Mauve/2.webp','/PRODUCTOS/CATALOGO/REGULAR/Mauve/3.webp'],
      'Verde Militar': ['/PRODUCTOS/CATALOGO/REGULAR/Verde Militar/1.webp','/PRODUCTOS/CATALOGO/REGULAR/Verde Militar/2.webp','/PRODUCTOS/CATALOGO/REGULAR/Verde Militar/3.webp'],
      'Verde Botella': ['/PRODUCTOS/CATALOGO/REGULAR/Verde Botella/1.webp','/PRODUCTOS/CATALOGO/REGULAR/Verde Botella/2.webp','/PRODUCTOS/CATALOGO/REGULAR/Verde Botella/3.webp'],
      'Celeste':       ['/PRODUCTOS/CATALOGO/REGULAR/Celeste/1.webp','/PRODUCTOS/CATALOGO/REGULAR/Celeste/2.webp','/PRODUCTOS/CATALOGO/REGULAR/Celeste/3.webp'],
      'Acero':         ['/PRODUCTOS/CATALOGO/REGULAR/Acero/1.webp','/PRODUCTOS/CATALOGO/REGULAR/Acero/2.webp','/PRODUCTOS/CATALOGO/REGULAR/Acero/3.webp'],
      'Guinda':        ['/PRODUCTOS/CATALOGO/REGULAR/Guinda/1.webp','/PRODUCTOS/CATALOGO/REGULAR/Guinda/2.webp','/PRODUCTOS/CATALOGO/REGULAR/Guinda/3.webp']
    }
  },
  '02': {
    'Dama': {
      'Negro':         ['/PRODUCTOS/CATALOGO/DAMA/Negro/1.webp','/PRODUCTOS/CATALOGO/DAMA/Negro/2.webp','/PRODUCTOS/CATALOGO/DAMA/Negro/3.webp','/PRODUCTOS/CATALOGO/DAMA/Negro/4.webp'],
      'Blanco':        ['/PRODUCTOS/CATALOGO/DAMA/Blanco/1.webp','/PRODUCTOS/CATALOGO/DAMA/Blanco/2.webp','/PRODUCTOS/CATALOGO/DAMA/Blanco/3.webp','/PRODUCTOS/CATALOGO/DAMA/Blanco/4.webp'],
      'PPT':           ['/PRODUCTOS/CATALOGO/DAMA/PPT/1.webp','/PRODUCTOS/CATALOGO/DAMA/PPT/2.webp','/PRODUCTOS/CATALOGO/DAMA/PPT/3.webp','/PRODUCTOS/CATALOGO/DAMA/PPT/4.webp'],
      'Beige Claro':   ['/PRODUCTOS/CATALOGO/DAMA/Beige Claro/1.webp','/PRODUCTOS/CATALOGO/DAMA/Beige Claro/2.webp','/PRODUCTOS/CATALOGO/DAMA/Beige Claro/3.webp','/PRODUCTOS/CATALOGO/DAMA/Beige Claro/4.webp'],
      'Mauve':         ['/PRODUCTOS/CATALOGO/DAMA/Mauve/1.webp','/PRODUCTOS/CATALOGO/DAMA/Mauve/2.webp','/PRODUCTOS/CATALOGO/DAMA/Mauve/3.webp','/PRODUCTOS/CATALOGO/DAMA/Mauve/4.webp'],
      'Plomo Escolar': ['/PRODUCTOS/CATALOGO/DAMA/Plomo Escolar/1.webp','/PRODUCTOS/CATALOGO/DAMA/Plomo Escolar/2.webp','/PRODUCTOS/CATALOGO/DAMA/Plomo Escolar/3.webp','/PRODUCTOS/CATALOGO/DAMA/Plomo Escolar/4.webp'],
      'English Blue':  ['/PRODUCTOS/CATALOGO/DAMA/English Blue/1.webp','/PRODUCTOS/CATALOGO/DAMA/English Blue/2.webp','/PRODUCTOS/CATALOGO/DAMA/English Blue/3.webp','/PRODUCTOS/CATALOGO/DAMA/English Blue/4.webp'],
      'Guinda':        ['/PRODUCTOS/CATALOGO/DAMA/Guinda/1.webp','/PRODUCTOS/CATALOGO/DAMA/Guinda/2.webp','/PRODUCTOS/CATALOGO/DAMA/Guinda/3.webp','/PRODUCTOS/CATALOGO/DAMA/Guinda/4.webp'],
      'Celeste':       ['/PRODUCTOS/CATALOGO/DAMA/Celeste/1.webp','/PRODUCTOS/CATALOGO/DAMA/Celeste/2.webp','/PRODUCTOS/CATALOGO/DAMA/Celeste/3.webp','/PRODUCTOS/CATALOGO/DAMA/Celeste/4.webp'],
      'Verde Manzana': ['/PRODUCTOS/CATALOGO/DAMA/Verde Manzana/1.webp','/PRODUCTOS/CATALOGO/DAMA/Verde Manzana/2.webp','/PRODUCTOS/CATALOGO/DAMA/Verde Manzana/3.webp','/PRODUCTOS/CATALOGO/DAMA/Verde Manzana/4.webp'],
      'Rosado':        ['/PRODUCTOS/CATALOGO/DAMA/Rosado/1.webp','/PRODUCTOS/CATALOGO/DAMA/Rosado/2.webp','/PRODUCTOS/CATALOGO/DAMA/Rosado/3.webp','/PRODUCTOS/CATALOGO/DAMA/Rosado/4.webp']
    }
  },
  '06': {
    'Boxy': {
      'Negro':         ['/PRODUCTOS/CATALOGO/HOODIES-BOXY/Negro/1.webp','/PRODUCTOS/CATALOGO/HOODIES-BOXY/Negro/2.webp'],
      'Plomo Escolar': ['/PRODUCTOS/CATALOGO/HOODIES-BOXY/Plomo Escolar/1.webp','/PRODUCTOS/CATALOGO/HOODIES-BOXY/Plomo Escolar/2.webp','/PRODUCTOS/CATALOGO/HOODIES-BOXY/Plomo Escolar/3.webp'],
      'Plomo Plata':   ['/PRODUCTOS/CATALOGO/HOODIES-BOXY/Plomo Plata/1.webp','/PRODUCTOS/CATALOGO/HOODIES-BOXY/Plomo Plata/2.webp','/PRODUCTOS/CATALOGO/HOODIES-BOXY/Plomo Plata/3.webp'],
      'Marrón':        ['/PRODUCTOS/CATALOGO/HOODIES-BOXY/Marron/1.webp','/PRODUCTOS/CATALOGO/HOODIES-BOXY/Marron/2.webp'],
      'Verde Botella': ['/PRODUCTOS/CATALOGO/HOODIES-BOXY/Verde Botella/1.webp','/PRODUCTOS/CATALOGO/HOODIES-BOXY/Verde Botella/2.webp','/PRODUCTOS/CATALOGO/HOODIES-BOXY/Verde Botella/3.webp'],
      'Acero':         ['/PRODUCTOS/CATALOGO/HOODIES-BOXY/Acero/1.webp','/PRODUCTOS/CATALOGO/HOODIES-BOXY/Acero/2.webp','/PRODUCTOS/CATALOGO/HOODIES-BOXY/Acero/3.webp'],
      'Lila 69':       ['/PRODUCTOS/CATALOGO/HOODIES-BOXY/Lila 69/1.webp','/PRODUCTOS/CATALOGO/HOODIES-BOXY/Lila 69/2.webp','/PRODUCTOS/CATALOGO/HOODIES-BOXY/Lila 69/3.webp'],
      'Celeste':       ['/PRODUCTOS/CATALOGO/HOODIES-BOXY/Celeste/1.webp','/PRODUCTOS/CATALOGO/HOODIES-BOXY/Celeste/2.webp','/PRODUCTOS/CATALOGO/HOODIES-BOXY/Celeste/3.webp'],
      'Guinda':        ['/PRODUCTOS/CATALOGO/HOODIES-BOXY/Guinda/1.webp','/PRODUCTOS/CATALOGO/HOODIES-BOXY/Guinda/2.webp','/PRODUCTOS/CATALOGO/HOODIES-BOXY/Guinda/3.webp']
    },
    'Oversize': {
      'Negro':         ['/PRODUCTOS/CATALOGO/HOODIES-OVERSIZE/Negro/1.webp'],
      'Marrón':        ['/PRODUCTOS/CATALOGO/HOODIES-OVERSIZE/Marron/1.webp','/PRODUCTOS/CATALOGO/HOODIES-OVERSIZE/Marron/2.webp','/PRODUCTOS/CATALOGO/HOODIES-OVERSIZE/Marron/3.webp'],
      'Plomo Escolar': ['/PRODUCTOS/CATALOGO/HOODIES-OVERSIZE/Plomo Escolar/1.webp','/PRODUCTOS/CATALOGO/HOODIES-OVERSIZE/Plomo Escolar/2.webp','/PRODUCTOS/CATALOGO/HOODIES-OVERSIZE/Plomo Escolar/3.webp'],
      'Plomo Plata':   ['/PRODUCTOS/CATALOGO/HOODIES-OVERSIZE/Plomo Plata/1.webp','/PRODUCTOS/CATALOGO/HOODIES-OVERSIZE/Plomo Plata/2.webp','/PRODUCTOS/CATALOGO/HOODIES-OVERSIZE/Plomo Plata/3.webp'],
      'Verde Botella': ['/PRODUCTOS/CATALOGO/HOODIES-OVERSIZE/Verde Botella/1.webp','/PRODUCTOS/CATALOGO/HOODIES-OVERSIZE/Verde Botella/2.webp','/PRODUCTOS/CATALOGO/HOODIES-OVERSIZE/Verde Botella/3.webp'],
      'Beige':         ['/PRODUCTOS/CATALOGO/HOODIES-OVERSIZE/Beige/1.webp','/PRODUCTOS/CATALOGO/HOODIES-OVERSIZE/Beige/2.webp','/PRODUCTOS/CATALOGO/HOODIES-OVERSIZE/Beige/3.webp'],
      'Acero':         ['/PRODUCTOS/CATALOGO/HOODIES-OVERSIZE/Acero/1.webp','/PRODUCTOS/CATALOGO/HOODIES-OVERSIZE/Acero/2.webp','/PRODUCTOS/CATALOGO/HOODIES-OVERSIZE/Acero/3.webp'],
      'Celeste':       ['/PRODUCTOS/CATALOGO/HOODIES-OVERSIZE/Celeste/1.webp','/PRODUCTOS/CATALOGO/HOODIES-OVERSIZE/Celeste/2.webp','/PRODUCTOS/CATALOGO/HOODIES-OVERSIZE/Celeste/3.webp'],
      'Lila 69':       ['/PRODUCTOS/CATALOGO/HOODIES-OVERSIZE/Lila 69/1.webp','/PRODUCTOS/CATALOGO/HOODIES-OVERSIZE/Lila 69/2.webp','/PRODUCTOS/CATALOGO/HOODIES-OVERSIZE/Lila 69/3.webp'],
      'Guinda':        ['/PRODUCTOS/CATALOGO/HOODIES-OVERSIZE/Guinda/1.webp','/PRODUCTOS/CATALOGO/HOODIES-OVERSIZE/Guinda/2.webp','/PRODUCTOS/CATALOGO/HOODIES-OVERSIZE/Guinda/3.webp']
    }
  },
  '08': {
    'Oversize': {
      'Negro':         ['/PRODUCTOS/CATALOGO/OVERSIZE/NEGRO/1.webp','/PRODUCTOS/CATALOGO/OVERSIZE/NEGRO/2.webp','/PRODUCTOS/CATALOGO/OVERSIZE/NEGRO/3.webp','/PRODUCTOS/CATALOGO/OVERSIZE/NEGRO/4.webp'],
      'Plomo Plata':   ['/PRODUCTOS/CATALOGO/OVERSIZE/PLOMO PLATA/1.webp','/PRODUCTOS/CATALOGO/OVERSIZE/PLOMO PLATA/2.webp','/PRODUCTOS/CATALOGO/OVERSIZE/PLOMO PLATA/3.webp','/PRODUCTOS/CATALOGO/OVERSIZE/PLOMO PLATA/4.webp'],
      'Plomo Escolar': ['/PRODUCTOS/CATALOGO/OVERSIZE/PLOMO ESCOLAR/1.webp','/PRODUCTOS/CATALOGO/OVERSIZE/PLOMO ESCOLAR/2.webp','/PRODUCTOS/CATALOGO/OVERSIZE/PLOMO ESCOLAR/3.webp','/PRODUCTOS/CATALOGO/OVERSIZE/PLOMO ESCOLAR/4.webp'],
      'Marrón':        ['/PRODUCTOS/CATALOGO/OVERSIZE/MARRON/1.webp','/PRODUCTOS/CATALOGO/OVERSIZE/MARRON/2.webp','/PRODUCTOS/CATALOGO/OVERSIZE/MARRON/3.webp','/PRODUCTOS/CATALOGO/OVERSIZE/MARRON/4.webp'],
      'Verde Botella': ['/PRODUCTOS/CATALOGO/OVERSIZE/VERDE BOTELLA/1.webp','/PRODUCTOS/CATALOGO/OVERSIZE/VERDE BOTELLA/2.webp','/PRODUCTOS/CATALOGO/OVERSIZE/VERDE BOTELLA/3.webp','/PRODUCTOS/CATALOGO/OVERSIZE/VERDE BOTELLA/4.webp'],
      'Verde Militar': ['/PRODUCTOS/CATALOGO/OVERSIZE/VERDE MILITAR/1.webp','/PRODUCTOS/CATALOGO/OVERSIZE/VERDE MILITAR/2.webp','/PRODUCTOS/CATALOGO/OVERSIZE/VERDE MILITAR/3.webp','/PRODUCTOS/CATALOGO/OVERSIZE/VERDE MILITAR/4.webp'],
      'Blanco':        ['/PRODUCTOS/CATALOGO/OVERSIZE/BLANCO/1.webp','/PRODUCTOS/CATALOGO/OVERSIZE/BLANCO/2.webp','/PRODUCTOS/CATALOGO/OVERSIZE/BLANCO/3.webp','/PRODUCTOS/CATALOGO/OVERSIZE/BLANCO/4.webp'],
      'PPT':           ['/PRODUCTOS/CATALOGO/OVERSIZE/PPT/1.webp','/PRODUCTOS/CATALOGO/OVERSIZE/PPT/2.webp','/PRODUCTOS/CATALOGO/OVERSIZE/PPT/3.webp','/PRODUCTOS/CATALOGO/OVERSIZE/PPT/4.webp'],
      'Beige Claro':   ['/PRODUCTOS/CATALOGO/OVERSIZE/BEIGE CLARO/1.webp','/PRODUCTOS/CATALOGO/OVERSIZE/BEIGE CLARO/2.webp','/PRODUCTOS/CATALOGO/OVERSIZE/BEIGE CLARO/3.webp','/PRODUCTOS/CATALOGO/OVERSIZE/BEIGE CLARO/4.webp'],
      'Acero':         ['/PRODUCTOS/CATALOGO/OVERSIZE/ACERO/1.webp','/PRODUCTOS/CATALOGO/OVERSIZE/ACERO/2.webp','/PRODUCTOS/CATALOGO/OVERSIZE/ACERO/3.webp','/PRODUCTOS/CATALOGO/OVERSIZE/ACERO/4.webp'],
      'Guinda':        ['/PRODUCTOS/CATALOGO/OVERSIZE/GUINDA/1.webp','/PRODUCTOS/CATALOGO/OVERSIZE/GUINDA/2.webp','/PRODUCTOS/CATALOGO/OVERSIZE/GUINDA/3.webp','/PRODUCTOS/CATALOGO/OVERSIZE/GUINDA/4.webp'],
      'Celeste':       ['/PRODUCTOS/CATALOGO/OVERSIZE/CELESTE/1.webp','/PRODUCTOS/CATALOGO/OVERSIZE/CELESTE/2.webp','/PRODUCTOS/CATALOGO/OVERSIZE/CELESTE/3.webp','/PRODUCTOS/CATALOGO/OVERSIZE/CELESTE/4.webp']
    },
    'Boxy': {
      'Negro':         ['/PRODUCTOS/CATALOGO/BOXY/Negro/1.webp','/PRODUCTOS/CATALOGO/BOXY/Negro/2.webp','/PRODUCTOS/CATALOGO/BOXY/Negro/3.webp','/PRODUCTOS/CATALOGO/BOXY/Negro/4.webp'],
      'Plomo Plata':   ['/PRODUCTOS/CATALOGO/BOXY/Plomo Plata/1.webp','/PRODUCTOS/CATALOGO/BOXY/Plomo Plata/2.webp','/PRODUCTOS/CATALOGO/BOXY/Plomo Plata/3.webp','/PRODUCTOS/CATALOGO/BOXY/Plomo Plata/4.webp'],
      'Plomo Escolar': ['/PRODUCTOS/CATALOGO/BOXY/Plomo Escolar/1.webp','/PRODUCTOS/CATALOGO/BOXY/Plomo Escolar/2.webp','/PRODUCTOS/CATALOGO/BOXY/Plomo Escolar/3.webp','/PRODUCTOS/CATALOGO/BOXY/Plomo Escolar/4.webp'],
      'Marrón':        ['/PRODUCTOS/CATALOGO/BOXY/Marron/1.webp','/PRODUCTOS/CATALOGO/BOXY/Marron/2.webp','/PRODUCTOS/CATALOGO/BOXY/Marron/3.webp','/PRODUCTOS/CATALOGO/BOXY/Marron/4.webp'],
      'Verde Botella': ['/PRODUCTOS/CATALOGO/BOXY/Verde Botella/1.webp','/PRODUCTOS/CATALOGO/BOXY/Verde Botella/2.webp','/PRODUCTOS/CATALOGO/BOXY/Verde Botella/3.webp','/PRODUCTOS/CATALOGO/BOXY/Verde Botella/4.webp'],
      'Verde Militar': ['/PRODUCTOS/CATALOGO/BOXY/Verde Militar/1.webp','/PRODUCTOS/CATALOGO/BOXY/Verde Militar/2.webp','/PRODUCTOS/CATALOGO/BOXY/Verde Militar/3.webp','/PRODUCTOS/CATALOGO/BOXY/Verde Militar/4.webp'],
      'Celeste':       ['/PRODUCTOS/CATALOGO/BOXY/Celeste/1.webp','/PRODUCTOS/CATALOGO/BOXY/Celeste/2.webp','/PRODUCTOS/CATALOGO/BOXY/Celeste/3.webp','/PRODUCTOS/CATALOGO/BOXY/Celeste/4.webp'],
      'Blanco':        ['/PRODUCTOS/CATALOGO/BOXY/Blanco/1.webp','/PRODUCTOS/CATALOGO/BOXY/Blanco/2.webp','/PRODUCTOS/CATALOGO/BOXY/Blanco/3.webp','/PRODUCTOS/CATALOGO/BOXY/Blanco/4.webp'],
      'PPT':           ['/PRODUCTOS/CATALOGO/BOXY/PPT/1.webp','/PRODUCTOS/CATALOGO/BOXY/PPT/2.webp','/PRODUCTOS/CATALOGO/BOXY/PPT/3.webp','/PRODUCTOS/CATALOGO/BOXY/PPT/4.webp'],
      'Beige Claro':   ['/PRODUCTOS/CATALOGO/BOXY/Beige Claro/1.webp','/PRODUCTOS/CATALOGO/BOXY/Beige Claro/2.webp','/PRODUCTOS/CATALOGO/BOXY/Beige Claro/3.webp','/PRODUCTOS/CATALOGO/BOXY/Beige Claro/4.webp'],
      'Acero':         ['/PRODUCTOS/CATALOGO/BOXY/Acero/1.webp','/PRODUCTOS/CATALOGO/BOXY/Acero/2.webp','/PRODUCTOS/CATALOGO/BOXY/Acero/3.webp','/PRODUCTOS/CATALOGO/BOXY/Acero/4.webp'],
      'Guinda':        ['/PRODUCTOS/CATALOGO/BOXY/Guinda/1.webp','/PRODUCTOS/CATALOGO/BOXY/Guinda/2.webp','/PRODUCTOS/CATALOGO/BOXY/Guinda/3.webp','/PRODUCTOS/CATALOGO/BOXY/Guinda/4.webp']
    },
    'Regular': {
      'Plomo Plata':   ['/PRODUCTOS/CATALOGO/REGULAR/Plomo Plata/1.webp','/PRODUCTOS/CATALOGO/REGULAR/Plomo Plata/2.webp','/PRODUCTOS/CATALOGO/REGULAR/Plomo Plata/3.webp'],
      'Plomo Escolar': ['/PRODUCTOS/CATALOGO/REGULAR/Plomo Escolar/1.webp','/PRODUCTOS/CATALOGO/REGULAR/Plomo Escolar/2.webp','/PRODUCTOS/CATALOGO/REGULAR/Plomo Escolar/3.webp'],
      'Marrón':        ['/PRODUCTOS/CATALOGO/REGULAR/Marron/1.webp','/PRODUCTOS/CATALOGO/REGULAR/Marron/2.webp','/PRODUCTOS/CATALOGO/REGULAR/Marron/3.webp'],
      'English Blue':  ['/PRODUCTOS/CATALOGO/REGULAR/English Blue/1.webp','/PRODUCTOS/CATALOGO/REGULAR/English Blue/2.webp','/PRODUCTOS/CATALOGO/REGULAR/English Blue/3.webp'],
      'Guinda':        ['/PRODUCTOS/CATALOGO/REGULAR/Guinda/1.webp','/PRODUCTOS/CATALOGO/REGULAR/Guinda/2.webp','/PRODUCTOS/CATALOGO/REGULAR/Guinda/3.webp'],
      'Mauve':         ['/PRODUCTOS/CATALOGO/REGULAR/Mauve/1.webp','/PRODUCTOS/CATALOGO/REGULAR/Mauve/2.webp','/PRODUCTOS/CATALOGO/REGULAR/Mauve/3.webp'],
      'Verde Manzana': ['/PRODUCTOS/CATALOGO/REGULAR/Verde Manzana/1.webp','/PRODUCTOS/CATALOGO/REGULAR/Verde Manzana/2.webp','/PRODUCTOS/CATALOGO/REGULAR/Verde Manzana/3.webp'],
      'Cocoa':         ['/PRODUCTOS/CATALOGO/REGULAR/Cocoa/1.webp','/PRODUCTOS/CATALOGO/REGULAR/Cocoa/2.webp','/PRODUCTOS/CATALOGO/REGULAR/Cocoa/3.webp'],
      'Verde Militar': ['/PRODUCTOS/CATALOGO/REGULAR/Verde Militar/1.webp','/PRODUCTOS/CATALOGO/REGULAR/Verde Militar/2.webp','/PRODUCTOS/CATALOGO/REGULAR/Verde Militar/3.webp'],
      'Verde Botella': ['/PRODUCTOS/CATALOGO/REGULAR/Verde Botella/1.webp','/PRODUCTOS/CATALOGO/REGULAR/Verde Botella/2.webp','/PRODUCTOS/CATALOGO/REGULAR/Verde Botella/3.webp'],
      'Celeste':       ['/PRODUCTOS/CATALOGO/REGULAR/Celeste/1.webp','/PRODUCTOS/CATALOGO/REGULAR/Celeste/2.webp','/PRODUCTOS/CATALOGO/REGULAR/Celeste/3.webp'],
      'Acero':         ['/PRODUCTOS/CATALOGO/REGULAR/Acero/1.webp','/PRODUCTOS/CATALOGO/REGULAR/Acero/2.webp','/PRODUCTOS/CATALOGO/REGULAR/Acero/3.webp'],
      'Negro':         ['/PRODUCTOS/CATALOGO/REGULAR/Negro/1.webp','/PRODUCTOS/CATALOGO/REGULAR/Negro/2.webp','/PRODUCTOS/CATALOGO/REGULAR/Negro/3.webp'],
      'Beige':         ['/PRODUCTOS/CATALOGO/REGULAR/Beige/1.webp','/PRODUCTOS/CATALOGO/REGULAR/Beige/2.webp','/PRODUCTOS/CATALOGO/REGULAR/Beige/3.webp']
    }
  },
  '09': {
    'Oversize': {
      'Negro':         ['/PRODUCTOS/CATALOGO/OVERSIZE/NEGRO/1.webp','/PRODUCTOS/CATALOGO/OVERSIZE/NEGRO/2.webp','/PRODUCTOS/CATALOGO/OVERSIZE/NEGRO/3.webp','/PRODUCTOS/CATALOGO/OVERSIZE/NEGRO/4.webp'],
      'Plomo Plata':   ['/PRODUCTOS/CATALOGO/OVERSIZE/PLOMO PLATA/1.webp','/PRODUCTOS/CATALOGO/OVERSIZE/PLOMO PLATA/2.webp','/PRODUCTOS/CATALOGO/OVERSIZE/PLOMO PLATA/3.webp','/PRODUCTOS/CATALOGO/OVERSIZE/PLOMO PLATA/4.webp'],
      'Plomo Escolar': ['/PRODUCTOS/CATALOGO/OVERSIZE/PLOMO ESCOLAR/1.webp','/PRODUCTOS/CATALOGO/OVERSIZE/PLOMO ESCOLAR/2.webp','/PRODUCTOS/CATALOGO/OVERSIZE/PLOMO ESCOLAR/3.webp','/PRODUCTOS/CATALOGO/OVERSIZE/PLOMO ESCOLAR/4.webp'],
      'Marrón':        ['/PRODUCTOS/CATALOGO/OVERSIZE/MARRON/1.webp','/PRODUCTOS/CATALOGO/OVERSIZE/MARRON/2.webp','/PRODUCTOS/CATALOGO/OVERSIZE/MARRON/3.webp','/PRODUCTOS/CATALOGO/OVERSIZE/MARRON/4.webp'],
      'Acero':         ['/PRODUCTOS/CATALOGO/OVERSIZE/ACERO/1.webp','/PRODUCTOS/CATALOGO/OVERSIZE/ACERO/2.webp','/PRODUCTOS/CATALOGO/OVERSIZE/ACERO/3.webp','/PRODUCTOS/CATALOGO/OVERSIZE/ACERO/4.webp'],
      'Blanco':        ['/PRODUCTOS/CATALOGO/OVERSIZE/BLANCO/1.webp','/PRODUCTOS/CATALOGO/OVERSIZE/BLANCO/2.webp','/PRODUCTOS/CATALOGO/OVERSIZE/BLANCO/3.webp','/PRODUCTOS/CATALOGO/OVERSIZE/BLANCO/4.webp'],
      'PPT':           ['/PRODUCTOS/CATALOGO/OVERSIZE/PPT/1.webp','/PRODUCTOS/CATALOGO/OVERSIZE/PPT/2.webp','/PRODUCTOS/CATALOGO/OVERSIZE/PPT/3.webp','/PRODUCTOS/CATALOGO/OVERSIZE/PPT/4.webp'],
      'Beige Claro':   ['/PRODUCTOS/CATALOGO/OVERSIZE/BEIGE CLARO/1.webp','/PRODUCTOS/CATALOGO/OVERSIZE/BEIGE CLARO/2.webp','/PRODUCTOS/CATALOGO/OVERSIZE/BEIGE CLARO/3.webp','/PRODUCTOS/CATALOGO/OVERSIZE/BEIGE CLARO/4.webp'],
      'Verde Botella': ['/PRODUCTOS/CATALOGO/OVERSIZE/VERDE BOTELLA/1.webp','/PRODUCTOS/CATALOGO/OVERSIZE/VERDE BOTELLA/2.webp','/PRODUCTOS/CATALOGO/OVERSIZE/VERDE BOTELLA/3.webp','/PRODUCTOS/CATALOGO/OVERSIZE/VERDE BOTELLA/4.webp'],
      'Verde Militar': ['/PRODUCTOS/CATALOGO/OVERSIZE/VERDE MILITAR/1.webp','/PRODUCTOS/CATALOGO/OVERSIZE/VERDE MILITAR/2.webp','/PRODUCTOS/CATALOGO/OVERSIZE/VERDE MILITAR/3.webp','/PRODUCTOS/CATALOGO/OVERSIZE/VERDE MILITAR/4.webp'],
      'Guinda':        ['/PRODUCTOS/CATALOGO/OVERSIZE/GUINDA/1.webp','/PRODUCTOS/CATALOGO/OVERSIZE/GUINDA/2.webp','/PRODUCTOS/CATALOGO/OVERSIZE/GUINDA/3.webp','/PRODUCTOS/CATALOGO/OVERSIZE/GUINDA/4.webp'],
      'Celeste':       ['/PRODUCTOS/CATALOGO/OVERSIZE/CELESTE/1.webp','/PRODUCTOS/CATALOGO/OVERSIZE/CELESTE/2.webp','/PRODUCTOS/CATALOGO/OVERSIZE/CELESTE/3.webp','/PRODUCTOS/CATALOGO/OVERSIZE/CELESTE/4.webp']
    },
    'Boxy': {
      'Negro':         ['/PRODUCTOS/CATALOGO/BOXY/Negro/1.webp','/PRODUCTOS/CATALOGO/BOXY/Negro/2.webp','/PRODUCTOS/CATALOGO/BOXY/Negro/3.webp','/PRODUCTOS/CATALOGO/BOXY/Negro/4.webp'],
      'Plomo Plata':   ['/PRODUCTOS/CATALOGO/BOXY/Plomo Plata/1.webp','/PRODUCTOS/CATALOGO/BOXY/Plomo Plata/2.webp','/PRODUCTOS/CATALOGO/BOXY/Plomo Plata/3.webp','/PRODUCTOS/CATALOGO/BOXY/Plomo Plata/4.webp'],
      'Plomo Escolar': ['/PRODUCTOS/CATALOGO/BOXY/Plomo Escolar/1.webp','/PRODUCTOS/CATALOGO/BOXY/Plomo Escolar/2.webp','/PRODUCTOS/CATALOGO/BOXY/Plomo Escolar/3.webp','/PRODUCTOS/CATALOGO/BOXY/Plomo Escolar/4.webp'],
      'Marrón':        ['/PRODUCTOS/CATALOGO/BOXY/Marron/1.webp','/PRODUCTOS/CATALOGO/BOXY/Marron/2.webp','/PRODUCTOS/CATALOGO/BOXY/Marron/3.webp','/PRODUCTOS/CATALOGO/BOXY/Marron/4.webp'],
      'Acero':         ['/PRODUCTOS/CATALOGO/BOXY/Acero/1.webp','/PRODUCTOS/CATALOGO/BOXY/Acero/2.webp','/PRODUCTOS/CATALOGO/BOXY/Acero/3.webp','/PRODUCTOS/CATALOGO/BOXY/Acero/4.webp'],
      'Blanco':        ['/PRODUCTOS/CATALOGO/BOXY/Blanco/1.webp','/PRODUCTOS/CATALOGO/BOXY/Blanco/2.webp','/PRODUCTOS/CATALOGO/BOXY/Blanco/3.webp','/PRODUCTOS/CATALOGO/BOXY/Blanco/4.webp'],
      'PPT':           ['/PRODUCTOS/CATALOGO/BOXY/PPT/1.webp','/PRODUCTOS/CATALOGO/BOXY/PPT/2.webp','/PRODUCTOS/CATALOGO/BOXY/PPT/3.webp','/PRODUCTOS/CATALOGO/BOXY/PPT/4.webp'],
      'Beige Claro':   ['/PRODUCTOS/CATALOGO/BOXY/Beige Claro/1.webp','/PRODUCTOS/CATALOGO/BOXY/Beige Claro/2.webp','/PRODUCTOS/CATALOGO/BOXY/Beige Claro/3.webp','/PRODUCTOS/CATALOGO/BOXY/Beige Claro/4.webp'],
      'Celeste':       ['/PRODUCTOS/CATALOGO/BOXY/Celeste/1.webp','/PRODUCTOS/CATALOGO/BOXY/Celeste/2.webp','/PRODUCTOS/CATALOGO/BOXY/Celeste/3.webp','/PRODUCTOS/CATALOGO/BOXY/Celeste/4.webp'],
      'Verde Botella': ['/PRODUCTOS/CATALOGO/BOXY/Verde Botella/1.webp','/PRODUCTOS/CATALOGO/BOXY/Verde Botella/2.webp','/PRODUCTOS/CATALOGO/BOXY/Verde Botella/3.webp','/PRODUCTOS/CATALOGO/BOXY/Verde Botella/4.webp'],
      'Verde Militar': ['/PRODUCTOS/CATALOGO/BOXY/Verde Militar/1.webp','/PRODUCTOS/CATALOGO/BOXY/Verde Militar/2.webp','/PRODUCTOS/CATALOGO/BOXY/Verde Militar/3.webp','/PRODUCTOS/CATALOGO/BOXY/Verde Militar/4.webp'],
      'Guinda':        ['/PRODUCTOS/CATALOGO/BOXY/Guinda/1.webp','/PRODUCTOS/CATALOGO/BOXY/Guinda/2.webp','/PRODUCTOS/CATALOGO/BOXY/Guinda/3.webp','/PRODUCTOS/CATALOGO/BOXY/Guinda/4.webp']
    }
  },
  '10': {
    'Boxy': {
      'Negro':         ['/PRODUCTOS/CATALOGO/HOODIES-BOXY/Negro/1.webp','/PRODUCTOS/CATALOGO/HOODIES-BOXY/Negro/2.webp'],
      'Plomo Escolar': ['/PRODUCTOS/CATALOGO/HOODIES-BOXY/Plomo Escolar/1.webp','/PRODUCTOS/CATALOGO/HOODIES-BOXY/Plomo Escolar/2.webp','/PRODUCTOS/CATALOGO/HOODIES-BOXY/Plomo Escolar/3.webp'],
      'Plomo Plata':   ['/PRODUCTOS/CATALOGO/HOODIES-BOXY/Plomo Plata/1.webp','/PRODUCTOS/CATALOGO/HOODIES-BOXY/Plomo Plata/2.webp','/PRODUCTOS/CATALOGO/HOODIES-BOXY/Plomo Plata/3.webp'],
      'Marrón':        ['/PRODUCTOS/CATALOGO/HOODIES-BOXY/Marron/1.webp','/PRODUCTOS/CATALOGO/HOODIES-BOXY/Marron/2.webp'],
      'Verde Botella': ['/PRODUCTOS/CATALOGO/HOODIES-BOXY/Verde Botella/1.webp','/PRODUCTOS/CATALOGO/HOODIES-BOXY/Verde Botella/2.webp','/PRODUCTOS/CATALOGO/HOODIES-BOXY/Verde Botella/3.webp'],
      'Acero':         ['/PRODUCTOS/CATALOGO/HOODIES-BOXY/Acero/1.webp','/PRODUCTOS/CATALOGO/HOODIES-BOXY/Acero/2.webp','/PRODUCTOS/CATALOGO/HOODIES-BOXY/Acero/3.webp'],
      'Lila 69':       ['/PRODUCTOS/CATALOGO/HOODIES-BOXY/Lila 69/1.webp','/PRODUCTOS/CATALOGO/HOODIES-BOXY/Lila 69/2.webp','/PRODUCTOS/CATALOGO/HOODIES-BOXY/Lila 69/3.webp'],
      'Celeste':       ['/PRODUCTOS/CATALOGO/HOODIES-BOXY/Celeste/1.webp','/PRODUCTOS/CATALOGO/HOODIES-BOXY/Celeste/2.webp','/PRODUCTOS/CATALOGO/HOODIES-BOXY/Celeste/3.webp'],
      'Guinda':        ['/PRODUCTOS/CATALOGO/HOODIES-BOXY/Guinda/1.webp','/PRODUCTOS/CATALOGO/HOODIES-BOXY/Guinda/2.webp','/PRODUCTOS/CATALOGO/HOODIES-BOXY/Guinda/3.webp']
    },
    'Oversize': {
      'Negro':         ['/PRODUCTOS/CATALOGO/HOODIES-OVERSIZE/Negro/1.webp'],
      'Marrón':        ['/PRODUCTOS/CATALOGO/HOODIES-OVERSIZE/Marron/1.webp','/PRODUCTOS/CATALOGO/HOODIES-OVERSIZE/Marron/2.webp','/PRODUCTOS/CATALOGO/HOODIES-OVERSIZE/Marron/3.webp'],
      'Plomo Escolar': ['/PRODUCTOS/CATALOGO/HOODIES-OVERSIZE/Plomo Escolar/1.webp','/PRODUCTOS/CATALOGO/HOODIES-OVERSIZE/Plomo Escolar/2.webp','/PRODUCTOS/CATALOGO/HOODIES-OVERSIZE/Plomo Escolar/3.webp'],
      'Plomo Plata':   ['/PRODUCTOS/CATALOGO/HOODIES-OVERSIZE/Plomo Plata/1.webp','/PRODUCTOS/CATALOGO/HOODIES-OVERSIZE/Plomo Plata/2.webp','/PRODUCTOS/CATALOGO/HOODIES-OVERSIZE/Plomo Plata/3.webp'],
      'Verde Botella': ['/PRODUCTOS/CATALOGO/HOODIES-OVERSIZE/Verde Botella/1.webp','/PRODUCTOS/CATALOGO/HOODIES-OVERSIZE/Verde Botella/2.webp','/PRODUCTOS/CATALOGO/HOODIES-OVERSIZE/Verde Botella/3.webp'],
      'Beige':         ['/PRODUCTOS/CATALOGO/HOODIES-OVERSIZE/Beige/1.webp','/PRODUCTOS/CATALOGO/HOODIES-OVERSIZE/Beige/2.webp','/PRODUCTOS/CATALOGO/HOODIES-OVERSIZE/Beige/3.webp'],
      'Acero':         ['/PRODUCTOS/CATALOGO/HOODIES-OVERSIZE/Acero/1.webp','/PRODUCTOS/CATALOGO/HOODIES-OVERSIZE/Acero/2.webp','/PRODUCTOS/CATALOGO/HOODIES-OVERSIZE/Acero/3.webp'],
      'Celeste':       ['/PRODUCTOS/CATALOGO/HOODIES-OVERSIZE/Celeste/1.webp','/PRODUCTOS/CATALOGO/HOODIES-OVERSIZE/Celeste/2.webp','/PRODUCTOS/CATALOGO/HOODIES-OVERSIZE/Celeste/3.webp'],
      'Lila 69':       ['/PRODUCTOS/CATALOGO/HOODIES-OVERSIZE/Lila 69/1.webp','/PRODUCTOS/CATALOGO/HOODIES-OVERSIZE/Lila 69/2.webp','/PRODUCTOS/CATALOGO/HOODIES-OVERSIZE/Lila 69/3.webp'],
      'Guinda':        ['/PRODUCTOS/CATALOGO/HOODIES-OVERSIZE/Guinda/1.webp','/PRODUCTOS/CATALOGO/HOODIES-OVERSIZE/Guinda/2.webp','/PRODUCTOS/CATALOGO/HOODIES-OVERSIZE/Guinda/3.webp']
    }
  },
  // 1 prenda sola · 2 frente · 3 cuello cerrado · 4 espalda · 5 detalle cuello · 6 detalle puño
  '11': {
    'Boxy': {
      'Negro': ['/PRODUCTOS/CATALOGO/CASACA-ZIP/Negro/1.webp','/PRODUCTOS/CATALOGO/CASACA-ZIP/Negro/2.webp','/PRODUCTOS/CATALOGO/CASACA-ZIP/Negro/3.webp','/PRODUCTOS/CATALOGO/CASACA-ZIP/Negro/4.webp','/PRODUCTOS/CATALOGO/CASACA-ZIP/Negro/5.webp','/PRODUCTOS/CATALOGO/CASACA-ZIP/Negro/6.webp']
    }
  }
};

// ─── FOTOS POR UNIDAD (prendas sin fit, ej. pantalón del Pack Invierno) ───────
// Estructura: packNum -> índice de unidad (según unitLabels) -> color -> fotos.
// Se usa para unidades que no comparten el selector de fit/fotos de la unidad 0.

export const UNIT_PHOTOS: Record<string, Record<number, Record<string, string[]>>> = {
  '10': {
    1: {
      'Negro':         ['/PRODUCTOS/CATALOGO/PANTS/Negro/1.webp','/PRODUCTOS/CATALOGO/PANTS/Negro/2.webp','/PRODUCTOS/CATALOGO/PANTS/Negro/3.webp','/PRODUCTOS/CATALOGO/PANTS/Negro/4.webp'],
      'Plomo Escolar': ['/PRODUCTOS/CATALOGO/PANTS/Plomo Escolar/1.webp','/PRODUCTOS/CATALOGO/PANTS/Plomo Escolar/2.webp','/PRODUCTOS/CATALOGO/PANTS/Plomo Escolar/3.webp','/PRODUCTOS/CATALOGO/PANTS/Plomo Escolar/4.webp'],
      'Plomo Plata':   ['/PRODUCTOS/CATALOGO/PANTS/Plomo Plata/1.webp'],
      'Verde Botella': ['/PRODUCTOS/CATALOGO/PANTS/Verde Botella/1.webp','/PRODUCTOS/CATALOGO/PANTS/Verde Botella/2.webp','/PRODUCTOS/CATALOGO/PANTS/Verde Botella/3.webp','/PRODUCTOS/CATALOGO/PANTS/Verde Botella/4.webp'],
      'Acero':         ['/PRODUCTOS/CATALOGO/PANTS/Acero/1.webp','/PRODUCTOS/CATALOGO/PANTS/Acero/2.webp','/PRODUCTOS/CATALOGO/PANTS/Acero/3.webp','/PRODUCTOS/CATALOGO/PANTS/Acero/4.webp'],
      'Celeste':       ['/PRODUCTOS/CATALOGO/PANTS/Celeste/1.webp','/PRODUCTOS/CATALOGO/PANTS/Celeste/2.webp','/PRODUCTOS/CATALOGO/PANTS/Celeste/3.webp','/PRODUCTOS/CATALOGO/PANTS/Celeste/4.webp'],
      'English Blue':  ['/PRODUCTOS/CATALOGO/PANTS/English Blue/1.webp','/PRODUCTOS/CATALOGO/PANTS/English Blue/2.webp','/PRODUCTOS/CATALOGO/PANTS/English Blue/3.webp','/PRODUCTOS/CATALOGO/PANTS/English Blue/4.webp'],
      'Guinda':        ['/PRODUCTOS/CATALOGO/PANTS/Guinda/1.webp','/PRODUCTOS/CATALOGO/PANTS/Guinda/2.webp','/PRODUCTOS/CATALOGO/PANTS/Guinda/3.webp','/PRODUCTOS/CATALOGO/PANTS/Guinda/4.webp']
    }
  }
};

// Hoodies franela 24/1: mismas medidas en Pack Hoodies (06) y Pack Invierno (10)
const HOODIE_BOXY: SizeGuideData     = { cols: ['Talla','Pecho','Largo','Hombro','Manga'], rows: [['S','57cm','60cm','20.5cm','56cm'],['M','59cm','62.5cm','22cm','57cm'],['L','61cm','65cm','23.5cm','59cm']] };
const HOODIE_OVERSIZE: SizeGuideData = { cols: ['Talla','Pecho','Largo','Hombro','Manga'], rows: [['S','62cm','72cm','23cm','55cm'],['M','65cm','74cm','24cm','57cm'],['L','68cm','76.5cm','25cm','59cm']] };
const PANTALON_FRANELA: SizeGuideData = { cols: ['Talla','Largo','Cintura','Cadera'], rows: [['S','103.5cm','28cm','50cm'],['M','106cm','30cm','51cm'],['L','108cm','32cm','52cm']] };

// ─── GUÍAS DE TALLA ───────────────────────────────────────────────────────────

export const SIZE_GUIDES: Record<string, SizeGuide> = {
  '01': {
    byFit: {
      'Oversize':   { cols: ['Talla','Pecho','Largo','Hombro','Manga'], rows: [['S','55cm','71.5cm','21.5cm','22cm'],['M','57cm','73.5cm','22cm','24cm'],['L','60cm','76cm','22cm','24.5cm'],['XL','62cm','79cm','23cm','25cm']] },
      'Boxy':       { cols: ['Talla','Pecho','Largo','Manga'],          rows: [['S','57cm','62cm','23cm'],['M','59cm','64cm','25cm'],['L','61cm','66cm','27cm']] },
      'Boxy Largo': { cols: ['Talla','Pecho','Largo','Hombro','Manga'], rows: [['S','56cm','68cm','22cm','21cm'],['M','59cm','71cm','23.5cm','22cm'],['L','62cm','74cm','25cm','22.5cm'],['XL','65cm','77cm','26.5cm','23cm']] },
      'Regular':    { cols: ['Talla','Ancho','Largo','Manga'],          rows: [['S','50cm','69cm','22.5cm'],['M','52cm','71cm','24cm'],['L','54cm','74cm','25cm'],['XL','57cm','77cm','26cm']] }
    }
  },
  '02': {
    byFit: {
      'Regular': { cols: ['Talla','Ancho','Largo','Manga'],   rows: [['S','50cm','69cm','22.5cm'],['M','52cm','71cm','24cm'],['L','54cm','74cm','25cm'],['XL','57cm','77cm','26cm']] },
      'Dama':    { cols: ['Talla','Pecho','Cintura','Largo'], rows: [['S','45cm','43cm','61cm'],['M','47cm','45cm','63cm'],['L','49cm','46cm','66cm']] }
    }
  },
  '03': {
    cols: ['Talla','Pecho','Largo','Hombro','Manga'],
    rows: [['S','54cm','68cm','20cm','21.5cm'],['M','56cm','72cm','19.5cm','23cm'],['L','57cm','74cm','20cm','24cm'],['XL','59.5cm','76.5cm','22cm','25cm']]
  },
  '06': {
    byFit: {
      'Boxy':     HOODIE_BOXY,
      'Oversize': HOODIE_OVERSIZE
    }
  },
  '07': {
    note: '100% algodón Pima peruano. Corte slim fit entallado.',
    cols: ['Talla','Largo','Pecho','Hombro','Manga'],
    rows: [['S','64.5cm','47.5cm','12.5cm','19.5cm'],['M','66.5cm','49cm','13.5cm','21cm'],['L','68.5cm','51.5cm','15cm','23cm']]
  },
  '08': {
    byFit: {
      'Oversize': { cols: ['Talla','Pecho','Largo','Hombro','Manga'], rows: [['S','55cm','71.5cm','21.5cm','22cm'],['M','57cm','73.5cm','22cm','24cm'],['L','60cm','76cm','22cm','24.5cm'],['XL','62cm','79cm','23cm','25cm']] },
      'Boxy':     { cols: ['Talla','Pecho','Largo','Manga'],          rows: [['S','57cm','62cm','23cm'],['M','59cm','64cm','25cm'],['L','61cm','66cm','27cm']] },
      'Regular':  { cols: ['Talla','Ancho','Largo','Manga'],          rows: [['S','50cm','69cm','22.5cm'],['M','52cm','71cm','24cm'],['L','54cm','74cm','25cm'],['XL','57cm','77cm','26cm']] }
    }
  },
  '09': {
    byFit: {
      'Oversize': { cols: ['Talla','Pecho','Largo','Hombro','Manga'], rows: [['S','55cm','71.5cm','21.5cm','22cm'],['M','57cm','73.5cm','22cm','24cm'],['L','60cm','76cm','22cm','24.5cm'],['XL','62cm','79cm','23cm','25cm']] },
      'Boxy':     { cols: ['Talla','Pecho','Largo','Manga'],          rows: [['S','57cm','62cm','23cm'],['M','59cm','64cm','25cm'],['L','61cm','66cm','27cm']] }
    }
  },
  '10': {
    ...PANTALON_FRANELA,
    sections: [
      { title: 'Hoodie Boxy',     ...HOODIE_BOXY },
      { title: 'Hoodie Oversize', ...HOODIE_OVERSIZE },
      { title: 'Pantalón',        ...PANTALON_FRANELA }
    ]
  },
  '11': {
    cols: ['Talla','Pecho','Largo','Hombro','Manga'],
    rows: [['S','58cm','61cm','19cm','63.5cm'],['M','60.5cm','64cm','19.8cm','65.5cm'],['L','63cm','66.5cm','20.5cm','68.5cm'],['XL','65cm','68.3cm','21.5cm','69.5cm']]
  }
};

// ─── HELPERS ─────────────────────────────────────────────────────────────────

export const PACK_ORDER = ['07', '01', '08', '09', '02', '03', '06', '11', '10'];

export function getPackBySlug(slug: string): Pack | undefined {
  return Object.values(PACKS).find(p => p.slug === slug);
}

export function getAllSlugs(): string[] {
  return Object.values(PACKS).map(p => p.slug);
}
