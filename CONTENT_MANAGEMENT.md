# Content Management Guide

This document explains how the salon website content is structured and how to update it.

## Overview

All editable content has been centralized in a single data file: **`lib/site-data.ts`**

This means:
- **No hardcoded text** in components
- **Easy updates** - just edit the data file
- **Consistent styling** - components pull from one source
- **Simple image management** - organized in `/public/images/`

## Editing Content

### 1. Business Information

Edit `lib/site-data.ts` → `businessInfo` object:

```typescript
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
```

**Used in:** Header, Footer, Contact page

---

### 2. About/Story

Edit `lib/site-data.ts` → `aboutText`:

```typescript
export const aboutText =
  'Founded with a passion for modern aesthetics and timeless style, our salon has been dedicated to delivering exceptional care and expertise. We believe beauty is personal, and every client deserves a space where they feel confident and celebrated. Our team of certified stylists brings creativity, skill, and genuine care to every service we provide.'
```

**Used in:** Home page "Our Story" section

---

### 3. Why Choose Us (USPs)

Edit `lib/site-data.ts` → `usps` array:

```typescript
export const usps = [
  {
    title: 'Certified Stylists',
    description: 'Expert professionals trained in the latest techniques and trends',
  },
  {
    title: 'Premium Products',
    description: 'Only the finest quality products used for your hair and skin',
  },
  // ... more items
]
```

**Used in:** Home page "Why Choose Us" section

---

### 4. Signature Services (Home Page)

Edit `lib/site-data.ts` → `signatureServices` array:

```typescript
export const signatureServices = [
  {
    name: 'Premium Hair Styling',
    description: 'Precision cuts and styles tailored to your unique features and preferences',
    featured: true,
    tag: 'Popular',
  },
  // ... more services
]
```

**Used in:** Home page "Signature Services" section

---

### 5. Full Service Catalogue

#### Men's Services
Edit `lib/site-data.ts` → `menServices` object:

```typescript
export const menServices = {
  Hair: [
    { name: 'Classic Haircut', description: 'Precision cut with expert styling' },
    // ... more services
  ],
  'Beard & Grooming': [ /* ... */ ],
  Skincare: [ /* ... */ ],
  Spa: [ /* ... */ ],
}
```

#### Women's Services
Edit `lib/site-data.ts` → `womenServices` object:

```typescript
export const womenServices = {
  Hair: [ /* ... */ ],
  Skincare: [ /* ... */ ],
  Nails: [ /* ... */ ],
  Makeup: [ /* ... */ ],
  Spa: [ /* ... */ ],
}
```

**Used in:** Catalogue page with toggle between Men/Women

---

### 6. Testimonials

Edit `lib/site-data.ts` → `testimonials` array:

```typescript
export const testimonials = [
  {
    quote: 'The stylists here truly understand what I want. Every visit leaves me feeling confident and looking amazing. Highly recommend!',
    author: 'Sarah M.',
    photo: '/images/testimonials/sarah.png',
  },
  // ... more testimonials
]
```

**Used in:** Home page "What Our Clients Say" section

---

## Managing Images

### Image Folder Structure

```
public/images/
├── hero.png                 # Home page hero banner (1200x800)
├── about.png                # About/team image (800x600)
├── gallery/
│   ├── space-1.png         # Salon interior 1 (600x800)
│   ├── space-2.png         # Salon interior 2 (800x600)
│   ├── team.png            # Team photo (800x800)
│   ├── styling-1.png       # Styling in action (600x900)
│   ├── color.png           # Color transformation (700x700)
│   └── spa.png             # Spa area (800x600)
└── testimonials/
    ├── sarah.png           # Sarah's avatar (400x400)
    ├── james.png           # James's avatar (400x400)
    └── emma.png            # Emma's avatar (400x400)
```

### Adding/Updating Images

1. **Generate or export your image** at the correct size
2. **Drop it into the appropriate `/public/images/` folder**
3. **Update the path in `lib/site-data.ts`** if needed

#### Recommended Image Sizes:
- **Hero banner:** 1200×800px (16:10)
- **Team photo:** 800×600px (4:3)
- **Gallery items:** Various (6:8, 8:6, 7:7, 6:9 aspect ratios for masonry)
- **Testimonial avatars:** 400×400px (square)

---

## Component Structure

Components pull content from `lib/site-data.ts` automatically:

| Component | Data Source | Variables |
|-----------|-------------|-----------|
| Header | `businessInfo.name` | Logo text |
| Footer | `businessInfo` | Name, tagline, phone, instagram |
| Home Hero | `businessInfo` | Name, tagline |
| Home About | `aboutText` | Story text |
| Home Why Us | `usps` | USP items |
| Home Services | `signatureServices` | Featured services |
| Home Testimonials | `testimonials` | Quotes, authors, photos |
| Gallery Grid | `galleryItems` | Images, alt text |
| Catalogue | `menServices`, `womenServices` | Service categories |
| Contact | `businessInfo` | Address, hours, phone, socials |

---

## Workflow Example

### Update the salon name:

1. Open `lib/site-data.ts`
2. Change `businessInfo.name` from `'Salon'` to `'My New Salon Name'`
3. **That's it!** It updates everywhere: header, footer, metadata, contact page

### Add a new testimonial:

1. Open `lib/site-data.ts`
2. Add to the `testimonials` array:
   ```typescript
   {
     quote: 'Amazing experience!',
     author: 'John D.',
     photo: '/images/testimonials/john.png',
   }
   ```
3. Save your image to `/public/images/testimonials/john.png`
4. The testimonial appears on the home page automatically

### Update service list:

1. Open `lib/site-data.ts`
2. Modify `menServices` or `womenServices` object
3. Changes appear on the Catalogue page instantly

---

## Type Safety

`lib/site-data.ts` is fully TypeScript-typed. If you make a mistake (wrong property name, missing field), you'll get a compile error. This prevents typos and ensures data consistency.

---

## No Component Changes Needed

**Important:** You should never need to edit component files to update content. Everything flows from `lib/site-data.ts`.

If you find yourself editing a component for content reasons, stop and add it to the data file instead.

---

## Questions?

Refer to this guide or the actual `lib/site-data.ts` file for the exact structure. The file is well-commented and self-explanatory.
