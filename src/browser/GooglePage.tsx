import { useState, type FormEvent, type MouseEvent } from 'react'
import { sites, type Site } from '../data/sites'
import { profile } from '../data/profile'
import { searchSites, type Page } from './pages'

interface GooglePageProps {
  /** The query of a results page, or null on the start page. */
  query: string | null
  onOpen: (page: Page, newTab?: boolean) => void
}

const LOGO = [
  ['G', '#1a45c4'],
  ['o', '#d0261c'],
  ['o', '#e8b100'],
  ['g', '#1a45c4'],
  ['l', '#1c8f2c'],
  ['e', '#d0261c'],
]

function Logo() {
  return (
    <span className="google-logo" role="img" aria-label="Google">
      {LOGO.map(([letter, color], i) => (
        <span key={i} style={{ color }} aria-hidden="true">
          {letter}
        </span>
      ))}
    </span>
  )
}

export function GooglePage({ query, onOpen }: GooglePageProps) {
  const [text, setText] = useState(query ?? '')
  const search = (q: string) => onOpen({ kind: 'search', query: q.trim() })

  function submit(e: FormEvent) {
    e.preventDefault()
    search(text)
  }

  function feelLucky() {
    onOpen({ kind: 'site', site: searchSites(text)[0] ?? sites[0] })
  }

  const form = (
    <form className="google-form" onSubmit={submit}>
      <input
        type="text"
        aria-label="Search"
        value={text}
        onChange={(e) => setText(e.target.value)}
        autoComplete="off"
        spellCheck={false}
      />
      <div className="google-buttons">
        <button type="submit">Google Search</button>
        {query === null && (
          <button type="button" onClick={feelLucky}>
            I'm Feeling Lucky
          </button>
        )}
      </div>
    </form>
  )

  if (query === null) {
    return (
      <div className="google-page google-home">
        <Logo />
        <p>Search the web using Google!</p>
        {form}
        <p className="google-try">
          Try:{' '}
          {sites.slice(0, 3).map((s) => (
            <a key={s.id} href={s.url} onClick={(e) => { e.preventDefault(); search(s.title) }}>
              {s.title.toLowerCase()}
            </a>
          ))}
          <a href="#all" onClick={(e) => { e.preventDefault(); search('') }}>
            all my websites
          </a>
        </p>
        <p className="google-small">
          Made for fun and not connected to Google. It only finds websites by {profile.name}.
        </p>
      </div>
    )
  }

  const found = searchSites(query)
  const results = found.length > 0 ? found : sites

  return (
    <div className="google-page google-results">
      <div className="google-header">
        <a href="#home" aria-label="Google start page" onClick={(e) => { e.preventDefault(); onOpen({ kind: 'home' }) }}>
          <Logo />
        </a>
        {form}
      </div>
      <div className="google-bar">
        {found.length === 0 ? (
          <span>No results for <b>{query}</b></span>
        ) : (
          <span>
            {query ? <>Searched my websites for <b>{query}</b>.</> : 'All my websites.'} Results <b>1</b> - <b>{found.length}</b> of{' '}
            <b>{found.length}</b>.
          </span>
        )}
      </div>
      {found.length === 0 && (
        <p>
          Your search - <b>{query}</b> - did not match any of my websites. Here are all of them:
        </p>
      )}
      <ol>
        {results.map((site) => (
          <Result key={site.id} site={site} onOpen={onOpen} />
        ))}
      </ol>
    </div>
  )
}

function Result({ site, onOpen }: { site: Site; onOpen: GooglePageProps['onOpen'] }) {
  function open(e: MouseEvent) {
    e.preventDefault()
    onOpen({ kind: 'site', site }, e.ctrlKey || e.metaKey || e.button === 1)
  }

  return (
    <li>
      <a
        className="google-result-title"
        href={site.src}
        onClick={open}
        onAuxClick={(e) => e.button === 1 && open(e)}
      >
        {site.title}
      </a>
      <div>{site.description}</div>
      <div className="google-result-url">{site.url.replace(/^https?:\/\//, '')}</div>
    </li>
  )
}
