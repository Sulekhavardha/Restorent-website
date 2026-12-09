export const SHIFAT_PORTFOLIO_CONFIG = {
  brand: {
    slot: 'brand-mark',
    mark: 'SM',
    name: 'Shifat Masud',
    role: 'Creative Engineer & Scroll Animation Designer',
    heroTagline: 'Interactive WebGL worlds, refractive motion, and spatial storytelling.',
  },
  palette: {
    midnight: '#040814',
    black: '#000000',
    icyBlue: '#7DD3FC',
    violet: '#A855F7',
    redAccent: '#EF4444',
  },
  sections: [
    { id: 'hero-gem', label: '01 · Gemstone' },
    { id: 'underwater-field', label: '02 · Underwater' },
    { id: 'project-space-frame', label: '03 · Space Work' },
    { id: 'astronaut-forest', label: '04 · Forest World' },
    { id: 'contact-scene', label: '05 · Contact' },
  ],
  underwater: {
    slot: 'underwater-field',
    eyebrow: 'Descent',
    title: 'Beneath the Surface',
    description:
      'As scroll deepens, the refractive gemstone descends into a volumetric midnight-blue water field with bioluminescent silhouettes and suspended particles.',
  },
  project: {
    slot: 'project-space-frame',
    eyebrow: 'Selected Work',
    title: 'Orbital & Spatial Systems',
    category: 'WebGL • Scroll Choreography',
    description:
      'Framed interactive case studies combining real-time shaders, depth-of-field, and reverse-scroll continuity.',
    image: '/images/ambience-rooftop.jpg',
  },
  forest: {
    slot: 'astronaut-forest',
    eyebrow: 'Passage',
    title: 'Fractured Glass & Forest Light',
    description:
      'Reflective fragments part into a luminous forest-world composition before arriving at the final contact horizon.',
    image: '/images/bright-rooftop.jpg',
  },
  contact: {
    slot: 'contact-scene',
    eyebrow: 'Contact',
    title: 'Let’s Build Something Memorable',
    ctaLabel: 'Get in Touch',
    ctaHref: 'mailto:hello@example.com',
  },
};
