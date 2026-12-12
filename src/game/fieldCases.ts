import { brief, option } from "./regionalBriefings";

const local: Record<string, [string,string,string]> = {
  ukraine: ["district heating crews", "tenants in temporary housing", "restore heat to another apartment block"],
  gaza: ["clinic electricians", "families waiting for referrals", "reopen a maternity room"],
  sudan: ["nutrition teams", "parents traveling from rural clinics", "restart weekly child health visits"],
  haiti: ["school cooks", "pupils without meal cards", "serve a second lunch sitting"],
  yemen: ["bakery workers", "families waiting for subsidized bread", "resume morning deliveries"],
  myanmar: ["mobile teachers", "children who have missed a term", "open another temporary classroom"],
};

// Each file has two continuations. The first decision determines who returns to the board.
function files(id: string) {
  const [crew, people, goal] = local[id];
  return [
    ["The names left off the list", `The first allocation missed ${people}. The ${crew} offer to work an extra shift.`,
      "Pay for the extra shift", "Keep the original roster", "The extra shift reaches the missing families. Staff ask for time off.", "Families queue overnight and ask for a separate intake."],
    ["A room with two keys", "A community hall is both a registration desk and a dormitory. The night occupants have nowhere to store their belongings.",
      "Rent a second room", "Divide the hall at noon", "The landlord wants a deposit before renewing.", "Three bags go missing during the changeover. Residents demand a lockable room."],
    ["Receipts in the rain", "Water has ruined a box of receipts. A supplier needs proof of delivery to pay its drivers.",
      "Advance the drivers their pay", "Wait for duplicate receipts", "The drivers return. The auditor wants every cash payment reconciled.", "Two drivers leave. Remaining staff ask for help with the longer route."],
    ["The return queue", `A bus arrives with ${people}. Staff already promised the last appointments to local residents.`,
      "Open a temporary counter", "Honor existing appointments", "The counter empties the queue but its temporary lease expires tomorrow.", "The arrivals sleep outside. A neighborhood association offers its meeting room."],
    ["A missing signature", "An owner living abroad cannot sign a lease release. Six households are ready to move in.",
      "Underwrite a short lease", "Leave the units vacant", "Families move in. The owner now wants a written guarantee.", "An empty building appears in the papers beside a crowded shelter. Tenants request a public inquiry."],
    ["The last delivery", `The ${crew} have one chance to order supplies before the depot changes hands.`,
      "Prepay the next shipment", "Use existing stocks", "The shipment arrives early and needs dry storage.", "Supplies run out. A local cooperative offers replacements on credit."],
    ["The hearing nobody attended", "Only landlords made it to a weekday hearing. Shift workers want the vote reopened.",
      "Pay for a weekend sitting", "Certify the weekday vote", "Workers overturn the vote. Landlords challenge the new minutes.", "Workers refuse the new fees. Collectors request a second hearing."],
    ["The grant deadline", `A foundation offers equipment to help ${goal}. It will cover the purchase but no running costs.`,
      "Commit to maintenance", "Decline the equipment", "The equipment arrives without translated manuals. Staff need training.", "The foundation moves on. A workshop offers to refurbish old equipment."],
    ["Two pay scales", "New recruits earn more than staff who stayed through the emergency. The first joint payslip goes out tonight.",
      "Equalize take-home pay", "Keep separate contracts", "Senior staff stay. The new rate also applies to overtime.", "Supervisors stop mentoring new recruits. Trainees need another instructor."],
    ["An address that no longer exists", `The system rejects applications from ${people} who cannot prove their former address.`,
      "Hire traveling verifiers", "Keep the address rule", "Verifiers find several households sharing one address. Each needs a separate file.", "Rejected applicants file a joint appeal. The clerk needs an interpreter."],
    ["The unpaid placement", "A college offers trainees for the front desk. Only students with family support can afford the commute.",
      "Cover travel expenses", "Accept local applicants only", "Enrollment doubles. There are too few mentors.", "Three desks remain empty. The college offers a shorter teaching day."],
    ["A disputed invoice", "The accounts clerk finds two prices for the same delivery. The supplier threatens to suspend its next run.",
      "Pay the undisputed portion", "Freeze the account", "Deliveries resume under a provisional contract. A review is due.", "The supplier suspends service. Smaller firms offer a temporary replacement."],
    ["The school gate", "The only bus that stops at the public office leaves ten minutes before school closes.",
      "Add a late departure", "Keep the timetable", "Parents ride the late bus. The operator asks for a minimum fare guarantee.", "Parents miss their appointments. The school offers a weekly visiting desk."],
    ["The shared roof", `Rain leaks into a building used by the ${crew}. The other tenant disputes responsibility.`,
      "Commission immediate repairs", "Move staff downstairs", "The roof holds. The other tenant refuses its share of the bill.", "The ground floor fills up. Staff ask to rent space across the street."],
    ["A quiet resignation", "An experienced coordinator leaves with the only complete set of district contacts in her notebook.",
      "Buy a handover period", "Promote her deputy today", "The handover reveals missing consent forms. An archivist offers help.", "The deputy loses touch with three districts. The districts request a liaison."],
    ["Unfinished work", `A contractor promised to ${goal} before the annual accounts closed. The final inspection failed.`,
      "Bring in a second firm", "Enforce the original warranty", "The second firm completes the work. Two companies now claim the final payment.", "The warranty hearing is postponed. Residents request temporary facilities."],
    ["The morning after the vote", "Two losing candidates contest the neighborhood committee roll. Their observers have stopped attending meetings.",
      "Finance a recount", "Stand by the result", "The recount confirms a one-vote margin. Observers want signed copies.", "A rival committee starts issuing its own letters. The registrar proposes mediation."],
    ["Rooms by the week", `A landlord offers weekly rooms to the ${crew} at twice the old rate. The next shift starts tomorrow.`,
      "Guarantee the first month", "Rely on commuting", "Staff arrive on time. The landlord asks for a renewal deposit.", "The early shift opens late. A driver offers a dawn pickup."],
    ["The lost year", "Students who cared for relatives during the emergency have no attendance records.",
      "Fund a bridging course", "Require another term", "Students pass the course but need accredited exams.", "Older pupils start leaving school. Teachers propose evening lessons."],
    ["The smallest bidder", "A family business wins its first public contract but cannot afford materials until the first payment.",
      "Advance a materials deposit", "Insist on delivery first", "Work begins. The lender wants independent stock checks.", "The firm withdraws. The runner-up demands a higher price."],
    ["The closed staircase", `An inspection closes the only accessible entrance used by ${people}.`,
      "Build a temporary entrance", "Move visits off site", "The entrance opens. The inspector requires a permanent repair plan.", "Several appointments are lost in the move. A volunteer group requests travel vouchers."],
    ["The published accounts", "A reporter finds a line for consulting fees with no explanation. The invoice names vulnerable households.",
      "Pay for a redacted release", "Keep the file sealed", "Readers spot an unexplained duplicate. The editor requests an audit.", "Rumors spread about the sealed payment. Residents demand an independent review."],
    ["The promise on the radio", `Both candidates promised to ${goal}. The outgoing council can sign one last contract.`,
      "Sign before the handover", "Leave the funds uncommitted", "Work starts. The incoming treasurer asks for a guarantee against overruns.", "Residents gather outside the council. The incoming mayor requests a binding timetable."],
  ];
}

export function fieldCase(id: string, index: number, first?: number) {
  const [title, body, pay, defer, paid, delayed] = files(id)[index];
  if (first === undefined) return brief(title, body,
    option(pay, paid, { services: 5, reserves: -6 }),
    option(defer, delayed, { reserves: 4, trust: -4 }));
  const issue = first === 0 ? paid : delayed;
  const [funded, deferred] = reviews[index];
  const [fast, slow] = first === 0 ? funded : deferred;
  const pairs = [
    [option(fast, "Residents accept the settlement. The next allocation is smaller.", { trust: 6, reserves: -5 }),
     option(slow, "Staff cover the gap by canceling routine appointments.", { services: -5, trust: 3, reserves: 4 })],
    [option(fast, "The outside partner releases funds but takes control of approvals.", { reserves: 8, trust: -5 }),
     option(slow, "The local agreement holds after two days of suspended work.", { trust: 7, services: -5 })],
    [option(fast, "The waiting list clears at a premium.", { services: 7, reserves: -5 }),
     option(slow, "The council saves money but the case stays on the waiting list.", { reserves: 7, services: -5 })],
  ];
  return brief(title + " · Review", issue, ...pairs[(index + first) % pairs.length]);
}

// One pair for each way of handling the initial report.
const reviews = [
  [["Hire relief staff for the rest day","Rotate the team off regular duties"],["Accept a donor-run intake desk","Let residents organize the queue"]],
  [["Accept a landlord association guarantee","Negotiate a shared lease locally"],["Install secure lockers tonight","Wait for donated lockers"]],
  [["Pay an accountant to clear the receipts","Wait for the monthly reconciliation"],["Hire replacement drivers","Rotate office staff onto deliveries"]],
  [["Extend the counter lease","Move registration to the main desk"],["Let a charity manage the hall","Give the neighborhood a turn on the roster"]],
  [["Use an insurer’s lease terms","Ask tenants to draft a guarantee"],["Hire an independent chair","Wait for the regular housing hearing"]],
  [["Rent dry storage","Wait for depot space to open"],["Buy the replacement stock","Move supplies from other districts"]],
  [["Commission a certified transcript","Use the clerk’s handwritten record"],["Invite a donor to run the hearing","Hold a workers’ assembly"]],
  [["Sign a vendor training agreement","Have senior staff translate the manuals"],["Order refurbished units today","Wait for the next equipment grant"]],
  [["Pay overtime at the new rate","Suspend evening shifts"],["Pay a guest instructor","Borrow an instructor from another class"]],
  [["Fund separate household files","Send caseworkers to verify each address"],["Accept the sponsor’s appeals process","Recruit bilingual residents"]],
  [["Let a sponsor pick the mentors","Have graduates coach the new intake"],["Hire temporary clerks","Accept shorter hours"]],
  [["Commission an expedited review","Defer the contract review"],["Pay the smaller firms","Pool district delivery teams"]],
  [["Guarantee the evening fare","Shift counter hours to meet the bus"],["Accept a foundation-run school desk","Send clerks to the school in pairs"]],
  [["Let the property manager settle the bill","Negotiate a tenant payment plan"],["Rent the space across the street","Wait for the roof to dry"]],
  [["Hire the archivist","Keep the files sealed pending review"],["Appoint a liaison","Rotate existing staff through the districts"]],
  [["Pay for binding arbitration","Move clerks onto invoice checks"],["Accept a sponsor’s temporary site","Share facilities between neighborhoods"]],
  [["Use the election fund’s certification service","Have observers countersign each copy"],["Hire a mediator this week","Wait for the registrar’s next visit"]],
  [["Post the renewal deposit","Wait for cheaper rooms"],["Guarantee the driver a monthly fee","Reassign a daytime driver"]],
  [["Pay the examination fees","Transfer examiners from other courses"],["Accept a charity’s evening curriculum","Let teachers write a catch-up plan"]],
  [["Accept the lender’s stock inspectors","Arrange a joint inventory count"],["Match the runner-up’s price","Reopen the tender next month"]],
  [["Commission the permanent design now","Wait for the capital budget"],["Issue travel vouchers","Move clerks to home visits"]],
  [["Fund a forensic accountant","Have the accounts team trace the payment"],["Accept a funder-led inquiry","Open a residents’ review panel"]],
  [["Accept the bank’s spending conditions","Negotiate a local cost ceiling"],["Hire a team to start this week","Leave scheduling to the new council"]],
];
