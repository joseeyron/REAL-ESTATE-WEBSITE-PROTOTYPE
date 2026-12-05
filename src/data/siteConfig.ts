import { SampleTestimonial } from '../types/realEstate';

export const BROKER_PORTRAIT_URL = '/assets/aistudio/kuyajas_d565a8b3.jpg';
export const BROKER_BUSINESS_CARD_URL = '/assets/aistudio/buscard_15c758ab.jpg';
export const HERO_RESIDENCE_URL = '/src/assets/images/hero_modern_residence_1796509272840.jpg';

export const SITE_CONFIG = {
  businessName: 'Fortis Realty',
  professionalName: 'Jasper Robles',
  fullCardName: 'Jasper M. Robles',
  designations: 'REB, CIPS, IRM, CTEP, RFC, REP, AWP, AEPP',
  professionalPosition: 'CEO - President | Licensed Real Estate Broker',
  secondaryRole: 'REALTOR® | Fund, Trust & Legacy Consultant',
  rebLicense: '0035373',
  businessType: 'Licensed Real Estate Brokerage & Advisory',
  primaryLocation: 'Lipa City, Batangas, Philippines',
  serviceAreas: ['Batangas', 'Laguna', 'Cavite', 'Selected areas of Metro Manila'],
  hero: {
    headline: 'Find a Property That Fits Your Next Chapter.',
    description:
      'Explore thoughtfully selected residential properties and investment opportunities across Batangas and nearby locations with Fortis Realty.',
    primaryCta: 'Explore Properties',
    secondaryCta: 'Contact the Broker',
  },
  contact: {
    phoneDisplay: '+63 917 899 5900',
    phoneHref: 'tel:+639178995900',
    landlineDisplay: '+63 43 333 8477',
    landlineHref: 'tel:+63433338477',
    emailDisplay: 'ceo@fortisrealtycorp.com',
    emailHref: 'mailto:ceo@fortisrealtycorp.com',
    websiteDisplay: 'www.fortisrealtycorp.com',
    websiteUrl: 'https://www.fortisrealtycorp.com',
    whatsappUrl:
      'https://wa.me/639178995900?text=Hello%20Fortis%20Realty%2C%20I%20would%20like%20to%20inquire%20about%20a%20property.',
    messengerUrl: 'https://m.me/fortisrealtycorp',
    officeNote: 'Unit 206, Dream 8 Plaza, San Sebastian, Lipa City, Batangas, Philippines',
    socialLinks: [
      { label: 'Official Website', href: 'https://www.fortisrealtycorp.com' },
      { label: 'Facebook Page', href: 'https://facebook.com' },
      { label: 'LinkedIn Profile', href: 'https://linkedin.com' },
    ],
  },
  whyWorkPillars: [
    {
      index: '01.',
      title: 'Curated Regional Focus',
      description:
        'Focused guidance across Lipa City, Batangas, Laguna, Cavite, and southern Metro Manila corridors—helping buyers compare accessibility, neighborhood growth, and lifestyle fit without guesswork.',
    },
    {
      index: '02.',
      title: 'Structured Property Presentations',
      description:
        'Every shortlisted property includes clear floor area measurements, transparent pricing expectations, vicinity context, and realistic walk-through scheduling before you commit time on site.',
    },
    {
      index: '03.',
      title: 'Step-by-Step Buyer Advisory',
      description:
        'From initial property shortlisting and viewing coordination to bank financing orientation and legacy asset planning, each step is explained in plain, practical language.',
    },
    {
      index: '04.',
      title: 'Direct, Responsive Communication',
      description:
        'Connect directly with Jasper Robles via property inquiry forms, WhatsApp, Messenger, mobile, or landline—ensuring every question receives attentive follow-through.',
    },
  ],
  sampleTestimonials: [
    {
      id: 'sample-1',
      name: 'Marco & Elena Villanueva (Sample Profile)',
      role: 'First-Time Family Homebuyers',
      context: 'Relocated from Metro Manila to Lipa City · Sample Scenario',
      quote:
        'Before working with a dedicated local broker, we spent weekends driving between scattered subdivisions without clear comparisons. Having a curated shortlist of Lipa City homes with honest travel-time notes helped us narrow down our choice in two viewings.',
    },
    {
      id: 'sample-2',
      name: 'Dr. Patricia Mendoza (Sample Profile)',
      role: 'Condominium Investor',
      context: 'Acquired a 2-Bedroom Unit in Batangas · Sample Scenario',
      quote:
        'I needed clear numbers on association dues, turnover timelines, and nearby medical and commercial hubs before reserving. The structured property brief and transparent cost breakdown made evaluating the unit straightforward.',
    },
    {
      id: 'sample-3',
      name: 'Ramon & Carla Bautista (Sample Profile)',
      role: 'OFW Buyers',
      context: 'Evaluated Properties in Laguna & Cavite · Sample Scenario',
      quote:
        'Coordinating property viewings while working abroad usually felt fragmented across chat threads. Being able to review complete specifications online and schedule family viewings directly saved us weeks of back-and-forth.',
    },
  ] as SampleTestimonial[],
};
