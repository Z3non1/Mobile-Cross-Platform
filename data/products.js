export const FEATURED_PRODUCTS = [
  {
    id: 'feat1',
    name: 'Monstera Thai Constellation',
    price: 850000,
    originalPrice: 1050000,
    image: 'https://picsum.photos/seed/monstera-thai/700/450',
    tag: '20% OFF',
  },
  {
    id: 'feat2',
    name: 'Dragon Scale Alocasia',
    price: 680000,
    originalPrice: 800000,
    image: 'https://picsum.photos/seed/dragon-alocasia/700/450',
    tag: '15% OFF',
  },
  {
    id: 'feat3',
    name: 'Black Bat Flower Kit',
    price: 1200000,
    originalPrice: 1500000,
    image: 'https://picsum.photos/seed/bat-flower/700/450',
    tag: '20% OFF',
  },
  {
    id: 'feat4',
    name: 'Calathea Orbifolia Premium',
    price: 450000,
    originalPrice: 550000,
    image: 'https://picsum.photos/seed/calathea-orbi/700/450',
    tag: '18% OFF',
  },
  {
    id: 'feat5',
    name: 'Blue Torch Cactus Bundle',
    price: 320000,
    originalPrice: 420000,
    image: 'https://picsum.photos/seed/blue-cactus/700/450',
    tag: '24% OFF',
  },
];

export const PRODUCTS = [
  {
    id: 'p1',
    name: 'Ghost Orchid Grow Kit',
    price: 290000,
    image: 'https://picsum.photos/seed/ghost-orchid/400/400',
    category: 'Orchids',
    rating: 4.8,
  },
  {
    id: 'p2',
    name: 'Venus Flytrap Deluxe Set',
    price: 180000,
    image: 'https://picsum.photos/seed/venus-flytrap/400/400',
    category: 'Carnivorous',
    rating: 4.6,
  },
  {
    id: 'p3',
    name: 'Rainbow Eucalyptus Sapling',
    price: 375000,
    image: 'https://picsum.photos/seed/rainbow-euca/400/400',
    category: 'Trees',
    rating: 4.9,
  },
  {
    id: 'p4',
    name: 'Silver Vase Bromeliad',
    price: 220000,
    image: 'https://picsum.photos/seed/bromeliad/400/400',
    category: 'Bromeliads',
    rating: 4.5,
  },
  {
    id: 'p5',
    name: 'Pink Princess Philodendron',
    price: 920000,
    image: 'https://picsum.photos/seed/pink-princess/400/400',
    category: 'Aroids',
    rating: 4.9,
  },
  {
    id: 'p6',
    name: 'Ice Blue Agave',
    price: 430000,
    image: 'https://picsum.photos/seed/ice-agave/400/400',
    category: 'Succulents',
    rating: 4.7,
  },
  {
    id: 'p7',
    name: 'Variegated Monstera Borsigiana',
    price: 1500000,
    image: 'https://picsum.photos/seed/var-monstera/400/400',
    category: 'Aroids',
    rating: 5.0,
  },
  {
    id: 'p8',
    name: 'Corpse Lily Mini Kit',
    price: 560000,
    image: 'https://picsum.photos/seed/corpse-lily/400/400',
    category: 'Exotic',
    rating: 4.4,
  },
];

export const formatPrice = (price) => {
  return 'Rp' + price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
};