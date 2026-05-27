import { chapters as chapters_fr } from './chapters6'

const enVideoMap: Record<number, string> = {
  238: 'SWYqp7iY_Tc',
  239: 'gAkwW2tuIqE',
  240: 'TSySwrQcevM',
  241: 'DUg2SWWK18I',
  242: 'Q-BpqyOT3a8',
  243: 'AJuSQaDQXfA',
  244: 'scEDHsr3APg',
}

export const chapters = chapters_fr.map(ch => ({
  ...ch,
  videoId: enVideoMap[ch.id] || ch.videoId,
}))
