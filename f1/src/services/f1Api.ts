const BASE_URL = "https://api.jolpi.ca/ergast/f1";

export interface RaceInfo {
  season: string;
  round: string;
  raceName: string;
  date: string;
  time: string;
  circuitName: string;
  location: string;
  country: string;
}

export interface RaceResult {
  position: string;
  driver: string;
  driverNumber: string;
  nationality: string;
  constructor: string;
  grid: string;
  status: string;
  points: string;
  time: string;
  fastestLap: string;
  fastestLapTime: string;
}

export const fetchRaces = async (year: number = 2024): Promise<RaceInfo[]> => {
  const response = await fetch(`${BASE_URL}/${year}.json`);
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  const data = await response.json();
  const races = data.MRData.RaceTable.Races;
  return races.map((race: any) => ({
    season: race.season,
    round: race.round,
    raceName: race.raceName,
    date: race.date,
    time: race.time || "",
    circuitName: race.Circuit.circuitName,
    location: race.Circuit.Location.locality,
    country: race.Circuit.Location.country,
  }));
};

export const fetchRaceResults = async (
  season: string,
  round: string
): Promise<RaceResult[]> => {
  const response = await fetch(`${BASE_URL}/${season}/${round}/results.json`);
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  const data = await response.json();
  const results = data.MRData.RaceTable.Races[0]?.Results || [];
  return results.map((result: any) => ({
    position: result.position,
    driver: `${result.Driver.givenName} ${result.Driver.familyName}`,
    driverNumber: result.Driver.permanentNumber || "",
    nationality: result.Driver.nationality,
    constructor: result.Constructor.name,
    grid: result.grid,
    status: result.status,
    points: result.points,
    time: result.Time?.time || "",
    fastestLap: result.FastestLap?.lap || "",
    fastestLapTime: result.FastestLap?.Time?.time || "",
  }));
};
