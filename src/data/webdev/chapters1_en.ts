import { chapters as chapters_fr } from './chapters1'

const enVideoMap: Record<number, string> = {
  200: 'iYM2zFP3Zn0',
  201: 'UB1O30fR-EE',
  202: '2O8pkybH6po',
  203: 'l1mER1bV0N0',
  204: 'u044iM9xsWU',
  205: 'z2LQYsZhsFw',
  206: 'x4u1yp3Msao',
  207: 'VcRKZ9ioo6k',
}

export const chapters = chapters_fr.map(ch => ({
  ...ch,
  videoId: enVideoMap[ch.id] || ch.videoId,
}))
