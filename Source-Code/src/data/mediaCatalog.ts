export interface FolkVideoItem {
  id: string;
  youtubeId: string;
  title: string;
  danceId: string;
  danceName: string;
  region: string;
  duration: string;
  instructor: string;
  accentColor: string;
  description: string;
}

export interface FolkPhotoItem {
  id: string;
  title: string;
  danceName: string;
  region: string;
  caption: string;
  accentColor: string;
  secondaryColor: string;
  imageSrc?: string;
}

export const POPULAR_FOLK_VIDEOS: FolkVideoItem[] = [
  {
    id: 'vid_bhangra_basics',
    youtubeId: '9Z8w8Q8xV3Q',
    title: 'Bhangra Basics: Master the 8-Beat Chaal',
    danceId: 'bhangra',
    danceName: 'Bhangra',
    region: 'Punjab, India',
    duration: '6:24',
    instructor: 'Punjab Folk Collective',
    accentColor: '#D96B27',
    description:
      'Step-by-step breakdown of the foundational Bhangra knee bounce, shoulder pop, and Dhol timing.',
  },
  {
    id: 'vid_garba_trantaali',
    youtubeId: 'sW0yL4k5Q2M',
    title: 'Navratri Garba: Tran Taali & Dodhiyu Flow',
    danceId: 'garba',
    danceName: 'Garba',
    region: 'Gujarat, India',
    duration: '7:15',
    instructor: 'Ahmedabad Garba Circle',
    accentColor: '#B83B2E',
    description:
      'Learn the three-clap circular Garba rhythm, graceful wrist turns, and effortless 1.5-step hops.',
  },
  {
    id: 'vid_sevillanas_floreo',
    youtubeId: 'k7J4x2P9L1A',
    title: 'Flamenco Sevillanas: Floreo & Compás Guide',
    danceId: 'sevillanas',
    danceName: 'Flamenco Sevillanas',
    region: 'Andalusia, Spain',
    duration: '5:48',
    instructor: 'Estudio Sevilla',
    accentColor: '#9B1D20',
    description:
      'Master expressive finger-and-wrist blooming (Floreo) and upright Flamenco carriage in 3/4 compás.',
  },
  {
    id: 'vid_hula_kaholo',
    youtubeId: 'm4N8p2R6T9Y',
    title: 'Hula Kahiko: Kāholo Step & Nature Mudras',
    danceId: 'hula_kahiko',
    danceName: 'Hula Kahiko',
    region: 'Hawaiʻi, USA',
    duration: '5:12',
    instructor: 'Hālau Kaʻōhi',
    accentColor: '#2D6A4F',
    description:
      'Fluid side-to-side Kāholo footwork paired with traditional ocean, wind, and mountain hand storytelling.',
  },
];

export const FOLK_PHOTO_GALLERY: FolkPhotoItem[] = [
  {
    id: 'photo_movira_emblem',
    title: 'Rhythm & Mandala Heritage',
    danceName: 'Indian Folk Traditions',
    region: 'South Asia',
    caption: 'Swirling ghungroo movement and lotus mandala geometry celebrating living folk traditions.',
    accentColor: '#B83B2E',
    secondaryColor: '#2B1A3D',
    imageSrc: './movira-logo.png',
  },
  {
    id: 'photo_garba_circle',
    title: 'Navratri Garbha Deep Circle',
    danceName: 'Garba',
    region: 'Gujarat, India',
    caption: 'Concentric circles of dancers clapping in unison around the illuminated clay lamp.',
    accentColor: '#C0392B',
    secondaryColor: '#DF8626',
  },
  {
    id: 'photo_bhangra_harvest',
    title: 'Vaisakhi Dhol & Chaal',
    danceName: 'Bhangra',
    region: 'Punjab, India',
    caption: 'Vibrant phulkari colors, Pagri crests, and high-energy harvest celebration.',
    accentColor: '#D96B27',
    secondaryColor: '#9E2A2B',
  },
  {
    id: 'photo_kolo_wheel',
    title: 'Balkan Linked-Hands Wheel',
    danceName: 'Kolo',
    region: 'Serbia',
    caption: 'Community dancers moving clockwise and counter-clockwise in a unified ring.',
    accentColor: '#284B7E',
    secondaryColor: '#C84B31',
  },
];
