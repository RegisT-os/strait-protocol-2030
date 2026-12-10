import type { AnyRecord } from "./engine";

export const ferryAgreement = {
  a: 1, t: "The ferry payroll", b: "Three island councils can keep their civilian ferries running for a fortnight. The crews want a wage guarantee. The councils want help underwriting the morning crossing even if only a few passengers turn up.",
  i: "The councils will return in Act 2 with the first accounts. The guarantee you sign determines what they bring back.",
  c: [
    { l: "Guarantee the crews’ wages", pledge: "wages", tag: "FIN", e: { chest: -6, credibility: 4 }, crisis: { publicTrust: 3 }, o: "Crews sign a fortnightly roster. Their representatives agree to bring the overtime ledger back to the board.", type: "good" },
    { l: "Underwrite the morning crossings", pledge: "crossings", tag: "LOG", e: { chest: -4, supply: 4 }, crisis: { humanitarianDamage: -3 }, o: "The first ferry leaves with six passengers. The councils start counting who can reach the clinic in time.", type: "neutral" },
  ],
};
export const ferryReviews: Record<string, AnyRecord> = {
  wages: { a: 2, t: "A name missing from the payroll", b: "Your guarantee kept the crews at work. A steward now brings eleven handwritten timesheets from relief deckhands who were left off the original roster.",
    c: [
      { l: "Honor the relief shifts", tag: "FIN", e: { chest: -5, credibility: 5 }, crisis: { publicTrust: 3 }, o: "The deckhands receive back pay. Next week’s relief roster fills by noon.", type: "good" },
      { l: "Pay verified shifts while claims are heard", tag: "DIP", e: { chest: -2, domestic: -2 }, crisis: { publicTrust: 1 }, o: "Permanent crew are paid on time. The steward takes a seat on the appeals panel.", type: "neutral" },
    ] },
  crossings: { a: 2, t: "Six seats before sunrise", b: "The morning sailings you underwrote are running. Clinics confirm that half the passengers on the quietest crossing would otherwise miss treatment. Commuters ask for the same guarantee at dusk.",
    c: [
      { l: "Add the evening shift", tag: "LOG", e: { chest: -6, economy: 4 }, crisis: { publicTrust: 4 }, o: "Shift workers can get home on the same ticket. The councils hire a second crew.", type: "good" },
      { l: "Reserve those funds for patient fares", tag: "HUM", e: { chest: -3, supply: 2 }, crisis: { humanitarianDamage: -5 }, o: "Patients ride free in the morning. Employers begin arranging shared evening rides.", type: "neutral" },
    ] },
  deferred: { a: 2, t: "An unsigned ferry guarantee", b: "The regional guarantee never came through. The councils have kept one ferry running from their reserves, and their treasurer has brought the last fuel invoice.",
    c: [
      { l: "Settle the invoice and reopen bookings", tag: "FIN", e: { chest: -6, supply: 5 }, o: "The ticket office takes bookings again.", type: "good" },
      { l: "Broker a municipal cost-sharing deal", tag: "DIP", e: { domestic: -2, credibility: 3 }, o: "Two councils share the route while the third offers discounted onward bus fares.", type: "neutral" },
    ] },
};

// The next day's appointment is optional and coexists with the shuffled local event.
export const appointments: Record<string, { note: string; action: AnyRecord }> = {
  familyCare: { note: "Your family has a little breathing room after yesterday. Someone offers to share tomorrow’s care duties if you can work out the handover.",
    action: { l: "Arrange the family care handover", tag: "CARE", strategy: "family", e: { familyStability: 5, stress: -4, cash: -2 }, m: {}, o: "A relative takes the next morning shift. The written handover saves a second trip." } },
  familyBudget: { note: "Yesterday’s household decision left a paper trail. A family member has time to go over the receipts with you.",
    action: { l: "Set aside the next bill payment", tag: "FIN", strategy: "money", e: { cash: -3, debt: -6, stress: -2 }, m: {}, o: "You settle part of the oldest bill and agree which expense can wait until payday." } },
  familyTravel: { note: "Your travel arrangements worked yesterday. A neighbor on the same shift asks whether the two households could share next week’s trips.",
    action: { l: "Split next week’s travel costs", tag: "LOG", strategy: "supplies", e: { cash: -2, fuelAccess: 5, emergencyPreparedness: 3 }, m: { fuel: -1 }, o: "Two households split a fare and keep the numbers of the drivers who agreed." } },
  familyHousing: { note: "The person who helped with yesterday’s housing arrangements calls back. They can put the agreement in writing while everyone remembers the terms.",
    action: { l: "Confirm the household agreement", tag: "HOME", strategy: "family", e: { housingSecurity: 5, migrationReadiness: 3, stress: -2 }, m: {}, o: "Both households keep a dated copy of the agreement and a named contact." } },
  humanitarianDamage: { note: "The aid desk kept yesterday’s list. A volunteer asks you to check which households still need a delivery.",
    action: { l: "Finish the missed deliveries", tag: "CARE", strategy: "community", e: { reputation: 6, foodSupply: 3, stress: 2 }, m: { food: -2 }, o: "Two families receive the parcels that came back unopened yesterday." } },
  financialContagion: { note: "The organizers you helped have a stack of receipts. They need a second pair of eyes before the reimbursement deadline.",
    action: { l: "Reconcile the neighborhood receipts", tag: "FIN", strategy: "money", e: { debt: -4, careerCapital: 4, stress: 2 }, m: { jobs: 1 }, o: "The fund releases the next batch of payments and credits your expenses." } },
  oilShock: { note: "Someone kept the travel roster you helped build. An early shift has opened up and three neighbors can share it.",
    action: { l: "Take the shared morning run", tag: "LOG", strategy: "community", e: { fuelAccess: 6, reputation: 3, stress: 2 }, m: { fuel: -2 }, o: "One driver makes three pickups and everyone reaches work before opening." } },
  refugeePressure: { note: "The housing desk calls back after yesterday’s work. A family would like someone to accompany them to a viewing.",
    action: { l: "Accompany the family to a viewing", tag: "CARE", strategy: "family", e: { reputation: 5, housingSecurity: 3, cash: -2 }, m: { rent: -1 }, o: "The family gets a written offer and the desk gives you a copy of the same tenancy checklist." } },
};
