import { useQuery } from "@tanstack/react-query";
import { fetchRaces, fetchRaceResults } from "./services/f1Api";
import type { RaceInfo, RaceResult } from "./services/f1Api";
import RaceCard from "./components/MeetingCard";
import { useState } from "react";
import { formatDate } from "./utils/formatters";
import "./App.css";

function App() {
  const [selectedRace, setSelectedRace] = useState<RaceInfo | null>(null);
  const [raceResults, setRaceResults] = useState<RaceResult[] | null>(null);
  const [resultsLoading, setResultsLoading] = useState(false);

  const {
    data: races,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["races", 2024],
    queryFn: () => fetchRaces(2024),
  });

  const handleRaceClick = async (race: RaceInfo) => {
    setSelectedRace(race);
    setResultsLoading(true);
    try {
      const results = await fetchRaceResults(race.season, race.round);
      setRaceResults(results);
    } catch {
      setRaceResults([]);
    }
    setResultsLoading(false);
  };

  const handleBack = () => {
    setSelectedRace(null);
    setRaceResults(null);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-xl font-semibold">Loading F1 races...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-xl font-semibold text-red-600">
          Error loading races:{" "}
          {error instanceof Error ? error.message : "Unknown error"}
        </div>
      </div>
    );
  }

  // Season summary info (static for demo, can be dynamic)
  const seasonSummary = {
    year: 2024,
    totalRaces: races?.length || 0,
    driversChampion: "Max Verstappen (Red Bull)",
    constructorsChampion: "McLaren",
  };

  return (
    <div className="min-h-screen bg-black py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-center mb-8 text-gray-100">
          Race Results Explorer
        </h1>
        <p className="text-center text-gray-300 mb-4">
          Explore comprehensive Formula 1 race results year by year. Select a
          season to view all races, analyze results, and discover championship
          progression throughout the year.
        </p>
        <div className="flex justify-center mb-8">
          <select
            className="bg-gray-800 text-white px-4 py-2 rounded"
            defaultValue={seasonSummary.year}
          >
            <option value={2024}>2024</option>
            {/* Add more years as needed */}
          </select>
        </div>

        {!selectedRace ? (
          <div>
            <div className="flex flex-col md:flex-row justify-center gap-8 mb-8">
              <div className="bg-gray-900 rounded-lg p-6 text-white shadow-md">
                <h2 className="text-2xl font-bold mb-2">
                  {seasonSummary.year}
                </h2>
                <div className="flex flex-col gap-2">
                  <div>
                    Total Races:{" "}
                    <span className="font-bold">
                      {seasonSummary.totalRaces}
                    </span>
                  </div>
                  <div>
                    Drivers' Champion:{" "}
                    <span className="font-bold">
                      {seasonSummary.driversChampion}
                    </span>
                  </div>
                  <div>
                    Constructors' Champion:{" "}
                    <span className="font-bold">
                      {seasonSummary.constructorsChampion}
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {races?.map((race) => (
                <RaceCard
                  key={`${race.season}-${race.round}`}
                  race={race}
                  onClick={handleRaceClick}
                />
              ))}
            </div>
          </div>
        ) : (
          <div className="max-w-7xl mx-auto space-y-8">
            {/* Header Section */}
            <div className="bg-gradient-to-r from-red-900 via-red-800 to-red-900 rounded-2xl p-8 shadow-2xl border border-red-700">
              <button
                className="mb-6 px-6 py-3 bg-black/40 backdrop-blur-sm text-white rounded-xl hover:bg-black/60 transition-all duration-200 border border-white/20 flex items-center gap-2"
                onClick={handleBack}
              >
                <span>←</span> Back to races
              </button>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                  <h1 className="text-5xl font-black text-white mb-4 tracking-tight">
                    {selectedRace.raceName}
                  </h1>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-white">
                    <div className="bg-black/30 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                      <div className="text-sm text-gray-300 mb-1">Date</div>
                      <div className="font-bold text-lg">
                        {formatDate(selectedRace.date)}
                      </div>
                    </div>
                    <div className="bg-black/30 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                      <div className="text-sm text-gray-300 mb-1">Round</div>
                      <div className="font-bold text-lg">
                        {selectedRace.round} / {races?.length || 24}
                      </div>
                    </div>
                    <div className="bg-black/30 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                      <div className="text-sm text-gray-300 mb-1">Season</div>
                      <div className="font-bold text-lg">
                        {selectedRace.season}
                      </div>
                    </div>
                    <div className="bg-black/30 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                      <div className="text-sm text-gray-300 mb-1">
                        Lights Out
                      </div>
                      <div className="font-bold text-lg">
                        {selectedRace.time || "TBD"}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-black/30 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                  <h3 className="text-xl font-bold text-white mb-4">
                    Circuit Info
                  </h3>
                  <div className="space-y-2 text-white">
                    <div className="font-semibold text-lg">
                      {selectedRace.circuitName}
                    </div>
                    <div className="text-gray-300">
                      {selectedRace.location}, {selectedRace.country}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Podium Section */}
            {raceResults && raceResults.length > 0 && (
              <div className="bg-gradient-to-br from-yellow-500/20 via-gray-800 to-purple-900/20 rounded-2xl p-8 shadow-2xl border border-gray-700">
                <h2 className="text-3xl font-bold text-white mb-6 text-center">
                  🏆 Race Podium
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
                  {raceResults.slice(0, 3).map((_, idx) => {
                    const positions = [
                      "🥈 2nd Place",
                      "🥇 Winner",
                      "🥉 3rd Place",
                    ];
                    const bgColors = [
                      "bg-gradient-to-br from-gray-400 to-gray-600",
                      "bg-gradient-to-br from-yellow-400 to-yellow-600",
                      "bg-gradient-to-br from-amber-600 to-amber-800",
                    ];
                    const actualIdx = idx === 0 ? 1 : idx === 1 ? 0 : 2; // Reorder for podium display
                    const podiumResult = raceResults[actualIdx];

                    return (
                      <div
                        key={actualIdx}
                        className={`${
                          bgColors[idx]
                        } rounded-2xl p-6 text-center transform hover:scale-105 transition-all duration-300 shadow-xl ${
                          idx === 1 ? "md:-mt-4" : ""
                        }`}
                      >
                        <div className="text-2xl font-black text-white mb-2">
                          {positions[idx]}
                        </div>
                        <div className="text-xl font-bold text-black mb-1">
                          {podiumResult.driver}
                        </div>
                        <div className="text-sm font-semibold text-black/80">
                          {podiumResult.constructor}
                        </div>
                        <div className="text-lg font-bold text-black mt-2">
                          {podiumResult.time || "Finished"}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Race Results Table */}
            <div className="bg-gray-900 rounded-2xl shadow-2xl border border-gray-700 overflow-hidden">
              <div className="bg-gradient-to-r from-red-800 to-red-900 p-6">
                <h2 className="text-3xl font-bold text-white">
                  🏁 Complete Race Results
                </h2>
              </div>

              {resultsLoading ? (
                <div className="p-12 text-center">
                  <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-red-500 border-t-transparent"></div>
                  <div className="text-white mt-4 text-lg">
                    Loading race results...
                  </div>
                </div>
              ) : raceResults && raceResults.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="min-w-full">
                    <thead>
                      <tr className="bg-gray-800 text-white">
                        <th className="px-6 py-4 text-left font-bold">Pos</th>
                        <th className="px-6 py-4 text-left font-bold">
                          Driver
                        </th>
                        <th className="px-6 py-4 text-left font-bold">No</th>
                        <th className="px-6 py-4 text-left font-bold">
                          Constructor
                        </th>
                        <th className="px-6 py-4 text-left font-bold">Grid</th>
                        <th className="px-6 py-4 text-left font-bold">
                          Status
                        </th>
                        <th className="px-6 py-4 text-left font-bold">
                          Points
                        </th>
                        <th className="px-6 py-4 text-left font-bold">
                          Time/Gap
                        </th>
                        <th className="px-6 py-4 text-left font-bold">
                          Fastest Lap
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {raceResults.map((result, idx) => {
                        const isTopThree = parseInt(result.position) <= 3;
                        const isFinished = result.status === "Finished";
                        const hasFastestLap = result.fastestLap;

                        return (
                          <tr
                            key={idx}
                            className={`border-b border-gray-700 hover:bg-gray-800/50 transition-colors duration-200 ${
                              isTopThree
                                ? "bg-gradient-to-r from-yellow-900/20 to-transparent"
                                : "bg-gray-900/50"
                            }`}
                          >
                            <td className="px-6 py-4">
                              <div
                                className={`inline-flex items-center justify-center w-10 h-10 rounded-full font-bold ${
                                  isTopThree
                                    ? "bg-gradient-to-br from-yellow-400 to-yellow-600 text-black"
                                    : "bg-gray-700 text-white"
                                }`}
                              >
                                {result.position}
                              </div>
                            </td>
                            <td className="px-6 py-4">
                              <div className="font-bold text-white text-lg">
                                {result.driver}
                              </div>
                              <div className="text-sm text-gray-400">
                                {result.nationality}
                              </div>
                            </td>
                            <td className="px-6 py-4">
                              <div className="inline-flex items-center justify-center w-8 h-8 bg-red-600 rounded text-white font-bold text-sm">
                                {result.driverNumber}
                              </div>
                            </td>
                            <td className="px-6 py-4">
                              <div className="font-semibold text-white">
                                {result.constructor}
                              </div>
                            </td>
                            <td className="px-6 py-4">
                              <div className="font-semibold text-gray-300">
                                {result.grid}
                              </div>
                            </td>
                            <td className="px-6 py-4">
                              <span
                                className={`px-3 py-1 rounded-full text-sm font-semibold ${
                                  isFinished
                                    ? "bg-green-900/50 text-green-300 border border-green-700"
                                    : "bg-red-900/50 text-red-300 border border-red-700"
                                }`}
                              >
                                {result.status}
                              </span>
                            </td>
                            <td className="px-6 py-4">
                              <div className="font-bold text-white text-lg">
                                {result.points}
                              </div>
                            </td>
                            <td className="px-6 py-4">
                              <div className="font-semibold text-gray-300">
                                {result.time || "-"}
                              </div>
                            </td>
                            <td className="px-6 py-4">
                              {hasFastestLap ? (
                                <div className="bg-purple-900/50 border border-purple-700 rounded-lg p-2">
                                  <div className="text-purple-300 font-semibold text-sm">
                                    ⚡ Lap {result.fastestLap}
                                  </div>
                                  <div className="text-purple-200 text-xs">
                                    {result.fastestLapTime}
                                  </div>
                                </div>
                              ) : (
                                <div className="text-gray-500">-</div>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="p-12 text-center">
                  <div className="text-red-400 text-lg">
                    ❌ No race results found for this event.
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
