import { sfl, type AnyRecord, type StatMap } from "./engine";

function response(l: string, o: string, e: StatMap, crisis: StatMap) {
  return { l, o, e, crisis, tag: "DIP", type: "neutral" };
}

function session(t: string, b: string, ...c: ReturnType<typeof response>[]) {
  return { t, b, c };
}

const stories = [
  [
    session("The names on the quay", "A ferry purser brings a handwritten list of stranded crews. Families want it published. Several sailors have asked to remain anonymous until their relatives hear directly.",
      response("Pay a tracing service to call families", "The purser lends the original ledger to a group of interpreters.", { chest: -4 }, { publicTrust: 6 }),
      response("Publish totals and open a claims desk", "The port posts a count by vessel. Families begin bringing their own records.", { credibility: 3 }, { mediaPanic: -3 })),
    session("The interpreter’s last call", "The tracing team you hired reaches a mother whose son is listed on two separate ships. A second family has waited a week for the same call.",
      response("Extend the tracing contract", "Both families speak to the purser before the corrected register goes out.", { chest: -5 }, { publicTrust: 7 }),
      response("Invite the union to certify the register", "The union accepts responsibility for outstanding cases. Its first report arrives late.", { credibility: 4 }, { mediaPanic: 2 })),
    session("The desk runs out of chairs", "Your claims desk has received more applications than there are bunks on the ships. Partners without marriage certificates ask to be heard.",
      response("Accept testimony from crewmates", "The first payment reaches a partner who had been turned away twice.", { chest: -3 }, { humanitarianDamage: -4 }),
      response("Set up an independent appeals board", "Unresolved claims receive a hearing date. Families still have to cover this month's rent.", { credibility: 5 }, { publicTrust: -2 })),
  ],
  [
    session("A classroom across three borders", "Three education ministries ask who can certify exams for students who have moved twice. Their universities close applications on Friday.",
      response("Guarantee provisional places", "Admissions offices reserve seats against a promise of later verification.", { chest: -4 }, { publicTrust: 5 }),
      response("Convene a regional exam board", "Teachers agree to a shared marking scheme. The first session fills overnight.", { domestic: -2 }, { allianceCohesion: 6 })),
    session("The scholarship deadline", "The students you admitted provisionally have places but no verified grades. A foundation will pay tuition only if someone accepts the financial risk.",
      response("Back the first term", "The foundation releases its share before enrollment closes.", { chest: -6 }, { publicTrust: 8 }),
      response("Offer paid placements while grades arrive", "Employers give the students a reference and a paycheck, at the cost of a late start.", { economy: 3 }, { publicTrust: -2 })),
    session("An exam in the wrong language", "Your regional board has printed one version of the exam. Two groups of students cannot read the instructions in time.",
      response("Fund translated sittings", "The board publishes results together and grants every student the same appeal window.", { chest: -4 }, { allianceCohesion: 6 }),
      response("Accept assessed portfolios", "Schools submit coursework. One ministry requests a review of the grading standard.", { credibility: 3 }, { allianceCohesion: -2 })),
  ],
  [
    session("The missing remittances", "Workers have been paid, yet relatives abroad see empty accounts. A clearing bank will release the transfers if someone covers disputed fees.",
      response("Guarantee small transfers first", "The first payments land just before rent day. Larger balances stay frozen.", { chest: -5 }, { financialContagion: -6 }),
      response("Negotiate a fee holiday", "The banks agree to a temporary waiver in exchange for a public review.", { economy: -2 }, { publicTrust: 5 })),
    session("One household, three senders", "The small-transfer guarantee split a family business across three accounts. The bank wants one definition of a household before the next deadline.",
      response("Allow pooled family claims", "The family pays its suppliers. The guarantee fund absorbs the extra claims.", { chest: -5 }, { financialContagion: -5 }),
      response("Offer a short payroll bridge", "The shop pays its staff while a mediator reviews the family accounts.", { economy: 3 }, { publicTrust: -2 })),
    session("After the fee holiday", "The waiver you negotiated expires at midnight. Bank staff show the coalition how much each delayed transfer costs.",
      response("Cap fees through the next pay cycle", "Workers can quote a price to their families again.", { economy: -3 }, { publicTrust: 6 }),
      response("Publish comparable transfer rates", "Two banks cut fees. Remote communities still have only one provider.", { credibility: 4 }, { financialContagion: -2 })),
  ],
  [
    session("The weather archive", "An island university has thirty years of weather observations on aging servers. Its partners disagree on whether to open the archive or charge commercial users.",
      response("Release the public archive", "Coastal towns copy the records. The university asks for help covering storage.", { chest: -4 }, { orbitalService: 6 }),
      response("License access to insurers", "The first fees keep the archive open. Small fishing cooperatives ask for exemptions.", { chest: 5 }, { publicTrust: -3 })),
    session("A forecast in every harbor", "Local radio stations have used the archive you opened to produce forecasts. Several stations now publish different warnings for the same storm.",
      response("Pay editors to reconcile bulletins", "The evening broadcasts share one dated correction.", { chest: -4 }, { mediaPanic: -7 }),
      response("Let towns annotate the common forecast", "Harbor offices publish local notes alongside the university bulletin.", { credibility: 3 }, { publicTrust: 3 })),
    session("The cooperative’s appeal", "Insurers have used your licensed archive to raise premiums. Fishing families want access to the same records before signing.",
      response("Give cooperatives a public license", "The cooperative challenges a premium using the university's records.", { chest: -3 }, { shippingInsuranceCost: -5 }),
      response("Fund a joint pricing hearing", "Small operators win a seat at the annual rate review.", { domestic: 3 }, { publicTrust: 4 })),
  ],
];

// Store the selected hearings with the queue so saves keep their original story.
export function negotiationDraw() {
  return sfl(stories).slice(0, 2).map(([opening, ...hearings], index) => {
    const a = 2 + index * 2;
    const hearingId = "hearing-" + a;
    return [
      { ...opening, a, i: "Your decision sets the agenda for a hearing next act.",
        c: opening.c.map((choice: AnyRecord, i: number) => ({ ...choice, hearingId, hearing: { ...hearings[i], a: a + 1, followUp: opening.t } })) },
      { ...session("The adjourned hearing", "The first session ended without a settlement. Delegates ask for a fresh mandate.",
        response("Fund a neutral mediator", "The parties agree on a joint record.", { chest: -3 }, { publicTrust: 4 }),
        response("Refer the issue to local councils", "Councils take over the hearings.", { domestic: 3 }, { allianceCohesion: -2 })),
        a: a + 1, hearingId },
    ];
  }).flat();
}
