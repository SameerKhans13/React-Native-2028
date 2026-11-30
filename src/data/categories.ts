export type Category = {
  id: string;
  name: string;
  image: string;
};

export const categories: Category[] = [
  {
    id: 'stationery',
    name: 'Stationery & Notebooks',
    image: 'https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?w=400&q=80',
  },
  {
    id: 'snacks',
    name: 'Dorm Snacks & Sips',
    image: 'https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=400&q=80',
  },
  {
    id: 'study-tech',
    name: 'Study Tech & Cables',
    image: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=400&q=80',
  },
  {
    id: 'room-gear',
    name: 'Hostel & Room Essentials',
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=400&q=80',
  },
  {
    id: 'lab-gear',
    name: 'Lab & Drafting Tools',
    image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=400&q=80',
  },
  {
    id: 'campus-merch',
    name: 'Campus Merch & Wear',
    image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=400&q=80',
  },
  {
    id: 'dorm-furniture',
    name: 'Dorm Furniture (Seasonal)',
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&q=80',
  },
];
