import { BASE_WEIGHTS, CRIME_TYPES } from "./predictionService";

// Generate synthetic dataset statistics
export interface CrimeStats {
  totalIncidents: number;
  arrestRate: number;
  domesticRate: number;
  avgPerDay: number;
  crimeDistribution: { name: string; value: number; fill: string }[];
  hourlyCrime: { hour: string; count: number }[];
  monthlyCrime: { month: string; count: number }[];
  topLocations: { location: string; count: number }[];
  districtCrime: { district: string; count: number }[];
  yearlyTrend: { year: string; count: number }[];
}

const CHART_COLORS = [
  "hsl(217, 91%, 60%)",  // primary blue
  "hsl(347, 77%, 50%)",  // crimson accent
  "hsl(24, 95%, 53%)",   // orange
  "hsl(168, 76%, 36%)",  // teal
  "hsl(262, 83%, 58%)",  // purple
  "hsl(199, 89%, 48%)",  // sky
  "hsl(43, 96%, 56%)",   // amber
  "hsl(142, 71%, 45%)",  // green
  "hsl(291, 64%, 42%)",  // violet
  "hsl(350, 89%, 60%)",  // rose
];

export function generateStats(): CrimeStats {
  const totalIncidents = 45500;

  // Crime distribution from base weights
  const sortedWeights = Object.entries(BASE_WEIGHTS)
    .sort(([, a], [, b]) => (b as number) - (a as number))
    .slice(0, 10);
  const crimeDistribution = sortedWeights.map(([name, weight], i) => ({
    name: name.length > 18 ? name.slice(0, 16) + "…" : name,
    value: Math.round((weight as number) * totalIncidents),
    fill: CHART_COLORS[i % CHART_COLORS.length],
  }));

  // Hourly distribution (peaks around midnight, noon, evening)
  const hourlyWeights = [
    5, 4, 4, 3, 2, 2, 3, 4, 4, 5, 5, 4,
    4, 4, 5, 5, 5, 5, 5, 5, 5, 4, 4, 4,
  ];
  const hourTotal = hourlyWeights.reduce((a, b) => a + b, 0);
  const hourlyCrime = hourlyWeights.map((w, i) => ({
    hour: `${String(i).padStart(2, "0")}:00`,
    count: Math.round((w / hourTotal) * totalIncidents),
  }));

  // Monthly distribution
  const monthWeights = [7, 6, 7, 8, 9, 10, 10, 10, 9, 8, 8, 8];
  const monthTotal = monthWeights.reduce((a, b) => a + b, 0);
  const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const monthlyCrime = monthWeights.map((w, i) => ({
    month: monthNames[i],
    count: Math.round((w / monthTotal) * totalIncidents),
  }));

  // Top locations
  const topLocations = [
    { location: "STREET", count: 11375 },
    { location: "APARTMENT", count: 6825 },
    { location: "RESIDENCE", count: 5460 },
    { location: "SIDEWALK", count: 4095 },
    { location: "PARKING LOT", count: 2730 },
    { location: "OTHER", count: 2275 },
    { location: "ALLEY", count: 1820 },
    { location: "RETAIL STORE", count: 1365 },
  ];

  // District crime counts
  const districtCrime = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((d) => ({
    district: `D${d}`,
    count: Math.round(1500 + Math.sin(d * 1.5) * 800 + Math.random() * 200),
  }));

  // Yearly trend
  const yearlyTrend = [
    { year: "2017", count: 5800 },
    { year: "2018", count: 6200 },
    { year: "2019", count: 6500 },
    { year: "2020", count: 5100 },
    { year: "2021", count: 6800 },
    { year: "2022", count: 7200 },
    { year: "2023", count: 7900 },
  ];

  return {
    totalIncidents,
    arrestRate: 21.5,
    domesticRate: 17.8,
    avgPerDay: Math.round(totalIncidents / (365 * 7)),
    crimeDistribution,
    hourlyCrime,
    monthlyCrime,
    topLocations,
    districtCrime,
    yearlyTrend,
  };
}


