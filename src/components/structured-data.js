import * as React from 'react'
import profiles from '../data/profiles'

/**
 * schema.org structured data (JSON-LD) for search engines.
 *
 * `PERSON` describes the site author. It is used on its own on the home and
 * About pages, and as the `author` of every BlogPosting. Keep it limited to
 * facts already public on the site or the linked profiles.
 */
const SITE_URL = 'https://swapnilgaikwad.me'

export const PERSON = {
  '@type': 'Person',
  '@id': `${SITE_URL}/#person`,
  name: 'Swapnil Gaikwad',
  url: `${SITE_URL}/`,
  jobTitle: 'Senior Software Development Engineer',
  worksFor: { '@type': 'Organization', name: 'Amazon' },
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'San Jose State University' },
  knowsAbout: ['Enterprise AI', 'GenAI agents', 'Agentic AI', 'Distributed systems', 'Payments platforms'],
  sameAs: profiles.map(profile => profile.url),
}

export const JsonLd = ({ data }) => (
  <script
    type="application/ld+json"
    // JSON.stringify output is safe here except for a literal "</script>",
    // which this escapes so content can never close the tag early.
    dangerouslySetInnerHTML={{
      __html: JSON.stringify(data).replace(/</g, '\\u003c'),
    }}
  />
)

export const personSchema = () => ({
  '@context': 'https://schema.org',
  ...PERSON,
})

/**
 * The author's book and papers, as listed in the About page's Publications
 * section, so search engines and AI agents can read them without parsing
 * the page.
 */
export const publicationsSchema = publications => ({
  '@context': 'https://schema.org',
  '@graph': publications.map(publication => ({
    '@type': publication.isbn ? 'Book' : 'ScholarlyArticle',
    name: publication.title,
    ...(publication.isbn ? { isbn: publication.isbn } : {}),
    ...(publication.year ? { datePublished: publication.year } : {}),
    ...(publication.url
      ? { url: publication.url.startsWith('http') ? publication.url : `${SITE_URL}${publication.url}` }
      : {}),
    description: publication.description,
    author: { '@id': PERSON['@id'] },
  })),
})

export const blogPostingSchema = ({ title, description, url, datePublished, image }) => ({
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: title,
  description,
  url,
  mainEntityOfPage: url,
  datePublished,
  ...(image ? { image: image.startsWith('http') ? image : `${SITE_URL}${image}` } : {}),
  author: PERSON,
  publisher: { '@id': PERSON['@id'] },
})
