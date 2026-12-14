import { PORTFOLIO8_BASE_URL } from './portfolio8Data';

export interface CreativeDesignGalleryItem {
  id: string;
  num: number;
  title: string;
  category: string;
  originalFile: string;
  r2Key: string;
  imageUrl: string;
  res: string;
}

const SELECTED_CREATIVES: Array<{
  num: number;
  idNum: string;
  title: string;
  category: string;
  originalFile: string;
}> = [
  {
    num: 1,
    idNum: '01',
    title: 'Valla de Privacidad Artificial',
    category: 'Home & Garden',
    originalFile: 'Creating_advertising_creative_fo…_202608121403.jpeg',
  },
  {
    num: 2,
    idNum: '02',
    title: 'Silla de Pesca y Camping con Sombrilla',
    category: 'Outdoor Gear',
    originalFile: 'Create_advertising_creative_for_…_202608081140 (1).jpeg',
  },
  {
    num: 3,
    idNum: '03',
    title: 'Zapatillas de Running HOBIBEAR',
    category: 'Footwear',
    originalFile: 'Creating_premium_advertising_cre…_202608081327.jpeg',
  },
  {
    num: 4,
    idNum: '04',
    title: 'Colágeno Péptidos Magneta',
    category: 'Wellness',
    originalFile: 'Create_advertising_creative_for_…_202608121403.jpeg',
  },
  {
    num: 5,
    idNum: '06',
    title: 'Sombrilla Solar Anti-UV',
    category: 'Outdoor Living',
    originalFile: 'Creating_advertising_creative_in…_202608081134.jpeg',
  },
  {
    num: 6,
    idNum: '08',
    title: 'Carrito Térmico MIKOMIKA (Azul)',
    category: 'Everyday Utility',
    originalFile: 'Create_advertising_creative_for_…_202608081140.jpeg',
  },
  {
    num: 7,
    idNum: '11',
    title: 'Juego de Maletas Raykong (4 Piezas)',
    category: 'Travel',
    originalFile: 'Create_advertising_creative_in_S…_202608081327.jpeg',
  },
  {
    num: 8,
    idNum: '15',
    title: 'Batidora Portátil Ninja Blast Max',
    category: 'Kitchen Tech',
    originalFile: 'Creating_advertising_creative_fo…_202608121438.jpeg',
  },
  {
    num: 9,
    idNum: '16',
    title: 'Vitaldin Sleep Gummies',
    category: 'Supplements',
    originalFile: 'Create_Spanish_advertising_creative_202608121403.jpeg',
  },
  {
    num: 10,
    idNum: '17',
    title: 'Ninja CREAMi 6 Funciones',
    category: 'Appliances',
    originalFile: 'Create_Spanish_advertising_creative_202608121438.jpeg',
  },
  {
    num: 11,
    idNum: '19',
    title: 'Dodot Pañales Sensitive',
    category: 'Family Care',
    originalFile: 'Create_advertising_creative_for_…_202608081134.jpeg',
  },
  {
    num: 12,
    idNum: '20',
    title: 'LASTAR Set de Perfumes',
    category: 'Fragrance',
    originalFile: 'Create_advertising_creative_for_…_202608081355.jpeg',
  },
  {
    num: 13,
    idNum: '21',
    title: 'Set mixsoon Glass Skin Routine',
    category: 'Skincare',
    originalFile: 'Create_advertising_creative_for_…_202608121405.jpeg',
  },
  {
    num: 14,
    idNum: '22',
    title: 'Cafetera Ninja Luxe Café Mini Plus',
    category: 'Coffee & Tech',
    originalFile: 'Create_advertising_creative_for_…_202608121438 (1).jpeg',
  },
  {
    num: 15,
    idNum: '25',
    title: 'Medicube PDRN Pink Peptide Eye Cream',
    category: 'Beauty Editorial',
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
