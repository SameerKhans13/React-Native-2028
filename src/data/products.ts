export type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  quantity: string;
  image: string;
};

export const products: Product[] = [
  // STATIONERY & NOTEBOOKS - Category: stationery
  {
    id: 'prod-1',
    categoryId: 'stationery',
    name: 'Classmate Pulse Spiral Notebook (A4)',
    price: 120,
    quantity: '300 Pages • Ruled',
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&q=80',
  },
  {
    id: 'prod-2',
    categoryId: 'stationery',
    name: 'Reynolds Trimax Liquid Gel Pen Pack',
    price: 180,
    quantity: 'Pack of 3 (Blue/Black)',
    image: 'https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?w=400&q=80',
  },
  {
    id: 'prod-3',
    categoryId: 'stationery',
    name: 'Pastel Study Highlighters Set',
    price: 150,
    quantity: 'Set of 5 Colors',
    image: 'https://images.unsplash.com/photo-1585776245991-cf89dd7fc73a?w=400&q=80',
  },

  // DORM SNACKS & SIPS - Category: snacks
  {
    id: 'prod-4',
    categoryId: 'snacks',
    name: 'Maggi 2-Minute Masala Instant Noodles',
    price: 56,
    quantity: 'Pack of 4 (280g)',
    image: 'https://images.unsplash.com/photo-1612927601601-6638404737ce?w=400&q=80',
  },
  {
    id: 'prod-5',
    categoryId: 'snacks',
    name: 'Nescafe Classic Cold Coffee Can',
    price: 40,
    quantity: '180 ml Can',
    image: 'https://images.unsplash.com/photo-1517256064527-09c73fc73e38?w=400&q=80',
  },
  {
    id: 'prod-6',
    categoryId: 'snacks',
    name: 'Nutri-Choice High Fiber Digestive Biscuits',
    price: 45,
    quantity: '150 g Pack',
    image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400&q=80',
  },

  // STUDY TECH & CABLES - Category: study-tech
  {
    id: 'prod-7',
    categoryId: 'study-tech',
    name: 'Braided Type-C Fast Charging Cable (65W)',
    price: 299,
    quantity: '1.5 Meter • Tangle Free',
    image: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=400&q=80',
  },
  {
    id: 'prod-8',
    categoryId: 'study-tech',
    name: 'Portronics Flexible USB LED Study Lamp',
    price: 199,
    quantity: 'Touch Control • 3 Modes',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&q=80',
  },
  {
    id: 'prod-9',
    categoryId: 'study-tech',
    name: 'SanDisk 64GB Ultra Dual Drive (OTG)',
    price: 499,
    quantity: 'Type-C & Type-A USB 3.1',
    image: 'https://images.unsplash.com/photo-1618410320928-25228d811631?w=400&q=80',
  },

  // HOSTEL & ROOM ESSENTIALS - Category: room-gear
  {
    id: 'prod-10',
    categoryId: 'room-gear',
    name: 'Milton Stainless Steel Insulated Flask',
    price: 450,
    quantity: '750 ml • Hot/Cold 24h',
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&q=80',
  },
  {
    id: 'prod-11',
    categoryId: 'room-gear',
    name: 'Heavy Duty Dorm Bedside Hanging Caddy',
    price: 280,
    quantity: 'Oxford Fabric • 4 Pockets',
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=400&q=80',
  },
  {
    id: 'prod-12',
    categoryId: 'room-gear',
    name: 'Power Extension Strip with Surge Protector',
    price: 399,
    quantity: '3 Sockets + 2 USB Ports',
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&q=80',
  },

  // LAB & DRAFTING TOOLS - Category: lab-gear
  {
    id: 'prod-13',
    categoryId: 'lab-gear',
    name: 'Pure Cotton Protective Lab Coat',
    price: 380,
    quantity: 'Size L • Unisex White',
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=400&q=80',
  },
  {
    id: 'prod-14',
    categoryId: 'lab-gear',
    name: 'Anti-Scratch Clear Eye Safety Goggles',
    price: 140,
    quantity: 'Adjustable Temple Wrap',
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=400&q=80',
  },

  // CAMPUS MERCH & WEAR - Category: campus-merch
  {
    id: 'prod-15',
    categoryId: 'campus-merch',
    name: 'Campus Varsity Embroidered Hoodie',
    price: 899,
    quantity: 'Navy Blue • Size M/L',
    image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=400&q=80',
  },
  {
    id: 'prod-16',
    categoryId: 'campus-merch',
    name: 'Campus Crest Heavy Canvas Tote Bag',
    price: 220,
    quantity: '100% Organic Cotton',
    image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?w=400&q=80',
  },
];
