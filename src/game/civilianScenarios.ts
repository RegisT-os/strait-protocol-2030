import type { AnyRecord } from "./engine";

export const civicBriefings: AnyRecord[] = [
  {
    a: 1, t: "The Last Ferry Voucher",
    b: "A relief fund can cover one more week of ferry fares. Shift workers want a flat discount. Island clinics want every voucher reserved for patients and carers.",
    i: "A blanket discount is quick to issue. Checking appointments takes staff time but gets scarce seats to patients.",
    c: [
      { l: "Reserve seats for clinic visits", tag: "HUM", e: { credibility: 5, supply: -2 }, o: "The dialysis ward fills its morning list. Workers on the same boat still pay full fare.", type: "good" },
      { l: "Cut fares for every passenger", tag: "FIN", e: { economy: 4, chest: -5 }, o: "The dawn crossing fills before the ticket office opens. Employers report fewer missed shifts.", type: "neutral" },
    ],
  },
  {
    a: 1, t: "A Bulletin in Six Languages",
    b: "The first relief bulletin is ready in one language. Volunteer editors can deliver five more editions tomorrow. People are already queuing at yesterday's collection point.",
    i: "Local radio can take corrections this afternoon. Printed notices will stay on walls for days.",
    c: [
      { l: "Pay local radio interpreters", tag: "HUM", e: { chest: -4, credibility: 5 }, o: "Callers hear the new address before the evening queue forms.", type: "good" },
      { l: "Print a pictorial map today", tag: "LOG", e: { supply: -3, global: 3 }, o: "Shopkeepers post maps in their windows. Volunteers pencil in the opening hours.", type: "neutral" },
    ],
  },
  {
    a: 3, t: "Receipts Without a Bank",
    b: "Small grocers have accepted relief vouchers for weeks. Their wholesalers want cash on Friday, and the reimbursement office is still counting paper slips.",
    i: "An advance keeps shops trading. Paying verified claims first leaves some districts waiting.",
    c: [
      { l: "Advance half of each claim", tag: "FIN", e: { economy: 5, chest: -6 }, o: "Shopkeepers place their Friday orders. Auditors inherit a stack of estimates.", type: "neutral" },
      { l: "Send clerks to the smallest shops first", tag: "LOG", e: { supply: -3, credibility: 5 }, o: "Corner shops settle up in person while the chains carry another week of debt.", type: "good" },
    ],
  },
  {
    a: 3, t: "Cold Storage Auction",
    b: "A warehouse offers its last refrigerated floor to the relief board. Fishing cooperatives already promised buyers a full catch and want to share the lease.",
    i: "A shared lease leaves less room for donated food. An exclusive lease could idle the fishing crews.",
    c: [
      { l: "Split the floor with cooperatives", tag: "ECO", e: { economy: 5, supply: -2 }, o: "Fish buyers return to the quay. Relief kitchens switch part of their order to dry goods.", type: "neutral" },
      { l: "Rent the floor for relief kitchens", tag: "HUM", e: { chest: -5, supply: 5 }, o: "Kitchens take all the fresh deliveries. Crews sell their catch locally at a discount.", type: "good" },
    ],
  },
  {
    a: 5, t: "A Term Away from Home",
    b: "Displaced students have transcripts from schools that have closed. Host colleges have empty desks but cannot verify the credits before term starts.",
    i: "Provisional admission needs funding. A common recognition agreement takes time to negotiate.",
    c: [
      { l: "Fund a provisional term", tag: "HUM", e: { chest: -5, credibility: 5 }, o: "Students join classes on Monday with one term to recover their records.", type: "good" },
      { l: "Negotiate shared credit rules", tag: "DIP", e: { global: 5, economy: -2 }, o: "Registrars agree on one form. The first intake misses orientation.", type: "neutral" },
    ],
  },
  {
    a: 5, t: "The Guesthouse Register",
    b: "Guesthouses sheltering displaced families are running out of credit. Owners ask for payment per occupied room. Family advocates want grants that travel with the guest.",
    i: "Room contracts secure beds now. Portable grants let families move closer to work.",
    c: [
      { l: "Guarantee a month of rooms", tag: "FIN", e: { chest: -6, credibility: 5 }, o: "Owners extend bookings through the month and stop asking families for deposits.", type: "good" },
      { l: "Issue portable housing grants", tag: "HUM", e: { economy: 4, chest: -4 }, o: "Families begin moving closer to jobs. Several guesthouses release their reserved rooms.", type: "neutral" },
    ],
  },
];

export const neighborhoodEvents = [
  { t: "The Satellite Weather Gap", d: "A missing satellite pass leaves the ferry forecast blank. The harbor office posts a revised timetable on paper while families wait for news.", e: { fuelAccess: -3, stress: 2 }, m: { fuel: 2 } },
  { t: "The Midnight Alert", d: "A clipped recording claims the nuclear alert has changed. The city has published a dated correction, but many people in your building have only heard the clip.", e: { morale: -3, stress: 3 }, m: {} },
  { t: "School Kitchen Opens", d: "Teachers turn the canteen into an evening meal service. Parents take turns carrying pots back to the flats.", e: { foodSupply: 5, familyStability: 2 }, m: { food: -2 } },
  { t: "The Last Bus Moves Up", d: "The last bus now leaves before the late shift ends. A shared taxi home would cost half an hour's wages.", e: { cash: -3, stress: 3 }, m: { fuel: 2 } },
  { t: "Repair Café Saturday", d: "A retired electrician sets up a folding table. By lunchtime half the street has brought a broken fan or kettle.", e: { emergencyPreparedness: 4, morale: 3 }, m: {} },
  { t: "Payday Slips", d: "The payroll office posts a handwritten promise to pay on Monday. The rent collector still comes on Friday.", e: { cash: -4, debt: 2 }, m: { jobs: -2 } },
  { t: "Pharmacy Pickup Circle", d: "Neighbors coordinate prescription pickups so one person can queue for the whole block.", e: { medicineAccess: 5, reputation: 2 }, m: { medicine: -2 } },
  { t: "Rain Through the Ceiling", d: "A hard shower exposes a cracked seal upstairs. The landlord sends buckets while the building waits for a roofer.", e: { housingSecurity: -4, stress: 2 }, m: { rent: 1 } },
  { t: "Library Night Shift", d: "The library keeps its computers on until midnight. Workers share charging sockets and help each other file forms.", e: { internetAccess: 5, careerCapital: 2 }, m: {} },
  { t: "Market Day Swap", d: "Stallholders offer unsold produce in exchange for help unloading. The community kitchen is also looking for someone to collect its crates.", e: { foodSupply: 4, health: -1 }, m: { food: -2 } },
];
