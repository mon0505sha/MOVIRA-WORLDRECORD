export type MusicCategory = 'Tamil & South Indian' | 'North & West Indian' | 'World Folk';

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
  streamUrl: string;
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
    durationSec: 120,
    sourceLabel: 'Wikimedia Folk Commons',
    streamUrl: 'https://upload.wikimedia.org/wikipedia/commons/3/3c/Nadaswaram_sample.ogg',
    accentColor: '#C84B31',
    synthScaleHz: [261.63, 293.66, 329.63, 392.0, 440.0],
  },
  {
    id: 'mus_bharathanatyam_adi',
    title: 'Adi Tala — Mridangam & Nattuvangam',
    tradition: 'Bharathanatyam',
    category: 'Tamil & South Indian',
    region: 'Tamil Nadu, India',
    instruments: 'Mridangam, Nattuvangam, Flute',
    bpm: 96,
    durationSec: 150,
    sourceLabel: 'Carnatic Heritage Archive',
    streamUrl: 'https://upload.wikimedia.org/wikipedia/commons/0/08/Mridangam_sample.ogg',
    accentColor: '#A61C3C',
    synthScaleHz: [220.0, 246.94, 293.66, 329.63, 440.0],
  },
  {
    id: 'mus_kolattam_sticks',
    title: 'Pongal Kolattam — Kolu Stick Cadence',
    tradition: 'Kolattam & Kummi',
    category: 'Tamil & South Indian',
    region: 'Tamil Nadu & Andhra',
    instruments: 'Kolu Sticks, Udukkai, Manjira',
    bpm: 114,
    durationSec: 110,
    sourceLabel: 'South India Folk Archive',
    streamUrl: 'https://upload.wikimedia.org/wikipedia/commons/5/55/Tamil_folk_percussion.ogg',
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
    durationSec: 135,
    sourceLabel: 'Thenpandi Folk Commons',
    streamUrl: 'https://upload.wikimedia.org/wikipedia/commons/6/64/Thavil_solo.ogg',
    accentColor: '#1565C0',
    synthScaleHz: [246.94, 293.66, 349.23, 392.0, 493.88],
  },
  {
    id: 'mus_bhangra_dhol',
    title: 'Vaisakhi Chaal — Punjabi Dhol & Tumbi',
    tradition: 'Bhangra',
    category: 'North & West Indian',
    region: 'Punjab, India',
    instruments: 'Dhol, Tumbi, Algoza',
    bpm: 112,
    durationSec: 140,
    sourceLabel: 'Punjab Folk Commons',
    streamUrl: 'https://upload.wikimedia.org/wikipedia/commons/9/9f/Dhol_beat.ogg',
    accentColor: '#D96B27',
    synthScaleHz: [261.63, 311.13, 349.23, 392.0, 466.16],
  },
  {
    id: 'mus_garba_navratri',
    title: 'Navratri Tran Taali — Dholak & Manjira',
    tradition: 'Garba',
    category: 'North & West Indian',
    region: 'Gujarat, India',
    instruments: 'Dholak, Manjira, Shehnai',
    bpm: 104,
    durationSec: 160,
    sourceLabel: 'Gujarat Cultural Archive',
    streamUrl: 'https://upload.wikimedia.org/wikipedia/commons/2/2f/Dholak_rhythm.ogg',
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
    durationSec: 130,
    sourceLabel: 'Iberian Folk Commons',
    streamUrl: 'https://upload.wikimedia.org/wikipedia/commons/4/45/Flamenco_guitar_compas.ogg',
    accentColor: '#9B1D20',
    synthScaleHz: [196.0, 207.65, 246.94, 261.63, 329.63],
  },
  {
    id: 'mus_hula_ipu',
    title: 'Hālau Oli — Ipu Heke Gourd Pulse',
    tradition: 'Hula Kahiko',
    category: 'World Folk',
    region: 'Hawaiʻi, USA',
    instruments: 'Ipu Heke, Pahu Drum',
    bpm: 88,
    durationSec: 145,
    sourceLabel: 'Pacific Heritage Archive',
    streamUrl: 'https://upload.wikimedia.org/wikipedia/commons/7/71/Ipu_heke_chant.ogg',
    accentColor: '#2D6A4F',
    synthScaleHz: [174.61, 220.0, 261.63, 293.66, 349.23],
  },
];
