export const MACCADO_CONFIG = {
  brand: {
    name: 'Café Maccado',
    italicWord: 'Maccado',
    tagline: 'Artisan Espresso, Slow-Baked Pastries & Warm Neighbourhood Table',
  },
  palette: {
    cream: '#FAF6F0',
    gold: '#D4A359',
    coral: '#E06D53',
    ink: '#1C1612',
  },
  navItems: [
    { id: 'maccado-home', label: 'Home' },
    { id: 'maccado-about', label: 'About' },
    { id: 'maccado-menu', label: 'Menu Book' },
    { id: 'maccado-ambience', label: 'Shop Ambience' },
    { id: 'maccado-gallery', label: 'Gallery' },
    { id: 'maccado-contact', label: 'Contact & Visit' },
  ],
  heroTunnelImages: [
    { slot: 'hero-tunnel-01', src: '/images/bright-hero.jpg', alt: 'Café interior' },
    { slot: 'hero-tunnel-02', src: '/images/dish-jalebi.jpg', alt: 'Warm pastry' },
    { slot: 'hero-tunnel-03', src: '/images/ambience-rooftop.jpg', alt: 'Evening seating' },
    { slot: 'hero-tunnel-04', src: '/images/chef-special.jpg', alt: 'Chef plating' },
    { slot: 'hero-tunnel-05', src: '/images/banquet-seating.jpg', alt: 'Dining tables' },
    { slot: 'hero-tunnel-06', src: '/images/bright-feast.jpg', alt: 'Brunch spread' },
  ],
  story: {
    slot: 'story-storefront',
    eyebrow: 'Our Story',
    title: 'Crafted for Slow Mornings & Golden Evenings',
    body: 'Café Maccado brings together single-origin espresso, laminated pastries, and an unhurried neighbourhood dining room bathed in warm natural light.',
    image: '/images/banquet-entrance.jpg',
  },
  menuPages: [
    {
      slot: 'menu-page-01',
      title: 'Morning Espresso & Viennoiserie',
      items: [
        { name: 'Single-Origin Cortado', note: 'Velvety micro-foam, double ristretto' },
        { name: 'Cardamom Butter Croissant', note: '27-layer laminated pastry' },
        { name: 'Saffron Pistachio Brioche', note: 'Warm glaze, toasted nuts' },
      ],
      image: '/images/dish-jalebi.jpg',
    },
    {
      slot: 'menu-page-02',
      title: 'All-Day Plates & Brunch',
      items: [
        { name: 'Smoked Tomato & Burrata Tartine', note: 'Sourdough, basil oil' },
        { name: 'Spiced Shakshuka Skillet', note: 'Poached eggs, charred flatbread' },
        { name: 'Truffle Wild Mushroom Flatbread', note: 'Aged parmesan, thyme' },
      ],
      image: '/images/bright-feast.jpg',
    },
    {
      slot: 'menu-page-03',
      title: 'Evening Desserts & Pour-Overs',
      items: [
        { name: 'Burnt Basque Cheesecake', note: 'Caramelized crust, vanilla bean' },
        { name: 'Cold-Brew Tonic', note: 'Citrus peel, botanical bitters' },
        { name: 'Dark Chocolate Hazelnut Tart', note: 'Sea salt flakes' },
      ],
      image: '/images/chef-special.jpg',
    },
  ],
  ambience: {
    slot: 'ambience-night',
    eyebrow: 'Shop Ambience',
    title: 'Warm Timber, Brass & Soft Evening Light',
    image: '/images/ambience-rooftop.jpg',
  },
  gallery: [
    { slot: 'gallery-food-01', src: '/images/dish-biryani.jpg', alt: 'Signature plate' },
    { slot: 'gallery-food-02', src: '/images/dish-butter-chicken.jpg', alt: 'House special' },
    { slot: 'gallery-food-03', src: '/images/dish-tandoor.jpg', alt: 'Roasted platter' },
    { slot: 'gallery-food-04', src: '/images/bright-rooftop.jpg', alt: 'Terrace view' },
  ],
  contact: {
    slot: 'location-map',
    address: '142 Artisan Lane, Neighbourhood District (Editable)',
    hours: 'Daily · 8:00 AM – 11:00 PM',
    phone: '+1 (555) 014-8820',
    mapLabel: 'Open Directions',
  },
};
