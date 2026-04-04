const PRODUCTS = [
  {
    id: 'holuder-gura',
    raw_name: 'holuder gura',
    name_en: 'Turmeric Powder',
    name_bn: 'হলুদের গুঁড়া',
    category: 'spices',
    description: 'Premium quality turmeric powder, stone-ground from the finest Bengali turmeric roots. Rich golden color and earthy aroma.',
    variants: [
      { size: 50, unit: 'g', price: 35, image: 'holuder gura 50 gm - website.png' },
      { size: 100, unit: 'g', price: 65, image: 'holuder gura 100 gm - website.png' },
      { size: 200, unit: 'g', price: 120, image: 'holuder gura 200 gm - website.png' },
    ],
  },
  {
    id: 'moricher-gura',
    raw_name: 'moricher gura',
    name_en: 'Chilli Powder',
    name_bn: 'মরিচের গুঁড়া',
    category: 'spices',
    description: 'Fiery red chilli powder made from sun-dried Bengali chillies. Perfect heat level for authentic Bengali cooking.',
    variants: [
      { size: 50, unit: 'g', price: 30, image: 'moricher gura 50 gm - website.png' },
      { size: 100, unit: 'g', price: 55, image: 'moricher gura 100 gm - website.png' },
      { size: 200, unit: 'g', price: 100, image: 'moricher gura 200 gm - website.png' },
    ],
  },
  {
    id: 'dhoniar-gura',
    raw_name: 'dhoniar gura',
    name_en: 'Coriander Powder',
    name_bn: 'ধনিয়ার গুঁড়া',
    category: 'spices',
    description: 'Aromatic coriander powder freshly ground from whole coriander seeds. A staple in every Bengali kitchen.',
    variants: [
      { size: 50, unit: 'g', price: 30, image: 'dhoniar gura 50 gm - website.png' },
      { size: 100, unit: 'g', price: 55, image: 'dhoniar gura 100 gm - website.png' },
      { size: 200, unit: 'g', price: 100, image: 'dhoniar gura 200 gm - website.png' },
    ],
  },
  {
    id: 'jirar-gura',
    raw_name: 'jirar gura',
    name_en: 'Cumin Powder',
    name_bn: 'জিরার গুঁড়া',
    category: 'spices',
    description: 'Finely ground cumin powder with intense, warm flavor. Essential for curries, dals, and spice blends.',
    variants: [
      { size: 50, unit: 'g', price: 45, image: 'jirar gura 50 gm - website.png' },
      { size: 100, unit: 'g', price: 85, image: 'jirar gura 100 gm - website.png' },
    ],
  },
  {
    id: 'irani-jira',
    raw_name: 'irani jira',
    name_en: 'Iranian Cumin',
    name_bn: 'ইরানি জিরা',
    category: 'spices',
    description: 'Premium imported Iranian cumin seeds with a distinctive smoky flavor. Highly prized in Bengali cuisine.',
    variants: [
      { size: 50, unit: 'g', price: 60, image: 'irani jira 50 gm - website.png' },
      { size: 100, unit: 'g', price: 110, image: 'irani jira 100 gm - website.png' },
    ],
  },
  {
    id: 'pachforon',
    raw_name: 'pachforon',
    name_en: 'Five Spice Mix',
    name_bn: 'পাঁচফোড়ন',
    category: 'spices',
    description: 'Traditional Bengali five-spice blend — fenugreek, nigella, cumin, black mustard, and fennel seeds. The soul of Bengali tempering.',
    variants: [
      { size: 50, unit: 'g', price: 40, image: 'pachforon 50 gm - website.png' },
      { size: 100, unit: 'g', price: 75, image: 'pachforon 100 gm - website.png' },
    ],
  },
  {
    id: 'sorishar-tel',
    raw_name: 'sorishar tel',
    name_en: 'Mustard Oil',
    name_bn: 'সরিষার তেল',
    category: 'oils',
    description: 'Cold-pressed pure mustard oil with a bold, pungent flavor. The traditional cooking oil of Bengal.',
    variants: [
      { size: 100, unit: 'mL', price: 40, image: 'sorishar tel 100 gm - website.png' },
      { size: 200, unit: 'mL', price: 75, image: 'sorishar tel 200 ml - website.png' },
      { size: 500, unit: 'mL', price: 170, image: 'sorishar tel 500 ml - website.png' },
      { size: 1, unit: 'L', price: 320, image: 'sorishar tel 1 litr - website.png' },
      { size: 5, unit: 'L', price: 1500, image: 'sorishar tel 5 litr - website.png' },
      { size: 9, unit: 'L', price: 2600, image: 'sorishar tel 9 litr - website.png' },
    ],
  },
  {
    id: 'saybean-tel',
    raw_name: 'saybean tel',
    name_en: 'Soybean Oil',
    name_bn: 'সয়াবিন তেল',
    category: 'oils',
    description: 'Refined soybean oil, light and versatile for everyday cooking. Neutral flavor lets your spices shine.',
    variants: [
      { size: 2, unit: 'L', price: 350, image: 'saybean tel 2 litr - website.png' },
      { size: 5, unit: 'L', price: 820, image: 'saybean tel 5 litr - website.png' },
    ],
  },
  {
    id: 'gaowa-ghee',
    raw_name: 'gaowa ghee',
    name_en: 'Cow Ghee',
    name_bn: 'গাওয়া ঘি',
    category: 'ghee',
    description: 'Pure cow ghee made from fresh cream. Rich, nutty aroma — perfect for biryanis, parathas, and sweets.',
    variants: [
      { size: 100, unit: 'g', price: 150, image: 'gaowa ghee 100 gm - website.png' },
    ],
  },
  {
    id: 'premium-ghee',
    raw_name: 'premium ghee',
    name_en: 'Premium Ghee',
    name_bn: 'প্রিমিয়াম ঘি',
    category: 'ghee',
    description: 'Our finest quality ghee, churned from the richest cream. Luxurious golden texture and divine taste.',
    variants: [
      { size: 350, unit: 'g', price: 480, image: 'premium ghee 350 gm - website.png' },
    ],
  },
  {
    id: 'bit-lobon',
    raw_name: 'bit lobon',
    name_en: 'Black Salt',
    name_bn: 'বিট লবণ',
    category: 'salt',
    description: 'Himalayan black salt with a distinctive sulfurous flavor. Essential for chaats, raitas, and Bengali snacks.',
    variants: [
      { size: 100, unit: 'g', price: 30, image: 'bit lobon 100 gm - website .png' },
    ],
  },
  {
    id: 'iodized-lobon',
    raw_name: 'iodized lobon',
    name_en: 'Iodized Salt',
    name_bn: 'আয়োডিনযুক্ত লবণ',
    category: 'salt',
    description: 'Fine iodized salt for everyday cooking. Clean, pure taste with essential iodine for good health.',
    variants: [
      { size: 100, unit: 'g', price: 20, image: 'iodized lobon 100 gm - website.png' },
    ],
  },
  {
    id: 'chaa-pataa',
    raw_name: 'chaa pataa',
    name_en: 'Tea',
    name_bn: 'চা পাতা',
    category: 'tea',
    description: 'Premium Bengali tea leaves with a rich, malty flavor. Perfect for your daily cup of cha.',
    variants: [
      { size: 100, unit: 'g', price: 60, image: 'chaa pataa 100 gm - website.png' },
      { size: 300, unit: 'g', price: 160, image: 'chaa pataa 300 gm - website.png' },
    ],
  },
  {
    id: 'corn-flour',
    raw_name: 'corn flour',
    name_en: 'Corn Flour',
    name_bn: 'কর্ন ফ্লাওয়ার',
    category: 'other',
    description: 'Fine corn flour for thickening gravies, coating fried snacks, and baking. Smooth and lump-free.',
    variants: [
      { size: 100, unit: 'g', price: 35, image: 'corn flour 100 gm - website.png' },
    ],
  },
  {
    id: 'vineger',
    raw_name: 'vineger',
    name_en: 'Vinegar',
    name_bn: 'ভিনেগার',
    category: 'other',
    description: 'Natural vinegar for pickling, dressings, and marinades. Tangy and versatile kitchen essential.',
    variants: [
      { size: 300, unit: 'mL', price: 45, image: 'vineger 300 ml - website.png' },
      { size: 5, unit: 'L', price: 350, image: 'vineger 5 litr - website.png' },
    ],
  },
];

export const CATEGORIES = [
  { id: 'spices', name_en: 'Spices', name_bn: 'মশলা', image: '/category-cards/category-images/spice.jpg' },
  { id: 'oils', name_en: 'Oils', name_bn: 'তেল', image: '/category-cards/category-images/oil.jpg' },
  { id: 'ghee', name_en: 'Ghee', name_bn: 'ঘি', image: '/category-cards/category-images/ghee.jpg' },
  { id: 'salt', name_en: 'Salt', name_bn: 'লবণ', image: '/category-cards/category-images/salt.jpg' },
  { id: 'tea', name_en: 'Tea', name_bn: 'চা', image: '/category-cards/category-images/tea.jpg' },
  { id: 'other', name_en: 'Other', name_bn: 'অন্যান্য', image: '/category-cards/category-images/others.jpg' },
];

export function getProductById(id) {
  return PRODUCTS.find(p => p.id === id);
}

export function getProductsByCategory(category) {
  if (!category || category === 'all') return PRODUCTS;
  return PRODUCTS.filter(p => p.category === category);
}

export function searchProducts(query) {
  const q = query.toLowerCase();
  return PRODUCTS.filter(
    p =>
      p.name_en.toLowerCase().includes(q) ||
      p.name_bn.includes(q) ||
      p.raw_name.includes(q) ||
      p.category.includes(q)
  );
}

export function getDefaultVariant(product) {
  return product.variants[0];
}

export function getImagePath(imageName) {
  return `/products/${encodeURIComponent(imageName)}`;
}

export default PRODUCTS;
