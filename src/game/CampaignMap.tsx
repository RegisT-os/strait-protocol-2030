import { useState, useEffect, useRef } from "react";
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
    ["housingSecurity", "Housing security"], ["medicineAccess", "Medicine access"], ["fuelAccess", "Fuel access"], ["morale", "Morale"],
    ["familyStability", "Family stability"], ["jobSecurity", "Job security"], ["internetAccess", "Internet access"],
  ],
  war: [
    ["taiwanFuel", "Taiwan fuel"], ["orbitalService", "Civilian satellite service"],
    ["nuclearRisk", "Nuclear risk"], ["humanitarianDamage", "Humanitarian damage"],
    ["publicTrust", "Public trust"], ["fleetReadiness", "Fleet readiness"], ["escalationLevel", "Escalation"], ["shippingInsuranceCost", "Shipping insurance"], ["mediaPanic", "Media panic"], ["globalStability", "Global stability"],
    ["oilShock", "Oil shock"], ["financialContagion", "Financial contagion"], ["refugeePressure", "Displacement pressure"],
  ],
};
const regionalPlaces: [string, number, number][] = [
  ["Poland", 19, 52], ["Romania", 25, 45], ["Black Sea", 35, 43],
  ["Egypt", 29, 26], ["Jordan", 37, 31], ["Red Sea", 39, 19], ["Chad", 18, 15],
  ["Ethiopia", 40, 9], ["France", 2, 46], ["Ireland", -8, 53], ["Canada", -76, 48],
  ["Shanghai", 121.47, 31.23], ["Hong Kong", 114.17, 22.32], ["Manila", 120.98, 14.6],
  ["Okinawa", 127.8, 26.4], ["Malaysia", 102, 4], ["Sumatra", 101, -0.5],
];
const landmarks: [string, number, number][] = [
  ["China", 111, 31], ["Japan", 138, 37], ["Philippines", 122, 12], ["Korea", 127, 37],
  ["India", 78, 22], ["Australia", 134, -25], ["Europe", 16, 52], ["Africa", 22, 5],
  ["North America", -102, 47], ["South America", -61, -14],
];
type Snapshot = { day: number; values: StatMap; decision: string; outcome: string };
const riskMetrics = new Set(["shippingInsuranceCost", "escalationLevel", "stress", "nuclearRisk", "humanitarianDamage", "mediaPanic", "oilShock", "financialContagion", "refugeePressure"]);
const signed = (n: number) => (n > 0 ? "+" : "") + n;
type Props = {
  history?: Snapshot[];
  desk?: { decisions: React.ReactNode; orders: React.ReactNode; points: number; phase: string;
    fleets: { name: string; status: string; order?: string }[]; fleetIndex: number; selectFleet: (index: number) => void };
  mode: "war" | "life" | "world"; center?: [number, number]; values: StatMap; previous?: StatMap; fromDay?: number;
  cityId?: string; cityName?: string; day: number;
};

export function CampaignMap({ mode, center, values: current, previous: baseline, fromDay, cityId, cityName, day, history = [], desk }: Props) {
  const deskPanel = useRef<HTMLDivElement>(null);
  const [showShips, setShowShips] = useState(true);
  const [ordersOpen, setOrdersOpen] = useState(false);
  const [extent, setExtent] = useState("Regional");
  const [before, setBefore] = useState(false);
  const [index, setIndex] = useState(0);
  const [cursor, setCursor] = useState<number | null>(null);
  const [playing, setPlaying] = useState(false);
  const panel = useRef<HTMLElement>(null);
  const [notice, setNotice] = useState(false);
  const latest = history.length - 1;
  const position = cursor == null ? latest : Math.min(cursor, latest);
  const entry = history[position];
  const values = history[position + 1]?.values ?? current;
  const previous = entry?.values ?? baseline;
  const world = extent === "World";
  useEffect(() => {
    setCursor(null);
    setBefore(false);
    setPlaying(false);
    if (latest < 0) return;
    const rect = panel.current.getBoundingClientRect();
    setNotice(rect.bottom < 80 || rect.top > window.innerHeight - 50);
    const observer = new IntersectionObserver(([item]) => {
      if (item.isIntersecting) setNotice(false);
    });
    observer.observe(panel.current);
    const timer = window.setTimeout(() => setNotice(false), 5000);
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, [latest, day]);
  useEffect(() => {
    if (!playing) return;
    if (position >= latest) { setPlaying(false); return; }
    const timer = window.setTimeout(() => setCursor(position + 1), 1500);
    return () => window.clearTimeout(timer);
  }, [playing, position, latest]);
  const options = layers[mode];
  function openDesk(orders: boolean) {
    setPlaying(false);
    setCursor(null);
    setBefore(false);
    setOrdersOpen(orders);
    if (orders) setIndex(options.findIndex(([key]) => key === "fleetReadiness"));
    else if (ordersOpen) setIndex(0);
    window.requestAnimationFrame(() => {
      if (window.innerWidth < 641) deskPanel.current?.scrollIntoView({ block: "nearest" });
    });
  }
  useEffect(() => {
    if (desk && !ordersOpen && !playing && cursor === null && position >= 0) {
      const changed = options.findIndex(([key]) => key !== "taiwanFuel" && previous?.[key] != null && previous[key] !== values[key]);
      if (changed >= 0) setIndex(changed);
    }
  }, [latest]);
  const [metric, label] = options[index];
  const isLife = mode === "life";
  const [lon, lat] = center || centers[cityId] || [120.6, 24];
  const place = mode === "world" ? cityName : isLife ? (cityId === "shanghai" ? "Shanghai" : cityName) : metric === "taiwanFuel" ? "Taiwan" : "Taiwan Strait";
  const markerLon = !isLife && metric === "taiwanFuel" ? 121 : lon;
  const markerLat = !isLife && metric === "taiwanFuel" ? 23.7 : lat;
  const span = world ? 360 : extent === "Local" ? 12 : 46;
  const west = world ? -180 : lon - span / 2;
  const north = world ? 90 : lat + span / 4;
  const x = (lng: number) => (lng - west) / span * 100;
  const y = (latitude: number) => (north - latitude) / (span / 2) * 100;
  const canCompare = previous?.[metric] != null && values[metric] != null;
  const showBefore = before && canCompare;
  const reading = showBefore ? previous[metric] : values[metric];
  const difference = canCompare ? values[metric] - previous[metric] : 0;
  const highRisk = riskMetrics.has(metric);
  const changes = options.map(([key, title], i) => ({
    key, title, i, delta: previous?.[key] == null || values[key] == null ? 0 : values[key] - previous[key],
  })).filter(item => item.delta).sort((a,b) => Math.abs(b.delta) - Math.abs(a.delta));
  const visiblePlaces: [string, number, number][] = [];
  for (const [name, lng, latitude] of world ? landmarks : [...regionalPlaces, ...landmarks]) {
    const px = x(lng), py = y(latitude);
    if (px < 9 || px > 91 || py < 9 || py > 91) continue;
    if (Math.abs(px - x(markerLon)) < 17 && Math.abs(py - y(markerLat)) < 24) continue;
    if (visiblePlaces.some(([, left, top]) => Math.abs(px - left) < 20 && Math.abs(py - top) < 13)) continue;
    visiblePlaces.push([name, px, py]);
  }
  const liveFleet = desk && position === latest && !playing && !showBefore;
  const selected = desk?.fleets[desk.fleetIndex];
  const heading = isLife ? "Household map" : mode === "world" ? "Recovery map" : "Crisis map";
  const severity = highRisk ? reading : 100 - reading;
  const color = severity >= 65 ? "#ffac88" : severity >= 35 ? "#f4d08c" : "#90eadc";
  return <section ref={panel} className="campaign-map" aria-label={heading}>
    <header><div><span className="map-eyebrow">Day {entry?.day ?? day} · {position === latest ? "Latest" : "History"}</span><h2>{heading}</h2></div>
      <div className="map-switch">{["Local", "Regional", "World"].map(name =>
        <button key={name} aria-pressed={extent === name} onClick={() => setExtent(name)}>{name}</button>)}</div>
    </header>
    <div className="map-layout">
      <div className="map-chart" role={desk ? "group" : "img"} aria-label={`${place}, ${label} ${reading} of 100`}>
        <div className="map-land" style={{width: `${360 / span * 100}%`, left: `${x(-180)}%`, top: `${y(90)}%`}} />
        {visiblePlaces.map(([name, px, py]) =>
          <span className="map-place" key={name} style={{left: px+"%", top: py+"%"}}>{name}</span>
        )}
        <div className="map-pin" style={{left: x(markerLon)+"%", top: y(markerLat)+"%", color}}>
          {difference !== 0 && !showBefore && <em key={position + metric + difference} className="map-wave" />}
          <i style={{transform: `scale(${0.8 + (reading ?? 0) / 90})`}} /><b>{reading ?? "—"}</b>
          <span>{place}</span>
          {desk && <button className="map-open" aria-label="Open current decision" onClick={() => {
            openDesk(false);
            window.requestAnimationFrame(() => deskPanel.current?.scrollIntoView({ block: "start" }));
          }} />}
        </div>
        {liveFleet && showShips && <div className={"ship-group " + (world ? "ship-world" : "ship-regional")} role="group" aria-label="Schematic fleet positions">
          {desk.fleets.map((fleet, i) => (
            <button key={i} className="ship-token" aria-label={`Fleet ${i+1} · ${fleet.name} · ${fleet.order || fleet.status}`}
              aria-pressed={desk.fleetIndex === i} title={fleet.name} data-ordered={!!fleet.order}
              onClick={() => { desk.selectFleet(i); openDesk(true); }}>
              <span className="ship-profile" aria-hidden="true" /><b>{i+1}</b>
            </button>
          ))}
        </div>}
        {desk && <div className="map-actions">
          <button aria-pressed={!ordersOpen} onClick={() => openDesk(false)}>{desk.phase === "choose" ? "Decisions" : "Outcome"}</button>
          <button aria-pressed={ordersOpen} onClick={() => openDesk(true)}>Fleet orders · {desk.points}</button>
        </div>}
        <small>Natural Earth</small>
        <div className="map-compass" aria-hidden="true">N</div>
      </div>
      <div className="map-panel">
        <label>Map layer<select value={index} onChange={e => setIndex(Number(e.target.value))}>
          {options.map(([id, title], i) => <option key={id} value={i}>{title}</option>)}
        </select></label>
        <p>{isLife ? "Household conditions" : metric === "taiwanFuel" ? "Island fuel reserve" : "Campaign-wide conditions"}</p>
        <div className="map-reading" aria-live="polite"><strong>{reading ?? "—"}</strong> / 100</div>
        <div className="map-gauge"><i style={{width: (reading ?? 0)+"%", background: color}} /></div>
        <div className="map-switch">
          <button disabled={!canCompare} aria-pressed={!!showBefore} onClick={() => { setPlaying(false); setBefore(true); }}>Before</button>
          <button aria-pressed={!showBefore} onClick={() => setBefore(false)}>{position === latest ? "Current" : "After"}</button>
        </div>
        <p>{canCompare ? `Day ${entry?.day ?? fromDay ?? Math.max(1, day - 1)} decision: ${previous[metric]} → ${values[metric]} (${signed(difference)}).` : "Changes appear after your next decision."}</p>
      </div>
    </div>
    {liveFleet && selected && <div className="ship-caption">
      <div aria-live="polite"><small>Schematic positions · Fleet {desk.fleetIndex+1}</small>
        <strong>{selected.name} · {selected.order || selected.status}</strong></div>
      <button onClick={() => setShowShips(!showShips)}>{showShips ? "Hide ships" : "Show ships"}</button>
    </div>}
    {desk && (position !== latest || playing || showBefore
      ? <button className="return-desk" onClick={() => openDesk(ordersOpen)}>Return to current decisions</button>
      : <div ref={deskPanel} className="command-desk">{ordersOpen ? desk.orders : desk.decisions}</div>)}
    {entry && <div className="map-story">
      <div className="map-controls">
        <button disabled={latest === 0} onClick={() => {
          if (!playing && position === latest) setCursor(0);
          setBefore(false);
          setPlaying(!playing);
        }}>{playing ? "Pause" : "Replay"}</button>
        <input aria-label="Decision timeline" type="range" min={0} max={latest} disabled={latest === 0}
          value={position} onChange={event => { setPlaying(false); setBefore(false); setCursor(Number(event.target.value)); }} />
        <button onClick={() => { setPlaying(false); setBefore(false); setCursor(null); }}>Latest</button>
      </div>
      <div className="map-dispatch" key={position}>
        <b>Day {entry.day} · {entry.decision}</b>
        <p>{entry.outcome}</p>
      </div>
      <div className="map-changes">{changes.map(change =>
        <button key={change.key} aria-pressed={index === change.i} onClick={() => { setIndex(change.i); setBefore(false); }}>
          {change.title} <b className={(change.delta > 0) !== riskMetrics.has(change.key) ? "gain" : "loss"}>{signed(change.delta)}</b>
        </button>)}</div>
    </div>}
    {notice && entry && <button className="map-notice" onClick={() => {
      setNotice(false);
      setCursor(null);
      setPlaying(false);
      setBefore(false);
      if (changes.length) setIndex(changes[0].i);
      panel.current.scrollIntoView({block: "center"});
    }}>View map · {changes[0] ? changes[0].title + " " + signed(changes[0].delta) : "Day " + entry.day}</button>}
  </section>;
}
