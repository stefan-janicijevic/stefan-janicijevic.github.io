import { sites, type Site } from '../data/sites'

/** What a tab can show. The browser only knows the search page and the sites in `data/sites.ts`. */
export type Page =
  | { kind: 'home' }
  | { kind: 'search'; query: string }
  | { kind: 'site'; site: Site }

const HOME_URL = 'http://www.google.com/'

export function pageUrl(page: Page): string {
  if (page.kind === 'site') return page.site.url
  if (page.kind === 'search') return `${HOME_URL}search?q=${encodeURIComponent(page.query).replace(/%20/g, '+')}`
  return HOME_URL
}

export function pageTitle(page: Page): string {
  if (page.kind === 'site') return page.site.title
  if (page.kind === 'search') return page.query ? `Google Search: ${page.query}` : 'Google Search'
  return 'Google'
}

export function windowTitle(page: Page): string {
  return `${pageTitle(page)} - Internet Explorer`
}

function bare(address: string): string {
  return address
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, '')
    .replace(/^www\./, '')
    .replace(/\/(index\.html)?$/, '')
}

/** Turns what was typed in the address bar into a page: a known address opens, anything else is searched for. */
export function resolveAddress(text: string): Page {
  const address = bare(text)
  if (!address || address === 'google' || address === 'google.com') return { kind: 'home' }

  const query = address.startsWith('google.com/search') ? text.split('?q=')[1] : undefined
  if (query !== undefined) {
    try {
      return { kind: 'search', query: decodeURIComponent(query.replace(/\+/g, ' ')) }
    } catch {
      return { kind: 'search', query }
    }
  }

  const site = sites.find((s) => [bare(s.url), s.id, s.title.toLowerCase()].includes(address))
  return site ? { kind: 'site', site } : { kind: 'search', query: text.trim() }
}

/** Sites that match any word of the query, best match first. An empty query lists them all. */
export function searchSites(query: string): Site[] {
  const words = query.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter((w) => w.length > 1)
  if (words.length === 0) return query.trim() ? [] : sites

  return sites
    .map((site) => {
      const title = site.title.toLowerCase()
      const keywords = site.keywords.join(' ').toLowerCase()
      const text = `${site.description} ${site.url}`.toLowerCase()
      const score = words.reduce(
        (sum, w) => sum + (title.includes(w) ? 5 : 0) + (keywords.includes(w) ? 3 : 0) + (text.includes(w) ? 1 : 0),
        0,
      )
      return { site, score }
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((r) => r.site)
}
