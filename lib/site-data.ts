/**
 * Centralized content and configuration for the salon website.
 * Update business information, services, testimonials, and gallery items here.
 */

export const businessInfo = {
  name: 'Salon',
  tagline: 'Modern styling, timeless confidence',
  address: '123 Style Street',
  city: 'Fashion District, NY 10001',
  phone: '+1 (555) 123-4567',
  whatsapp: '+1 (555) 123-4567',
  instagram: 'https://instagram.com',
  mapCoordinates: {
    lat: 40.7128,
    lng: -74.0060,
  },
  hours: {
    weekday: '10:00 AM - 7:00 PM',
    saturday: '10:00 AM - 8:00 PM',
    sunday: 'Closed',
  },
}

export const aboutText =
  'Founded with a passion for modern aesthetics and timeless style, our salon has been dedicated to delivering exceptional care and expertise. We believe beauty is personal, and every client deserves a space where they feel confident and celebrated. Our team of certified stylists brings creativity, skill, and genuine care to every service we provide.'

export const usps = [
  {
    title: 'Certified Stylists',
    description:
      'Expert professionals trained in the latest techniques and trends',
  },
  {
    title: 'Premium Products',
    description: 'Only the finest quality products used for your hair and skin',
  },
  {
    title: 'Hygienic Spaces',
    description: 'Meticulously maintained salon environment with top standards',
  },
  {
    title: '10+ Years Experience',
    description:
      'Decades of combined expertise and trusted client relationships',
  },
]

export const testimonials = [
  {
    quote:
      'The stylists here truly understand what I want. Every visit leaves me feeling confident and looking amazing. Highly recommend!',
    author: 'Sarah M.',
    photo: '/images/testimonials/sarah.png',
  },
  {
    quote:
      'Finally found a salon that treats me like family. The attention to detail and professionalism is unmatched. A must-visit!',
    author: 'James K.',
    photo: '/images/testimonials/james.png',
  },
  {
    quote:
      'A hidden gem in the neighborhood. The ambiance is calming, the staff is welcoming, and the results speak for themselves.',
    author: 'Emma T.',
    photo: '/images/testimonials/emma.png',
  },
]

export const signatureServices = [
  {
    name: 'Premium Hair Styling',
    description:
      'Precision cuts and styles tailored to your unique features and preferences',
    featured: true,
    tag: 'Popular',
  },
  {
    name: 'Hair Spa & Treatment',
    description:
      'Luxurious treatments for healthy, vibrant, and rejuvenated hair',
    featured: true,
    tag: 'Signature',
  },
  {
    name: 'Beard Grooming',
    description: 'Expert beard shaping, trimming, and conditioning services',
    featured: false,
    tag: null,
  },
  {
    name: 'Skincare Services',
    description:
      'Facials and skin treatments designed to enhance your natural glow',
    featured: true,
    tag: 'Popular',
  },
]

export const menServices = {
  Hair: [
    {
      name: 'Classic Haircut',
      description: 'Precision cut with expert styling',
    },
    {
      name: 'Fade & Taper',
      description: 'Modern fade with sharp lines and blending',
    },
    {
      name: 'Hair Styling',
      description: 'Professional styling for any occasion',
    },
    {
      name: 'Hair Color',
      description: 'Vibrant and natural-looking hair coloring',
    },
  ],
  'Beard & Grooming': [
    {
      name: 'Beard Trim',
      description: 'Expert beard shaping and grooming',
    },
    {
      name: 'Beard Design',
      description: 'Custom beard styling and detailing',
    },
    {
      name: 'Grooming Package',
      description: 'Complete grooming experience',
    },
  ],
  Skincare: [
    {
      name: 'Facial Treatment',
      description: 'Cleansing and rejuvenating facial',
    },
    {
      name: 'Anti-Aging Facial',
      description: 'Specialized treatment for mature skin',
    },
  ],
  Spa: [
    {
      name: 'Head & Neck Massage',
      description: 'Relaxing therapeutic massage',
    },
    {
      name: 'Hair Spa',
      description: 'Luxurious hair treatment and conditioning',
    },
  ],
}

export const womenServices = {
  Hair: [
    {
      name: 'Haircut & Style',
      description: 'Personalized cuts tailored to your features',
    },
    {
      name: 'Hair Color',
      description: 'Vibrant, natural, or creative hair coloring',
    },
    {
      name: 'Hair Spa Treatment',
      description: 'Deep conditioning and rejuvenating treatment',
    },
    {
      name: 'Blow Dry & Style',
      description: 'Professional styling for any occasion',
    },
    {
      name: 'Hair Extensions',
      description: 'Premium extensions for added length and volume',
    },
  ],
  Skincare: [
    {
      name: 'Facial Treatment',
      description: 'Customized facial for your skin type',
    },
    {
      name: 'Anti-Aging Facial',
      description: 'Advanced treatment to reduce fine lines',
    },
    {
      name: 'Glow Facial',
      description: 'Brightening treatment for radiant skin',
    },
  ],
  Nails: [
    {
      name: 'Manicure',
      description: 'Nail care and polish application',
    },
    {
      name: 'Pedicure',
      description: 'Complete foot care and nail treatment',
    },
    {
      name: 'Nail Art',
      description: 'Creative and custom nail designs',
    },
  ],
  Makeup: [
    {
      name: 'Bridal Makeup',
      description: 'Flawless makeup for your special day',
    },
    {
      name: 'Party Makeup',
      description: 'Creative makeup for events and celebrations',
    },
    {
      name: 'Makeup Lesson',
      description: 'Learn professional makeup techniques',
    },
  ],
  Spa: [
    {
      name: 'Full Body Spa',
      description: 'Luxurious spa experience with massage',
    },
    {
      name: 'Hair Spa',
      description: 'Premium hair conditioning treatment',
    },
  ],
}

export const galleryItems = [
  {
    src: '/images/gallery/space-1.png',
    alt: 'Modern salon interior with stylish mirrors and comfortable seating',
    type: 'image' as const,
  },
  {
    src: '/images/gallery/space-2.png',
    alt: 'Elegant salon styling stations with professional lighting',
    type: 'image' as const,
  },
  {
    src: '/images/gallery/team.png',
    alt: 'Professional salon team posing in the salon',
    type: 'image' as const,
  },
  {
    src: '/images/gallery/styling-1.png',
    alt: 'Expert stylist performing a precision haircut',
    type: 'image' as const,
  },
  {
    src: '/images/gallery/color.png',
    alt: 'Beautiful hair color transformation',
    type: 'image' as const,
  },
  {
    src: '/images/gallery/spa.png',
    alt: 'Relaxing spa treatment area',
    type: 'image' as const,
  },
]

export const heroImage = '/images/hero.png'
export const aboutImage = '/images/about.png'
