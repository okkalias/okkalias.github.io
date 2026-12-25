import { renderToStaticMarkup } from 'react-dom/server'
import App from './App'
import { areas, contact } from './data/areas'

/** Yalnızca derlemede çalışır (vite.config.ts): sayfanın metinleri, JavaScript çalıştırmayan botlar için HTML'e yazılır. */
export const markup = () => renderToStaticMarkup(<App />).replace(/<link rel="preload"[^>]*>/g, '')

/** Google için şirket bilgisi. Telefon teyit edilince `telephone: contact.phoneHref.slice(4)` eklenecek. */
export function companyData(site: string) {
  const [street, city] = [contact.address.slice(0, contact.address.lastIndexOf(',')), contact.address.slice(contact.address.lastIndexOf(',') + 1)]
  const [district, region] = city.split('/').map((s) => s.trim())
  const [latitude, longitude] = decodeURIComponent(contact.directions).match(/destination=([\d.]+),([\d.]+)/)!.slice(1).map(Number)
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebSite', '@id': `${site}/#website`, url: `${site}/`, name: 'OKKALI A.Ş.', alternateName: ['OKKALI AŞ', 'OKKALI AS', 'OKKALI'], inLanguage: 'tr', publisher: { '@id': `${site}/#company` } },
      {
        '@type': 'LocalBusiness',
        '@id': `${site}/#company`,
        name: 'OKKALI A.Ş.',
        url: `${site}/`,
        logo: `${site}/icon-512.png`,
        image: `${site}/og.jpg`,
        description: 'Gayrimenkul, inşaat, mimarlık, otomotiv ve sigorta alanlarında çalışan Ankara merkezli şirket.',
        ...(contact.email && { email: contact.email }),
        address: { '@type': 'PostalAddress', streetAddress: street, addressLocality: district, addressRegion: region, addressCountry: 'TR' },
        geo: { '@type': 'GeoCoordinates', latitude, longitude },
        areaServed: region,
        sameAs: [contact.instagram.url],
        makesOffer: areas.map((a) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: a.title, description: a.scope } })),
      },
    ],
  }
}
