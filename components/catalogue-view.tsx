'use client'

import { useState } from 'react'
import { menServices, womenServices } from '@/lib/site-data'

export function CatalogueView() {
  const [activeTab, setActiveTab] = useState<'men' | 'women'>('men')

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
