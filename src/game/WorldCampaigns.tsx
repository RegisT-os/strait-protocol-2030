import { useState } from "react";
import { CampaignMap } from "./CampaignMap";
import { regions as worldCampaigns, names, changes, simulate, calendar } from "./worldEngine";

const continuations = ["Continue to the recovery hearings", "Continue to day 365", "Continue to day 730"];
const slot = (id: string) => `strait-world-v2-${id}`;
function readHistory(id: string) {
  try {
    const saved = localStorage.getItem(slot(id));
    const old = saved ? [] : JSON.parse(localStorage.getItem("strait-world-v1-"+id) || "[]");
    const { history, legacy } = saved ? JSON.parse(saved) : { history: old, legacy: old.length };
    if (Number.isInteger(legacy) && legacy >= 0 && legacy <= 24 && Array.isArray(history)
        && history.length >= legacy && history.length <= calendar(legacy).rounds.length
        && history.every(i => i === 0 || i === 1)) return { history: history as number[], legacy: legacy as number };
  } catch { /* Storage may be disabled. */ }
  return { history: [], legacy: 0 };
}

export function WorldCampaigns({ onBack }: { onBack: () => void }) {
  const [id, setId] = useState("");
  const [history, setHistory] = useState<number[]>([]);
  const [legacy, setLegacy] = useState(0);
  const [chapter, setChapter] = useState(0);
  const [saveError, setSaveError] = useState(false);
  function open(key: string) {
    setId(key);
    const saved = readHistory(key);
    setHistory(saved.history);
    setLegacy(saved.legacy);
    const { milestones } = calendar(saved.legacy);
    setChapter(milestones.findIndex(limit => saved.history.length <= limit));
    setSaveError(false);
  }
  function record(next: number[]) {
    setHistory(next);
    if (!next.length) setLegacy(0);
    try { localStorage.setItem(slot(id), JSON.stringify({ history: next, legacy: next.length ? legacy : 0 })); setSaveError(false); }
    catch { setSaveError(true); }
  }
  if (!id) return <main className="lobby world-desk">
    <button onClick={onBack}>Main menu</button>
    <header className="chapter"><p className="kicker">World campaigns</p><h1>Conflict & recovery</h1>
      <p>Six regions. 70 decisions across two years. Each policy brings a field report and a review before the next vote. Start with emergency relief, negotiate the first budget and hand power to an elected council. Each region saves separately.</p></header>
    <div className="world-regions">{Object.entries(worldCampaigns).map(([key, r]) =>
      <button key={key} className="mode-card" onClick={() => open(key)}><strong>{r.name}</strong><span>{r.mandate}</span>
        <small>{readHistory(key).history.length ? "Open saved campaign" : "Open campaign"}</small></button>)}</div>
  </main>;

  const region = worldCampaigns[id];
  const turn = history.length;
  const { rounds, milestones, briefs, snapshots, loan, dueDay, defaults, breakdowns } = simulate(id, history, legacy);
  const days = rounds.map(r => r.day);
  const round = rounds[turn];
  const finished = turn === milestones[chapter];
  const atHandover = finished && turn < days.length;
  const day = finished ? days[turn - 1] : days[turn];

  function restart() {
    if (window.confirm(`Erase all ${turn} saved decisions for ${region.name} and start over?`)) {
      setChapter(0);
      record([]);
    }
  }
  const stats = snapshots[turn];
  const brief = finished ? undefined : briefs[turn];
  const targets = { services: 62, trust: 62, reserves: 32 };
  const weakest = Object.keys(names).reduce((a, b) => stats[a] - targets[a] <= stats[b] - targets[b] ? a : b);
  const intervention = defaults.length >= 2 ? "Treasury takeover" : breakdowns.length >= 4 ? "Districts leave the compact" : "";
  const ending = intervention || (stats[weakest] >= targets[weakest]
    ? "A funded civilian compact"
    : ({ services: "The service backlog", trust: "A contested rebuilding plan", reserves: "The next funding gap" }[weakest]));
  const closing = {
    services: "The next board inherits a waiting list for basic services.",
    trust: "The next board must win public consent for decisions already on the books.",
    reserves: "The next board must secure funding to keep its commitments.",
  };
  return <main className="lobby world-desk">
    <button onClick={() => setId("")}>All world campaigns</button>
    <header className="chapter"><p className="kicker">World campaigns · Day {day} of 730</p><h1>{region.name}</h1>
      <p>{region.mandate}</p></header>
    <details className="world-brief" open={turn === 0 || undefined}><summary>Real-world briefing · {region.citation}</summary>
      <p>{region.context} <a href={region.source} target="_blank" rel="noreferrer">Read the source ↗</a></p></details>
    <section className="year-strip" aria-label="Campaign progress">
      <div><strong>{["Emergency relief", "Recovery hearings", "First annual budget", "Election and handover"][chapter]}</strong>
        <span>{turn} of {days.length} decisions</span></div>
      <progress value={turn} max={days.length} aria-label="Decisions completed" />
      <div>{Object.entries(names).map(([key, name]) => <span key={key}>{name} <b>{stats[key]}</b></span>)}</div>
      {legacy > 0 && <small>Resumed with {legacy} earlier votes intact. New campaigns have 70 turns. {!finished && <button onClick={restart}>Restart from day 1</button>}</small>}
    </section>
    <aside className="world-risk" aria-live="polite">
      <strong>{defaults.length} defaults · {breakdowns.length} service suspensions</strong>
      {intervention && <div>Final consequence locked in · {intervention}</div>}
      {loan > 0 && <div>Debt of {loan} due on day {dueDay}. A shortfall costs 12 services and 10 trust.</div>}
      {stats.trust < 35 && <div>Credit frozen until trust reaches 35.</div>}
      <details><summary>Review rules and failure conditions</summary>
        At each field review, trust below 35 costs up to 5 funds. Services below 30 suspend intake and cost 6 trust.
        Two defaults force a treasury takeover. Four suspensions break the compact, even if scores recover.
        A loan costs 4 extra funds and comes due after three more decisions. Without credit, overspending cuts district hours.
      </details>
    </aside>
    <article className="world-decision" key={turn}>
      <p className="kicker">{round?.policy < 3 ? "Fictional crisis exercise" : "Hypothetical postwar recovery"}</p>
      {round?.policy >= 3 && round?.policy < 8 && !finished && !round.stage && <p>{region.premise}</p>}
      {round?.policy === 3 && !round.stage && !finished && <p>{region.legacy[history[0]]} {stats.reserves < 40 && "Reserves are below 40. Delayed payments will cost four public-service points this round."}</p>}
      {!finished && <strong>{["Policy vote", "Field report", "Field review · thresholds apply"][round.stage]}</strong>}
      <h2>{atHandover ? "Progress review · "+(days.length-turn)+" decisions left" : finished ? ending : brief.title}</h2>
      <p>{atHandover ? "Current outlook · "+ending+". Your funds, debts and service record carry into the next chapter." : finished ? (defaults.length >= 2 ? "After repeated defaults the treasury controls all further spending." : breakdowns.length >= 4 ? "Repeated closures have driven districts out of the agreement." : ending === "A funded civilian compact" ? "Services and public confidence have improved, with funds left for the next board." : closing[weakest]) : round.stage === 2 ? "The board must now resolve the field report." : brief.body}</p>
      {turn > 0 && <p className="world-last"><b>Day {days[turn-1]}</b> · {briefs[turn-1].options[history[turn-1]].outcome}<br/><strong>{changes(snapshots[turn-1], stats)}</strong></p>}
      {brief?.options.map((option, i) => <button className="world-choice" key={option.label} onClick={() => record([...history, i])}>
        <b>{option.label}</b><small>{Object.entries(option.effects).filter(([,v]) => v !== 0).map(([k, v]) => `${names[k]} ${v > 0 ? "+" : ""}${v}`).join(" · ") || "No net change"}</small></button>)}
      <p>Compact goals · 62 services · 62 trust · 32 recovery funds</p>
      {atHandover && <button className="world-continue" onClick={() => setChapter(chapter + 1)}>{continuations[chapter]}</button>}
      {finished && <button onClick={restart}>Start a new {region.name} campaign</button>}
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
      return <li key={i}><b>Day {days[i]} · {result.label}</b> {result.outcome} <small>{changes(snapshots[i],snapshots[i+1])}</small></li>;
    })}</ol></section>}

  </main>;
}
