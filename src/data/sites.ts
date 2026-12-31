/**
 * Websites that the desktop browser can open and its search page can find.
 *
 * To add one: copy its built files to `public/sites/<id>/` and add an entry here.
 * It then shows up in the search results, in Favorites and in the address bar.
 */
export interface Site {
  id: string
  title: string
  /** Address shown in the browser. */
  url: string
  /** Page to load. Keep the file name: the dev server doesn't resolve folders under `public/`. */
  src: string
  /** Emoji, or the path of an image under `public/`. */
  icon: string
  description: string
  /** Extra words the search should match. */
  keywords: string[]
}

export const sites: Site[] = [
  {
    id: 'bee-notes',
    title: 'Bee Notes',
    url: 'https://stefan-janicijevic.github.io/sites/bee-notes/',
    src: '/sites/bee-notes/index.html',
    icon: '/sites/bee-notes/img/bee.webp',
    description:
      'Your whole apiary in one notebook. Record hive inspections, mite counts and treatments on your phone, with no signal and no account needed.',
    keywords: ['beekeeping', 'beekeeper', 'bees', 'honey', 'hives', 'apiary', 'mobile', 'app', 'android', 'react native', 'expo', 'offline'],
  },
]

/** Tabs in the browser that is already open, minimized, when the desktop starts. The last one is in front. */
export const startTabs: string[] = ['google', 'bee-notes']
