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
  {
    id: 'zastava-oruzje',
    title: 'Zastava Arms',
    url: 'https://stefan-janicijevic.github.io/sites/zastava-oruzje/',
    src: '/sites/zastava-oruzje/index.html',
    icon: '/sites/zastava-oruzje/img/icon.png',
    description:
      'An unofficial redesign concept for the Serbian arms maker Zastava oružje. Browse 51 guns with photos, specifications and spec sheets, turn the M19 around in 3D, and read it in English or Serbian.',
    keywords: ['zastava', 'oruzje', 'oružje', 'weapons', 'guns', 'rifles', 'pistols', 'hunting', 'sport', 'military', 'defence', 'm19', 'm70', 'kragujevac', 'serbia', 'serbian', '3d', 'redesign', 'concept', 'astro'],
  },
]

/** Tabs in the browser that is already open, minimized, when the desktop starts. The last one is in front. */
export const startTabs: string[] = ['google', 'bee-notes']
