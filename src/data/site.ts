import hero from '../assets/photography/IMG_3418.jpeg';

// Site-wide settings and homepage copy. Edit here, not in components.
export const site = {
  name: 'Axel Tidehorn',
  url: 'https://axeltidehorn.se',
  lang: 'en',
  description:
    'Photography, product design, mechanical engineering, software and experiments by Axel Tidehorn.',
  disciplines: ['Photography', 'Product design', 'Engineering', 'Software'],
  nav: [
    { href: '/photography/', label: 'Photography', code: '01' },
    { href: '/projects/', label: 'Projects', code: '02' },
    { href: '/about/', label: 'About', code: '03' },
  ],
  hero: {
    image: hero,
    alt: 'Black-and-white photograph looking through a dense forest, with tall trunks receding into a softly lit clearing.',
    placeholder: false,
  },
  // PLACEHOLDER copy — replace with your own words.
  intro:
    'Photography first, alongside product design, mechanical engineering, software and experiments in progress.',
  // Leave empty until verified contact details exist; the About page shows a placeholder instead.
  contact: [] as { label: string; href: string }[],
  socials: [
    { label: 'Instagram', href: 'https://www.instagram.com/axeltidehornphotos/' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/axeltidehorn/' },
  ],
};
