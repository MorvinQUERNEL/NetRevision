import { chapters as chapters_fr } from './chapters3'

const enVideoMap: Record<number, string> = {
  216: '4sosXZsdy-s',
  217: '7AT1X9Z41sA',
  218: 'v1UKB-0EUhQ',
  219: 'gTVpBbFWry8',
  220: 'zhQ-FuVEqmk',
  221: 'LDB4uaJ87e0',
  222: 'Ul3y1LXxzdU',
}

export const chapters = chapters_fr.map(ch => ({
  ...ch,
  videoId: enVideoMap[ch.id] || ch.videoId,
}))
