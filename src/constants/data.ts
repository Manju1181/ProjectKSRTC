export const CITY_DISTANCES: Record<
  string,
  { km: number; time: string; avgSpeedKmh: number }
> = {
  // ⭐ Belagavi se 5 routes
  "Belagavi-Hubli": { km: 95, time: "2.5 hrs", avgSpeedKmh: 40 },
  "Belagavi-Dharwad": { km: 80, time: "2 hrs", avgSpeedKmh: 40 },
  "Belagavi-Davanagere": { km: 185, time: "4 hrs", avgSpeedKmh: 46 },
  "Belagavi-Shivamogga": { km: 280, time: "6 hrs", avgSpeedKmh: 47 },
  "Belagavi-Bengaluru": { km: 500, time: "10 hrs", avgSpeedKmh: 50 },
  // ⭐ 5 Dusre cities routes
  "Hubli-Bengaluru": { km: 410, time: "8 hrs", avgSpeedKmh: 51 },
  "Hubli-Davanagere": { km: 100, time: "2 hrs", avgSpeedKmh: 50 },
  "Mysuru-Bengaluru": { km: 150, time: "3 hrs", avgSpeedKmh: 50 },
  "Mysuru-Hunsur": { km: 45, time: "1 hr", avgSpeedKmh: 45 },
  "Hassan-Sakleshpur": { km: 50, time: "1.5 hrs", avgSpeedKmh: 33 },
  // Extra routes
  "Belagavi-Mysuru": { km: 450, time: "9 hrs", avgSpeedKmh: 50 },
  "Belagavi-Mangaluru": { km: 380, time: "8 hrs", avgSpeedKmh: 48 },
  "Belagavi-Hassan": { km: 370, time: "8 hrs", avgSpeedKmh: 46 },
  "Belagavi-Tumkur": { km: 430, time: "9 hrs", avgSpeedKmh: 48 },
  "Belagavi-Vijayapura": { km: 200, time: "4.5 hrs", avgSpeedKmh: 44 },
  "Belagavi-Bagalkot": { km: 120, time: "2.5 hrs", avgSpeedKmh: 48 },
  "Belagavi-Gadag": { km: 110, time: "2.5 hrs", avgSpeedKmh: 44 },
  "Hubli-Dharwad": { km: 20, time: "30 min", avgSpeedKmh: 40 },
  "Mandya-Mysuru": { km: 45, time: "1 hr", avgSpeedKmh: 45 },
  "Mandya-Bengaluru": { km: 100, time: "2 hrs", avgSpeedKmh: 50 },
  "Hassan-Bengaluru": { km: 185, time: "4 hrs", avgSpeedKmh: 46 },
};

export const getDistance = (from: string, to: string) => {
  const key1 = `${from}-${to}`;
  const key2 = `${to}-${from}`;
  return CITY_DISTANCES[key1] || CITY_DISTANCES[key2] || null;
};

export const predictArrival = (
  from: string,
  to: string,
  departureTime: string,
  ampm: "AM" | "PM" = "AM",
): string => {
  const dist = getDistance(from, to);
  if (!dist || !departureTime) return "N/A";
  try {
    let [h, m] = departureTime.split(":").map(Number);
    // ⭐ AM/PM convert to 24hrs for calculation
    if (ampm === "PM" && h !== 12) h += 12;
    if (ampm === "AM" && h === 12) h = 0;
    const depDate = new Date();
    depDate.setHours(h, m, 0);
    const travelMinutes = Math.round((dist.km / dist.avgSpeedKmh) * 60);
    const arrDate = new Date(depDate.getTime() + travelMinutes * 60000);
    let hours = arrDate.getHours();
    const mins = arrDate.getMinutes().toString().padStart(2, "0");
    const arrAmpm = hours >= 12 ? "PM" : "AM";
    hours = hours % 12;
    if (hours === 0) hours = 12;
    return `${hours}:${mins} ${arrAmpm}`;
  } catch {
    return "N/A";
  }
};

export const CITY_COORDS: Record<
  string,
  { latitude: number; longitude: number }
> = {
  Belagavi: { latitude: 15.8497, longitude: 74.4977 },
  Hubli: { latitude: 15.3647, longitude: 75.124 },
  Dharwad: { latitude: 15.4589, longitude: 75.0078 },
  Mysuru: { latitude: 12.2958, longitude: 76.6394 },
  Bengaluru: { latitude: 12.9716, longitude: 77.5946 },
  Mangaluru: { latitude: 12.9141, longitude: 74.856 },
  Davanagere: { latitude: 14.4644, longitude: 75.9218 },
  Shivamogga: { latitude: 13.9299, longitude: 75.5681 },
  Hassan: { latitude: 13.0033, longitude: 76.1004 },
  Mandya: { latitude: 12.5218, longitude: 76.8951 },
  Vijayapura: { latitude: 16.8302, longitude: 75.71 },
  Bagalkot: { latitude: 16.1691, longitude: 75.6615 },
  Gadag: { latitude: 15.4166, longitude: 75.6241 },
  Haveri: { latitude: 14.7957, longitude: 75.3996 },
  Raichur: { latitude: 16.212, longitude: 77.3439 },
  Kalaburagi: { latitude: 17.3297, longitude: 76.8343 },
  Hunsur: { latitude: 12.3008, longitude: 76.2906 },
  Sakleshpur: { latitude: 12.9463, longitude: 75.7866 },
  Tumkur: { latitude: 13.3379, longitude: 77.1173 },
  Bidar: { latitude: 17.9104, longitude: 77.5199 },
  // Belagavi → Hubli stops
  Bagewadi: { latitude: 15.78, longitude: 74.62 },
  Mutnal: { latitude: 15.72, longitude: 74.75 },
  "M.K.Hubli": { latitude: 15.65, longitude: 74.88 },
  Itagicross: { latitude: 15.58, longitude: 74.95 },
  Kittur: { latitude: 15.52, longitude: 74.98 },
  Tegur: { latitude: 15.49, longitude: 75.02 },
  // Belagavi → Davanagere stops
  Ranebennur: { latitude: 14.62, longitude: 75.64 },
  Byadgi: { latitude: 14.67, longitude: 75.49 },
  Savanur: { latitude: 14.97, longitude: 75.34 },
  Hirekerur: { latitude: 14.45, longitude: 75.39 },
  // Belagavi → Shivamogga stops
  Hangal: { latitude: 14.77, longitude: 75.12 },
  Shiggaon: { latitude: 14.99, longitude: 75.22 },
  // Belagavi → Bengaluru stops
  Chitradurga: { latitude: 14.2295, longitude: 76.398 },
  Sira: { latitude: 13.74, longitude: 76.9 },
  // Mysuru → Bengaluru stops
  Channapatna: { latitude: 12.65, longitude: 77.21 },
  Maddur: { latitude: 12.58, longitude: 77.04 },
  Pandavapura: { latitude: 12.49, longitude: 76.69 },
  Ramanagara: { latitude: 12.72, longitude: 77.28 },
  // Hassan → Sakleshpur stops
  Holenarasipura: { latitude: 12.78, longitude: 75.95 },
  Alur: { latitude: 12.96, longitude: 75.87 },
  // Hubli → Bengaluru stops
  Nelmangala: { latitude: 13.1, longitude: 77.39 },
};

// ⭐ Real stops for each route
export const ROUTE_STOPS: Record<string, string[]> = {
  // ── Belagavi se 5 routes ──────────────────────────────
  "Belagavi-Hubli": [
    "Bagewadi",
    "Mutnal",
    "M.K.Hubli",
    "Itagicross",
    "Kittur",
    "Tegur",
    "Dharwad",
    "Hubli",
  ],
  "Belagavi-Dharwad": ["Bagewadi", "Kittur", "Tegur", "Dharwad"],
  "Belagavi-Davanagere": [
    "Bagewadi",
    "Kittur",
    "Tegur",
    "Dharwad",
    "Hubli",
    "Ranebennur",
    "Byadgi",
    "Savanur",
    "Hirekerur",
    "Davanagere",
  ],
  "Belagavi-Shivamogga": [
    "Bagewadi",
    "Kittur",
    "Dharwad",
    "Hubli",
    "Shiggaon",
    "Hangal",
    "Haveri",
    "Ranebennur",
    "Shivamogga",
  ],
  "Belagavi-Bengaluru": [
    "Kittur",
    "Dharwad",
    "Hubli",
    "Ranebennur",
    "Haveri",
    "Davanagere",
    "Chitradurga",
    "Sira",
    "Tumkur",
    "Bengaluru",
  ],
  // ── 5 Dusre cities routes ─────────────────────────────
  "Hubli-Bengaluru": [
    "Dharwad",
    "Ranebennur",
    "Haveri",
    "Byadgi",
    "Savanur",
    "Davanagere",
    "Chitradurga",
    "Sira",
    "Tumkur",
    "Bengaluru",
  ],
  "Hubli-Davanagere": ["Dharwad", "Ranebennur", "Savanur", "Davanagere"],
  "Mysuru-Bengaluru": [
    "Pandavapura",
    "Mandya",
    "Maddur",
    "Channapatna",
    "Ramanagara",
    "Bengaluru",
  ],
  "Mysuru-Hunsur": ["Narasipur", "Hunsur"],
  "Hassan-Sakleshpur": ["Holenarasipura", "Alur", "Sakleshpur"],
  // ── Extra routes ──────────────────────────────────────
  "Belagavi-Mysuru": [
    "Kittur",
    "Dharwad",
    "Hubli",
    "Davanagere",
    "Chitradurga",
    "Tumkur",
    "Bengaluru",
    "Ramanagara",
    "Mysuru",
  ],
  "Belagavi-Mangaluru": [
    "Dharwad",
    "Hubli",
    "Shiggaon",
    "Haveri",
    "Shivamogga",
    "Hassan",
    "Sakleshpur",
    "Mangaluru",
  ],
  "Belagavi-Hassan": [
    "Dharwad",
    "Hubli",
    "Haveri",
    "Shivamogga",
    "Channapatna",
    "Hassan",
  ],
  "Belagavi-Tumkur": [
    "Dharwad",
    "Hubli",
    "Davanagere",
    "Chitradurga",
    "Sira",
    "Tumkur",
  ],
  "Mandya-Mysuru": ["Pandavapura", "Srirangapatna", "Mysuru"],
  "Mandya-Bengaluru": ["Maddur", "Channapatna", "Ramanagara", "Bengaluru"],
};

export const getRouteStops = (from: string, to: string): string[] => {
  const key1 = `${from}-${to}`;
  const key2 = `${to}-${from}`;
  if (ROUTE_STOPS[key1]) return ROUTE_STOPS[key1];
  if (ROUTE_STOPS[key2]) return [...ROUTE_STOPS[key2]].reverse();
  return [to];
};

// ⭐ Real road waypoints for curved map line
export const ROUTE_WAYPOINTS: Record<
  string,
  { latitude: number; longitude: number }[]
> = {
  // ── Belagavi se 5 routes ──────────────────────────────
  "Belagavi-Hubli": [
    { latitude: 15.8497, longitude: 74.4977 },
    { latitude: 15.82, longitude: 74.54 },
    { latitude: 15.78, longitude: 74.62 },
    { latitude: 15.72, longitude: 74.75 },
    { latitude: 15.65, longitude: 74.88 },
    { latitude: 15.58, longitude: 74.95 },
    { latitude: 15.52, longitude: 74.98 },
    { latitude: 15.49, longitude: 75.02 },
    { latitude: 15.4589, longitude: 75.0078 },
    { latitude: 15.4, longitude: 75.05 },
    { latitude: 15.3647, longitude: 75.124 },
  ],
  "Belagavi-Dharwad": [
    { latitude: 15.8497, longitude: 74.4977 },
    { latitude: 15.82, longitude: 74.54 },
    { latitude: 15.78, longitude: 74.62 },
    { latitude: 15.65, longitude: 74.88 },
    { latitude: 15.52, longitude: 74.98 },
    { latitude: 15.49, longitude: 75.02 },
    { latitude: 15.4589, longitude: 75.0078 },
  ],
  "Belagavi-Davanagere": [
    { latitude: 15.8497, longitude: 74.4977 },
    { latitude: 15.78, longitude: 74.62 },
    { latitude: 15.52, longitude: 74.98 },
    { latitude: 15.4589, longitude: 75.0078 },
    { latitude: 15.3647, longitude: 75.124 },
    { latitude: 15.0, longitude: 75.25 },
    { latitude: 14.97, longitude: 75.34 },
    { latitude: 14.7957, longitude: 75.3996 },
    { latitude: 14.67, longitude: 75.49 },
    { latitude: 14.62, longitude: 75.64 },
    { latitude: 14.55, longitude: 75.75 },
    { latitude: 14.4644, longitude: 75.9218 },
  ],
  "Belagavi-Shivamogga": [
    { latitude: 15.8497, longitude: 74.4977 },
    { latitude: 15.78, longitude: 74.62 },
    { latitude: 15.4589, longitude: 75.0078 },
    { latitude: 15.3647, longitude: 75.124 },
    { latitude: 14.99, longitude: 75.22 },
    { latitude: 14.77, longitude: 75.12 },
    { latitude: 14.7957, longitude: 75.3996 },
    { latitude: 14.62, longitude: 75.64 },
    { latitude: 14.2, longitude: 75.5 },
    { latitude: 13.9299, longitude: 75.5681 },
  ],
  "Belagavi-Bengaluru": [
    { latitude: 15.8497, longitude: 74.4977 },
    { latitude: 15.52, longitude: 74.98 },
    { latitude: 15.4589, longitude: 75.0078 },
    { latitude: 15.3647, longitude: 75.124 },
    { latitude: 14.7957, longitude: 75.3996 },
    { latitude: 14.62, longitude: 75.64 },
    { latitude: 14.4644, longitude: 75.9218 },
    { latitude: 14.2295, longitude: 76.398 },
    { latitude: 13.74, longitude: 76.9 },
    { latitude: 13.3379, longitude: 77.1173 },
    { latitude: 13.1, longitude: 77.39 },
    { latitude: 12.9716, longitude: 77.5946 },
  ],
  // ── 5 Dusre cities routes ─────────────────────────────
  "Hubli-Bengaluru": [
    { latitude: 15.3647, longitude: 75.124 },
    { latitude: 15.4589, longitude: 75.0078 },
    { latitude: 14.97, longitude: 75.34 },
    { latitude: 14.7957, longitude: 75.3996 },
    { latitude: 14.62, longitude: 75.64 },
    { latitude: 14.4644, longitude: 75.9218 },
    { latitude: 14.2295, longitude: 76.398 },
    { latitude: 13.74, longitude: 76.9 },
    { latitude: 13.3379, longitude: 77.1173 },
    { latitude: 12.9716, longitude: 77.5946 },
  ],
  "Hubli-Davanagere": [
    { latitude: 15.3647, longitude: 75.124 },
    { latitude: 15.4589, longitude: 75.0078 },
    { latitude: 14.97, longitude: 75.34 },
    { latitude: 14.7957, longitude: 75.3996 },
    { latitude: 14.62, longitude: 75.64 },
    { latitude: 14.4644, longitude: 75.9218 },
  ],
  "Mysuru-Bengaluru": [
    { latitude: 12.2958, longitude: 76.6394 },
    { latitude: 12.38, longitude: 76.72 },
    { latitude: 12.49, longitude: 76.69 },
    { latitude: 12.5218, longitude: 76.8951 },
    { latitude: 12.58, longitude: 77.04 },
    { latitude: 12.65, longitude: 77.21 },
    { latitude: 12.72, longitude: 77.28 },
    { latitude: 12.9716, longitude: 77.5946 },
  ],
  "Mysuru-Hunsur": [
    { latitude: 12.2958, longitude: 76.6394 },
    { latitude: 12.29, longitude: 76.5 },
    { latitude: 12.3008, longitude: 76.2906 },
  ],
  "Hassan-Sakleshpur": [
    { latitude: 13.0033, longitude: 76.1004 },
    { latitude: 12.98, longitude: 75.95 },
    { latitude: 12.96, longitude: 75.87 },
    { latitude: 12.9463, longitude: 75.7866 },
  ],
  // ── Extra ─────────────────────────────────────────────
  "Belagavi-Mysuru": [
    { latitude: 15.8497, longitude: 74.4977 },
    { latitude: 15.52, longitude: 74.98 },
    { latitude: 15.3647, longitude: 75.124 },
    { latitude: 14.4644, longitude: 75.9218 },
    { latitude: 14.2295, longitude: 76.398 },
    { latitude: 13.3379, longitude: 77.1173 },
    { latitude: 12.9716, longitude: 77.5946 },
    { latitude: 12.72, longitude: 77.28 },
    { latitude: 12.2958, longitude: 76.6394 },
  ],
  "Belagavi-Mangaluru": [
    { latitude: 15.8497, longitude: 74.4977 },
    { latitude: 15.4589, longitude: 75.0078 },
    { latitude: 15.3647, longitude: 75.124 },
    { latitude: 14.7957, longitude: 75.3996 },
    { latitude: 13.9299, longitude: 75.5681 },
    { latitude: 13.3, longitude: 75.7 },
    { latitude: 13.0033, longitude: 76.1004 },
    { latitude: 12.9463, longitude: 75.7866 },
    { latitude: 12.9141, longitude: 74.856 },
  ],
  "Belagavi-Hassan": [
    { latitude: 15.8497, longitude: 74.4977 },
    { latitude: 15.4589, longitude: 75.0078 },
    { latitude: 15.3647, longitude: 75.124 },
    { latitude: 14.7957, longitude: 75.3996 },
    { latitude: 13.9299, longitude: 75.5681 },
    { latitude: 13.0033, longitude: 76.1004 },
  ],
  "Belagavi-Tumkur": [
    { latitude: 15.8497, longitude: 74.4977 },
    { latitude: 15.4589, longitude: 75.0078 },
    { latitude: 15.3647, longitude: 75.124 },
    { latitude: 14.4644, longitude: 75.9218 },
    { latitude: 14.2295, longitude: 76.398 },
    { latitude: 13.74, longitude: 76.9 },
    { latitude: 13.3379, longitude: 77.1173 },
  ],
  "Mandya-Mysuru": [
    { latitude: 12.5218, longitude: 76.8951 },
    { latitude: 12.49, longitude: 76.69 },
    { latitude: 12.43, longitude: 76.7 },
    { latitude: 12.2958, longitude: 76.6394 },
  ],
  "Mandya-Bengaluru": [
    { latitude: 12.5218, longitude: 76.8951 },
    { latitude: 12.58, longitude: 77.04 },
    { latitude: 12.65, longitude: 77.21 },
    { latitude: 12.72, longitude: 77.28 },
    { latitude: 12.9716, longitude: 77.5946 },
  ],
};

export const getRouteWaypoints = (from: string, to: string) => {
  const key1 = `${from}-${to}`;
  const key2 = `${to}-${from}`;
  if (ROUTE_WAYPOINTS[key1]) return ROUTE_WAYPOINTS[key1];
  if (ROUTE_WAYPOINTS[key2]) return [...ROUTE_WAYPOINTS[key2]].reverse();
  const f = CITY_COORDS[from];
  const t = CITY_COORDS[to];
  if (f && t) return [f, t];
  return [];
};

export const busRoutes = [
  {
    id: 1,
    name: "KA-01 Route 21A",
    from: "Mysuru",
    to: "Hunsur",
    eta: "8 min",
    status: "On Time",
    coordinate: { latitude: 12.2958, longitude: 76.6394 },
  },
  {
    id: 2,
    name: "KA-01 Route 14B",
    from: "Hassan",
    to: "Sakleshpur",
    eta: "22 min",
    status: "Delayed",
    coordinate: { latitude: 13.0033, longitude: 76.1004 },
  },
  {
    id: 3,
    name: "KA-01 Route 7C",
    from: "Mandya",
    to: "Mysuru",
    eta: "5 min",
    status: "On Time",
    coordinate: { latitude: 12.5218, longitude: 76.8951 },
  },
];

export const nearbyStops = [
  {
    id: 1,
    name: "Karigowdanahalli Bus Stop",
    distance: "0.3 km",
    buses: ["21A", "14B"],
    nextBus: "6 min",
    coordinate: { latitude: 12.3052, longitude: 76.655 },
  },
  {
    id: 2,
    name: "Devalapura Junction",
    distance: "0.8 km",
    buses: ["7C", "21A"],
    nextBus: "12 min",
    coordinate: { latitude: 12.31, longitude: 76.66 },
  },
];
