export type CulturalCategory =
  | 'Costumes'
  | 'Instruments'
  | 'Festivals'
  | 'Regional Traditions';

export interface CulturalEntry {
  id: string;
  category: CulturalCategory;
  title: string;
  region: string;
  summary: string;
  highlights: string[];
  relatedDanceId: string;
  relatedDanceName: string;
  accentColor: string;
}

export const CULTURAL_LIBRARY: CulturalEntry[] = [
  // Traditional Costumes
  {
    id: 'cos_kanchipuram',
    category: 'Costumes',
    title: 'Kanchipuram Silk & Fan-Pleated Sari',
    region: 'Tamil Nadu, India',
    summary:
      'Stitched Kanchipuram silk costume designed to fan open into crisp geometric pleats during Araimandi knee bends.',
    highlights: [
      'Paired with Oddiyanam waist belt, Kemp temple jewelry, and Rakodi hairpiece',
      'Hands and feet adorned with red Alta dye to accentuate Mudra lines',
    ],
    relatedDanceId: 'bharathanatyam',
    relatedDanceName: 'Bharathanatyam',
    accentColor: '#A61C3C',
  },
  {
    id: 'cos_nauvari',
    category: 'Costumes',
    title: 'Nine-Yard Nauvari Silk Sari',
    region: 'Maharashtra, India',
    summary:
      'Traditional 9-yard Kashta drape tucked like trousers to give Lavani dancers full agility for brisk footwork and deep knee dips.',
    highlights: [
      'Worn with a golden Kamarpatta belt, crescent Bindi, and Nath nose ring',
      'Heavy leather-strapped Ghungroo accentuate every Dholki beat',
    ],
    relatedDanceId: 'lavani',
    relatedDanceName: 'Lavani',
    accentColor: '#8E24AA',
  },
  {
    id: 'cos_chaniya_choli',
    category: 'Costumes',
    title: 'Mirror-Work Chaniya Choli & Kediyu',
    region: 'Gujarat, India',
    summary:
      'Flared cotton-and-silk skirts embroidered with Kutch shisha mirrors that catch lamplight during circular Navratri spins.',
    highlights: [
      'Men wear pleated Kediyu tunics, Dhoti, and colourful Bandhani turbans',
      'Bandhani Dupattas are pinned to allow free clapping and 360° turns',
    ],
    relatedDanceId: 'garba',
    relatedDanceName: 'Garba',
    accentColor: '#B83B2E',
  },
  {
    id: 'cos_mayil_plume',
    category: 'Costumes',
    title: 'Iridescent Peacock Plume & Kattai Stilts',
    region: 'Tamil Nadu & Kerala',
    summary:
      'Artisanal Mayilattam costume featuring real-feather peacock wings, a sculpted beak headdress, and a mechanical tail fan.',
    highlights: [
      'Hidden cord mechanism opens the peacock tail fan mid-dance',
      'Advanced performers dance atop wooden Kattai stilts with Salangai bells',
    ],
    relatedDanceId: 'mayilattam',
    relatedDanceName: 'Mayilattam',
    accentColor: '#0B6E7D',
  },

  // Traditional Instruments
  {
    id: 'inst_thavil_nadaswaram',
    category: 'Instruments',
    title: 'Thavil & Nadaswaram Duo',
    region: 'South India',
    summary:
      'The auspicious temple and festival ensemble powering Karagattam, Oyilattam, and Mayilattam processions across Tamil Nadu.',
    highlights: [
      'Nadaswaram is one of the world’s loudest non-brass acoustic wind instruments',
      'Thavil barrel drum is played with a wooden stick and hardened finger caps',
    ],
    relatedDanceId: 'karagattam',
    relatedDanceName: 'Karagattam',
    accentColor: '#C84B31',
  },
  {
    id: 'inst_mridangam',
    category: 'Instruments',
    title: 'Mridangam & Nattuvangam Cymbals',
    region: 'Tamil Nadu, India',
    summary:
      'Double-headed jackfruit-wood drum and bronze Nattuvangam hand cymbals that articulate Bharathanatyam Adavu syllables (Solkattu).',
    highlights: [
      'Nattuvanar recites rhythmic jatis while striking the bronze cymbals',
      'Right drumhead (Valanthalai) produces crisp tonal strokes; left (Thoppi) provides bass',
    ],
    relatedDanceId: 'bharathanatyam',
    relatedDanceName: 'Bharathanatyam',
    accentColor: '#A61C3C',
  },
  {
    id: 'inst_punjab_dhol',
    category: 'Instruments',
    title: 'Punjabi Dhol & Tumbi',
    region: 'Punjab, India & Pakistan',
    summary:
      'Slung double-headed mango-wood drum played with Dagga (bass) and Tilli (treble) sticks to drive the 8-beat Bhangra Chaal.',
    highlights: [
      'Paired with single-string Tumbi lute, Algoza twin flutes, and Chimta tongs',
      'Dhol rhythms signal transitions between Chaal, Dhamaal, and Jhumar',
    ],
    relatedDanceId: 'bhangra',
    relatedDanceName: 'Bhangra',
    accentColor: '#D96B27',
  },
  {
    id: 'inst_salangai_kolu',
    category: 'Instruments',
    title: 'Salangai Ankle Bells & Kolu Sticks',
    region: 'Tamil Nadu & Andhra',
    summary:
      'Brass ankle bells (Salangai) and lacquered neem-wood sticks (Kolu) that turn dancers’ own bodies into living percussion.',
    highlights: [
      'Salangai bells are tied over padded leather straps just above the ankles',
      'In Kolattam, alternating self-taps and partner strikes weave complex polyrhythms',
    ],
    relatedDanceId: 'kolattam',
    relatedDanceName: 'Kolattam',
    accentColor: '#00796B',
  },

  // Festivals
  {
    id: 'fest_pongal',
    category: 'Festivals',
    title: 'Thai Pongal Harvest Festival',
    region: 'Tamil Nadu, India',
    summary:
      'Four-day Tamil harvest thanksgiving celebrating the Sun, cattle, and new rice—accompanied by Kummi, Kolattam, and Oyilattam.',
    highlights: [
      'Village courtyards come alive with Kolam rice-flour art and circle dances',
      'Women sing traditional Kummi Paattu songs celebrating rain and prosperity',
    ],
    relatedDanceId: 'kummi',
    relatedDanceName: 'Kummi',
    accentColor: '#C2185B',
  },
  {
    id: 'fest_navratri',
    category: 'Festivals',
    title: 'Navratri Nine-Night Festival',
    region: 'Gujarat & Pan-India',
    summary:
      'UNESCO-recognized festival of devotion and nocturnal circle dancing around the illuminated Garbha Deep clay lamp.',
    highlights: [
      'Dancers progress from slow Be Taali claps to rapid Ek Taali spins',
      'Celebrates feminine divine energy (Shakti) across nine vibrant nights',
    ],
    relatedDanceId: 'garba',
    relatedDanceName: 'Garba',
    accentColor: '#B83B2E',
  },
  {
    id: 'fest_vaisakhi',
    category: 'Festivals',
    title: 'Vaisakhi Harvest Celebration',
    region: 'Punjab, India',
    summary:
      'Spring wheat-harvest festival where rural communities originally gathered around the Dhol drummer to perform Bhangra.',
    highlights: [
      'Marks the solar New Year and golden wheat harvest in Punjab',
      'Features vibrant Pagri turbans, Boliyan folk couplets, and athletic jumps',
    ],
    relatedDanceId: 'bhangra',
    relatedDanceName: 'Bhangra',
    accentColor: '#D96B27',
  },
  {
    id: 'fest_rongali_bihu',
    category: 'Festivals',
    title: 'Rongali (Bohag) Bihu',
    region: 'Assam, India',
    summary:
      'Assamese spring New Year festival welcoming planting season with Pepa buffalo-horn melodies and brisk Bihu group dances.',
    highlights: [
      'Dancers exchange handwoven Gamosa scarves as tokens of respect',
      'Celebrates nature, fertility, and the Brahmaputra valley’s agrarian rhythm',
    ],
    relatedDanceId: 'bihu',
    relatedDanceName: 'Bihu',
    accentColor: '#C62828',
  },

  // Regional Traditions
  {
    id: 'reg_tamilakam',
    category: 'Regional Traditions',
    title: 'Tamilakam Folk & Temple Continuum',
    region: 'Tamil Nadu, India',
    summary:
      'Ancient Sangam-era performance heritage spanning classical temple Bharathanatyam and vibrant village arts like Karagattam, Oyilattam, and Kummi.',
    highlights: [
      'Sangam literature documents Kudakoothu (Karagattam) and Kuravai circle dances',
      'Blends rhythmic footwork (Adavu/Adi), vocal ballads, and community processions',
    ],
    relatedDanceId: 'oyilattam',
    relatedDanceName: 'Oyilattam',
    accentColor: '#1565C0',
  },
  {
    id: 'reg_andalusia',
    category: 'Regional Traditions',
    title: 'Andalusian Feria de Abril',
    region: 'Seville, Spain',
    summary:
      'Week-long spring fair where families gather in striped casetas to dance four-verse Sevillanas accompanied by guitar and Palmas.',
    highlights: [
      'Combines Castilian Seguidillas roots with expressive Flamenco Floreo',
      'Danced socially in pairs with crisp passing exchanges (La Pasada)',
    ],
    relatedDanceId: 'sevillanas',
    relatedDanceName: 'Flamenco Sevillanas',
    accentColor: '#9B1D20',
  },
  {
    id: 'reg_bahia_roda',
    category: 'Regional Traditions',
    title: 'Recôncavo Roda Tradition',
    region: 'Bahia, Brazil',
    summary:
      'UNESCO-listed Afro-Brazilian circle gathering where Pandeiro, Berimbau, and Prato-e-Faca rhythms inspire Miudinho footwork.',
    highlights: [
      'The Umbigada gesture invites the next dancer into the center of the roda',
      'Preserves Bantu polyrhythmic heritage and call-and-response singing',
    ],
    relatedDanceId: 'samba_roda',
    relatedDanceName: 'Samba de Roda',
    accentColor: '#0E7C7B',
  },
  {
    id: 'reg_halau_hula',
    category: 'Regional Traditions',
    title: 'Hālau Hula Lineage',
    region: 'Hawaiʻi, USA',
    summary:
      'Traditional Hawaiian dance schools led by Kumu Hula masters that preserve chanted Oli genealogies and nature-inspired hand storytelling.',
    highlights: [
      'Every botanical lei and hand mudra carries sacred poetic meaning',
      'Unites grounded Kāholo footwork with Ipu Heke gourd-drum pulses',
    ],
    relatedDanceId: 'hula_kahiko',
    relatedDanceName: 'Hula Kahiko',
    accentColor: '#2D6A4F',
  },
];
