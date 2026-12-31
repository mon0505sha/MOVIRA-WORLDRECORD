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
    youtubeId: 'vmwZ9R03bXs',
    thumbnailUrl: ytThumb('vmwZ9R03bXs'),
    category: 'Tamil Folk & Classical',
    level: 'Intermediate',
    title: 'Bharatanatyam Lesson 1: Thattadavu 1 to 8',
    danceId: 'bharathanatyam',
    danceName: 'Bharathanatyam',
    region: 'Tamil Nadu, India',
    duration: '8:10',
    instructor: 'Kalakshetra Tradition',
    accentColor: '#A61C3C',
    description:
      'Guided Araimandi posture, crisp Tatta Adavu flat-foot stamps, and Natyarambha alignment.',
  },
  {
    id: 'vid_karagattam',
    youtubeId: 'xK5rSRuF1t0',
    thumbnailUrl: ytThumb('xK5rSRuF1t0'),
    category: 'Tamil Folk & Classical',
    level: 'Intermediate',
    title: 'Karagattam: Folk Dance of Tamil Nadu',
    danceId: 'karagattam',
    danceName: 'Karagattam',
    region: 'Kovilpatti, Tamil Nadu',
    duration: '6:45',
    instructor: 'Shri Bharatkala Mandhir',
    accentColor: '#C84B31',
    description:
      'Traditional Tamil Karagattam performance showcasing crown pot balance, agile steps, and festival turns.',
  },
  {
    id: 'vid_kummi',
    youtubeId: 'rRRTmVR2yEU',
    thumbnailUrl: ytThumb('rRRTmVR2yEU'),
    category: 'Tamil Folk & Classical',
    level: 'Beginner',
    title: 'Kummi & Kolattam: Harvest Festival Folk Dance',
    danceId: 'kummi',
    danceName: 'Kummi',
    region: 'Tamil Nadu & Kerala',
    duration: '5:30',
    instructor: 'Natyashala Folk Ensemble',
    accentColor: '#C2185B',
    description:
      'Synchronized Kai Kottu circle claps, lotus dips, and joyful Pongal harvest melodies.',
  },
  {
    id: 'vid_kolattam',
    youtubeId: 'U4cS5T3Bzb4',
    thumbnailUrl: ytThumb('U4cS5T3Bzb4'),
    category: 'Tamil Folk & Classical',
    level: 'Beginner',
    title: 'Tamil Folk Medley: Kolattam, Oyil & Karagam',
    danceId: 'kolattam',
    danceName: 'Kolattam',
    region: 'Trichy, Tamil Nadu',
    duration: '6:18',
    instructor: 'KC Dance Team Trichy',
    accentColor: '#00796B',
    description:
      'Energetic South Indian stick patterns, partner cross-taps, and rhythmic circle exchanges.',
  },
  {
    id: 'vid_oyilattam',
    youtubeId: 'mNCV4QNYaks',
    thumbnailUrl: ytThumb('mNCV4QNYaks'),
    category: 'Tamil Folk & Classical',
    level: 'Beginner',
    title: 'Oyilattam: Traditional Tamil Folk Dance',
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
    youtubeId: 'UPu2pV4T6XY',
    thumbnailUrl: ytThumb('UPu2pV4T6XY'),
    category: 'Tamil Folk & Classical',
    level: 'Intermediate',
    title: 'Mayilattam: Tamil Peacock Folk Dance',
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
    youtubeId: 'uZW5Sfk_MZE',
    thumbnailUrl: ytThumb('uZW5Sfk_MZE'),
    category: 'North & West Indian',
    level: 'Beginner',
    title: 'Bhangra Lesson 1: Fundamentals & Footwork',
    danceId: 'bhangra',
    danceName: 'Bhangra',
    region: 'Punjab, India',
    duration: '6:24',
    instructor: 'BFUNK Dance Tutorials',
    accentColor: '#D96B27',
    description:
      'Step-by-step breakdown of the foundational Bhangra knee bounce, shoulder pop, and Dhol timing.',
  },
  {
    id: 'vid_garba_trantaali',
    youtubeId: 'NJWvOmWRnCo',
    thumbnailUrl: ytThumb('NJWvOmWRnCo'),
    category: 'North & West Indian',
    level: 'Beginner',
    title: '5 Basic Garba Dance Steps for Beginners',
    danceId: 'garba',
    danceName: 'Garba',
    region: 'Gujarat, India',
    duration: '7:15',
    instructor: 'ABDC Garba Circle',
    accentColor: '#B83B2E',
    description:
      'Learn the two-clap and three-clap circular Garba rhythm, graceful wrist turns, and effortless hops.',
  },
  {
    id: 'vid_lavani',
    youtubeId: 'JfFp4VK2_9w',
    thumbnailUrl: ytThumb('JfFp4VK2_9w'),
    category: 'North & West Indian',
    level: 'Intermediate',
    title: 'Lavani: Folk Dance of Maharashtra',
    danceId: 'lavani',
    danceName: 'Lavani',
    region: 'Maharashtra, India',
    duration: '5:40',
    instructor: 'Maharashtra Folk Archive',
    accentColor: '#8E24AA',
    description:
      'Grounded heel accents, Nauvari poise, and expressive storytelling set to brisk Dholki beats.',
  },
  {
    id: 'vid_ghoomar',
    youtubeId: 'qtS06MFjhk0',
    thumbnailUrl: ytThumb('qtS06MFjhk0'),
    category: 'North & West Indian',
    level: 'Beginner',
    title: 'Ghoomar: Folk Dance of Rajasthan',
    danceId: 'ghoomar',
    danceName: 'Ghoomar',
    region: 'Rajasthan, India',
    duration: '5:22',
    instructor: 'IndianRaga Heritage',
    accentColor: '#AD1457',
    description:
      'Graceful 360° Ghoomna pirouettes, skirt-flare timing, and delicate wrist ripples.',
  },
  {
    id: 'vid_bihu',
    youtubeId: 'cwMfI2xsI-A',
    thumbnailUrl: ytThumb('cwMfI2xsI-A'),
    category: 'North & West Indian',
    level: 'Beginner',
    title: 'Bihu: Folk Dance of Assam',
    danceId: 'bihu',
    danceName: 'Bihu',
    region: 'Assam, India',
    duration: '5:15',
    instructor: 'Assam Folk Ensemble',
    accentColor: '#C62828',
    description:
      'Brisk Rongali Bihu footwork, open-palm wrist turns, and Pepa horn rhythm timing.',
  },
  {
    id: 'vid_sevillanas',
    youtubeId: '35IpJDeYcB4',
    thumbnailUrl: ytThumb('35IpJDeYcB4'),
    category: 'World Folk',
    level: 'Intermediate',
    title: 'Sevillanas for Beginners: The Sevillana Step',
    danceId: 'sevillanas',
    danceName: 'Flamenco Sevillanas',
    region: 'Andalusia, Spain',
    duration: '5:48',
    instructor: 'Online Flamenco Studio',
    accentColor: '#9B1D20',
    description:
      'Master expressive finger-and-wrist blooming (Floreo) and upright Flamenco carriage in 3/4 compás.',
  },
  {
    id: 'vid_hula',
    youtubeId: '_W_fPL7wrzE',
    thumbnailUrl: ytThumb('_W_fPL7wrzE'),
    category: 'World Folk',
    level: 'Beginner',
    title: 'Hula for Beginners: Basic Kāholo Step Tutorial',
    danceId: 'hula_kahiko',
    danceName: 'Hula Kahiko',
    region: 'Hawaiʻi, USA',
    duration: '5:12',
    instructor: 'Hula with Myriam',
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
