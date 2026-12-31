export type MusicCategory = 'Tamil & South Indian' | 'North & West Indian' | 'World Folk';
export type GrooveStyle = 'thavil' | 'mridangam' | 'kolu' | 'salangai' | 'dhol' | 'dholak' | 'flamenco' | 'ipu';

export interface FolkMusicTrack {
  id: string;
  title: string;
  tradition: string;
  category: MusicCategory;
  region: string;
  instruments: string;
  bpm: number;
  durationSec: number;
  sourceLabel: string;
  youtubeId: string;
  grooveStyle: GrooveStyle;
  accentColor: string;
  synthScaleHz: number[];
}

export const FOLK_MUSIC_TRACKS: FolkMusicTrack[] = [
  {
    id: 'mus_karagattam_thavil',
    title: 'Madurai Karagattam — Thavil & Nadaswaram',
    tradition: 'Karagattam',
    category: 'Tamil & South Indian',
    region: 'Tamil Nadu, India',
    instruments: 'Thavil, Nadaswaram, Pambai',
    bpm: 118,
    durationSec: 180,
    sourceLabel: 'YouTube Mangala Vadyam',
    youtubeId: '509NqwF7I30',
    grooveStyle: 'thavil',
    accentColor: '#C84B31',
    synthScaleHz: [261.63, 293.66, 329.63, 392.0, 440.0],
  },
  {
    id: 'mus_bharathanatyam_adi',
    title: 'Adi Tala — Mridangam & Nattuvangam Solo',
    tradition: 'Bharathanatyam',
    category: 'Tamil & South Indian',
    region: 'Tamil Nadu, India',
    instruments: 'Mridangam, Nattuvangam, Flute',
    bpm: 96,
    durationSec: 210,
    sourceLabel: 'YouTube Carnatic Groove',
    youtubeId: '0hQHRCNwzBc',
    grooveStyle: 'mridangam',
    accentColor: '#A61C3C',
    synthScaleHz: [220.0, 246.94, 293.66, 329.63, 440.0],
  },
  {
    id: 'mus_kolattam_sticks',
    title: 'Pongal Kolattam & Kummi — Folk Cadence',
    tradition: 'Kolattam & Kummi',
    category: 'Tamil & South Indian',
    region: 'Tamil Nadu & Andhra',
    instruments: 'Kolu Sticks, Udukkai, Manjira',
    bpm: 114,
    durationSec: 150,
    sourceLabel: 'YouTube Tamil Folk',
    youtubeId: 'rRRTmVR2yEU',
    grooveStyle: 'kolu',
    accentColor: '#00796B',
    synthScaleHz: [293.66, 329.63, 392.0, 440.0, 523.25],
  },
  {
    id: 'mus_oyilattam_salangai',
    title: 'Oyilattam & Mayilattam — Salangai March',
    tradition: 'Oyilattam',
    category: 'Tamil & South Indian',
    region: 'Madurai, Tamil Nadu',
    instruments: 'Salangai Bells, Thappu, Kudam',
    bpm: 116,
    durationSec: 165,
    sourceLabel: 'YouTube Thenpandi Folk',
    youtubeId: 'mNCV4QNYaks',
    grooveStyle: 'salangai',
    accentColor: '#1565C0',
    synthScaleHz: [246.94, 293.66, 349.23, 392.0, 493.88],
  },
  {
    id: 'mus_bhangra_dhol',
    title: 'Vaisakhi Chaal — Punjabi Dhol Non-Stop',
    tradition: 'Bhangra',
    category: 'North & West Indian',
    region: 'Punjab, India',
    instruments: 'Dhol, Tumbi, Algoza',
    bpm: 112,
    durationSec: 200,
    sourceLabel: 'YouTube Bhangra Dhol',
    youtubeId: 'LAj0_q2gr2Q',
    grooveStyle: 'dhol',
    accentColor: '#D96B27',
    synthScaleHz: [261.63, 311.13, 349.23, 392.0, 466.16],
  },
  {
    id: 'mus_garba_navratri',
    title: 'Navratri Garba — Dhol & Dholak Instrumental',
    tradition: 'Garba',
    category: 'North & West Indian',
    region: 'Gujarat, India',
    instruments: 'Dholak, Manjira, Shehnai',
    bpm: 104,
    durationSec: 190,
    sourceLabel: 'YouTube Garba Beats',
    youtubeId: 'nJctV68Yz9o',
    grooveStyle: 'dholak',
    accentColor: '#B83B2E',
    synthScaleHz: [220.0, 261.63, 293.66, 349.23, 392.0],
  },
  {
    id: 'mus_sevillanas_guitar',
    title: 'Feria Compás — Andalusian Guitar & Palmas',
    tradition: 'Flamenco Sevillanas',
    category: 'World Folk',
    region: 'Andalusia, Spain',
    instruments: 'Flamenco Guitar, Cajón, Palmas',
    bpm: 126,
    durationSec: 160,
    sourceLabel: 'YouTube Flamenco Studio',
    youtubeId: '35IpJDeYcB4',
    grooveStyle: 'flamenco',
    accentColor: '#9B1D20',
    synthScaleHz: [196.0, 207.65, 246.94, 261.63, 329.63],
  },
  {
    id: 'mus_hula_ipu',
    title: 'Hālau Oli — Hawaiian Kāholo Rhythm',
    tradition: 'Hula Kahiko',
    category: 'World Folk',
    region: 'Hawaiʻi, USA',
    instruments: 'Ipu Heke, Pahu Drum',
    bpm: 88,
    durationSec: 175,
    sourceLabel: 'YouTube Hālau Hula',
    youtubeId: '_W_fPL7wrzE',
    grooveStyle: 'ipu',
    accentColor: '#2D6A4F',
    synthScaleHz: [174.61, 220.0, 261.63, 293.66, 349.23],
  },
];
