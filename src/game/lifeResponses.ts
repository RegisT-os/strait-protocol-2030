import type { AnyRecord, StatMap } from "./engine";

type Response = [label: string, outcome: string, effects: StatMap];
type Situation = { pressure: string; shared: Response; household: Response };

const situations: Record<string, Situation> = {
  "The Satellite Weather Gap": {
    pressure: "oilShock",
    shared: ["Post the ferry updates at each bus stop", "Commuters share the new sailing times. The bus company cancels two empty shuttle runs.", { stress: 2, reputation: 4 }],
    household: ["Rebook the family crossing", "The harbor clerk moves your tickets to a confirmed sailing.", { cash: -2, fuelAccess: 5 }],
  },
  "The Midnight Alert": {
    pressure: "humanitarianDamage",
    shared: ["Read the city correction on community radio", "Listeners call their neighbors with the dated bulletin. The clinic switchboard has room for patient calls again.", { stress: 2, reputation: 4 }],
    household: ["Call home with the verified bulletin", "Your family hears the full announcement and agrees where to check for the next one.", { familyStability: 5, stress: -3 }],
  },
  "School Kitchen Opens": {
    pressure: "humanitarianDamage",
    shared: ["Take the canteen delivery round", "The cooks add housebound residents to tomorrow’s list.", { stress: 2, reputation: 4 }],
    household: ["Collect supper for the family", "Dinner is ready before the evening shift.", { foodSupply: 5, familyStability: 3 }],
  },
  "Rolling Blackout": {
    pressure: "humanitarianDamage",
    shared: ["Organize shared refrigerator space", "The grocer keeps a shelf on backup power for residents’ perishables.", { foodSupply: -2, reputation: 4 }],
    household: ["Cook what will spoil tonight", "There are packed meals for tomorrow and less food to throw away.", { foodSupply: 5, stress: -2 }],
  },
  "Bank Queue Shock": {
    pressure: "financialContagion",
    shared: ["Help the credit union run a bill clinic", "Shopkeepers leave with signed payment extensions they can show their suppliers.", { stress: 3, reputation: 5 }],
    household: ["Arrange an extension on your bills", "The landlord agrees to split this month’s payment.", { cash: 4, stress: -3 }],
  },
  "Fuel Ration Line": {
    pressure: "oilShock",
    shared: ["Pair delivery riders for shared pickups", "Two shops now get their parcels from one trip to the depot.", { fuelAccess: -2, reputation: 4 }],
    household: ["Combine the household errands", "One trip covers groceries and the pharmacy.", { fuelAccess: 5, familyStability: 2 }],
  },
  "Clinic Shortage": {
    pressure: "humanitarianDamage",
    shared: ["Staff the clinic’s callback desk", "Patients hear which pharmacy can fill their prescription before they travel.", { stress: 3, reputation: 4 }],
    household: ["Book a refill review for your family", "The pharmacist finds an appointment before the last refill runs out.", { medicineAccess: 6, cash: -2 }],
  },
  "Port Delay": {
    pressure: "humanitarianDamage",
    shared: ["Pool produce orders for the kitchens", "The kitchens take one delivery and divide the crates while the produce is fresh.", { cash: -3, reputation: 4 }],
    household: ["Plan meals around dry goods", "The household can wait another few days for fresh deliveries.", { foodSupply: 5, cash: -2 }],
  },
  "Curfew Rumor": {
    pressure: "financialContagion",
    shared: ["Check opening hours for the traders’ bulletin", "Shopkeepers confirm their hours together and cancel a wave of early closures.", { stress: 2, reputation: 3 }],
    household: ["Confirm tomorrow’s shift with work", "Your supervisor calls back with a start time.", { jobSecurity: 4, stress: -2 }],
  },
  "Evacuation Chat Flood": {
    pressure: "refugeePressure",
    shared: ["Help the housing desk confirm available rooms", "Families get a dated list of hosts who answered the phone.", { stress: 3, reputation: 4 }],
    household: ["Confirm a place to stay with relatives", "Your family has a named contact and a spare room.", { migrationReadiness: 6, stress: -2 }],
  },
  "Community Aid Table": {
    pressure: "humanitarianDamage",
    shared: ["Take the closing shift at the aid table", "The late shift can collect groceries after work for the first time.", { foodSupply: -2, reputation: 5 }],
    household: ["Pick up the staples you need", "You take enough for two meals and leave the rest for the next family.", { foodSupply: 5, morale: 2 }],
  },
  "The Last Bus Moves Up": {
    pressure: "oilShock",
    shared: ["Set up a late-shift carpool", "Coworkers start sharing the trip home and keep the roster for next week.", { cash: -3, reputation: 5 }],
    household: ["Swap onto an earlier shift", "You can catch the bus home in daylight.", { fuelAccess: 4, stress: -3 }],
  },
  "Repair Café Saturday": {
    pressure: "financialContagion",
    shared: ["Run the repair café intake desk", "The volunteers clear a second table of small appliances that people would have had to replace.", { stress: 2, reputation: 4 }],
    household: ["Bring your broken fan for repair", "A new switch gets the fan through another summer.", { cash: 3, morale: 3 }],
  },
  "Payday Slips": {
    pressure: "financialContagion",
    shared: ["Gather wage claims for the workers’ fund", "The fund clears a batch of advances before rent comes due.", { stress: 3, reputation: 4 }],
    household: ["Request a payroll advance", "The office transfers part of your wages before Friday.", { cash: 6, stress: -2 }],
  },
  "Pharmacy Pickup Circle": {
    pressure: "humanitarianDamage",
    shared: ["Take the pickup round for the block", "The pharmacist keeps the group list for the next refill day.", { fuelAccess: -2, reputation: 4 }],
    household: ["Put your refill on the pickup list", "A neighbor brings your prescription home with theirs.", { medicineAccess: 5, stress: -2 }],
  },
  "Rain Through the Ceiling": {
    pressure: "refugeePressure",
    shared: ["Collect repair claims for the whole building", "The housing office approves a group repair before families have to move out.", { stress: 3, reputation: 4 }],
    household: ["Patch the leak above your bed", "The bedroom stays dry through the next shower.", { cash: -3, housingSecurity: 6 }],
  },
  "Library Night Shift": {
    pressure: "financialContagion",
    shared: ["Help workers file wage claims online", "The librarian adds a regular drop-in hour for workers missing a paycheck.", { stress: 2, careerCapital: 3 }],
    household: ["Reserve a computer for your own work", "You send your paperwork before the connection at home cuts out.", { jobSecurity: 4, internetAccess: 3 }],
  },
  "Market Day Swap": {
    pressure: "humanitarianDamage",
    shared: ["Arrange a standing pickup for spare produce", "Vendors set aside a crate for the community kitchen at closing time.", { health: -2, reputation: 5 }],
    household: ["Trade an hour of unloading for groceries", "You carry home enough vegetables for the weekend.", { health: -1, foodSupply: 6 }],
  },
};

const householdCallbacks = { humanitarianDamage: "familyCare", financialContagion: "familyBudget", oilShock: "familyTravel", refugeePressure: "familyHousing" };

export function localResponses(title: string, impact: StatMap): AnyRecord[] {
  const situation = situations[title];
  if (!situation) return [];
  const { shared, household, pressure } = situation;
  const relief = Math.min(3, 15 + (impact[pressure] || 0));
  return [
    { l: shared[0], appointmentKey: pressure, o: shared[1], e: shared[2], tag: "CARE", strategy: "community", impact: relief ? { [pressure]: -relief } : {} },
    { l: household[0], appointmentKey: householdCallbacks[pressure], o: household[1], e: household[2], tag: "HOME", strategy: "family" },
  ];
}
