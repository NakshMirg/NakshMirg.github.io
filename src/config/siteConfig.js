/**
 * Naksh Mirg — Personal Website Configuration
 * -------------------------------------------
 * Edit this single file to customize your bio, interests, hobbies,
 * social links, email, and lighting moods without touching layout or 3D code.
 */

export const siteConfig = {
  identity: {
    name: 'Naksh Mirg',
    firstName: 'Naksh',
    lastName: 'Mirg',
    monogram: 'NM',
    role: 'Builder · Curious Mind · Technologist',
    tagline: 'Exploring the space where clean engineering, thoughtful design, and curiosity meet.',
    location: 'India',
    status: 'Open to ideas & conversations',
  },

  nav: [
    { id: 'hero', index: '01', label: 'Intro' },
    { id: 'about', index: '02', label: 'About' },
    { id: 'explore', index: '03', label: 'Interests & Hobbies' },
    { id: 'connect', index: '04', label: 'Connect' },
  ],

  about: {
    eyebrow: '02 / About',
    statement:
      'I enjoy turning rough curiosity into crisp, tactile experiences—balancing technical depth with a quiet, minimal sense of craft.',
    paragraphs: [
      'I’m Naksh Mirg—drawn to ideas that feel sharp, purposeful, and built to last. Whether I’m diving into software, experimenting with visual interfaces, or learning something completely outside my comfort zone, I care most about the details people actually feel when they interact with something.',
      'This corner of the web is a living snapshot of what keeps me energized right now: the subjects I love studying, the creative hobbies that reset my focus, and an ever-evolving playground for interactive 3D craft.',
    ],
    highlights: [
      { label: 'Focus', value: 'Technology, Design & Interactive Craft' },
      { label: 'Approach', value: 'Minimal by default, intentional in detail' },
      { label: 'Based In', value: 'India — Working globally' },
    ],
  },

  explore: {
    eyebrow: '03 / Interests & Hobbies',
    heading: 'What keeps me curious.',
    subheading:
      'A blend of disciplines I study seriously and personal pursuits I enjoy off the clock.',
    filters: [
      { id: 'all', label: 'All' },
      { id: 'interest', label: 'Interests' },
      { id: 'hobby', label: 'Hobbies' },
    ],
    items: [
      {
        id: 'creative-tech',
        category: 'interest',
        index: '01',
        title: 'Creative Technology',
        subtitle: 'Interactive Web & Real-Time Graphics',
        description:
          'Building fluid, expressive digital experiences with modern web standards, shaders, and real-time 3D motion.',
        tags: ['Three.js', 'Motion', 'WebGL'],
      },
      {
        id: 'product-design',
        category: 'interest',
        index: '02',
        title: 'Product & Visual Design',
        subtitle: 'Interfaces, Typography & Systems',
        description:
          'Studying how hierarchy, negative space, contrast, and micro-interactions turn complex tools into calm experiences.',
        tags: ['UI Systems', 'Typography', 'Craft'],
      },
      {
        id: 'systems-ai',
        category: 'interest',
        index: '03',
        title: 'Software & Emerging AI',
        subtitle: 'Problem Solving & Modern Architecture',
        description:
          'Exploring fast, reliable engineering patterns and practical ways intelligent software augments everyday creativity.',
        tags: ['Engineering', 'AI Tools', 'Performance'],
      },
      {
        id: 'photography',
        category: 'hobby',
        index: '04',
        title: 'Photography',
        subtitle: 'Light, Geometry & Minimal Scenes',
        description:
          'Capturing quiet moments, sharp shadows, architectural lines, and late-night city reflections.',
        tags: ['Composition', 'Night Shots', 'Minimal'],
      },
      {
        id: 'music-sound',
        category: 'hobby',
        index: '05',
        title: 'Music & Sound',
        subtitle: 'Deep Focus & Acoustic Discovery',
        description:
          'Curating atmospheric playlists, discovering genre-bending artists, and appreciating crisp sound design.',
        tags: ['Ambient', 'Playlists', 'Acoustics'],
      },
      {
        id: 'travel-explore',
        category: 'hobby',
        index: '06',
        title: 'Exploration & Architecture',
        subtitle: 'New Places & Spatial Design',
        description:
          'Taking long walks in unfamiliar cities, noticing how physical spaces shape mood, rhythm, and human connection.',
        tags: ['Travel', 'Spaces', 'Inspiration'],
      },
    ],
  },

  connect: {
    eyebrow: '04 / Connect',
    heading: 'Let’s build something worth remembering.',
    subheading:
      'Always happy to connect over creative projects, thoughtful engineering, or simply a good conversation.',
    email: 'hello@nakshmirg.com',
    socials: [
      { label: 'GitHub', href: 'https://github.com/', handle: '@nakshmirg' },
      { label: 'LinkedIn', href: 'https://linkedin.com/', handle: 'in/nakshmirg' },
      { label: 'X / Twitter', href: 'https://x.com/', handle: '@nakshmirg' },
      { label: 'Instagram', href: 'https://instagram.com/', handle: '@nakshmirg' },
    ],
    footerNote: 'Designed with an AMOLED obsidian canvas and real-time Three.js lighting.',
  },

  moods: {
    ice: {
      id: 'ice',
      label: 'Ice',
      accentHex: '#52d9ff',
      keyLight: 0xdff8ff,
      rimLight: 0x52d9ff,
      fillLight: 0x1a3f52,
      ringColor: 0x52d9ff,
    },
    silver: {
      id: 'silver',
      label: 'Silver',
      accentHex: '#d8dde6',
      keyLight: 0xffffff,
      rimLight: 0xc5cdd9,
      fillLight: 0x262930,
      ringColor: 0xbac2cf,
    },
    warm: {
      id: 'warm',
      label: 'Warm',
      accentHex: '#e6be8a',
      keyLight: 0xfff1dc,
      rimLight: 0xe6be8a,
      fillLight: 0x3b2c1d,
      ringColor: 0xe6be8a,
    },
  },
};
