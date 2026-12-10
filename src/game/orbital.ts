import type { AnyRecord } from "./engine";

export const orbitalBriefings: AnyRecord[] = [
  {
    a: 1, t: "The missing storm pass",
    b: "The weather agency has a gap in its satellite map just as fishing crews are deciding whether to sail. A university offers its next downlink window.",
    c: [
      { l: "Buy the window and publish the map", tag: "HUM", e: { chest: -4 }, crisis: { orbitalService: 12, humanitarianDamage: -3 }, o: "The missing strip of cloud appears on the public map before the boats leave.", type: "good" },
      { l: "Fund harbor observers for the night", tag: "LOG", e: { supply: -2, domestic: 4 }, crisis: { orbitalService: -5, publicTrust: 4 }, o: "Harbor masters phone in local conditions. Ports get a forecast while the offshore picture stays incomplete.", type: "neutral" },
    ],
  },
  {
    a: 1, t: "A relay for the islands",
    b: "Island clinics and ferry operators share a satellite relay whose public lease expires at midnight. Both groups need the morning shift.",
    c: [
      { l: "Renew the shared relay lease", tag: "FIN", e: { chest: -5 }, crisis: { orbitalService: 14, shippingInsuranceCost: -3 }, o: "Clinic referrals and passenger lists travel overnight again.", type: "good" },
      { l: "Reserve the remaining airtime for clinics", tag: "HUM", e: { supply: -2 }, crisis: { orbitalService: -6, humanitarianDamage: -6 }, o: "Every clinic keeps a link. Ferry offices switch to a call-in roster.", type: "neutral" },
    ],
  },
  {
    a: 2, t: "The bulletin with no timestamp",
    b: "A recording about a nuclear alert circulates without a date. Neighboring governments offer to issue a joint correction, but the first news bulletin is already on air.",
    c: [
      { l: "Arrange a joint statement on the hotline", tag: "DIP", e: { credibility: 3 }, crisis: { nuclearRisk: -7, mediaPanic: -4 }, o: "Two officials read the same timestamped correction on air. The evening bulletin carries both signatures.", type: "good" },
      { l: "Open local information desks immediately", tag: "HUM", e: { chest: -3 }, crisis: { publicTrust: 7, mediaPanic: -7 }, o: "Residents get answers in their own language while diplomats work on the disputed recording.", type: "neutral" },
    ],
  },
  {
    a: 2, t: "An empty chair at the hotline test",
    b: "One delegation misses a scheduled civil nuclear hotline check. The host asks whether to reconvene privately or invite neutral observers to the next session.",
    c: [
      { l: "Reconvene in private tonight", tag: "DIP", e: { domestic: -2 }, crisis: { nuclearRisk: -8 }, o: "All delegations answer the second call. The host records the contact and closes the session.", type: "good" },
      { l: "Invite observers to certify the next call", tag: "DIP", e: { chest: -2 }, crisis: { allianceCohesion: 6, publicTrust: 5 }, o: "Observers publish a common record that small states can check for themselves.", type: "neutral" },
    ],
  },
  {
    a: 4, t: "Aurora over the relay network",
    b: "Space weather interrupts public broadcasts. Clinics can still receive short bulletins, but coastal towns are waiting for a full weather update.",
    c: [
      { l: "Pool airtime with neighboring stations", tag: "DIP", e: { chest: -4 }, crisis: { orbitalService: 12, allianceCohesion: 4 }, o: "Stations take turns carrying each other's bulletins until regular service returns.", type: "good" },
      { l: "Move the bulletins onto community radio", tag: "HUM", e: { domestic: 4 }, crisis: { orbitalService: -4, mediaPanic: -7 }, o: "Local presenters keep listeners informed through the blackout.", type: "neutral" },
    ],
  },
];

export const publicBroadcast = {
  l: "Carry a joint nuclear-risk bulletin on the civilian relay", tag: "DIP",
  e: { chest: -4 }, crisis: { orbitalService: -8, nuclearRisk: -9, mediaPanic: -6 },
  o: "The two delegations confirm their hotline contact in a common broadcast. Weather and ferry services give up part of their airtime.",
  type: "good",
};
