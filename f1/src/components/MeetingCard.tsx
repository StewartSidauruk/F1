import { formatDate } from "../utils/formatters";
import CountryFlag from "react-country-flag";
import type { RaceInfo } from "../services/f1Api";

const countryFlagMap: Record<string, string> = {
  "United States": "US",
  "United Kingdom": "GB",
  Australia: "AU",
  Japan: "JP",
  Italy: "IT",
  Monaco: "MC",
  Canada: "CA",
  Spain: "ES",
  Austria: "AT",
  Hungary: "HU",
  Belgium: "BE",
  Netherlands: "NL",
  Azerbaijan: "AZ",
  Qatar: "QA",
  Mexico: "MX",
  Brazil: "BR",
  "United Arab Emirates": "AE",
  "Saudi Arabia": "SA",
  China: "CN",
  Singapore: "SG",
  Bahrain: "BH",
};

interface RaceCardProps {
  race: RaceInfo;
  onClick: (race: RaceInfo) => void;
}

export default function RaceCard({ race, onClick }: RaceCardProps) {
  const countryAlpha2 = countryFlagMap[race.country] || "UN";
  return (
    <div
      className="bg-black text-white rounded-lg overflow-hidden shadow-lg max-w-md transition-transform duration-200 hover:scale-105 hover:shadow-2xl hover:border-gray-500 border border-transparent hover:cursor-pointer"
      onClick={() => onClick(race)}
    >
      <div className="flex items-center gap-3 p-4 border-b border-gray-700">
        <div className="text-3xl">
          <CountryFlag
            countryCode={countryAlpha2}
            svg
            style={{
              width: "2.5em",
              height: "2.5em",
              borderRadius: "0.3em",
              boxShadow: "0 0 4px #222",
            }}
          />
        </div>
        <div>
          <h2 className="text-xl font-bold">{race.country}</h2>
          <p className="text-gray-400 text-sm">{race.location}</p>
        </div>
        <div className="ml-auto text-right">
          <p className="text-gray-400 text-sm">Round {race.round}</p>
          <p className="text-2xl font-bold">{formatDate(race.date)}</p>
        </div>
      </div>

      <div className="p-4">
        <h3 className="font-bold text-lg mb-2">{race.raceName}</h3>
        <p className="text-gray-400 text-sm mb-2">{race.circuitName}</p>
        <p className="text-gray-400 text-sm">
          {race.time ? `Lights out: ${race.time}` : "Time TBD"}
        </p>
      </div>
    </div>
  );
}
