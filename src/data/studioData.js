/**
 * Verified business data extracted verbatim from https://www.hawaiianmassagecompany.com/
 * (Homepage, /massage service menu, and /contact page).
 *
 * Update prices, hours, contact details, or add a future online booking URL here
 * without touching any layout components.
 */

export const studioData = {
  business: {
    name: 'Hawaii Massage Company',
    websiteTitle: 'Hawaii Massage Company',
    legalName: 'Hawaii Massage Company, LLC',
    tagline: 'Relax, Renew, Rejuvenate Naturally!',
    philosophyTitle: 'Our Philosophy',
    philosophy:
      'Come and experience our quality deep tissue massage programs in our Hawaii setting at Windward Mall.',
    license: 'MAE 16782',
    licenseLabel: 'License: MAE 16782',
    websiteUrl: 'https://www.hawaiianmassagecompany.com/',
  },

  contact: {
    locationName: 'Windward Mall',
    streetAddress: '46-056 Kamehameha Hwy',
    cityStateZip: 'Kaneohe, HI 96744',
    fullAddress: '46-056 Kamehameha Hwy, Kaneohe, HI 96744',
    phoneDisplay: '(808) 235-7755',
    phoneHref: 'tel:+18082357755',
    email: 'happybody1@gmail.com',
    emailHref: 'mailto:happybody1@gmail.com',
    // No third-party online booking platform URL is listed on the live site;
    // phone booking is the primary verified booking method.
    bookingUrl: null,
    giftCardUrl: null,
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Hawaii+Massage+Company+46-056+Kamehameha+Hwy+Kaneohe+HI+96744',
    googleMapsEmbedUrl:
      'https://www.google.com/maps?q=46-056+Kamehameha+Hwy,+Kaneohe,+HI+96744&output=embed',
    socialLinks: [],
  },

  // Operating hours in Hawaii Standard Time (Pacific/Honolulu, UTC-10, no DST)
  hours: {
    timezone: 'Pacific/Honolulu',
    timezoneLabel: 'Hawaii Standard Time (HST)',
    summary: [
      { days: 'Monday–Thursday', hours: '10 am - 8 pm' },
      { days: 'Friday–Saturday', hours: '10 am - 9 pm' },
      { days: 'Sunday', hours: '10 am - 6 pm' },
    ],
    // dayIndex matches JS Date.getDay(): 0 = Sunday, 1 = Monday, ..., 6 = Saturday
    schedule: [
      { dayIndex: 1, day: 'Monday', openHour: 10, openMin: 0, closeHour: 20, closeMin: 0, display: '10:00 am – 8:00 pm' },
      { dayIndex: 2, day: 'Tuesday', openHour: 10, openMin: 0, closeHour: 20, closeMin: 0, display: '10:00 am – 8:00 pm' },
      { dayIndex: 3, day: 'Wednesday', openHour: 10, openMin: 0, closeHour: 20, closeMin: 0, display: '10:00 am – 8:00 pm' },
      { dayIndex: 4, day: 'Thursday', openHour: 10, openMin: 0, closeHour: 20, closeMin: 0, display: '10:00 am – 8:00 pm' },
      { dayIndex: 5, day: 'Friday', openHour: 10, openMin: 0, closeHour: 21, closeMin: 0, display: '10:00 am – 9:00 pm' },
      { dayIndex: 6, day: 'Saturday', openHour: 10, openMin: 0, closeHour: 21, closeMin: 0, display: '10:00 am – 9:00 pm' },
      { dayIndex: 0, day: 'Sunday', openHour: 10, openMin: 0, closeHour: 18, closeMin: 0, display: '10:00 am – 6:00 pm' },
    ],
  },

  // Real studio photos extracted from the live site + cohesive tropical hero photography
  images: {
    hero: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1800&q=85',
    studioDetail: '/images/studio-detail.jpg',
    chairMassage: '/images/chair-massage.jpg',
    footMassage: '/images/foot-massage.jpg',
    fullBodyMassage: '/images/full-body-massage.jpg',
  },

  // Service categories for the interactive Services section filter pills
  serviceCategories: [
    { id: 'all', label: 'All Services' },
    { id: 'chair', label: 'Chair Massage' },
    { id: 'foot', label: 'Foot Massage / Reflexology' },
    { id: 'combo', label: 'Special Combo' },
    { id: 'full-body', label: 'Full Body Table Massage' },
  ],

  // Detailed service cards preserving verbatim descriptions & exact menu pricing
  services: [
    {
      id: 'chair-massage',
      category: 'chair',
      title: 'Deep Tissue Customized Chair Massage',
      shortTitle: 'Chair Massage',
      badge: 'Walk-In Friendly',
      image: '/images/chair-massage.jpg',
      description:
        'A quick and convenient way of stress relief and muscular tension. It can help improve mood and flush the excess acid from your system, reducing soreness.',
      durations: ['20 min', '30 min', '45 min', '60 min', '90 min'],
      priceRange: '$33 – $110',
      cashRange: '$30 – $105 Cash',
      highlights: [
        '20 Minutes "Right One" (Neck, Shoulders, Back, Arms, Hips)',
        '30–90 Minutes Full-Body Chair or Lay Down options',
      ],
    },
    {
      id: 'foot-massage',
      category: 'foot',
      title: 'Foot Massage / Reflexology',
      shortTitle: 'Foot Massage',
      badge: 'Optional 5-Min Foot Spa Bath',
      image: '/images/foot-massage.jpg',
      description:
        'We offer reflexology for tense and aching feet/legs. Reflexology is known to reduce pain, lift mood, and improve general well-being.',
      durations: ['30 min', '45 min', '60 min'],
      priceRange: '$44 – $80',
      cashRange: '$40 – $75 Cash',
      highlights: [
        'Optional 5-Minute Foot Spa Bath',
        'Targeted relief for tense and aching feet & legs',
      ],
    },
    {
      id: 'special-combo',
      category: 'combo',
      title: 'Special Combo',
      shortTitle: 'Special Combo',
      badge: 'Popular Value',
      image: '/images/studio-detail.jpg',
      description:
        '30 or 60 Minutes Full-Body Chair or Lay Down Massage Plus 30 Minute Foot Massage/ Reflexology.',
      durations: ['60 min', '90 min'],
      priceRange: '$75 – $100',
      cashRange: null,
      highlights: [
        '60 Minutes — $75',
        '90 Minutes — $100',
      ],
    },
    {
      id: 'full-body-table',
      category: 'full-body',
      title: 'Full Body Table Massage',
      shortTitle: 'Full Body Massage',
      badge: 'Private Room',
      image: '/images/full-body-massage.jpg',
      description:
        'Full body massage is known to help the overall wellbeing and will leave you feeling refreshed. This service eases pain and swelling as well as facilitates circulation.',
      durations: ['45 min', '60 min', '90 min', '120 min'],
      priceRange: '$65 – $150',
      cashRange: '$60 – $145 Cash',
      highlights: [
        'Performed in a Private Room',
        'Ask about our 1 hour plus therapeutic Full Body Massage',
      ],
    },
  ],

  // Complete verbatim pricing menu structured into clean tabs matching the real menu
  pricingTabs: [
    {
      id: 'chair',
      label: 'Chair Massage',
      heading: 'Deep Tissue Customized Chair Massage',
      subtitle: 'Targeted deep tissue relief — available in chair or lay-down setup.',
      hasCashColumn: true,
      items: [
        {
          id: 'chair-20',
          name: '20 Minutes "Right One"',
          detail: '(Neck, Shoulders, Back, Arms, Hips)',
          duration: '20 min',
          regular: '$33',
          cash: '$30',
        },
        {
          id: 'chair-30',
          name: '30 Minutes "Best One"',
          showcaseTitle: '30 Min Deep Tissue "Best One" — $44',
          badge: 'Quick Relief Favorite',
          image:
            'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=1400&q=85',
          detail: '(Full-Body Chair or Lay Down)',
          duration: '30 min',
          regular: '$44',
          cash: '$40',
          popular: true,
          popularOrder: 6,
        },
        {
          id: 'chair-45',
          name: '45 Minute "Superior One"',
          detail: '(Full-Body Chair or Lay Down)',
          duration: '45 min',
          regular: '$60',
          cash: '$55',
        },
        {
          id: 'chair-60',
          name: '60 Minutes "Choice One"',
          showcaseTitle: '60 Min Deep Tissue "Choice One" — $80',
          badge: 'Most Popular',
          image: '/images/chair-massage.jpg',
          detail: '(Full-Body Chair or Lay Down)',
          duration: '60 min',
          regular: '$80',
          cash: '$75',
          featured: true,
          popular: true,
          popularOrder: 3,
        },
        {
          id: 'chair-90',
          name: '90 Minutes "Awesome One"',
          detail: '(Full-Body Chair or Lay Down)',
          duration: '90 min',
          regular: '$110',
          cash: '$105',
        },
      ],
    },
    {
      id: 'foot',
      label: 'Foot & Reflexology',
      heading: 'Foot Massage / Reflexology',
      subtitle: 'Optional 5-Minute Foot Spa Bath',
      hasCashColumn: true,
      items: [
        {
          id: 'foot-30',
          name: '30 Minutes',
          detail: 'Foot Massage / Reflexology',
          duration: '30 min',
          regular: '$44',
          cash: '$40',
        },
        {
          id: 'foot-45',
          name: '45 Minutes',
          showcaseTitle: '45 Min Foot Massage / Reflexology — $60',
          badge: 'Signature Reflexology',
          image: '/images/foot-massage.jpg',
          detail: 'Foot Massage / Reflexology',
          duration: '45 min',
          regular: '$60',
          cash: '$55',
          featured: true,
          popular: true,
          popularOrder: 4,
        },
        {
          id: 'foot-60',
          name: '60 Minutes',
          detail: 'Foot Massage / Reflexology',
          duration: '60 min',
          regular: '$80',
          cash: '$75',
        },
      ],
    },
    {
      id: 'combo',
      label: 'Special Combo',
      heading: 'Special Combo',
      subtitle:
        '30 or 60 Minutes Full-Body Chair or Lay Down Massage Plus 30 Minute Foot Massage/ Reflexology',
      note: 'Ask about our 1 hour plus therapeutic Full Body Massage',
      hasCashColumn: false,
      items: [
        {
          id: 'combo-60',
          name: '60 Minutes Special Combo',
          showcaseTitle: '60 Min Body + Foot Reflexology — $75',
          badge: 'Special Combo Starting At',
          image:
            'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1400&q=85',
          detail: '30 Min Full-Body Chair or Lay Down + 30 Min Foot Massage / Reflexology',
          duration: '60 min',
          regular: '$75',
          cash: null,
          featured: true,
          popular: true,
          popularOrder: 1,
        },
        {
          id: 'combo-90',
          name: '90 Minutes Special Combo',
          showcaseTitle: '90 Min Body + Foot Reflexology — $100',
          badge: 'Extended Value Combo',
          image:
            'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1400&q=85',
          detail: '60 Min Full-Body Chair or Lay Down + 30 Min Foot Massage / Reflexology',
          duration: '90 min',
          regular: '$100',
          cash: null,
          popular: true,
          popularOrder: 5,
        },
      ],
    },
    {
      id: 'full-body',
      label: 'Full Body Table',
      heading: 'Full Body Table Massage',
      subtitle: '(Private Room)',
      note: 'Ask about our 1 hour plus therapeutic Full Body Massage',
      hasCashColumn: true,
      items: [
        {
          id: 'table-45',
          name: '45 Minutes',
          detail: 'Private Room Full Body Table Massage',
          duration: '45 min',
          regular: '$65',
          cash: '$60',
        },
        {
          id: 'table-60',
          name: '60 Minutes',
          showcaseTitle: '60 Min Full Body Table Massage — $85',
          badge: 'Private Room Favorite',
          image:
            'https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&w=1400&q=85',
          detail: 'Private Room Full Body Table Massage',
          duration: '60 min',
          regular: '$85',
          cash: '$80',
          featured: true,
          popular: true,
          popularOrder: 2,
        },
        {
          id: 'table-90',
          name: '90 Minutes',
          detail: 'Private Room Full Body Table Massage',
          duration: '90 min',
          regular: '$115',
          cash: '$110',
        },
        {
          id: 'table-120',
          name: '120 Minute',
          detail: 'Private Room Full Body Table Massage',
          duration: '120 min',
          regular: '$150',
          cash: '$145',
        },
      ],
    },
  ],
};
