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
    role: 'Minecrafter · Youtuber · Student',
    tagline: 'Exploring the space where clean engineering, thoughtful design, and curiosity meet.',
    location: 'Delhi, India',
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
      'I build worlds in Minecraft, film and edit YouTube videos, and tinker with the technical side behind both.',
    paragraphs: [
      'I am Naksh Mirg—a student in Delhi who mixes a technical portfolio with everyday creator work. On one side, I run multiplayer setups like SurvivalServerSMP on Aternos and mess with interactive 3D web stuff; on the other, I write, record, and cut YouTube videos that actually hold attention.',
      'This site tracks what I am building right now—from survival server experiments and video pacing to quiet offline resets.',
    ],
    highlights: [
      { label: 'Focus', value: 'Minecraft Servers, YouTube & Technical Craft' },
      { label: 'Approach', value: 'Practical builds, clean cuts, zero fluff' },
      { label: 'Based In', value: 'Delhi, India — Creating online' },
    ],
  },

  explore: {
    eyebrow: '03 / Interests & Hobbies',
    heading: 'What keeps me curious.',
    subheading:
      'The projects I dig into on screen and the tactile habits that keep my head clear off it.',
    filters: [
      { id: 'all', label: 'All' },
      { id: 'interest', label: 'Interests' },
      { id: 'hobby', label: 'Hobbies' },
    ],
    items: [
      {
        id: 'minecraft-servers',
        category: 'interest',
        index: '01',
        title: 'Minecraft & Server Hosting',
        subtitle: 'SurvivalServerSMP · Aternos & World Building',
        description:
          'Hosting and managing survival worlds like SurvivalServerSMP on Aternos—handling player sessions, configs, backups, and gameplay ideas.',
        tags: ['Minecraft', 'SurvivalServerSMP', 'Aternos'],
      },
      {
        id: 'youtube-creation',
        category: 'interest',
        index: '02',
        title: 'YouTube & Video Craft',
        subtitle: 'Scripting, Pacing & Creator Workflows',
        description:
          'Turning raw gameplay and technical experiments into watchable episodes with tighter hooks, clean audio, and thumbnails that earn the click.',
        tags: ['YouTube', 'Editing', 'Storytelling'],
      },
      {
        id: 'creative-tech',
        category: 'interest',
        index: '03',
        title: 'Creative Technology',
        subtitle: 'Interactive Web & Real-Time Graphics',
        description:
          'Experimenting with Three.js, shaders, and browser-based 3D scenes to see how far a lightweight portfolio can push.',
        tags: ['Three.js', 'WebGL', 'Motion'],
      },
      {
        id: 'product-design',
        category: 'interest',
        index: '04',
        title: 'Product & Visual Design',
        subtitle: 'Interfaces, Typography & Systems',
        description:
          'Paying attention to spacing, contrast, HUD clarity, and layout hierarchy so tools and pages feel immediate rather than crowded.',
        tags: ['UI Systems', 'Typography', 'Layout'],
      },
      {
        id: 'systems-ai',
        category: 'interest',
        index: '05',
        title: 'Software & Emerging AI',
        subtitle: 'Debugging, Configs & Fast Workflows',
        description:
          'Using code, automation, and AI tools to speed up research, troubleshoot server issues, and ship small personal builds.',
        tags: ['Engineering', 'AI Tools', 'Automation'],
      },
      {
        id: 'tai-chi',
        category: 'hobby',
        index: '06',
        title: 'Tai Chi',
        subtitle: 'Balance, Breath & Slow Control',
        description:
          'Training slow, deliberate movement patterns to reset posture, patience, and focus between long screen sessions.',
        tags: [ 'Mobility', 'Discipline'],
      },
      {
        id: 'origami-paper-craft',
        category: 'hobby',
        index: '07',
        title: 'Origami & Paper Craft',
        subtitle: 'Folds, Tension & Physical Models',
        description:
          'Folding flapping birds and geometric paper pieces—plus hands-on builds like textured salt-and-watercolor terrain models.',
        tags: [ 'Models'],
      },
      {
        id: 'photography',
        category: 'hobby',
        index: '08',
        title: 'Photography',
        subtitle: 'Light, Geometry & Street Frames',
        description:
          'Catching strong shadows, repeating lines, and late-evening reflections around the city without over-editing.',
        tags: ['Composition', 'Night Shots', 'Minimal'],
      },
      {
        id: 'music-sound',
        category: 'hobby',
        index: '09',
        title: 'Music & Sound',
        subtitle: 'Editing Tracks & Ambient Focus',
        description:
          'Dialing in background beds, transitions, and sound cues for videos—and keeping separate playlists for late-night study.',
        tags: ['Sound Design', 'Playlists', 'Acoustics'],
      },
      {
        id: 'travel-explore',
        category: 'hobby',
        index: '10',
        title: 'Exploration & Architecture',
        subtitle: 'Neighborhoods, Scale & Sightlines',
        description:
          'Walking new routes to study how courtyards, transit hubs, and facades feel in person compared to on a map.',
        tags: ['Travel', 'Architecture', 'Observation'],
      },
    ],
  },

  connect: {
    eyebrow: '04 / Connect',
    heading: 'Watch the channel or reach out.',
    subheading:
      'Open to server collabs, video ideas, technical feedback, or a straightforward note.',
    email: 'hello@nakshmirg.com',
    socials: [
      { label: 'YouTube', href: 'https://youtube.com/@nakshmirg', handle: '@nakshmirg' },
      { label: 'GitHub', href: 'https://github.com/', handle: '@nakshmirg' },
      { label: 'LinkedIn', href: 'https://linkedin.com/', handle: 'in/nakshmirg' },
      { label: 'X / Twitter', href: 'https://x.com/', handle: '@nakshmirg' },
      { label: 'Instagram', href: 'https://instagram.com/', handle: '@nakshmirg' },
    ],
    footerNote: 'Built with an AMOLED obsidian canvas, Three.js lighting, and a single config file.',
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
