export interface CrimeInput {
  hour: number;
  month: number;
  dayOfWeek: number;
  district: number;
  locationDescription: string;
  domestic: boolean;
  beat: number;
  ward: number;
  latitude: number;
  longitude: number;
}

export interface PredictionResult {
  predictedCategory: string;
  confidence: number;
  topPredictions: { category: string; probability: number }[];
  timestamp: string;
}

export const CRIME_TYPES = [
  "ARSON", "ASSAULT", "BATTERY", "BURGLARY",
  "CONCEALED CARRY LICENSE VIOLATION", "CRIM SEXUAL ASSAULT",
  "CRIMINAL DAMAGE", "CRIMINAL SEXUAL ASSAULT", "CRIMINAL TRESPASS",
  "DECEPTIVE PRACTICE", "GAMBLING", "HOMICIDE", "HUMAN TRAFFICKING",
  "INTERFERENCE WITH PUBLIC OFFICER", "INTIMIDATION", "KIDNAPPING",
  "LIQUOR LAW VIOLATION", "MOTOR VEHICLE THEFT", "NARCOTICS",
  "OBSCENITY", "OFFENSE INVOLVING CHILDREN", "OTHER OFFENSE",
  "PROSTITUTION", "PUBLIC PEACE VIOLATION", "ROBBERY",
  "SEX OFFENSE", "STALKING", "THEFT", "WEAPONS VIOLATION",
];

// Base weights from the dataset distribution
export const BASE_WEIGHTS: Record<string, number> = {
  "THEFT": 0.22, "BATTERY": 0.16, "CRIMINAL DAMAGE": 0.11,
  "MOTOR VEHICLE THEFT": 0.10, "ASSAULT": 0.08, "ROBBERY": 0.05,
  "DECEPTIVE PRACTICE": 0.04, "OTHER OFFENSE": 0.04,
  "BURGLARY": 0.04, "CRIMINAL TRESPASS": 0.03,
  "OFFENSE INVOLVING CHILDREN": 0.003, "NARCOTICS": 0.02,
  "WEAPONS VIOLATION": 0.01, "ARSON": 0.02,
  "PUBLIC PEACE VIOLATION": 0.003, "SEX OFFENSE": 0.005,
  "STALKING": 0.002, "PROSTITUTION": 0.004,
  "KIDNAPPING": 0.0004, "HOMICIDE": 0.0003,
  "LIQUOR LAW VIOLATION": 0.002, "INTIMIDATION": 0.0005,
  "INTERFERENCE WITH PUBLIC OFFICER": 0.001,
  "GAMBLING": 0.0001, "CONCEALED CARRY LICENSE VIOLATION": 0.001,
  "CRIM SEXUAL ASSAULT": 0.0002, "CRIMINAL SEXUAL ASSAULT": 0.0002,
  "HUMAN TRAFFICKING": 0.00006, "OBSCENITY": 0.0001,
};

// Location-based modifiers
const LOCATION_MODIFIERS: Record<string, Record<string, number>> = {
  "STREET": { "ROBBERY": 2.5, "ASSAULT": 1.8, "BATTERY": 1.5, "MOTOR VEHICLE THEFT": 1.6 },
  "APARTMENT": { "BATTERY": 2.0, "ASSAULT": 1.5, "CRIMINAL DAMAGE": 1.3 },
  "RESIDENCE": { "BATTERY": 1.8, "BURGLARY": 2.0, "CRIMINAL TRESPASS": 1.5 },
  "SIDEWALK": { "ROBBERY": 2.0, "THEFT": 1.5, "ASSAULT": 1.5 },
  "PARKING LOT / GARAGE (NON RESIDENTIAL)": { "MOTOR VEHICLE THEFT": 3.0, "THEFT": 1.8 },
  "SMALL RETAIL STORE": { "THEFT": 3.0, "DECEPTIVE PRACTICE": 1.5 },
  "RESTAURANT": { "BATTERY": 1.5, "THEFT": 1.3 },
  "GAS STATION": { "ROBBERY": 2.0, "MOTOR VEHICLE THEFT": 1.5 },
  "CTA BUS": { "BATTERY": 2.0, "THEFT": 1.8 },
  "BANK": { "DECEPTIVE PRACTICE": 3.0, "ROBBERY": 2.5 },
  "SCHOOL, PUBLIC, BUILDING": { "BATTERY": 1.8, "ASSAULT": 1.5 },
  "ALLEY": { "ROBBERY": 2.0, "NARCOTICS": 2.5, "WEAPONS VIOLATION": 2.0 },
};

// Time-based modifiers
function getTimeModifiers(hour: number): Record<string, number> {
  if (hour >= 0 && hour < 6) {
    return { "ROBBERY": 1.8, "BURGLARY": 2.0, "MOTOR VEHICLE THEFT": 1.5, "NARCOTICS": 1.8 };
  } else if (hour >= 6 && hour < 12) {
    return { "THEFT": 1.3, "DECEPTIVE PRACTICE": 1.5, "BURGLARY": 1.3 };
  } else if (hour >= 12 && hour < 18) {
    return { "THEFT": 1.5, "CRIMINAL DAMAGE": 1.3, "BATTERY": 1.2 };
  } else {
    return { "ROBBERY": 1.5, "ASSAULT": 1.5, "BATTERY": 1.3, "WEAPONS VIOLATION": 1.5 };
  }
}

function seededRandom(seed: number): number {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

export async function predictCrime(input: CrimeInput): Promise<PredictionResult> {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 800 + Math.random() * 700));

  // Calculate weighted scores
  const scores: Record<string, number> = {};
  const timeModifiers = getTimeModifiers(input.hour);
  const locationModifiers = LOCATION_MODIFIERS[input.locationDescription] || {};

  const seed = input.hour * 1000 + input.district * 100 + input.month * 10 + input.ward;

  for (const crime of CRIME_TYPES) {
    let score = BASE_WEIGHTS[crime] || 0.001;
    score *= (timeModifiers[crime] || 1.0);
    score *= (locationModifiers[crime] || 1.0);
    if (input.domestic && (crime === "BATTERY" || crime === "ASSAULT")) score *= 2.5;
    // Add slight randomness based on inputs
    score *= (0.85 + seededRandom(seed + crime.length) * 0.3);
    scores[crime] = score;
  }

  // Normalize to probabilities
  const total = Object.values(scores).reduce((a, b) => a + b, 0);
  const probabilities = CRIME_TYPES.map((c) => ({
    category: c,
    probability: scores[c] / total,
  })).sort((a, b) => b.probability - a.probability);

  const top = probabilities[0];

  return {
    predictedCategory: top.category,
    confidence: Math.min(top.probability * 100 * (2.5 + seededRandom(seed) * 1.5), 97),
    topPredictions: probabilities.slice(0, 5),
    timestamp: new Date().toISOString(),
  };
}

export const ALL_DISTRICTS = [1,2,3,4,5,6,7,8,9,10,11,12,14,15,16,17,18,19,20,22,24,25,31];

export const ALL_LOCATIONS = [
  "STREET","APARTMENT","RESIDENCE","SIDEWALK",
  "PARKING LOT / GARAGE (NON RESIDENTIAL)","OTHER","ALLEY",
  "RESIDENCE-GARAGE","SCHOOL, PUBLIC, BUILDING","SMALL RETAIL STORE",
  "RESTAURANT","GAS STATION","CTA BUS","VEHICLE NON-COMMERCIAL",
  "GROCERY FOOD STORE","CONVENIENCE STORE","BANK",
  "PARK PROPERTY","HOTEL / MOTEL","CTA PLATFORM",
  "DRUG STORE","TAVERN / LIQUOR STORE","DEPARTMENT STORE",
  "RESIDENCE PORCH / HALLWAY","YARD","DRIVEWAY - RESIDENTIAL",
];

export const DAYS_OF_WEEK = [
  "Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday",
];
