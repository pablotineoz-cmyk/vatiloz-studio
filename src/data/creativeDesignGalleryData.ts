import { PORTFOLIO8_BASE_URL } from './portfolio8Data';

export interface CreativeDesignGalleryItem {
  id: string;
  num: number;
  title: string;
  category: { en: string; es: string };
  originalFile: string;
  r2Key: string;
  imageUrl: string;
  res: string;
}

const SELECTED_CREATIVES: Array<{
  num: number;
  idNum: string;
  title: string;
  category: { en: string; es: string };
  originalFile: string;
}> = [
  {
    num: 1,
    idNum: '01',
    title: 'Valla de Privacidad Artificial',
    category: { en: 'Home & Garden', es: 'Hogar y Jardín' },
    originalFile: 'Creating_advertising_creative_fo…_202608121403.jpeg',
  },
  {
    num: 2,
    idNum: '02',
    title: 'Silla de Pesca y Camping con Sombrilla',
    category: { en: 'Outdoor Gear', es: 'Camping y Exterior' },
    originalFile: 'Create_advertising_creative_for_…_202608081140 (1).jpeg',
  },
  {
    num: 3,
    idNum: '03',
    title: 'Zapatillas de Running HOBIBEAR',
    category: { en: 'Footwear', es: 'Calzado' },
    originalFile: 'Creating_premium_advertising_cre…_202608081327.jpeg',
  },
  {
    num: 4,
    idNum: '04',
    title: 'Colágeno Péptidos Magneta',
    category: { en: 'Wellness', es: 'Bienestar' },
    originalFile: 'Create_advertising_creative_for_…_202608121403.jpeg',
  },
  {
    num: 5,
    idNum: '06',
    title: 'Sombrilla Solar Anti-UV',
    category: { en: 'Outdoor Living', es: 'Playa y Exterior' },
    originalFile: 'Creating_advertising_creative_in…_202608081134.jpeg',
  },
  {
    num: 6,
    idNum: '08',
    title: 'Carrito Térmico MIKOMIKA (Azul)',
    category: { en: 'Everyday Utility', es: 'Uso Diario' },
    originalFile: 'Create_advertising_creative_for_…_202608081140.jpeg',
  },
  {
    num: 7,
    idNum: '11',
    title: 'Juego de Maletas Raykong (4 Piezas)',
    category: { en: 'Travel', es: 'Viaje' },
    originalFile: 'Create_advertising_creative_in_S…_202608081327.jpeg',
  },
  {
    num: 8,
    idNum: '15',
    title: 'Batidora Portátil Ninja Blast Max',
    category: { en: 'Kitchen Tech', es: 'Cocina y Tech' },
    originalFile: 'Creating_advertising_creative_fo…_202608121438.jpeg',
  },
  {
    num: 9,
    idNum: '16',
    title: 'Vitaldin Sleep Gummies',
    category: { en: 'Supplements', es: 'Suplementos' },
    originalFile: 'Create_Spanish_advertising_creative_202608121403.jpeg',
  },
  {
    num: 10,
    idNum: '17',
    title: 'Ninja CREAMi 6 Funciones',
    category: { en: 'Appliances', es: 'Electrodomésticos' },
    originalFile: 'Create_Spanish_advertising_creative_202608121438.jpeg',
  },
  {
    num: 11,
    idNum: '19',
    title: 'Dodot Pañales Sensitive',
    category: { en: 'Family Care', es: 'Cuidado Familiar' },
    originalFile: 'Create_advertising_creative_for_…_202608081134.jpeg',
  },
  {
    num: 12,
    idNum: '20',
    title: 'LASTAR Set de Perfumes',
    category: { en: 'Fragrance', es: 'Perfumería' },
    originalFile: 'Create_advertising_creative_for_…_202608081355.jpeg',
  },
  {
    num: 13,
    idNum: '21',
    title: 'Set mixsoon Glass Skin Routine',
    category: { en: 'Skincare', es: 'Cuidado Facial' },
    originalFile: 'Create_advertising_creative_for_…_202608121405.jpeg',
  },
  {
    num: 14,
    idNum: '22',
    title: 'Cafetera Ninja Luxe Café Mini Plus',
    category: { en: 'Coffee & Tech', es: 'Café y Tech' },
    originalFile: 'Create_advertising_creative_for_…_202608121438 (1).jpeg',
  },
  {
    num: 15,
    idNum: '25',
    title: 'Medicube PDRN Pink Peptide Eye Cream',
    category: { en: 'Beauty Editorial', es: 'Belleza Editorial' },
    originalFile: 'Create_premium_advertising_creative_202608180753.jpeg',
  },
];

export const CREATIVE_DESIGN_GALLERY_ITEMS: CreativeDesignGalleryItem[] = SELECTED_CREATIVES.map(
  (item) => {
    const fileName = `creative-design-${item.idNum}.webp`;
    const r2Key = `portfolio8/creative-design/${fileName}`;
    return {
      id: `cd-gallery-${item.idNum}`,
      num: item.num,
      title: item.title,
      category: item.category,
      originalFile: item.originalFile,
      r2Key,
      imageUrl: `${PORTFOLIO8_BASE_URL}/creative-design/${fileName}`,
      res: '896x1200',
    };
  }
);
