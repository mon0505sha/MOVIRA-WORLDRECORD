export type VideoCategory = 'Tamil Folk & Classical' | 'North & West Indian' | 'World Folk';

export interface FolkVideoItem {
  id: string;
  youtubeId: string;
  thumbnailUrl: string;
  category: VideoCategory;
  level: 'Beginner' | 'Intermediate';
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
  imageSrc: string;
}

const ytThumb = (id: string) => `https://img.youtube.com/vi/${id}/hqdefault.jpg`;

export const POPULAR_FOLK_VIDEOS: FolkVideoItem[] = [
  {
    id: 'vid_bharathanatyam',
    youtubeId: 'JWhA3ldZcyY',
    thumbnailUrl: ytThumb('JWhA3ldZcyY'),
    category: 'Tamil Folk & Classical',
    level: 'Intermediate',
    title: 'Bharathanatyam: Tatta & Natta Adavu Fundamentals',
    danceId: 'bharathanatyam',
    danceName: 'Bharathanatyam',
    region: 'Tamil Nadu, India',
    duration: '8:10',
    instructor: 'Kalakshetra Tradition',
    accentColor: '#A61C3C',
    description:
      'Guided Araimandi posture, crisp Tatta Adavu flat-foot stamps, and Tripataka mudra alignment.',
  },
  {
    id: 'vid_karagattam',
    youtubeId: 'kY8g5N7V2mQ',
    thumbnailUrl: ytThumb('kY8g5N7V2mQ'),
    category: 'Tamil Folk & Classical',
    level: 'Intermediate',
    title: 'Karagattam: Balance, Grace & Festival Turns',
    danceId: 'karagattam',
    danceName: 'Karagattam',
    region: 'Tamil Nadu, India',
    duration: '6:45',
    instructor: 'Madurai Folk Troupe',
    accentColor: '#C84B31',
    description:
      'Learn the steady crown glide, knee-absorbed footwork, and 360° festival turns with the Karagam.',
  },
  {
    id: 'vid_kummi',
    youtubeId: 'pL3x9R2M4nK',
    thumbnailUrl: ytThumb('pL3x9R2M4nK'),
    category: 'Tamil Folk & Classical',
    level: 'Beginner',
    title: 'Kummi: Traditional Tamil Circle Clap Dance',
    danceId: 'kummi',
    danceName: 'Kummi',
    region: 'Tamil Nadu & Kerala',
    duration: '5:30',
    instructor: 'Pongal Folk Ensemble',
    accentColor: '#C2185B',
    description:
      'Synchronized high-and-low Kai Kottu claps, lotus dips, and joyful circle melodies.',
  },
  {
    id: 'vid_kolattam',
    youtubeId: 'vN6t2W8Q5pL',
    thumbnailUrl: ytThumb('vN6t2W8Q5pL'),
    category: 'Tamil Folk & Classical',
    level: 'Beginner',
    title: 'Kolattam: Rhythmic Stick Strikes & Pinnal Weave',
    danceId: 'kolattam',
    danceName: 'Kolattam',
    region: 'Tamil Nadu & Andhra',
    duration: '6:18',
    instructor: 'South India Folk Guild',
    accentColor: '#00796B',
    description:
      'Master paired Kolu stick patterns, partner cross-taps, and figure-eight circle exchanges.',
  },
  {
    id: 'vid_oyilattam',
    youtubeId: 'rT4m9K1P8wX',
    thumbnailUrl: ytThumb('rT4m9K1P8wX'),
    category: 'Tamil Folk & Classical',
    level: 'Beginner',
    title: 'Oyilattam: Dance of Grace & Kerchief Waves',
    danceId: 'oyilattam',
    danceName: 'Oyilattam',
    region: 'Madurai, Tamil Nadu',
    duration: '5:54',
    instructor: 'Thenpandi Folk Arts',
    accentColor: '#1565C0',
    description:
      'Crisp Salangai bell footwork, flowing Thundu kerchief arcs, and parallel row formations.',
  },
  {
    id: 'vid_mayilattam',
    youtubeId: 'wQ7n5M3V9zB',
    thumbnailUrl: ytThumb('wQ7n5M3V9zB'),
    category: 'Tamil Folk & Classical',
    level: 'Intermediate',
    title: 'Mayilattam: Peacock Strut & Monsoon Plume Fan',
    danceId: 'mayilattam',
    danceName: 'Mayilattam',
    region: 'Tamil Nadu & Kerala',
    duration: '6:05',
    instructor: 'Temple Folk Heritage',
    accentColor: '#0B6E7D',
    description:
      'Regal peacock neck glides (Attami), winged arm framing, and joyful monsoon hops.',
  },
  {
    id: 'vid_bhangra_basics',
    youtubeId: '9Z8w8Q8xV3Q',
    thumbnailUrl: ytThumb('9Z8w8Q8xV3Q'),
    category: 'North & West Indian',
    level: 'Beginner',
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
    thumbnailUrl: ytThumb('sW0yL4k5Q2M'),
    category: 'North & West Indian',
    level: 'Beginner',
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
    id: 'vid_lavani',
    youtubeId: 'zH2k8P4M6xR',
    thumbnailUrl: ytThumb('zH2k8P4M6xR'),
    category: 'North & West Indian',
    level: 'Intermediate',
    title: 'Lavani: Dholki Thumka & Expressive Abhinaya',
    danceId: 'lavani',
    danceName: 'Lavani',
    region: 'Maharashtra, India',
    duration: '5:40',
    instructor: 'Pune Folk Studio',
    accentColor: '#8E24AA',
    description:
      'Grounded heel accents, Nauvari poise, and expressive storytelling set to brisk Dholki beats.',
  },
  {
    id: 'vid_ghoomar',
    youtubeId: 'bC9m4K7T2vN',
    thumbnailUrl: ytThumb('bC9m4K7T2vN'),
    category: 'North & West Indian',
    level: 'Beginner',
    title: 'Ghoomar: Royal Rajasthani Twirls & Wrist Waves',
    danceId: 'ghoomar',
    danceName: 'Ghoomar',
    region: 'Rajasthan, India',
    duration: '5:22',
    instructor: 'Jaipur Heritage Collective',
    accentColor: '#AD1457',
    description:
      'Graceful 360° Ghoomna pirouettes, skirt-flare timing, and delicate wrist ripples.',
  },
  {
    id: 'vid_bihu',
    youtubeId: 'tF5n8L3P6qW',
    thumbnailUrl: ytThumb('tF5n8L3P6qW'),
    category: 'North & West Indian',
    level: 'Beginner',
    title: 'Bihu: Assamese Spring Sway & Dhol Groove',
    danceId: 'bihu',
    danceName: 'Bihu',
    region: 'Assam, India',
    duration: '5:15',
    instructor: 'Brahmaputra Folk Circle',
    accentColor: '#C62828',
    description:
      'Brisk Rongali Bihu footwork, open-palm wrist turns, and Pepa horn rhythm timing.',
  },
  {
    id: 'vid_sevillanas',
    youtubeId: 'k7J4x2P9L1A',
    thumbnailUrl: ytThumb('k7J4x2P9L1A'),
    category: 'World Folk',
    level: 'Intermediate',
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
    id: 'vid_hula',
    youtubeId: 'm4N8p2R6T9Y',
    thumbnailUrl: ytThumb('m4N8p2R6T9Y'),
    category: 'World Folk',
    level: 'Beginner',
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
    id: 'photo_bharathanatyam',
    title: 'Temple Araimandi Geometry',
    danceName: 'Bharathanatyam',
    region: 'Tamil Nadu, India',
    caption: 'Classical Natyarambha arm lines and Kanchipuram silk pleats illuminated by temple Kuthuvilakku lamps.',
    accentColor: '#A61C3C',
    secondaryColor: '#D49A2A',
    imageSrc: './gallery/bharathanatyam.jpg',
  },
  {
    id: 'photo_karagattam',
    title: 'Flower-Crowned Karagam',
    danceName: 'Karagattam',
    region: 'Tamil Nadu, India',
    caption: 'Poised Madurai festival balance with a peacock-feather and parrot-crowned brass Karagam pot.',
    accentColor: '#C84B31',
    secondaryColor: '#D9822B',
    imageSrc: './gallery/karagattam.jpg',
  },
  {
    id: 'photo_mayilattam',
    title: 'Iridescent Peacock Plume',
    danceName: 'Mayilattam',
    region: 'Tamil Nadu & Kerala',
    caption: 'Shining peacock feathers and avian grace celebrating the monsoon rains in a temple courtyard.',
    accentColor: '#0B6E7D',
    secondaryColor: '#2E7D32',
    imageSrc: './gallery/mayilattam.jpg',
  },
  {
    id: 'photo_bhangra',
    title: 'Vaisakhi Dhol & Chaal',
    danceName: 'Bhangra',
    region: 'Punjab, India',
    caption: 'Vibrant saffron and royal blue Pagri turbans celebrating the golden wheat harvest with Dhol beats.',
    accentColor: '#D96B27',
    secondaryColor: '#9E2A2B',
    imageSrc: './gallery/bhangra.jpg',
  },
  {
    id: 'photo_garba_circle',
    title: 'Navratri Garbha Deep Circle',
    danceName: 'Garba',
    region: 'Gujarat, India',
    caption: 'Mirror-work Chaniya Choli skirts twirling in concentric circles around the lit Garbha Deep lamp.',
    accentColor: '#C0392B',
    secondaryColor: '#DF8626',
    imageSrc: './gallery/garba.jpg',
  },
];
