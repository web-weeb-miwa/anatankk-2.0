export interface PlanetaryNumberInfo {
  number: number;
  planet: string;
  sanskritName: string;
  element: string;
  personality: string;
  strengths: string;
  challenges: string;
  guidance: string;
  consultation: string;
  compatibleWith: number[];
}

export const PLANETARY_MAP: Record<number, PlanetaryNumberInfo> = {
  1: {
    number: 1,
    planet: 'Surya (Sun)',
    sanskritName: 'Surya',
    element: 'Fire / Solar',
    personality: 'Independent initiative, natural leadership, clarity of purpose, and strong self-respect.',
    strengths: 'Decisive action, creative authority, radiant presence, and resilience.',
    challenges: 'Impatience with slower pace, tendency to shoulder everything alone.',
    guidance: 'Channel leadership through steady delegation and mindful listening.',
    consultation: 'Personal Numerology & Career Direction Reading',
    compatibleWith: [1, 2, 3, 5, 9],
  },
  2: {
    number: 2,
    planet: 'Chandra (Moon)',
    sanskritName: 'Chandra',
    element: 'Water / Lunar',
    personality: 'Intuitive sensitivity, diplomatic grace, emotional depth, and artistic perception.',
    strengths: 'Empathy, cooperative harmony, refined imagination, and tact.',
    challenges: 'Overthinking decisions, absorbing others’ emotional turbulence.',
    guidance: 'Anchor daily routines in calm reflection and clear personal boundaries.',
    consultation: 'Relationship Harmony & Emotional Clarity Consultation',
    compatibleWith: [1, 2, 3, 5],
  },
  3: {
    number: 3,
    planet: 'Guru (Jupiter)',
    sanskritName: 'Brihaspati',
    element: 'Ether / Expansion',
    personality: 'Wisdom-seeking intellect, expressive communication, optimism, and mentoring spirit.',
    strengths: 'Teaching ability, expansive vision, ethical judgment, and warmth.',
    challenges: 'Scattering energy across too many interests at once.',
    guidance: 'Commit to one structured creative or learning discipline at a time.',
    consultation: 'Life Path & Learning Guidance Session',
    compatibleWith: [1, 2, 3, 6, 9],
  },
  4: {
    number: 4,
    planet: 'Rahu',
    sanskritName: 'Rahu',
    element: 'Air / Structure',
    personality: 'Unconventional insight, methodical persistence, sharp observation, and structural thinking.',
    strengths: 'Original problem-solving, endurance, and building lasting systems.',
    challenges: 'Sudden shifts in plans, restlessness with rigid conventions.',
    guidance: 'Balance bold experimentation with grounded planning and patience.',
    consultation: 'Strategic Career & Business Numerology Review',
    compatibleWith: [1, 5, 6, 7],
  },
  5: {
    number: 5,
    planet: 'Budh (Mercury)',
    sanskritName: 'Budha',
    element: 'Earth / Intellect',
    personality: 'Agile intellect, persuasive speech, adaptability, and commercial acumen.',
    strengths: 'Quick synthesis, networking, versatility, and communicative charm.',
    challenges: 'Restlessness, difficulty staying with repetitive tasks.',
    guidance: 'Pair curiosity with consistent follow-through on core commitments.',
    consultation: 'Business & Communication Numerology Consultation',
    compatibleWith: [1, 2, 5, 6],
  },
  6: {
    number: 6,
    planet: 'Shukra (Venus)',
    sanskritName: 'Shukra',
    element: 'Water / Harmony',
    personality: 'Aesthetic sensibility, nurturing warmth, appreciation for harmony, and refined taste.',
    strengths: 'Relationship stewardship, creative elegance, and balanced hospitality.',
    challenges: 'Over-compromising to keep peace or perfectionism in domestic life.',
    guidance: 'Honor your own creative needs alongside caring for others.',
    consultation: 'Love, Marriage & Home Harmony Consultation',
    compatibleWith: [3, 4, 5, 6, 8],
  },
  7: {
    number: 7,
    planet: 'Ketu',
    sanskritName: 'Ketu',
    element: 'Spirit / Inquiry',
    personality: 'Contemplative depth, analytical inquiry, spiritual curiosity, and quiet discernment.',
    strengths: 'Research mastery, inner poise, and seeing beyond surface appearances.',
    challenges: 'Withdrawal or skepticism when clarity takes time to emerge.',
    guidance: 'Share your insights openly with trusted peers rather than isolating.',
    consultation: 'Deep Self-Understanding & Jyotish Synthesis',
    compatibleWith: [1, 4, 5, 6],
  },
  8: {
    number: 8,
    planet: 'Shani (Saturn)',
    sanskritName: 'Shani',
    element: 'Earth / Endurance',
    personality: 'Disciplined endurance, sense of responsibility, long-range ambition, and fairness.',
    strengths: 'Organizational mastery, steady wealth building, and quiet integrity.',
    challenges: 'Carrying heavy obligations or delaying personal rest.',
    guidance: 'Trust gradual, compounding progress and allow space for renewal.',
    consultation: 'Career Longevity & Enterprise Numerology Session',
    compatibleWith: [3, 5, 6],
  },
  9: {
    number: 9,
    planet: 'Mangal (Mars)',
    sanskritName: 'Mangala',
    element: 'Fire / Vitality',
    personality: 'Courageous drive, humanitarian warmth, protective energy, and decisive momentum.',
    strengths: 'Bold execution, generosity, and inspiring others through action.',
    challenges: 'Acting in haste before all facts settle.',
    guidance: 'Pause briefly before major commitments to align energy with purpose.',
    consultation: 'Complete Ank Shastra & Life Timing Consultation',
    compatibleWith: [1, 3, 5, 9],
  },
};

export function reduceToSingleDigit(num: number): number {
  let n = Math.abs(Math.trunc(num));
  while (n > 9) {
    n = String(n)
      .split('')
      .reduce((acc, d) => acc + parseInt(d, 10), 0);
  }
  return n || 1;
}

const CHALDEAN_MAP: Record<string, number> = {
  A: 1, I: 1, J: 1, Q: 1, Y: 1,
  B: 2, K: 2, R: 2,
  C: 3, G: 3, L: 3, S: 3,
  D: 4, M: 4, T: 4,
  E: 5, H: 5, N: 5, X: 5,
  U: 6, V: 6, W: 6,
  O: 7, Z: 7,
  F: 8, P: 8,
};

export interface NumerologyChartResult {
  mulank: number;
  bhagyank: number;
  personalYear: number;
  nameCompound: number | null;
  nameSingle: number | null;
  gridCounts: Record<number, number>;
}

export function calculateNumerologyChart(
  dateStr: string,
  nameStr = '',
  referenceYear = 2026
): NumerologyChartResult | null {
  const parts = dateStr.split('-');
  if (parts.length !== 3) return null;
  const [year, month, day] = parts;
  if (!year || !month || !day) return null;

  const mulank = reduceToSingleDigit(parseInt(day, 10));
  const allDigits = (day + month + year)
    .split('')
    .map((d) => parseInt(d, 10))
    .filter((d) => !Number.isNaN(d));

  if (!allDigits.length) return null;
  const bhagyank = reduceToSingleDigit(allDigits.reduce((a, b) => a + b, 0));

  const personalYearSum = (day + month + String(referenceYear))
    .split('')
    .reduce((a, d) => a + parseInt(d, 10), 0);
  const personalYear = reduceToSingleDigit(personalYearSum);

  // Chaldean Name Numerology
  const cleanLetters = nameStr
    .toUpperCase()
    .replace(/[^A-Z]/g, '')
    .split('');
  let nameCompound: number | null = null;
  let nameSingle: number | null = null;
  if (cleanLetters.length > 0) {
    nameCompound = cleanLetters.reduce((sum, ch) => sum + (CHALDEAN_MAP[ch] || 0), 0);
    nameSingle = reduceToSingleDigit(nameCompound);
  }

  // Lo Shu / Ank Yantra 3x3 Grid counts (digits 1-9 from DOB + Mulank + Bhagyank)
  const gridCounts: Record<number, number> = {
    1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 8: 0, 9: 0,
  };
  allDigits.forEach((d) => {
    if (d >= 1 && d <= 9) {
      gridCounts[d] += 1;
    }
  });
  // Include Mulank (if day > 9 and not 10/20/30 single digit already same) & Bhagyank
  if (parseInt(day, 10) > 9 && parseInt(day, 10) % 10 !== 0) {
    gridCounts[mulank] += 1;
  }
  gridCounts[bhagyank] += 1;

  return {
    mulank,
    bhagyank,
    personalYear,
    nameCompound,
    nameSingle,
    gridCounts,
  };
}
