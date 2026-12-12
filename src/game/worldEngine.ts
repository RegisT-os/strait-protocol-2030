import { apE, type StatMap } from "./engine";
import { worldCampaigns as original, recoveryHearings, type Brief, type Theater } from "./regionalBriefings";
import { newRegions, newHearings } from "./newRegions";
import { fieldCase } from "./fieldCases";
import { recoveryYears } from "./recoveryYears";

export const regions: Record<string, Theater> = { ...original, ...newRegions };
const hearings = { ...recoveryHearings, ...newHearings };
const dates = [1,10,25,60,90,120,150,180,200,220,245,270,295,320,345,365,410,455,500,545,590,635,680,730];
export function calendar(legacy: number) {
  const rounds = dates.flatMap((day, policy) => {
    const step = (dates[policy+1] - day) / 3;
    return (policy < legacy || policy === dates.length-1 ? [0] : [0,1,2])
      .map(stage => ({ day: day + (stage ? Math.round(step * stage) : 0), policy, stage }));
  });
  return { rounds, milestones: [120,180,365,730].map(day => rounds.findIndex(r => r.day === day)+1) };
}
export const names = { services: "Public services", trust: "Public trust", reserves: "Recovery funds" };
export function changes(before: StatMap, after: StatMap) {
  return Object.keys(names).filter(k => before[k] !== after[k]).map(k => {
    const diff = after[k]-before[k];
    return names[k]+" "+(diff > 0 ? "+" : "")+diff;
  }).join(" · ") || "No net change";
}

export function simulate(id: string, history: number[], legacy = 0) {
  const { rounds, milestones } = calendar(legacy);
  const region = regions[id];
  const votes = history.filter((_,i) => rounds[i].stage === 0);
  const [a,b,c] = hearings[id];
  const policyBriefs = [...region.briefs, votes[0] === 1 ? b : a, c, ...recoveryYears(id,votes)];
  const snapshots = [region.opening];
  const briefs: Brief[] = [];
  const defaults: number[] = [];
  const breakdowns: number[] = [];
  let loan = 0;
  let due = 0;
  for (let i=0; i<=history.length && i<rounds.length; i++) {
    const { stage, policy, day } = rounds[i];
    const stats = snapshots[i];
    const past = i < legacy;
    const base = stage === 0 ? policyBriefs[policy] : fieldCase(id, policy, stage === 2 ? history[i-1] : undefined);
    const review = !past && stage === 2;
    const vote = policyBriefs[policy].options[votes[policy]];
    const backlog = stage === 1 && vote.effects.services < 0;
    const boycott = stage === 1 && vote.effects.trust < 0;
    const context = backlog ? " Your last vote cut services. Overtime now costs 3 extra funds, or another delay costs 4 extra trust."
      : boycott ? " Your last vote cost public support. Residents refuse to contribute 3 funds to either plan." : "";
    const options = base.options.map((choice, index) => {
      const effects = {...choice.effects};
      let outcome = choice.outcome;
      let label = choice.label;
      let borrowing = 0;
      if (backlog && index === 1) {
        effects.trust -= 4;
        outcome += " The backlog grows and residents petition the board.";
      } else if (backlog || boycott) {
        effects.reserves -= 3;
        outcome += backlog ? " Overtime eats into the fund." : " Residents withhold their contribution.";
      }
      if (policy === 3 && stage === 0 && stats.reserves < 40) {
        effects.services = (effects.services || 0) - 4;
        outcome += " Late payments cost four service points.";
      }
      const gap = -stats.reserves - (effects.reserves || 0);
      if (!past && gap > 0) {
        if (!loan && i+3 < rounds.length && stats.trust >= 35) {
          borrowing = gap+4;
          label += ` · Borrow ${gap}, repay ${borrowing} on day ${rounds[i+3].day}`;
          effects.reserves = -stats.reserves;
          outcome += ` Repayment of ${borrowing} falls due on day ${rounds[i+3].day}.`;
        } else {
          label += " · Cut district hours";
          effects.reserves = -stats.reserves;
          effects.services = (effects.services || 0) - 6 - gap;
          effects.trust = (effects.trust || 0) - 5;
          outcome += " Credit unavailable. District offices lose shifts to cover the shortfall.";
        }
      }
      const next = apE(stats,effects);
      const failure = !!loan && due === i && next.reserves < loan;
      if (loan && due === i) {
        next.reserves = Math.max(0,next.reserves-loan);
        if (failure) {
          label += " · Default";
          next.services = Math.max(0,next.services-12);
          next.trust = Math.max(0,next.trust-10);
          outcome += " Default. Suppliers cancel shifts and the council loses its spending authority for this contract.";
        } else outcome += ` The treasury repays ${loan} in full.`;
      }
      const breakdown = review && next.services < 30;
      if (review && next.trust < 35) {
        next.reserves = Math.max(0,next.reserves-5);
        outcome += " Trust below 35. Residents withhold fees and creditors freeze new loans.";
      }
      if (breakdown) {
        label += " · Intake suspended";
        next.trust = Math.max(0,next.trust-6);
        outcome += " Services below 30. A district suspends intake and families lose their appointments.";
      }
      return { label, outcome, effects: Object.fromEntries(Object.keys(names).map(k=>[k,next[k]-stats[k]])),
        borrowing, failure, breakdown };
    });
    briefs.push({ ...base, body: base.body + context, options });
    if (i === history.length) break;
    const selected = options[history[i]];
    if (selected.failure) defaults.push(day);
    if (selected.breakdown) breakdowns.push(day);
    if (due === i) loan = 0;
    if (selected.borrowing) { loan = selected.borrowing; due = i+3; }
    snapshots.push(apE(stats,selected.effects));
  }
  return { rounds, milestones, briefs, snapshots, defaults, breakdowns, loan, dueDay: rounds[due]?.day };
}
