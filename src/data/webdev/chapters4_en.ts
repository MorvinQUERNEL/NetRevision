import { chapters as chapters_fr } from './chapters4'

const enVideoMap: Record<number, string> = {
  223: 'BUCiSSyIGGU',
  224: 'hKAF_VbaGGI',
  225: 'dQxuYRNbL_M',
  226: 'HXV3zeQKqGY',
  227: 'xsg9BDiwiJE',
  228: '9QSAOTrM9H4',
  229: 'pfY9LwcsH3A',
}

export const chapters = chapters_fr.map(ch => ({
  ...ch,
  videoId: enVideoMap[ch.id] || ch.videoId,
}))
