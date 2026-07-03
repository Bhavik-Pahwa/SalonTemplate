'use client'

import { useState } from 'react'

export function CatalogueView() {
  const [activeTab, setActiveTab] = useState<'men' | 'women'>('men')

  const menServices = {
    Hair: [
      { name: 'Classic Haircut', description: 'Precision cut with expert styling' },
      { name: 'Fade & Taper', description: 'Modern fade with sharp lines and blending' },
      { name: 'Hair Styling', description: 'Professional styling for any occasion' },
      { name: 'Hair Color', description: 'Vibrant and natural-looking hair coloring' },
    ],
    'Beard & Grooming': [
      { name: 'Beard Trim', description: 'Expert beard shaping and grooming' },
      { name: 'Beard Design', description: 'Custom beard styling and detailing' },
      { name: 'Grooming Package', description: 'Complete grooming experience' },
    ],
    Skincare: [
      { name: 'Facial Treatment', description: 'Cleansing and rejuvenating facial' },
      { name: 'Anti-Aging Facial', description: 'Specialized treatment for mature skin' },
    ],
    Spa: [
      { name: 'Head & Neck Massage', description: 'Relaxing therapeutic massage' },
      { name: 'Hair Spa', description: 'Luxurious hair treatment and conditioning' },
    ],
  }

  const womenServices = {
    Hair: [
      { name: 'Haircut & Style', description: 'Personalized cuts tailored to your features' },
      { name: 'Hair Color', description: 'Vibrant, natural, or creative hair coloring' },
      { name: 'Hair Spa Treatment', description: 'Deep conditioning and rejuvenating treatment' },
      { name: 'Blow Dry & Style', description: 'Professional styling for any occasion' },
      { name: 'Hair Extensions', description: 'Premium extensions for added length and volume' },
    ],
    Skincare: [
      { name: 'Facial Treatment', description: 'Customized facial for your skin type' },
      { name: 'Anti-Aging Facial', description: 'Advanced treatment to reduce fine lines' },
      { name: 'Glow Facial', description: 'Brightening treatment for radiant skin' },
    ],
    Nails: [
      { name: 'Manicure', description: 'Nail care and polish application' },
      { name: 'Pedicure', description: 'Complete foot care and nail treatment' },
      { name: 'Nail Art', description: 'Creative and custom nail designs' },
    ],
    Makeup: [
      { name: 'Bridal Makeup', description: 'Flawless makeup for your special day' },
      { name: 'Party Makeup', description: 'Creative makeup for events and celebrations' },
      { name: 'Makeup Lesson', description: 'Learn professional makeup techniques' },
    ],
    Spa: [
      { name: 'Full Body Spa', description: 'Luxurious spa experience with massage' },
      { name: 'Hair Spa', description: 'Premium hair conditioning treatment' },
    ],
  }

  const services = activeTab === 'men' ? menServices : womenServices
  const categories = Object.keys(services) as Array<keyof typeof services>

  return (
    <div>
      {/* Tab Toggle */}
      <div className="flex justify-center mb-12">
        <div className="inline-flex border border-border rounded-lg p-1 bg-card">
          <button
            onClick={() => setActiveTab('men')}
            className={`px-8 py-3 rounded font-medium transition-colors duration-300 ${
              activeTab === 'men'
                ? 'bg-accent text-accent-foreground'
                : 'text-foreground hover:text-accent'
            }`}
          >
            For Men
          </button>
          <button
            onClick={() => setActiveTab('women')}
            className={`px-8 py-3 rounded font-medium transition-colors duration-300 ${
              activeTab === 'women'
                ? 'bg-accent text-accent-foreground'
                : 'text-foreground hover:text-accent'
            }`}
          >
            For Women
          </button>
        </div>
      </div>

      {/* Services by Category */}
      <div className="space-y-12">
        {categories.map((category) => (
          <div key={category}>
            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-foreground mb-6">
              {category}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {services[category].map((service, idx) => (
                <div
                  key={idx}
                  className="p-6 border border-border rounded-lg bg-card hover:shadow-md transition-shadow duration-300"
                >
                  <h4 className="font-serif font-bold text-lg text-foreground mb-2">
                    {service.name}
                  </h4>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {service.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
