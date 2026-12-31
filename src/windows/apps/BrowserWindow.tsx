import { useEffect, useRef, useState, type FormEvent } from 'react'
import { IconGlyph } from '../../apps/IconGlyph'
import { APPS } from '../../apps/registry'
import { GooglePage } from '../../browser/GooglePage'
import { pageTitle, pageUrl, resolveAddress, windowTitle, type Page } from '../../browser/pages'
import { ToolbarIcon } from '../../browser/ToolbarIcon'
import { sites } from '../../data/sites'
import { useWindowStore } from '../../store/windowStore'
import type { WindowInstance } from '../../types/window'

interface Tab {
  id: number
  history: Page[]
  index: number
  /** Raised by Refresh: a new key makes the page load again. */
  reloads: number
  loading: boolean
}

let nextTabId = 1

function newTab(page: Page): Tab {
  return { id: nextTabId++, history: [page], index: 0, reloads: 0, loading: page.kind === 'site' }
}

function currentPage(tab: Tab): Page {
  return tab.history[tab.index]
}

const MENUS = ['File', 'Favorites'] as const

export function BrowserWindow({ win }: { win: WindowInstance }) {
  const openWindow = useWindowStore((s) => s.openWindow)
  const closeWindow = useWindowStore((s) => s.closeWindow)
  const setWindowTitle = useWindowStore((s) => s.setWindowTitle)
  const [tabs, setTabs] = useState<Tab[]>(() => (win.startTabs ?? ['google']).map((a) => newTab(resolveAddress(a))))
  const [activeId, setActiveId] = useState(() => tabs[tabs.length - 1].id)
  const [menu, setMenu] = useState<(typeof MENUS)[number] | null>(null)
  const menuRef = useRef<HTMLDivElement>(null)

  const active = tabs.find((t) => t.id === activeId) ?? tabs[0]
  const page = currentPage(active)
  const address = pageUrl(page)

  useEffect(() => setWindowTitle(win.id, windowTitle(page)), [setWindowTitle, win.id, page])

  useEffect(() => {
    if (!menu) return
    const close = (e: PointerEvent) => !menuRef.current?.contains(e.target as Node) && setMenu(null)
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenu(null)
    window.addEventListener('pointerdown', close)
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('pointerdown', close)
      window.removeEventListener('keydown', onKey)
    }
  }, [menu])

  function update(id: number, change: (tab: Tab) => Partial<Tab>) {
    setTabs((all) => all.map((t) => (t.id === id ? { ...t, ...change(t) } : t)))
  }

  function open(next: Page, inNewTab = false) {
    if (inNewTab) {
      const tab = newTab(next)
      setTabs((all) => [...all, tab])
      setActiveId(tab.id)
      return
    }
    update(active.id, (t) => ({
      history: [...t.history.slice(0, t.index + 1), next],
      index: t.index + 1,
      loading: next.kind === 'site',
    }))
  }

  function move(step: number) {
    update(active.id, (t) => ({ index: t.index + step, loading: t.history[t.index + step].kind === 'site' }))
  }

  function closeTab(id: number) {
    if (tabs.length === 1) {
      closeWindow(win.id)
      return
    }
    const at = tabs.findIndex((t) => t.id === id)
    if (id === activeId) setActiveId((tabs[at + 1] ?? tabs[at - 1]).id)
    setTabs(tabs.filter((t) => t.id !== id))
  }

  function go(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    open(resolveAddress(String(new FormData(e.currentTarget).get('address') ?? '')))
  }

  function pick(action: () => void) {
    setMenu(null)
    action()
  }

  const menuItems = {
    File: (
      <>
        <button type="button" role="menuitem" onClick={() => pick(() => open({ kind: 'home' }, true))}>New Tab</button>
        <button type="button" role="menuitem" onClick={() => pick(() => openWindow('browser'))}>New Window</button>
        {page.kind === 'site' && (
          <a role="menuitem" href={page.site.src} target="_blank" rel="noreferrer" onClick={() => setMenu(null)}>
            Open Full Page
          </a>
        )}
        <button type="button" role="menuitem" onClick={() => closeWindow(win.id)}>Close</button>
      </>
    ),
    Favorites: sites.map((site) => (
      <button key={site.id} type="button" role="menuitem" onClick={() => pick(() => open({ kind: 'site', site }))}>
        <IconGlyph icon={site.icon} /> {site.title}
      </button>
    )),
  }

  return (
    <div className="browser">
      <div className="browser-menubar" ref={menuRef}>
        {MENUS.map((name) => (
          <div key={name} className="browser-menu">
            <button
              type="button"
              className={menu === name ? 'open' : ''}
              aria-haspopup="menu"
              aria-expanded={menu === name}
              onClick={() => setMenu(menu === name ? null : name)}
              onMouseEnter={() => menu && setMenu(name)}
            >
              {name}
            </button>
            {menu === name && (
              <div className="browser-menu-list" role="menu">
                {menuItems[name]}
              </div>
            )}
          </div>
        ))}
        <IconGlyph icon={APPS.browser.icon} className={`browser-throbber${active.loading ? ' loading' : ''}`} />
      </div>

      <div className="browser-toolbar">
        <button type="button" disabled={active.index === 0} onClick={() => move(-1)}>
          <ToolbarIcon name="back" /> Back
        </button>
        <button type="button" disabled={active.index === active.history.length - 1} onClick={() => move(1)}>
          <ToolbarIcon name="forward" /> Forward
        </button>
        <button
          type="button"
          onClick={() => update(active.id, (t) => ({ reloads: t.reloads + 1, loading: page.kind === 'site' }))}
        >
          <ToolbarIcon name="refresh" /> Refresh
        </button>
        <button type="button" onClick={() => open({ kind: 'home' })}>
          <ToolbarIcon name="home" /> Home
        </button>
      </div>

      <form className="browser-address" key={`${active.id}-${active.index}-${address}`} onSubmit={go}>
        <label htmlFor={`${win.id}-address`}>Address</label>
        <input id={`${win.id}-address`} name="address" type="text" defaultValue={address} autoComplete="off" spellCheck={false} onFocus={(e) => e.target.select()} />
        <button type="submit">Go</button>
      </form>

      <div className="browser-tabs">
        <div role="tablist" aria-label="Open pages">
          {tabs.map((tab) => {
            const tabPage = currentPage(tab)
            const selected = tab.id === active.id
            return (
              <div key={tab.id} className={`browser-tab${selected ? ' selected' : ''}`} onAuxClick={(e) => e.button === 1 && closeTab(tab.id)}>
                <button type="button" role="tab" aria-selected={selected} onClick={() => setActiveId(tab.id)}>
                  <IconGlyph icon={tabPage.kind === 'site' ? tabPage.site.icon : APPS.browser.icon} />
                  <span>{pageTitle(tabPage)}</span>
                </button>
                <button type="button" className="browser-tab-close" aria-label={`Close ${pageTitle(tabPage)}`} onClick={() => closeTab(tab.id)}>
                  ×
                </button>
              </div>
            )
          })}
        </div>
        <button type="button" className="browser-tab-new" aria-label="New tab" onClick={() => open({ kind: 'home' }, true)}>
          +
        </button>
      </div>

      <div className="browser-view">
        {tabs.map((tab) => {
          const tabPage = currentPage(tab)
          const key = `${tab.id}-${tab.index}-${tab.reloads}`
          return (
            <div key={key} className="browser-page" hidden={tab.id !== active.id}>
              {tabPage.kind === 'site' ? (
                <iframe
                  title={tabPage.site.title}
                  src={tabPage.site.src}
                  onLoad={() => update(tab.id, () => ({ loading: false }))}
                />
              ) : (
                <GooglePage query={tabPage.kind === 'search' ? tabPage.query : null} onOpen={open} />
              )}
            </div>
          )
        })}
      </div>

      <div className="status-bar">
        <p className="status-bar-field browser-status">{active.loading ? `Opening page ${address}...` : 'Done'}</p>
        <p className="status-bar-field browser-zone">Internet</p>
      </div>
    </div>
  )
}
