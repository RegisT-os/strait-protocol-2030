import type { StatMap } from "./engine";

type Option = { label: string; outcome: string; effects: StatMap };
export type Brief = { title: string; body: string; options: Option[] };
export type Theater = {
  name: string; city: string; center: [number, number]; context: string; source: string; citation: string;
  premise: string; mandate: string; opening: StatMap; legacy: [string, string]; briefs: Brief[];
};
export const option = (label: string, outcome: string, effects: StatMap): Option => ({ label, outcome, effects });
export const brief = (title: string, body: string, ...options: Option[]): Brief => ({ title, body, options });

export const worldCampaigns: Record<string, Theater> = {
  ukraine: {
    name: "Ukraine", city: "Kyiv", center: [30.52, 50.45],
    context: "In Russia’s war against Ukraine, the UN Human Rights Monitoring Mission recorded more civilian casualties in October 2026 than in October 2025.",
    source: "https://ukraine.ohchr.org/en/Protection-of-Civilians-in-Armed-Conflict-October-2026",
    citation: "OHCHR · 16 November 2026", mandate: "Chair a municipal recovery board balancing winter services, displaced residents’ claims and international financing.",
    premise: "In this imagined settlement, municipalities regain access to damaged housing and donors release a first reconstruction installment.",
    opening: { services: 38, trust: 48, reserves: 58 }, legacy: ["The heating crews you paid earlier still hold maintenance contracts.", "The household grant register gives the rebuilding office a verified address list."],
    briefs: [
      brief("Heat before the first frost", "The municipal budget can cover a heating repair crew or emergency rent support. Tenants in damaged buildings need both.",
        option("Retain the heating crews", "Two districts regain heat. Tenants who moved away still face a second rent bill.", { services: 12, reserves: -9 }),
        option("Pay displaced tenants directly", "Families stay near work and school while the repair list grows.", { trust: 11, services: -3, reserves: -5 })),
      brief("Credits across borders", "Schools abroad offer to transfer students’ records. Teachers need paid time to reconcile subjects and languages.",
        option("Fund a joint transcript desk", "Returning pupils can enroll at their existing grade level.", { services: 6, trust: 5, reserves: -6 }),
        option("Accept provisional enrollment", "Classes open quickly. Counselors inherit a backlog of disputed credits.", { trust: 7, reserves: 3, services: -3 })),
      brief("The donor guarantee", "An international lender wants a city guarantee for a housing loan. Several small towns ask to share it.",
        option("Pool the guarantee across towns", "Smaller councils can borrow, with part of the city budget held in reserve.", { trust: 9, reserves: -7 }),
        option("Limit borrowing to inspected homes", "The guarantee costs less and the towns outside the survey wait.", { reserves: 9, trust: -5 })),
      brief("Who gets keys first?", "The first repaired apartments are ready. Former tenants and families still in temporary housing both qualify.",
        option("Open a public needs hearing", "Residents can challenge the waiting list before keys change hands.", { trust: 10, reserves: -5 }),
        option("Honor the existing tenancy list", "Handover starts immediately. New arrivals ask for a second allocation.", { services: 9, trust: -3 })),
      brief("Paying for the second winter", "The external grant covers construction. Keeping the buildings warm next year is a municipal expense.",
        option("Create a maintenance fund", "Buildings receive multiyear service contracts.", { services: 12, reserves: -8 }),
        option("Agree on income-based contributions", "Residents help finance heating, with waivers for the lowest incomes.", { reserves: 9, trust: 3 })),
      brief("Sign the reconstruction ledger", "Town councils must agree how to close the first funding round.",
        option("Audit the unfinished repairs", "The published backlog gives residents a basis for the next budget hearing.", { trust: 10, reserves: -4 }),
        option("Carry funds into next year's repairs", "Contractors retain working capital and the public review moves to next quarter.", { reserves: 8, services: 5, trust: -4 })),
    ],
  },
  gaza: {
    name: "Gaza", city: "Gaza City", center: [34.47, 31.50],
    context: "OCHA reported continuing Israeli airstrikes, shooting and shelling in Gaza, critical fuel shortages affecting health services, and a large gap in winter shelter assistance.",
    source: "https://www.ochaopt.org/content/humanitarian-situation-report-3-december-2026",
    citation: "OCHA · 3 December 2026 report", mandate: "Coordinate a civilian relief board balancing clinic continuity, shelter and the terms of reconstruction grants.",
    premise: "In this imagined postwar period, sustained civilian access allows repairs to begin. Housing claims and the terms of donor oversight remain unsettled.",
    opening: { services: 26, trust: 45, reserves: 53 }, legacy: ["Clinic electricians can now service the repaired maternity ward.", "The outreach team knows which neighborhoods lost access to appointments."],
    briefs: [
      brief("A clinic through the weekend", "A relief grant can keep a clinic open late or pay outreach teams to visit patients who cannot travel.",
        option("Extend clinic hours", "Evening appointments resume. Patients farther away still need transport.", { services: 14, reserves: -9 }),
        option("Pay neighborhood outreach teams", "Patients receive follow-up visits and staff record unmet referrals.", { trust: 12, services: 3, reserves: -6 })),
      brief("Shelter before the rain", "Families in temporary shelters ask for replacement coverings. Builders propose repairing a smaller number of homes.",
        option("Replace the damaged coverings", "More families get a dry room this week.", { trust: 9, services: 4, reserves: -7 }),
        option("Repair habitable homes", "A smaller group moves indoors and the repair stock lasts longer.", { services: 10, trust: -3, reserves: 2 })),
      brief("One ledger for several donors", "Relief agencies submit overlapping funding requests. Residents ask who can correct missing names.",
        option("Fund a local appeals desk", "Residents can challenge omissions before the next distribution.", { trust: 10, reserves: -5 }),
        option("Negotiate pooled procurement", "Suppliers accept one invoice and release another shipment.", { reserves: 8, services: 5 })),
      brief("The first housing register", "Many displaced families lack complete paperwork for damaged homes.",
        option("Accept witnessed occupancy claims", "More tenants can enter claims and caseworkers have more hearings to schedule.", { trust: 12, reserves: -6 }),
        option("Fund document replacement first", "The claims office gets a durable register. Some applications take longer.", { services: 9, trust: -2 })),
      brief("Keep the water running", "The repair grant will cover pumps. Operators still need salaries when the grant expires.",
        option("Guarantee operator wages", "Technicians stay through the next maintenance cycle.", { services: 12, reserves: -9 }),
        option("Pool maintenance costs with partners", "A shared account opens after another round of negotiations.", { reserves: 9, trust: -2 })),
      brief("The reconstruction compact", "Municipal staff and donors must choose how residents can oversee the next building contracts.",
        option("Seat tenant representatives", "People waiting for homes can question spending at each review.", { trust: 12, reserves: -4 }),
        option("Tie payments to completed repairs", "Inspectors release funds as housing blocks reopen.", { reserves: 6, services: 7, trust: -2 })),
    ],
  },
  sudan: {
    name: "Sudan", city: "Khartoum", center: [32.56, 15.50],
    context: "The UN in Sudan described how stabilization centres treat children with complicated severe acute malnutrition amid displacement and disruption to health services.",
    source: "https://sudan.un.org/en/326942-stabilization-centres-lifeline-children-complicated-severe-acute-malnutrition-sudan",
    citation: "United Nations in Sudan · 30 November 2026", mandate: "Work with local responders on nutrition care, disrupted livelihoods and voluntary returns.",
    premise: "In this imagined postwar period, civilian councils begin restoring services. Some families want to return while others choose to remain in their host communities.",
    opening: { services: 30, trust: 51, reserves: 47 }, legacy: ["The funded ward can take referrals from reopened village clinics.", "The community referral roster now doubles as a register for follow-up care."],
    briefs: [
      brief("The referral gap", "A stabilization ward needs staff. Families far from the ward need help reaching it.",
        option("Fund another clinical shift", "The ward accepts more admissions and keeps its trained staff.", { services: 13, reserves: -8 }),
        option("Cover family referral costs", "More families attend follow-up appointments; the ward remains crowded.", { trust: 11, services: 4, reserves: -6 })),
      brief("A classroom in the host district", "Displaced pupils and local pupils share a crowded building. Parents disagree about splitting the timetable.",
        option("Pay for a second teaching shift", "Both groups keep their places and teachers receive extra pay.", { services: 10, reserves: -7 }),
        option("Let parents design a shared timetable", "The district keeps one teaching budget and gives both communities a vote.", { trust: 10, reserves: 3, services: -2 })),
      brief("Cash or grain", "A relief board must decide how much purchasing power to put in households’ hands as markets reopen unevenly.",
        option("Issue market vouchers", "Traders resume orders where stalls are open.", { trust: 8, reserves: 4 }),
        option("Buy staples for community kitchens", "Families without nearby shops receive meals.", { services: 12, reserves: -7 })),
      brief("The return grant", "The first recovery grant is restricted to families who return. Host communities ask for continued support too.",
        option("Make support portable", "Families can choose where to live without forfeiting assistance.", { trust: 12, reserves: -7 }),
        option("Negotiate a separate host fund", "Host schools get a budget while the return grant opens on schedule.", { services: 8, reserves: 4, trust: -2 })),
      brief("Competing land records", "A returning family and a current occupant both present a claim. Other households are watching the first hearing.",
        option("Pay for local mediation", "Both households can be heard before the council registers a claim.", { trust: 11, reserves: -5 }),
        option("Offer interim rental support", "Both families have shelter while the records office reviews the papers.", { services: 11, reserves: -8 })),
      brief("Who runs the clinic next year?", "The emergency grant ends in a month. The district can take staff onto payroll or share a service contract with nearby towns.",
        option("Move staff onto district payroll", "Residents keep a familiar team and the council takes on recurring costs.", { trust: 6, services: 8, reserves: -8 }),
        option("Share the service contract", "Three towns finance the next year and publish a common clinic schedule.", { reserves: 10, services: 4 })),
    ],
  },
};

// Each pair revisits the opening allocation. The last hearing closes the extended run.
export const recoveryHearings: Record<string, [Brief, Brief, Brief]> = {
  ukraine: [
    brief("The district boiler warranty", "The heating crews retained in the first week have kept their maintenance logs. A contractor disputes who should pay for a failed pump.",
      option("Fund the replacement and pursue the warranty", "Heat returns before the hearing; the board carries the cost until the claim is settled.", { services: 9, reserves: -7 }),
      option("Ask neighboring towns for a loaned pump", "Two councils pool their spare parts and agree to rotate the reserve pump.", { trust: 7, services: 4, reserves: -2 })),
    brief("Two addresses, one rent grant", "A review of your original tenant grants finds families paying rent in one town while repairing homes in another.",
      option("Extend the overlap allowance", "Families can keep their rooms until repairs pass inspection.", { trust: 10, reserves: -7 }),
      option("Transfer each grant on handover", "Housing offices share the handover date and fewer payments lapse.", { services: 7, reserves: 3 })),
    brief("The first elected tenants’ board", "Residents of the repaired blocks have elected delegates. They ask for control of the maintenance budget before the international grant closes.",
      option("Delegate the budget with quarterly accounts", "Residents approve repairs at their first open meeting.", { trust: 10, reserves: -3 }),
      option("Guarantee a service contract for another year", "Heating and lift inspections stay on a published schedule.", { services: 11, reserves: -6 })),
  ],
  gaza: [
    brief("The evening ward rota", "The clinic you kept open now handles referrals from three neighborhoods. The evening nurses ask whether childcare counts as a service cost.",
      option("Fund childcare alongside the evening rota", "Staff retain their shifts and the evening ward stays open.", { services: 10, reserves: -7 }),
      option("Offer shorter shifts chosen by staff", "Nurses design a roster together; some evening appointments move to mornings.", { trust: 9, services: -2, reserves: 3 })),
    brief("The missing referral slips", "Outreach workers from the original program find patients who never received their clinic referrals after moving.",
      option("Give each family a portable referral copy", "Patients can book at a second clinic without repeating intake.", { services: 9, trust: 3, reserves: -5 }),
      option("Keep the outreach teams on follow-up duty", "Families get a familiar contact even when their address changes.", { trust: 10, reserves: -6 })),
    brief("The morning the water budget expires", "A repaired pumping station has one payroll left. Residents and the utility must agree who certifies that water actually reaches the end of the line.",
      option("Pay against resident-verified delivery", "Block representatives countersign the monthly service record.", { trust: 10, reserves: 2 }),
      option("Underwrite the next payroll now", "Operators keep the pumps running while the review proceeds.", { services: 12, reserves: -8 })),
  ],
  sudan: [
    brief("A ward ready for discharge", "The ward you staffed can now discharge more children. Families ask how to collect follow-up nutrition supplies outside the district centre.",
      option("Pay village clinics to handle follow-ups", "More families complete their visits close to home.", { services: 10, reserves: -6 }),
      option("Offer travel support to caregivers", "Caregivers keep appointments with staff they know.", { trust: 9, reserves: -4 })),
    brief("The referral fund’s last receipts", "Families who used your travel fund bring receipts from journeys that crossed district lines. Two councils disagree about reimbursement.",
      option("Honor the receipts across district lines", "Families recover their expenses while the councils settle accounts.", { trust: 12, reserves: -7 }),
      option("Negotiate a shared referral budget", "Clinics receive a standing allowance for future cross-district journeys.", { services: 6, reserves: 4 })),
    brief("A school with two catchment areas", "Host families and returning households share a rebuilt school. The next operating grant depends on the enrollment rule they adopt.",
      option("Count children where they attend", "Funding follows actual class rolls, including families still deciding where to live.", { services: 7, trust: 6, reserves: -4 }),
      option("Guarantee a minimum grant to both districts", "Both councils keep teachers on payroll while households resettle.", { reserves: -6, services: 11 })),
  ],
};
