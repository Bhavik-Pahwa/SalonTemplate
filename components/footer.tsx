import Link from 'next/link'
import { Share2 } from 'lucide-react'
import { businessInfo } from '@/lib/site-data'

export function Footer() {
  const links = [
    { label: 'Home', href: '/' },
    { label: 'Gallery', href: '/gallery' },
    { label: 'Catalogue', href: '/catalogue' },
    { label: 'Contact', href: '/contact' },
  ]

  return (
    <footer className="bg-foreground text-background border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Salon Info */}
          <div>
            <h3 className="font-serif text-2xl font-bold mb-4">{businessInfo.name}</h3>
            <p className="text-background/80">
              {businessInfo.tagline}. Your destination for premium beauty and grooming services.
            </p>
          </div>

          {/* Navigation Links */}
          <div>
            <h4 className="font-serif font-bold text-lg mb-4">Navigation</h4>
            <ul className="space-y-2">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-background/80 hover:text-background transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social & Contact */}
          <div>
            <h4 className="font-serif font-bold text-lg mb-4">Connect</h4>
            <div className="flex items-center gap-4">
              <a
                href={businessInfo.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-background/80 hover:text-background transition-colors"
                aria-label="Instagram"
              >
                <Share2 className="w-6 h-6" />
              </a>
              <a
                href={`tel:${businessInfo.phone.replace(/\D/g, '')}`}
                className="text-background/80 hover:text-background transition-colors"
              >
                {businessInfo.phone}
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-background/20 pt-8">
          <p className="text-center text-background/60 text-sm">
            © {new Date().getFullYear()} {businessInfo.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
