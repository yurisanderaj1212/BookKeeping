import { MetadataRoute } from 'next'

const BASE_URL = 'https://chillnumbers.com'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: [
          '/',
          '/pricing',
          '/privacy',
          '/terms',
          '/cookies',
          '/refunds',
          '/es/',
          '/es/pricing',
          '/es/privacy',
          '/es/terms',
          '/es/cookies',
          '/es/refunds',
        ],
        // Bloquear rutas protegidas y rutas que no deben indexarse
        disallow: [
          // App protegida
          '/dashboard',
          '/transactions',
          '/accounts',
          '/analytics',
          '/reports',
          '/notifications',
          '/settings',
          '/employees',
          '/plaid-oauth',
          '/subscribe',
          '/es/dashboard',
          '/es/transactions',
          '/es/accounts',
          '/es/analytics',
          '/es/reports',
          '/es/notifications',
          '/es/settings',
          '/es/employees',
          '/es/plaid-oauth',
          '/es/subscribe',
          // Auth (no indexar formularios de login/register)
          '/auth/',
          '/es/auth/',
          // API y assets internos
          '/api/',
          '/_next/',
          '/auth/callback',
          // URLs con query params o hashes que Google malinterpreta
          '/*?*',
          '/*.ico$',
          '/*.png$',
          '/*.svg$',
        ],
      },
    ],
    sitemap: `${BASE_URL}/sitemap.xml`,
    host:    BASE_URL,
  }
}
