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
    id: 'vid_bharathanatyam',
    youtubeId: 'JWhA3ldZcyY',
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
    id: 'vid_lavani',
    youtubeId: 'zH2k8P4M6xR',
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
    id: 'photo_bharathanatyam',
    title: 'Temple Araimandi Geometry',
    danceName: 'Bharathanatyam',
    region: 'Tamil Nadu, India',
    caption: 'Classical Natyarambha arm lines and Kanchipuram silk pleats in sacred temple dance.',
    accentColor: '#A61C3C',
    secondaryColor: '#D49A2A',
  },
  {
    id: 'photo_karagattam',
    title: 'Flower-Crowned Karagam',
    danceName: 'Karagattam',
    region: 'Tamil Nadu, India',
    caption: 'Poised balance and vibrant festival footwork with the decorated Karagam pot.',
    accentColor: '#C84B31',
    secondaryColor: '#D9822B',
  },
  {
    id: 'photo_mayilattam',
    title: 'Iridescent Peacock Plume',
    danceName: 'Mayilattam',
    region: 'Tamil Nadu & Kerala',
    caption: 'Shining peacock feathers and avian grace celebrating the monsoon rains.',
    accentColor: '#0B6E7D',
    secondaryColor: '#2E7D32',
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
];
