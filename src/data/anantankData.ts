export type PageRoute =
  | 'home'
  | 'numerology'
  | 'astrology'
  | 'vastu'
  | 'booking'
  | 'courses'
  | 'course-details'
  | 'community'
  | 'about'
  | 'contact';

export const IMAGES = {
  logo: 'https://lh3.googleusercontent.com/aida/ALJJyrCbhfjf1qlmf0My4hTqXSF1K8zy35bqkOqRLC85qINtyD7ZeisS3KLQe2fmIDeO3eI5um9fY0cwgAe-7m-fA-HUiaM3XO8sYacsGCZsvfkqDEkSQpERVqWaUsqJFM4s16kBkkq63GKZau3eASAA8dsUUQ5b5UmXtc6EtheQGMUuiJ6TuudSEZnlsp--FH0UrduXsq0hNcu2gzXF4EaHV5Q-FBQMERoV1eA5jnLcG6bqHCJCdZ74cw',
  heroClouds:
    'https://lh3.googleusercontent.com/aida/ALJJyrBW_QgcevUsrxUb2ID1clva2gCUqAl1w0AEuHA8mmw4GpbiEpVo5TqSw1DRoUVE763mcMiYktfd4W22MCBsgVSpsY-MMFmG9HBevASMad2MvQ6B4ZTtQqd8rxUthmqla01RyrPn2KNJhZETFTh8IvlO2dM3796gYFufMNOMQowytP5ldxaX0cZDUjOPId9X5mqf1zjUnoVW6hELk5o3ahmiAuuHf6VgoaqzYtUdr9P-Alc7abknKd50R4xPgw',
  heroNumbers:
    'https://lh3.googleusercontent.com/aida/ALJJyrCitMzRPCp5ROItN5xvxACUfjdWJ5zATMUQ6MbkmD8u-OCPsiGMn3gTk0XBJe3zWowSYq1NolHGfGwXTJybOoxQKts7AWJ1X7UwULfHREeEYJpBiSSx4aRAxICAk7u7inBJj-slizD_ZnEjvqI2LnB83fp3wH14LQJ8k2zOL1lMGwRdtSos0geCY5WpAr9Ab4ahOok1Fqk3QgKDsF-9dw3DOeMNM5qydMpYlMJCpj9zogOigAq0vt4RgFNG',
  heroCosmos:
    'https://lh3.googleusercontent.com/aida/ALJJyrAbxiFl3rc_nKqOhW9xOBsY4pAoNUmsgYfDBOvFz_rFkisbIBuLfblU7-RAKDTwU4wK58hqC6I8Lz5mr9olfMe8WjjXDCWDuxa9FBdeOoOajopBrGYTHaZZo1FXXUKcjEFOMvIcbm3SIhgkfP3XXd4eoC1jVG_hqgsIfYBubrLfyn6hsm8JkNXigZggxy6u7Nldzfbeoea6_NP90h1W591O5mIfA9rg1rLYwkvaLMRXONwvQ-Qf9ju8PP2u',
  heroVastu:
    'https://lh3.googleusercontent.com/aida/ALJJyrDMhKAY2NfyPukvEPoMQrL3B3CcSngTstcOt17QiJkfuUhaDNqaNd9X5ySOhZp8J6b-fYxyA7NO6fxGdEMaiadLwWvtU2UxETU-1jkYTIZhY5EAILzFKTwojOx4KSUeCO0DG94b7R8TgxjN4FAeXI-qXGgY9Moc7i7mw2crdCcyh_1S-IOdCaeuoBDLygcCm19IAMti36Su-bb5-SatCkcw9pjXuVTfm2dZO1dOP5BqHPBcOGOhmK_ngD0',
  intentLove:
    'https://lh3.googleusercontent.com/aida/ALJJyrDNywD_Ga2ptMxpzVJpNWDJHcxqc4hgqgksd24YL-igmgpQ07ida_injJKrmAnwkeZ3tWeaN3pRmnhqEUIndkJNDzBRDARk7nG932FqqRmP_-LRk53fdyu6McquURmMcNh6XjL16ZZeItBM5sdkYNRuGKZEr5oPIXWCsulm9JM7SfSSosVpX1FVL99wcMk47hOwO-BagB1JJFtq3wOF8LJOWRh05pjR-x_bSGpdHmizy5KZsBs',
  intentCareer:
    'https://lh3.googleusercontent.com/aida/ALJJyrAakyRbOl3ZXAMO0XdigrFbNJxU7451K0k_odoEFWEHzz-wTM23cExTNkfqlDcWmlmi8tzJ5256W1UcqHBwt-6L8_yoh_VNpPfuC1sVKnyXJF9WOcyVz8BxxVpvRpMN_TC4mXBl8t47cCUnqxb-P_KTWZeGqGeuRQpuBV-2l_iTtLGSaGXM5Vlw9gQNLmLXfiRYU_OJxu-jI0Q--OPC_9s9bFcbAaeXbe56LGvWueogu1jsv1Gdmg',
  intentHome:
    'https://lh3.googleusercontent.com/aida/ALJJyrAik6IOa8I0_4nhJYwR7PeItsS9Z0VrFw4BxzmWmNOUt4XgWckFVw8UtgKaf9iA5L7_NlQEnuThmpcFayY_W4M_YA28lnTidl8cyXr2P1QXAkdxlSCsvDDnj3m5c8jDrNEefKIlhOrAuugWAqgdJa3ODccRu9efGHzGr5Ay4lUmTs170ftNgv7emK7EoUAYpWwxu7frbynW6ATkGq8QLNzCsm0D7RPOJ6hoLILO3X0zNlzHy2M',
  intentBusiness:
    'https://lh3.googleusercontent.com/aida/ALJJyrByT9Y0awV8GQ5zcN3enlvXJJV09SVVgGYAO9dueDUdV_YjkpEBASJ_II48VW9merNbrkaTcmwaRv5WfI9cvuMZHebtKL4VLUaYWbpKDFzcnU7zQrNkzm3gZs79z2ygQRspcUeuloY139iQcX-oEIN0iWa6Z6oMSvUtjrF_NDwf1twxSk8RqNLZFi6lgnAf6jUokKfFxRf8pPTZJ_z28yqIGojtKYaYmJKP-5OeNNyoOOe7Rx-wJVZ9Ww',
  serviceNumerology:
    'https://lh3.googleusercontent.com/aida/ALJJyrDx6p9TpQcZ6BEWeKpKnnPkrCjUkdle_5Zv4mNA6nVd9welwyag8xwW0wTgSCxq6We3d3jkdtqKt3PiR4bIJpwXBXvzLelIU1QJXaShnSonvyWy_ERJmfupxPw0ccsvmbhNEyvkhYg2wH3ljyRGr6hQxg81A3KIBMVAyIJMe113p7srHIEGZTQuvhpuR2-cRvJ_4SQ-NhBo2oG5wVYAw5bcu5dmPYwa7bBwcRRiTfVVcuhGWk02KgBGhz4Dzg',
  serviceAstrology:
    'https://lh3.googleusercontent.com/aida/ALJJyrDnR3fnbm4TJhlf43d5nz-7TtMYGTZQPwojoHujRagUP_LS4m92Yc4Bx81rpEoDvl2vZyK4-p5V5rk71h-knloPb7KLjqp7CY-7B6DmH6UdS8ItAIFgrP96IbF3nxqyJVpZV9jO6By5B_dpDbAXTBC2NtceHqgbPpGeeTvESMyORdVDRB2wnINiAE9YT1ePIqyWLIGgz_YRxjs0GRIh5FAkPNuTf0x4jRl06AInl9QRpYGuj4qRwr6AfKc9',
  serviceVastu:
    'https://lh3.googleusercontent.com/aida/ALJJyrCQ_oqWOoRBttO6vli2sjNUBO5qt_tGpuc4pMAOKerSdqkmQKvzZyUZv1-DHfZSAT2JKwoDx1FPNJ06-ux6crEkCkwSbr9Qf8G2G_f581DFk9PDvz46ELOM4riwtrif3clzTBj4pKJys2GK5G51ZQp_Gy4UrRLB4HvFhB-DFGwxsA8aHBHAujXVasby7NU06x-5mISExy_pz8jt4R8fC9mxOEIdyFmCDss8ryCXMxPrEuKBV20lgw',
  expertPortrait:
    'https://lh3.googleusercontent.com/aida/ALJJyrBnx8PdxApObn61bqTFEV_BDVj9r4HRSZ86zChKtsgKOtiEAgL52Q71FWJTEqGUxCHMFZKvwFc4T6Sj6qQzkz6a_3zWRXmmBXjf_qjNqxAU-GKPLmRxug5kXMf4RFAvR7Ag_hFldAjmll0vsjuusF3TTk6ZVcOYN24pigUsoRxmEEYemuA6qWG-x5WQ1MCYqPMIqPiAxguU1hAqkNqCps_yijNgJQE9WXSD-HSJ5UndIus4vsvHKSpIwQ',
  lifePersonality:
    'https://lh3.googleusercontent.com/aida/ALJJyrB5I9t4xw-z1kn7-ZBbjgvn-Qrze_2njPtQ6ekEX1XukKoPteNK8AcAjw4koGrx9F3Yg3I5v_2uXik7WfR_FlZtU2uVoPEoP2xp6yCTi-6UxojWtvNTBq51rfccN9etYcugnrxAuqQVKwknEna3Ffmxb5_73Y7ZuyZOU4hXKd7i5iom0Qz9NStIEb9QsQTI7yiyJUvNeKam6L1FTpw0-XnvOjF7T13-nUttXcvVe-sULszo9dWCA25JfQ',
  lifeRelationships:
    'https://lh3.googleusercontent.com/aida/ALJJyrCTTh5BHOgouJfEw0scL-6tD5pLloKA2KBrXvEwmkfGt8R7rng7vaiAVoebShlLfgJv_aOgCHsRwHA8xof931MsTi4K5vOUmx7JLEdRay4_1AUfEPO1f4JDU6FOwQmDELbzFDbOlBYEQ6RdpkExteTD3tnZHVo8LlL-E5orWorj8wHYqXiHDecKnFoofqIfR2fh9H90S5Iez3rd5faJl-lKM1GwCdUiYXucrCLYZCO7Mt3AhSTAypDrzz00DA',
  lifeCareer:
    'https://lh3.googleusercontent.com/aida/ALJJyrCXfMmzGbZcm-r4QOBe_pdPxM1Vq7czeBLMqg1Z05nF5lnspcevysSr0D9kXKcSZlbX2TSE6on8ak-9JjWRsLKea--TXYwQHJXvkFtHxBseOWBPeqd-5vJ7Hpf7WVf5umDtyWdmrR9VpWhRjpXfu6r1ufvlGXHo46Sx8ry2GDRqNupdna_j8KZKiEtkTLRMoJL-ZecfqhipDNUSzIa1HfVXh-wkxHAy2xEMtJ7hiBqmKdqZsWQ',
  lifeBusiness:
    'https://lh3.googleusercontent.com/aida/ALJJyrBJZ-EynQV_4-hDNPuWU7UMKlqwCn9QZPOMJ7NPMwH9ld8DRk_id4rw1OxoJm6gHOA-afB94f1D4jdqp5x6ey8R8DwpnjH1BwTxd5IJgAIhPSpFgTEVSNrpazpvpKr3ctPbfjhrg-lqtWIW3Y2rYqLOyHJ8OOZ3xharRqX7R16BZb26hH6vtaSDc93esFky3kjC7UwpMdzO26Eibcqnb5--klKXIBhLstgOf7AkNiB6W1CJpsPRwQ',
  lifeHome:
    'https://lh3.googleusercontent.com/aida/ALJJyrAWnbeGkP5zU2WKeHp8PEu64E8mfCLGF3lVkryEtSxws3I-v_1mZzq03oCLet6sQJUrzvDkaj09RZgtcDQg8U_yKUEAv4cCZ7j_Rvet6gszKPjp8TAF1FoJizG_QLyaB2jdB8OQpoxpctZ8IU79dBvW7ZRTFoZY6jFAjf9a1YRcG56I3H4vYxVcaH1wN1aYAecotE1GTl4az17wkdYlF7czLijalUmGRuyYl0ZXbZLKa_Xy',
  coursesLibrary:
    'https://lh3.googleusercontent.com/aida/ALJJyrBiQtJH3pBzaEEWr4HpItg3tUMy80igUY7KEobzTvhVodGmhKUcv-_WgB9Gp3jGFk1cNJnXkQKrX1rxADXiRqQH31qw1Isoqkpgjn-FWcDZsuLcVXG0ApTOx9GvP2ezrbhyujhf09c2P0vNLdFMt6U4G4b8-0CKLr-qeojPyRU9LqU3AqVL3IkP-JzxT4pU1NVDqszaamtTRecDsQw1Q82oO5EMDCycDdQrUgUqlO9jRB0CTnUSA0fA',
};

export interface HeroSlideData {
  id: number;
  eyebrow: string;
  indicator: string;
  headline: string;
  subtitle: string;
  ctaLabel: string;
  ctaRoute: PageRoute;
  ctaScrollTarget?: string;
  image: string;
  imageAlt: string;
  motif: 'grid' | 'orbit' | 'mandala';
}

export const HERO_SLIDES: HeroSlideData[] = [
  {
    id: 0,
    eyebrow: '01 — The Language of Numbers',
    indicator: '01 · Numbers',
    headline: 'Every Number Holds a Story.',
    subtitle:
      'Rooted in Indian Ank Shastra, ANANTANK decodes the quiet mathematical rhythm of your birth date and name to illuminate life timing, strengths, and pivotal choices.',
    ctaLabel: 'Discover Your Numbers',
    ctaRoute: 'home',
    ctaScrollTarget: 'calculator',
    image: IMAGES.heroNumbers,
    imageAlt: 'Engraved golden Indian numerals and Ank Yantra manuscript',
    motif: 'grid',
  },
  {
    id: 1,
    eyebrow: '02 — Written in the Cosmos',
    indicator: '02 · Cosmos',
    headline: 'Understand the Patterns of Your Life.',
    subtitle:
      'Through classical Vedic Jyotish, Janam Kundali analysis, and Dasha cycles, gain predictive clarity rather than fear-driven prescriptions.',
    ctaLabel: 'Explore Astrology',
    ctaRoute: 'astrology',
    image: IMAGES.heroCosmos,
    imageAlt: 'Celestial brass astrolabe and Vedic planetary orbits',
    motif: 'orbit',
  },
  {
    id: 2,
    eyebrow: '03 — The Harmony of Space',
    indicator: '03 · Space',
    headline: 'Find Balance in the Spaces You Live.',
    subtitle:
      'Guided by the Vastu Purusha Mandala and natural directional light, bring calm, coherence, and thoughtful flow to your home or enterprise.',
    ctaLabel: 'Explore Vastu',
    ctaRoute: 'vastu',
    image: IMAGES.heroVastu,
    imageAlt: 'Architectural courtyard illuminated by directional golden light',
    motif: 'mandala',
  },
];

export type IntentKey = 'love' | 'career' | 'home' | 'business';

export interface IntentItem {
  key: IntentKey;
  title: string;
  thumb: string;
  thumbAlt: string;
  summary: string;
  consultation: string;
  service: string;
  reading: string;
  question: string;
  ctaText: string;
  servicePreselect: 'numerology' | 'astrology' | 'vastu';
}

export const INTENT_ITEMS: IntentItem[] = [
  {
    key: 'love',
    title: 'Love & Relationships',
    thumb: IMAGES.intentLove,
    thumbAlt: 'Intertwined golden orbits and lotus illustration',
    summary:
      'Explore emotional compatibility, Mulank–Bhagyank harmony, and Venusian/Lunar planetary rhythms to nurture deeper understanding in partnerships and family bonds.',
    consultation: 'Relationship Compatibility & Synastry Reading (45–60 min)',
    service: 'Numerology & Vedic Kundali Matching',
    reading: 'How Mulank & Bhagyank Shape Emotional Communication',
    question:
      '“Can numerology explain recurring misunderstandings between partners with different life paths?”',
    ctaText: 'Book Relationship Consultation',
    servicePreselect: 'astrology',
  },
  {
    key: 'career',
    title: 'Career & Success',
    thumb: IMAGES.intentCareer,
    thumbAlt: 'Surya sun rays and astrolabe illustration',
    summary:
      'Align pivotal career transitions, leadership roles, and professional timing with your Dasha periods and ruling planetary numbers.',
    consultation: 'Career Direction & Timing Consultation (45 min)',
    service: 'Predictive Astrology & Ank Shastra',
    reading: 'Understanding Surya, Shani & Budh in Professional Growth',
    question: '“How do I know whether a role change aligns with my current Dasha and personal year?”',
    ctaText: 'Book Career Consultation',
    servicePreselect: 'numerology',
  },
  {
    key: 'home',
    title: 'Home & Harmony',
    thumb: IMAGES.intentHome,
    thumbAlt: 'Indian courtyard arch and Vastu mandala illustration',
    summary:
      'Restore spatial ease, natural light flow, and directional balance in your residence or studio through traditional Vastu Purusha Mandala principles.',
    consultation: 'Residential Vastu & Directional Harmony Review',
    service: 'Vastu Shastra Consultation',
    reading: 'Non-Structural Vastu Adjustments for Modern Apartments',
    question: '“Can Vastu harmony be improved in a rented home without structural demolition?”',
    ctaText: 'Book Vastu Consultation',
    servicePreselect: 'vastu',
  },
  {
    key: 'business',
    title: 'Business & Growth',
    thumb: IMAGES.intentBusiness,
    thumbAlt: 'Golden prosperity yantra and scales illustration',
    summary:
      'Evaluate enterprise name vibrations, launch timing, partnership synergy, and commercial workspace orientation with grounded analytical insight.',
    consultation: 'Business Numerology & Launch Muhurta Session',
    service: 'Business Numerology & Commercial Vastu',
    reading: 'Aligning Brand Name Vibrations with Founder Numerology',
    question: '“What factors matter most when choosing a launch date or business name?”',
    ctaText: 'Book Business Consultation',
    servicePreselect: 'numerology',
  },
];

export interface QAThread {
  id: string;
  topic: 'numerology' | 'astrology' | 'vastu';
  topicLabel: string;
  question: string;
  answer: string;
  author?: string;
  status?: 'answered' | 'pending';
  helpfulCount: number;
}

export const INITIAL_QA_THREADS: QAThread[] = [
  {
    id: 'qa-1',
    topic: 'numerology',
    topicLabel: 'Numerology',
    question: 'How do Mulank and Bhagyank interact when they belong to contrasting planets?',
    answer:
      'Mulank reflects your innate temperament and immediate approach to life, while Bhagyank shapes your broader life trajectory over time. Contrasting planets do not signal misfortune—they indicate complementary lessons that mature with awareness.',
    helpfulCount: 38,
    status: 'answered',
  },
  {
    id: 'qa-2',
    topic: 'astrology',
    topicLabel: 'Astrology',
    question: 'Why is exact birth time important for a Janam Kundali reading?',
    answer:
      'The Ascendant (Lagna) shifts roughly every two hours, anchoring all twelve houses of the birth chart. Accurate birth time allows precise Dasha timing and divisional chart synthesis.',
    helpfulCount: 29,
    status: 'answered',
  },
  {
    id: 'qa-3',
    topic: 'vastu',
    topicLabel: 'Vastu',
    question: 'Can Vastu principles be applied in a modern apartment without structural changes?',
    answer:
      'Yes. Most residential Vastu guidance focuses on room utilization, workspace orientation, clutter removal, and natural light balance rather than demolition.',
    helpfulCount: 44,
    status: 'answered',
  },
  {
    id: 'qa-4',
    topic: 'numerology',
    topicLabel: 'Numerology',
    question: 'Should a business name align more closely with the founder’s Mulank or Bhagyank?',
    answer:
      'Ideally both are evaluated together. Mulank governs daily operational energy and leadership style, while Bhagyank supports long-term scalability and market longevity. We look for a Chaldean compound sum harmonious with both.',
    helpfulCount: 21,
    status: 'answered',
  },
];

export interface RashiForecast {
  id: string;
  sanskrit: string;
  english: string;
  ruler: string;
  element: string;
  luckyNumber: number;
  luckyColor: string;
  overview: string;
  career: string;
  relationships: string;
  vitality: string;
  guidance: string;
}

export const RASHI_LIST: RashiForecast[] = [
  {
    id: 'mesha',
    sanskrit: 'Mesha',
    english: 'Aries',
    ruler: 'Mangal (Mars)',
    element: 'Agni (Fire)',
    luckyNumber: 9,
    luckyColor: 'Warm Vermilion',
    overview: 'A focused day for decisive initiative. Channel direct momentum into one concrete milestone rather than scattering attention.',
    career: 'Clear communication helps resolve stalled approvals; prioritize structured follow-ups.',
    relationships: 'Patience and active listening bring warmth to close conversations.',
    vitality: 'Morning movement supports mental clarity and steady stamina.',
    guidance: 'Pause briefly before reacting; measured courage yields lasting results.',
  },
  {
    id: 'vrishabha',
    sanskrit: 'Vrishabha',
    english: 'Taurus',
    ruler: 'Shukra (Venus)',
    element: 'Prithvi (Earth)',
    luckyNumber: 6,
    luckyColor: 'Ivory & Saffron',
    overview: 'Steady craftsmanship and financial discernment are favored. Aesthetic order in your workspace clarifies priorities.',
    career: 'Practical planning pays off in negotiations and long-term resource allocation.',
    relationships: 'Shared meals or quiet time restore ease and mutual trust.',
    vitality: 'Prioritize unhurried rest and balanced nourishment.',
    guidance: 'Honor gradual compounding rather than rushing natural timelines.',
  },
  {
    id: 'mithuna',
    sanskrit: 'Mithuna',
    english: 'Gemini',
    ruler: 'Budh (Mercury)',
    element: 'Vayu (Air)',
    luckyNumber: 5,
    luckyColor: 'Sage Green',
    overview: 'Intellectual curiosity peaks. Writing, teaching, and analytical synthesis flow smoothly when distractions are trimmed.',
    career: 'An insightful conversation or proposal opens a helpful professional collaboration.',
    relationships: 'Express intentions plainly to avoid mixed signals.',
    vitality: 'Give your eyes and mind short screen-free pauses throughout the day.',
    guidance: 'Depth over breadth turns scattered ideas into durable work.',
  },
  {
    id: 'karka',
    sanskrit: 'Karka',
    english: 'Cancer',
    ruler: 'Chandra (Moon)',
    element: 'Jala (Water)',
    luckyNumber: 2,
    luckyColor: 'Pearl White',
    overview: 'Intuitive clarity is heightened around domestic matters and creative reflection.',
    career: 'Trust quiet observation in meetings before committing to new obligations.',
    relationships: 'Nurturing gestures bridge unspoken distance with family members.',
    vitality: 'Evening hydration and calm breathing settle emotional restlessness.',
    guidance: 'Protect your inner steadiness with gentle, clear boundaries.',
  },
  {
    id: 'simha',
    sanskrit: 'Simha',
    english: 'Leo',
    ruler: 'Surya (Sun)',
    element: 'Agni (Fire)',
    luckyNumber: 1,
    luckyColor: 'Burnished Gold',
    overview: 'Solar vitality encourages creative leadership and generous mentorship.',
    career: 'Step forward to articulate vision on a team initiative; recognition follows integrity.',
    relationships: 'Warm appreciation strengthens loyalty with partners and friends.',
    vitality: 'Early sunlight and upright posture elevate energy naturally.',
    guidance: 'True authority leads through calm service and clarity.',
  },
  {
    id: 'kanya',
    sanskrit: 'Kanya',
    english: 'Virgo',
    ruler: 'Budh (Mercury)',
    element: 'Prithvi (Earth)',
    luckyNumber: 5,
    luckyColor: 'Warm Ochre',
    overview: 'Analytical precision brings order to complex schedules, ledgers, or study notes.',
    career: 'Refining details before launch prevents avoidable friction later this month.',
    relationships: 'Offer support gently without slipping into over-critique.',
    vitality: 'Consistent meal timings and tidy surroundings ease mental fatigue.',
    guidance: 'Progress thrives on discernment, not perfectionism.',
  },
  {
    id: 'tula',
    sanskrit: 'Tula',
    english: 'Libra',
    ruler: 'Shukra (Venus)',
    element: 'Vayu (Air)',
    luckyNumber: 6,
    luckyColor: 'Soft Rose',
    overview: 'Harmony in partnerships and balanced judgment define today’s planetary rhythm.',
    career: 'Diplomacy resolves a deadlock between competing viewpoints.',
    relationships: 'Mutual fairness deepens romantic and creative rapport.',
    vitality: 'Light stretching or an evening walk restores physical equilibrium.',
    guidance: 'Decide cleanly rather than postponing choices to please everyone.',
  },
  {
    id: 'vrishchika',
    sanskrit: 'Vrishchika',
    english: 'Scorpio',
    ruler: 'Mangal (Mars)',
    element: 'Jala (Water)',
    luckyNumber: 9,
    luckyColor: 'Deep Maroon',
    overview: 'Deep research and quiet transformation work silently in your favor today.',
    career: 'Behind-the-scenes strategy reveals an advantage others overlook.',
    relationships: 'Honest, unguarded dialogue clears lingering ambiguity.',
    vitality: 'Release tension through focused breathwork or quiet solitude.',
    guidance: 'Channel intensity into constructive renewal rather than suspicion.',
  },
  {
    id: 'dhanu',
    sanskrit: 'Dhanu',
    english: 'Sagittarius',
    ruler: 'Guru (Jupiter)',
    element: 'Agni (Fire)',
    luckyNumber: 3,
    luckyColor: 'Turmeric Gold',
    overview: 'Expansive perspective and philosophical study illuminate your next quarter.',
    career: 'Mentorship, publishing, or cross-disciplinary learning brings fresh momentum.',
    relationships: 'Shared aspirations spark uplifting conversations.',
    vitality: 'Outdoor walking refreshes optimism and mental focus.',
    guidance: 'Anchor broad vision in one practical daily commitment.',
  },
  {
    id: 'makara',
    sanskrit: 'Makara',
    english: 'Capricorn',
    ruler: 'Shani (Saturn)',
    element: 'Prithvi (Earth)',
    luckyNumber: 8,
    luckyColor: 'Deep Slate',
    overview: 'Disciplined structure and patient stewardship reward steady effort.',
    career: 'Long-term foundations strengthen; senior colleagues value your reliability.',
    relationships: 'Dependable presence speaks louder than grand promises.',
    vitality: 'Mind posture and joint mobility during long desk sessions.',
    guidance: 'Respect the slow ripening of lasting achievements.',
  },
  {
    id: 'kumbha',
    sanskrit: 'Kumbha',
    english: 'Aquarius',
    ruler: 'Shani (Saturn)',
    element: 'Vayu (Air)',
    luckyNumber: 8,
    luckyColor: 'Indigo',
    overview: 'Original systems thinking blends smoothly with community-minded goals.',
    career: 'Collaborative networks bring timely insight on an unconventional idea.',
    relationships: 'Respecting personal space keeps connections vibrant.',
    vitality: 'Unplug early in the evening to support deep rest.',
    guidance: 'Pair visionary ideals with grounded, empathetic execution.',
  },
  {
    id: 'meena',
    sanskrit: 'Meena',
    english: 'Pisces',
    ruler: 'Guru (Jupiter)',
    element: 'Jala (Water)',
    luckyNumber: 3,
    luckyColor: 'Warm Cream',
    overview: 'Contemplative wisdom and creative empathy guide subtle decisions today.',
    career: 'Artistic, advisory, and healing work flows with quiet grace.',
    relationships: 'Compassion dissolves minor misunderstandings effortlessly.',
    vitality: 'Quiet reflection near natural light restores inner calm.',
    guidance: 'Keep practical anchors visible while trusting intuition.',
  },
];

export interface CourseItem {
  slug: string;
  title: string;
  discipline: 'Ank Shastra' | 'Vedic Jyotish' | 'Vastu Shastra';
  level: string;
  duration: string;
  format: string;
  summary: string;
  outcomes: string[];
  modules: { title: string; details: string }[];
}

export const COURSES: CourseItem[] = [
  {
    slug: 'foundations-of-ank-shastra',
    title: 'Foundations of Indian Numerology (Ank Shastra)',
    discipline: 'Ank Shastra',
    level: 'Beginner to Intermediate',
    duration: '8 Weeks · Live & Recorded',
    format: 'Small Cohort Manuscript Study',
    summary:
      'Master the classical Navagraha number system (1–9), Mulank and Bhagyank synthesis, Lo Shu / Ank Yantra grid interpretation, and ethical predictive reading.',
    outcomes: [
      'Calculate and synthesize Mulank, Bhagyank, and Kua/Ank Yantra charts accurately.',
      'Interpret planetary strengths, repeating digits, and missing planes without fear-mongering.',
      'Understand Personal Year, Month, and Day timing cycles for decision clarity.',
    ],
    modules: [
      { title: 'Module 01 · The Nine Navagraha Archetypes', details: 'Planetary rulerships from Surya (1) to Mangal (9), elements, and core temperaments.' },
      { title: 'Module 02 · Mulank & Bhagyank Interaction', details: 'Compatibility tables, contrasting planetary pairs, and life-stage maturation.' },
      { title: 'Module 03 · Ank Yantra (3×3 Grid) Mapping', details: 'Mental, emotional, and practical planes; reading repeating digits and Raj Yogas.' },
      { title: 'Module 04 · Chaldean Name Vibration & Timing', details: 'Name spelling harmony, compound numbers, and Personal Year forecasting.' },
    ],
  },
  {
    slug: 'applied-vedic-jyotish',
    title: 'Applied Vedic Jyotish & Dasha Timing',
    discipline: 'Vedic Jyotish',
    level: 'Intermediate',
    duration: '10 Weeks · Guided Case Studies',
    format: 'Live Chart Practicum',
    summary:
      'A disciplined study of North Indian Janam Kundali structure, 12 Bhavas, Graha strengths, and Vimshottari Dasha timing for life transitions.',
    outcomes: [
      'Read North Indian diamond birth charts fluently across all 12 Bhavas.',
      'Evaluate Lagna Lord, planetary dignity, and house-lordship dynamics.',
      'Track Vimshottari Mahadasha and Antardasha timelines alongside Gochar transits.',
    ],
    modules: [
      { title: 'Module 01 · Architecture of the North Indian Kundali', details: 'Signs, houses, angular (Kendra) and trinal (Trikona) pillars.' },
      { title: 'Module 02 · Graha Nature & Functional Lordship', details: 'Distinguishing natural vs. functional benefics for every Ascendant.' },
      { title: 'Module 03 · Vimshottari Dasha & Transit Timing', details: 'Synthesizing natal promise with active Mahadasha–Antardasha windows.' },
      { title: 'Module 04 · Ethical Predictive Consultation', details: 'Framing insights with agency, clarity, and non-fatalistic guidance.' },
    ],
  },
  {
    slug: 'non-structural-vastu-shastra',
    title: 'Vastu Purusha Mandala for Modern Spaces',
    discipline: 'Vastu Shastra',
    level: 'Foundational & Practitioner',
    duration: '6 Weeks · Floor Plan Labs',
    format: 'Interactive Blueprint Workshops',
    summary:
      'Learn how to assess modern apartments, studios, and offices using directional grids, five-element balance, and practical non-structural adjustments.',
    outcomes: [
      'Orient floor plans accurately to true North and map the 9-zone Vastu Mandala.',
      'Optimize entrances, workspaces, kitchens, and resting zones without demolition.',
      'Integrate lighting, color tones, and spatial decluttering aligned with elemental flow.',
    ],
    modules: [
      { title: 'Module 01 · Pancha Mahabhuta & True North Mapping', details: 'Compass calibration and the five elements across cardinal and intercardinal zones.' },
      { title: 'Module 02 · The Vastu Purusha Mandala', details: 'Understanding Brahmasthan openness and directional weight distribution.' },
      { title: 'Module 03 · Urban Apartment Adaptations', details: 'Practical remedies for rented homes, compact studios, and home offices.' },
      { title: 'Module 04 · Commercial & Studio Alignment', details: 'Reception flow, founder desk orientation, and financial zone harmony.' },
    ],
  },
];

export const TESTIMONIALS = [
  {
    quote:
      '“The Ank Shastra reading gave me extraordinary clarity during a difficult career pivot. Instead of vague promises, every timing window and strength was explained with calm precision.”',
    author: 'Rohan Malhotra · Bengaluru · Numerology Consultation',
  },
  {
    quote:
      '“My Janam Kundali session felt grounded and deeply thoughtful. Understanding my current Dasha helped me plan a relocation and business launch without anxiety.”',
    author: 'Ananya Deshpande · Pune · Vedic Astrology Consultation',
  },
  {
    quote:
      '“We adjusted our apartment layout and study orientation following the Vastu review—no structural changes at all, yet the sense of calm and focus at home transformed.”',
    author: 'Siddharth & Kavita Nair · Mumbai · Vastu Consultation',
  },
];

export const FAQS = [
  {
    q: 'Is ANANTANK’s approach predictive or remedial?',
    a: 'Our consultations are primarily predictive and guidance-oriented—helping you understand planetary cycles, numerical strengths, and timing windows so you can make grounded decisions rather than relying on fear-driven rituals.',
  },
  {
    q: 'What details do I need for a Numerology vs. Astrology session?',
    a: 'Numerology requires your full date of birth and commonly used name. Vedic Astrology additionally benefits from your exact birth time and birthplace for Janam Kundali calculation.',
  },
  {
    q: 'How are consultation requests confirmed?',
    a: 'Submitting the online booking form records your consultation request with a reference code. Final appointment confirmation and video session links are shared directly via WhatsApp (+91 96434 06325) or email.',
  },
  {
    q: 'Can Vastu consultations work for rented apartments or compact offices?',
    a: 'Yes. We specialize in non-structural, practical Vastu adjustments using directional workspace orientation, lighting, color harmony, and elemental placement without demolition.',
  },
];
