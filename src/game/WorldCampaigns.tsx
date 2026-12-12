import { useState } from "react";
import { CampaignMap } from "./CampaignMap";
import { apE } from "./engine";
import { worldCampaigns, recoveryHearings, type Theater } from "./regionalBriefings";

const days = [1, 10, 25, 60, 90, 120, 150, 180];
const names = { services: "Public services", trust: "Public trust", reserves: "Recovery funds" };
const slot = (id: string) => `strait-world-v1-${id}`;
function readHistory(id: string): number[] {
  try {
    const value = JSON.parse(localStorage.getItem(slot(id)) || "[]");
    return Array.isArray(value) && value.length <= days.length && value.every(i => i === 0 || i === 1) ? value : [];
  } catch { return []; }
}
function decisions(id: string, history: number[]) {
  const [first, second, closing] = recoveryHearings[id];
  return [...worldCampaigns[id].briefs, history[0] === 1 ? second : first, closing];
}
function replay(region: Theater, briefs: Theater["briefs"], history: number[]) {
  const snapshots = [region.opening];
  history.forEach((choice, i) => {
    const previous = snapshots[i];
    const updated = apE(previous, briefs[i].options[choice].effects);
    if (i === 3 && previous.reserves < 40) updated.services = Math.max(0, updated.services - 4);
    snapshots.push(updated);
  });
  return snapshots;
}

export function WorldCampaigns({ onBack }: { onBack: () => void }) {
  const [id, setId] = useState("");
  const [history, setHistory] = useState<number[]>([]);
  const [extended, setExtended] = useState(false);
  const [saveError, setSaveError] = useState(false);
  function open(key: string) {
    setId(key);
    const saved = readHistory(key);
    setHistory(saved);
    setExtended(saved.length > 6);
    setSaveError(false);
  }
  function record(next: number[]) {
    setHistory(next);
    try { localStorage.setItem(slot(id), JSON.stringify(next)); setSaveError(false); }
    catch { setSaveError(true); }
  }
  if (!id) return <main className="lobby world-desk">
    <button onClick={onBack}>Main menu</button>
    <header className="chapter"><p className="kicker">World campaigns</p><h1>Conflict & recovery</h1>
      <p>Lead a civilian board through six decisions over 120 simulated days, then choose whether to stay for two recovery hearings through day 180. Each campaign starts from a dated briefing and explores an imagined path to reconstruction.</p></header>
    <div className="world-regions">{Object.entries(worldCampaigns).map(([key, r]) =>
      <button key={key} className="mode-card" onClick={() => open(key)}><strong>{r.name}</strong><span>{r.mandate}</span>
        <small>{readHistory(key).length ? "Open saved campaign" : "Open campaign"}</small></button>)}</div>
  </main>;

  const region = worldCampaigns[id];
  const turn = history.length;
  const briefs = decisions(id, history);
  const atHandover = turn === region.briefs.length && !extended;
  const finished = atHandover || turn === briefs.length;
  const day = finished ? days[turn - 1] : days[turn];
  const snapshots = replay(region, briefs, history);
  const stats = snapshots[turn];
  const brief = finished ? undefined : briefs[turn];
  const weakest = Object.keys(names).reduce((a, b) => stats[a] <= stats[b] ? a : b);
  const ending = stats.services >= 62 && stats.trust >= 62 && stats.reserves >= 32
    ? "A funded civilian compact"
    : ({ services: "The service backlog", trust: "A contested rebuilding plan", reserves: "The next funding gap" }[weakest]);
  const closing = {
    services: "The next board inherits a waiting list for basic services.",
    trust: "The next board must win public consent for decisions already on the books.",
    reserves: "The next board must secure funding to keep its commitments.",
  };
  return <main className="lobby world-desk">
    <button onClick={() => setId("")}>All world campaigns</button>
    <header className="chapter"><p className="kicker">World campaigns · Day {day} of {extended ? 180 : 120}</p><h1>{region.name}</h1>
      <p>{region.mandate}</p></header>
    <details className="world-brief" open={turn === 0 || undefined}><summary>Real-world briefing · {region.citation}</summary>
      <p>{region.context} <a href={region.source} target="_blank" rel="noreferrer">Read the source ↗</a></p></details>
    <article className="world-decision" key={turn}>
      <p className="kicker">{turn < 3 ? "Fictional crisis exercise" : "Hypothetical postwar recovery"}</p>
      {turn >= 3 && <p>{region.premise}</p>}
      {turn === 3 && <p>{region.legacy[history[0]]} {stats.reserves < 40 && "Reserves are below 40. Delayed payments will cost four public-service points this round."}</p>}
      <h2>{finished ? ending : brief.title}</h2>
      <p>{finished ? (ending === "A funded civilian compact" ? "Services and public confidence have improved, with funds left for the next board." : closing[weakest]) : brief.body}</p>
      {brief?.options.map((option, i) => <button className="world-choice" key={option.label} onClick={() => record([...history, i])}>
        <b>{option.label}</b><small>{Object.entries(option.effects).map(([k, v]) => `${names[k]} ${v > 0 ? "+" : ""}${v}`).join(" · ")}</small></button>)}
      {atHandover && <button onClick={() => setExtended(true)}>Continue to the recovery hearings</button>}
      {finished && <button onClick={() => { setExtended(false); record([]); }}>Start a new {region.name} campaign</button>}
      {saveError && <p role="status">Browser storage is unavailable. This run will last until you leave the campaign.</p>}
    </article>
    <CampaignMap key={id} mode="world" center={region.center} cityName={region.city} day={day}
      history={history.map((choice, i) => {
        const result = briefs[i].options[choice];
        return { day: days[i], values: snapshots[i], decision: result.label, outcome: result.outcome };
      })}
      values={stats} previous={snapshots[turn-1]} fromDay={days[turn-1]} />
    {finished && <section className="world-log"><h3>Handover accounts</h3>
      <table className="handover-accounts"><thead><tr><th>Measure</th><th>Opening → close</th><th>Largest shift</th></tr></thead>
        <tbody>{Object.entries(names).map(([key, label]) => {
          const shifts = history.map((_, i) => snapshots[i+1][key] - snapshots[i][key]);
          const largest = shifts.reduce((best, delta, i) => Math.abs(delta) > Math.abs(shifts[best]) ? i : best, 0);
          const delta = shifts[largest];
          return <tr key={key}><th>{label}</th><td>{region.opening[key]} → {stats[key]}</td>
            <td>{delta ? `Day ${days[largest]} · ${briefs[largest].options[history[largest]].label} (${delta > 0 ? "+" : ""}${delta})` : "Unchanged"}</td></tr>;
        })}</tbody>
      </table>
    </section>}
    {turn > 0 && <section className="world-log"><h3>Decision record</h3><ol>{history.map((choice, i) => {
      const result = briefs[i].options[choice];
      return <li key={i}><b>Day {days[i]} · {result.label}</b> {result.outcome}</li>;
    })}</ol></section>}

  </main>;
}
