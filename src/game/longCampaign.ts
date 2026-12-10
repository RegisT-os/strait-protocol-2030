import { sfl, type AnyRecord } from "./engine";

const programs = [
  ["Clinic transport", "patients who miss appointments when the bus stops early", "travel vouchers", "the clinic booking desk"],
  ["School meals", "families who depended on the school lunch service", "grocery vouchers", "the school kitchens"],
  ["Temporary housing", "tenants waiting for flood repairs", "short-term rent grants", "the housing office"],
  ["Cold storage", "market traders losing fresh stock in transit", "refrigeration credits", "the produce cooperative"],
  ["Wage relief", "workers whose wages arrive after rent is due", "payroll advances", "the workers’ fund"],
];

const reviews = [
  ["First intake", "has opened its first waiting list"],
  ["Joint funding", "has received an offer of matching funds"],
  ["Price review", "is trying to cover a sudden rise in costs"],
  ["Service gap", "has found a district outside its coverage"],
  ["Regional appeal", "has been asked to accept applicants from nearby towns"],
  ["Renewal vote", "needs a decision before its temporary charter expires"],
];

export function extendedAct(cards: AnyRecord[], act: number) {
  const queue = sfl(cards).slice(0, 5);
  const [stage, issue] = reviews[act - 1];
  for (const [program, people, benefit, office] of sfl(programs).slice(0, 5 - queue.length)) {
    queue.push({
      a: act, review: true, t: `${program} · ${stage}`,
      b: `The ${program.toLowerCase()} committee ${issue}. Its register includes ${people}. Staff can issue ${benefit} to applicants or put the money directly into ${office}.`,
      c: [
        { l: `Release ${benefit}`, tag: "HUM", e: { chest: -4, domestic: 4 }, o: "The first payments reach people on the register this week.", type: "good" },
        { l: `Fund ${office}`, tag: "ECO", e: { chest: -2, supply: 3 }, o: "Staff extend service hours and begin clearing the waiting list.", type: "neutral" },
      ],
    });
  }
  return sfl(queue);
}
