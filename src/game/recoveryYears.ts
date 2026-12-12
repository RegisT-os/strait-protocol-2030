import { brief, option, type Brief } from "./regionalBriefings";

const priorities: Record<string, [string, string]> = {
  ukraine: ["district heating offices", "housing appeals panels"],
  gaza: ["clinic appointment desks", "water committees"],
  sudan: ["nutrition referral teams", "host district schools"],
  haiti: ["school kitchens", "farm cooperatives"],
  yemen: ["neighborhood bakeries", "water utilities"],
  myanmar: ["mobile teaching teams", "township workshops"],
};

export function recoveryYears(id: string, history: number[]): Brief[] {
  const [first, second] = priorities[id];
  const partner = history[0] === 0 ? first : second;
  return [
    brief("The funding cliff", `The emergency grant expires on Friday. The ${partner} need a six-month commitment before staff sign new contracts.`,
      option("Guarantee salaries from reserves", "Experienced staff stay. The board must replace the money before year-end.", { services: 8, reserves: -10 }),
      option("Seek a matched grant", "The donor takes half the bill and requests a detailed public audit.", { reserves: 8, trust: -5 })),
    brief("Who signs the register?", `The ${second} want residents to certify each completed project. Contractors say sign-off delays will drive out small firms.`,
      option("Give residents a binding vote", "The first disputed invoice returns to the contractor.", { trust: 10, services: -5 }),
      option("Accept independent certification", "Backlogged invoices clear before payday.", { services: 7, reserves: -5 })),
    brief("The lost quarter", "The city accountant has recovered an old payroll file. Several volunteers worked for three months without a contract.",
      option("Offer back pay", "The volunteers return for the winter rota.", { trust: 8, reserves: -9 }),
      option("Recognize time toward qualifications", "Paid traineeships open. Some workers still contest the arrears.", { services: 6, trust: -4 })),
    history[8] === 0
      ? brief("The wage guarantee comes due", "Your salary commitment has protected the roster. The finance office needs a replacement source of income.",
          option("Collect a temporary business levy", "The wage account balances. Merchants demand a sunset clause.", { reserves: 13, trust: -7 }),
          option("Delay the office renovation", "Payroll clears while staff keep working from shared desks.", { reserves: 8, services: -4 }))
      : brief("The donor audit", "The matching grant auditor asks to see procurement records that contain private family details.",
          option("Pay for a confidential review", "An independent reviewer clears the accounts.", { trust: 9, reserves: -6 }),
          option("Return the disputed installment", "The donor closes the case. The board loses part of its grant.", { reserves: -9, trust: 5, services: 4 })),
    brief("The night bus petition", `Workers at the ${first} cannot get home after the late shift. A cooperative offers a pilot route.`,
      option("Buy a six-month pass for staff", "Absences fall on the late shift.", { services: 9, reserves: -7 }),
      option("Move appointments into daylight", "Travel costs fall. Daytime queues grow.", { reserves: 6, services: -4 })),
    brief("The municipal boundary", "Two districts both pay for the same building. Each wants priority for its own residents.",
      option("Pool the waiting lists", "Residents secure a common set of rules.", { trust: 8, reserves: -4 }),
      option("Divide the lease by opening hours", "The councils stop paying twice. Some residents lose their usual slot.", { reserves: 10, trust: -5 })),
    brief("A year of temporary work", "Short contracts end this month. A workers’ association asks the board to turn them into permanent positions.",
      option("Convert the longest contracts", "The most experienced workers receive benefits.", { services: 8, reserves: -9 }),
      option("Offer a rotating fellowship", "New applicants get a chance. Mentors start training another intake.", { trust: 7, services: -4 })),
    brief("The first annual accounts", `The ${partner} have a surplus in one account and a backlog in another. A public hearing will decide how much discretion to grant them.`,
      option("Authorize a local budget", "The partner board gains control of its next annual allocation.", { trust: 10, reserves: -6 }),
      option("Create a central reserve", "Districts can apply for emergency funding through one office.", { reserves: 12, trust: -6 })),
    history[15] === 0
      ? brief("The neighborhood veto", "The board you empowered votes to keep a small branch open. The treasurer says it costs twice the city average per visit.",
          option("Respect the vote", "Residents keep their branch and the council pays the premium.", { trust: 9, reserves: -9 }),
          option("Offer a shared branch instead", "Two neighborhoods share staff. The board files a formal objection.", { services: 7, trust: -6 }))
      : brief("First call on the reserve", "Three districts claim the same emergency allocation. Only one application contains all the required paperwork.",
          option("Fund the complete application", "One project breaks ground while the others appeal.", { services: 9, trust: -5 }),
          option("Pay for application help", "All districts enter the review on equal terms.", { trust: 9, reserves: -6 })),
    brief("The rental squeeze", "A new employer is hiring, but the nearest rooms now cost more than a starting wage.",
      option("Offer a deposit fund", "New hires can move close to work.", { services: 7, reserves: -6 }),
      option("Negotiate a transport allowance", "The employer shares costs and receives a temporary fee waiver.", { trust: 6, reserves: -3 })),
    brief("A school without records", "A returning class has attendance books but few certificates. The new college has one week to finalize admissions.",
      option("Fund oral assessments", "Teachers certify the first intake in person.", { services: 8, reserves: -7 }),
      option("Reserve places for a term", "Applicants have time to find documents. Places remain empty for now.", { trust: 7, services: -4 })),
    brief("The cooperative tender", `A locally owned supplier bids for the ${second} contract. Its bid is higher, but it offers paid apprenticeships.`,
      option("Accept the apprenticeship clause", "The first graduates begin paid placements.", { trust: 8, reserves: -8 }),
      option("Keep the lowest compliant bid", "The council saves money and postpones training.", { reserves: 11, trust: -5 })),
    brief("The quiet months", "A small contractor offers to inspect every public building before the next wet season. The work means temporary closures.",
      option("Close one building at a time", "Staff learn which repairs must happen first.", { services: -5, reserves: 8 }),
      option("Fund evening inspections", "All counters stay open during working hours.", { services: 8, reserves: -7 })),
    history[11] === 0 && history[8] === 0
      ? brief("The levy expires", "Merchants bring the sunset promise from your first year. The payroll still depends on part of the levy.",
          option("End the levy on schedule", "The merchants withdraw their petition.", { trust: 11, reserves: -10 }),
          option("Renew for one quarter", "The city meets payroll, but the petition returns.", { reserves: 9, trust: -9 }))
      : brief("The unspent balance", "An external funder offers to convert unused capital funds into operating money if the council publishes a cost register.",
          option("Open the books", "Residents can compare costs across districts.", { trust: 6, reserves: 7, services: -5 }),
          option("Finish the capital works", "The last temporary counter moves into a permanent building.", { services: 10, reserves: -5 })),
    brief("Election week", `The ${first} and ${second} want candidates to sign a common service promise. The finance office says only one program has guaranteed funding.`,
      option("Publish a costed two-year pledge", "Voters see the price of each commitment.", { trust: 10, reserves: -7 }),
      option("Guarantee a smaller core program", "The next board inherits a cash buffer and fewer opening hours.", { reserves: 10, services: -6 })),
    brief("The keys to the city", `The elected council takes office tomorrow. Representatives from the ${partner} arrive with an unsigned charter and the original meeting minutes.`,
      option("Transfer the charter to resident trustees", "The trustees sign in public and publish their first meeting date.", { trust: 11, reserves: -5 }),
      option("Create a permanent municipal office", "A salaried clerk opens the public register on Monday.", { services: 10, reserves: -6 })),
  ];
}
