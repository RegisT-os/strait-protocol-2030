import { useState } from "react";
import type { StatMap } from "./engine";

// Representative city centers for the playable Life Mode regions.
const centers: Record<string, [number, number]> = {
  kl_pj: [101.69, 3.14], singapore: [103.82, 1.35], taipei: [121.56, 25.04],
  hong_kong: [114.17, 22.32], shanghai: [121.47, 31.23], manila: [120.98, 14.60],
  jakarta: [106.85, -6.21], tokyo: [139.69, 35.68], seoul: [126.98, 37.57],
  dubai: [55.27, 25.20], london: [-0.13, 51.51], new_york: [-74.01, 40.71],
};
const layers = {
  world: [["services", "Public services"], ["trust", "Public trust"], ["reserves", "Recovery funds"]],
  life: [
    ["foodSupply", "Food supply"], ["health", "Health"], ["stress", "Stress"],
    ["housingSecurity", "Housing security"], ["medicineAccess", "Medicine access"],
  ],
  war: [
    ["taiwanFuel", "Taiwan fuel"], ["orbitalService", "Civilian satellite service"],
    ["nuclearRisk", "Nuclear risk"], ["humanitarianDamage", "Humanitarian damage"],
    ["publicTrust", "Public trust"],
  ],
};
const regionalPlaces: [string, number, number][] = [
  ["Shanghai", 121.47, 31.23], ["Hong Kong", 114.17, 22.32], ["Manila", 120.98, 14.6],
  ["Okinawa", 127.8, 26.4], ["Malaysia", 102, 4], ["Sumatra", 101, -0.5],
];
const landmarks: [string, number, number][] = [
  ["China", 111, 31], ["Japan", 138, 37], ["Philippines", 122, 12], ["Korea", 127, 37],
  ["India", 78, 22], ["Australia", 134, -25], ["Europe", 16, 52], ["Africa", 22, 5],
  ["North America", -102, 47], ["South America", -61, -14],
];
type Props = {
  mode: "war" | "life" | "world"; center?: [number, number]; values: StatMap; previous?: StatMap; fromDay?: number;
  cityId?: string; cityName?: string; day: number;
};

export function CampaignMap({ mode, center, values, previous, fromDay, cityId, cityName, day }: Props) {
  const [world, setWorld] = useState(false);
  const [before, setBefore] = useState(false);
  const [index, setIndex] = useState(0);
  const options = layers[mode];
  const [metric, label] = options[index];
  const isLife = mode === "life";
  const [lon, lat] = center || centers[cityId] || [120.6, 24];
  const place = mode === "world" ? cityName : isLife ? (cityId === "shanghai" ? "Shanghai" : cityName) : metric === "taiwanFuel" ? "Taiwan" : "Taiwan Strait";
  const markerLon = !isLife && metric === "taiwanFuel" ? 121 : lon;
  const markerLat = !isLife && metric === "taiwanFuel" ? 23.7 : lat;
  const span = world ? 360 : 46;
  const west = world ? -180 : lon - span / 2;
  const north = world ? 90 : lat + span / 4;
  const x = (lng: number) => (lng - west) / span * 100;
  const y = (latitude: number) => (north - latitude) / (span / 2) * 100;
  const canCompare = previous?.[metric] != null;
  const showBefore = before && canCompare;
  const reading = showBefore ? previous[metric] : values[metric];
  const difference = canCompare ? values[metric] - previous[metric] : 0;
  const signed = (n: number) => (n > 0 ? "+" : "") + n;
  const highRisk = ["stress", "nuclearRisk", "humanitarianDamage"].includes(metric);
  const severity = highRisk ? reading : 100 - reading;
  const color = severity >= 65 ? "#ffac88" : severity >= 35 ? "#f4d08c" : "#90eadc";
  return <section className="campaign-map" aria-label={isLife ? "Household map" : mode === "world" ? "Recovery map" : "Crisis map"}>
    <header><h2>{isLife ? "Household map" : mode === "world" ? "Recovery map" : "Crisis map"}</h2>
      <div className="map-switch">{["Regional", "World"].map((name, i) =>
        <button key={name} aria-pressed={world === Boolean(i)} onClick={() => setWorld(Boolean(i))}>{name}</button>)}</div>
    </header>
    <div className="map-layout">
      <div className="map-chart" role="img" aria-label={`${place}, ${label} ${reading} of 100`}>
        <div className="map-land" style={{width: `${360 / span * 100}%`, left: `${x(-180)}%`, top: `${y(90)}%`}} />
        {(world ? landmarks : [...landmarks, ...regionalPlaces]).map(([name, lng, latitude]) => {
          const px = x(lng), py = y(latitude);
          if (px < 6 || px > 94 || py < 10 || py > 90 || (Math.abs(px-x(markerLon)) < 16 && Math.abs(py-y(markerLat)) < 18)) return null;
          return <span className="map-place" key={name} style={{left: px+"%", top: py+"%"}}>{name}</span>;
        })}
        <div className="map-pin" style={{left: x(markerLon)+"%", top: y(markerLat)+"%", color}}>
          <i style={{transform: `scale(${0.8 + reading / 90})`}} /><b>{reading}</b>
          <span>{place}</span>
        </div>
        <small>Natural Earth</small>
      </div>
      <div className="map-panel">
        <label>Map layer<select value={index} onChange={e => setIndex(Number(e.target.value))}>
          {options.map(([id, title], i) => <option key={id} value={i}>{title}</option>)}
        </select></label>
        <p>{isLife ? "Household conditions" : metric === "taiwanFuel" ? "Island fuel reserve" : "Campaign-wide conditions"}</p>
        <div className="map-reading" aria-live="polite"><strong>{reading}</strong> / 100</div>
        <div className="map-switch">
          <button disabled={!canCompare} aria-pressed={!!showBefore} onClick={() => setBefore(true)}>Before</button>
          <button aria-pressed={!showBefore} onClick={() => setBefore(false)}>Current</button>
        </div>
        <p>{canCompare ? `Day ${fromDay ?? Math.max(1, day - 1)} decision: ${previous[metric]} → ${values[metric]} (${signed(difference)}).` : "Changes appear after your next decision."}</p>
      </div>
    </div>
  </section>;
}
