import { chapters as chapters_fr } from './chapters5'

const enVideoMap: Record<number, string> = {
  230: 'Bo0guUbL5uo',
  231: 'DwMmjCHq0IQ',
  232: 'qrcdtA1-4gY',
  233: 'oBw3Qi5ry6A',
  234: '2LKv_MZo_-k',
  235: 'XjbIDOIoXTo',
  236: 'cbcz0NjX4g8',
  237: 'Ktg_AwNB7QQ',
}

export const chapters = chapters_fr.map(ch => ({
  ...ch,
  videoId: enVideoMap[ch.id] || ch.videoId,
}))
