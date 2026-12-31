export interface FolkArtist {
  id: string;
  name: string;
  honorific: string;
  tradition: string;
  region: string;
  relatedDanceId: string;
  photoSrc: string;
  accentColor: string;
  biography: string;
  achievements: string[];
  contributions: string[];
}

export const FAMOUS_FOLK_ARTISTS: FolkArtist[] = [
  {
    id: 'artist_rukmini_devi',
    name: 'Rukmini Devi Arundale',
    honorific: 'Padma Bhushan • Founder of Kalakshetra',
    tradition: 'Bharathanatyam',
    region: 'Tamil Nadu, India',
    relatedDanceId: 'bharathanatyam',
    photoSrc: './gallery/bharathanatyam.jpg',
    accentColor: '#A61C3C',
    biography:
      'Born in Madurai in 1904, Rukmini Devi Arundale led the 20th-century renaissance of Bharathanatyam, transforming it from a marginalized temple practice into a globally revered classical art.',
    achievements: [
      'Awarded Padma Bhushan (1956) and Sangeet Natak Akademi Fellowship',
      'First woman nominated to India’s Rajya Sabha (1952)',
      'Founded Kalakshetra Foundation in Chennai (1936)',
    ],
    contributions: [
      'Designed the iconic Kanchipuram fan-pleated Bharathanatyam costume and temple jewelry aesthetic',
      'Removed social stigma and established structured institutional training for Adavus and Abhinaya',
    ],
  },
  {
    id: 'artist_balasaraswati',
    name: 'T. Balasaraswati',
    honorific: 'Padma Vibhushan • Sangita Kalanidhi',
    tradition: 'Bharathanatyam',
    region: 'Tamil Nadu, India',
    relatedDanceId: 'bharathanatyam',
    photoSrc: './gallery/mayilattam.jpg',
    accentColor: '#0B6E7D',
    biography:
      'Tanjore Balasaraswati (1918–1984) was celebrated worldwide as the foremost exponent of the Tanjore court Bharathanatyam lineage, renowned for her unmatched Abhinaya and musicality.',
    achievements: [
      'Awarded Padma Vibhushan (1977) and Padma Bhushan (1957)',
      'Honoured with Sangita Kalanidhi by the Madras Music Academy (1973)',
      'Featured in Satyajit Ray’s documentary "Bala" (1976)',
    ],
    contributions: [
      'Preserved the traditional Margam repertoire sequence from Alarippu to Tillana',
      'Introduced South Indian classical dance to major international festivals in Europe, Japan, and the USA',
    ],
  },
  {
    id: 'artist_gulabo_sapera',
    name: 'Gulabo Sapera',
    honorific: 'Padma Shri • Kalbeliya Ambassador',
    tradition: 'Rajasthani Folk & Ghoomar',
    region: 'Rajasthan, India',
    relatedDanceId: 'ghoomar',
    photoSrc: './gallery/garba.jpg',
    accentColor: '#AD1457',
    biography:
      'Gulabo Sapera rose from humble beginnings in Rajasthan’s nomadic Kalbeliya community to become one of India’s most celebrated folk dancers, bringing desert folk traditions to over 165 countries.',
    achievements: [
      'Awarded Padma Shri by the Government of India (2016)',
      'Instrumental in Kalbeliya folk songs & dances earning UNESCO Intangible Cultural Heritage status (2010)',
    ],
    contributions: [
      'Empowered hundreds of rural women dancers across Rajasthan to perform professionally',
      'Globalized fluid Rajasthani desert footwork, swirling skirts, and Poongi-Dholak rhythms',
    ],
  },
  {
    id: 'artist_pammi_bai',
    name: 'Pammi Bai',
    honorific: 'Sangeet Natak Akademi Awardee',
    tradition: 'Bhangra & Punjabi Folk',
    region: 'Punjab, India',
    relatedDanceId: 'bhangra',
    photoSrc: './gallery/bhangra.jpg',
    accentColor: '#D96B27',
    biography:
      'Paramjit Singh Sidhu, popularly known as Pammi Bai, is a celebrated Punjabi folk dancer, choreographer, and cultural researcher dedicated to preserving authentic Bhangra, Jhumar, and Malwai Giddha.',
    achievements: [
      'Recipient of the Sangeet Natak Akademi Award for Punjabi Folk Dance',
      'Honoured with Punjab State Shiromani Gayak & Cultural Ambassador awards',
    ],
    contributions: [
      'Documented and revived traditional non-commercial Bhangra forms including Jhumar, Sammi, and Luddi',
      'Trained thousands of youth across Punjab’s universities in authentic Dhol and Chaal technique',
    ],
  },
  {
    id: 'artist_sulochana_chavan',
    name: 'Sulochana Chavan',
    honorific: 'Padma Shri • Lavani Samradnyi',
    tradition: 'Lavani Folk',
    region: 'Maharashtra, India',
    relatedDanceId: 'lavani',
    photoSrc: './gallery/karagattam.jpg',
    accentColor: '#8E24AA',
    biography:
      'Sulochana Chavan (1933–2022), revered as "Lavani Samradnyi" (Queen of Lavani), gave voice and theatrical dignity to Maharashtra’s Dholki-driven Lavani folk tradition for over seven decades.',
    achievements: [
      'Awarded Padma Shri (2022) for lifetime contribution to folk arts',
      'Recipient of the Sangeet Natak Akademi Award and Lata Mangeshkar Award',
    ],
    contributions: [
      'Elevated Lavani from rural Tamasha stages to mainstream cultural theatres and cinema',
      'Preserved hundreds of traditional Marathi Baithakichi and Dholkichi Lavani compositions',
    ],
  },
  {
    id: 'artist_pratima_barua',
    name: 'Pratima Barua Pandey',
    honorific: 'Padma Shri • Assam Folk Icon',
    tradition: 'Bihu & Goalpariya Folk',
    region: 'Assam, India',
    relatedDanceId: 'bihu',
    photoSrc: './gallery/garba.jpg',
    accentColor: '#C62828',
    biography:
      'Pratima Barua Pandey (1934–2002) was a pioneering folk artist from Assam whose soulful voice and cultural leadership brought Northeast India’s agrarian folk songs and dances into national prominence.',
    achievements: [
      'Awarded Padma Shri (1991) and Sangeet Natak Akademi Award (1989)',
      'Honoured with Assam’s Shilpi Divas cultural commemoration',
    ],
    contributions: [
      'Archived and popularized Assamese harvest songs, Pepa melodies, and Bihu-era folk performances',
      'Inspired generations of Assamese folk troupes to preserve Muga silk traditions',
    ],
  },
];
