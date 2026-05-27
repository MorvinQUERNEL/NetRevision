import { chapters as chapters_fr } from './chapters2'

const enVideoMap: Record<number, string> = {
  208: 'W6NZfCO5SIk',
  209: 'IsG4Xd6LlsM',
  210: 'NIq3qLaHCIs',
  211: '0ik6X4DJKCc',
  212: 'GihQAC1I39Q',
  213: 'PFmuCDHHpwk',
  214: 'cRHQNNcYf6s',
  215: 'PoRJizFvM7s',
}

export const chapters = chapters_fr.map(ch => ({
  ...ch,
  videoId: enVideoMap[ch.id] || ch.videoId,
}))
