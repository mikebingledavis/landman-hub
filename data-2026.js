/* Rockies Landman Hub: events for the rest of 2026 (Nov 25 – Dec 31).
   Calendar for petroleum and mineral landmen in Wyoming and the Rocky Mountain region:
   association luncheons, land institutes, CPL/RPL education, BLM and state lease sales,
   and conservation-commission hearings.
   To add an event, copy one line and change the fields:
   date / end (YYYY-MM-DD), start / finish (24-hour, Mountain Time), title, speaker, org, place, city,
   region: "WY" (Wyoming), "RM" (rest of Rocky Mountain region) or "NAT" (national / online),
   cat: talk (luncheons & meetings) | conf (conferences & institutes) | club (education & CPL/RPL) |
        museum (lease sales) | social (socials, golf & clays) | industry (regulatory & hearings),
   format: "Virtual" or "Hybrid" (leave out for in person),
   status: "recurring" | "tentative" | "listing" (leave out when the date is confirmed),
   online: { url, label } for virtual registration or join links. */
window.GEO_DATA = window.GEO_DATA || {};
(function () {
const NFLSS = "https://nflss.blm.gov/leasesale/list";
const BLM_ONLINE = "Online bidding through Efficient Markets. Parcel lists, maps and sale notices are on BLM ePlanning and the National Fluid Lease Sale System. Start time not stated in the announcement.";
const AAPL_WEB = "AAPL webinar (online)";
const CST_NOTE = "Listed as 11 AM – noon Central; times shown here are Mountain.";
const DAPL = "https://dapldenver.starchapter.com/meetinginfo.php?id=";
window.GEO_DATA[2026] = {
  year: 2026,
  start: "2026-11-25",
  end: "2026-12-31",
  months: [10, 11],
  label: "Nov 25 – Dec 31, 2026",
  events: [
  // ---- Wyoming ----
  { date:"2026-11-26", title:"Comment deadline: BLM Wyoming March 2027 lease sale", org:"Bureau of Land Management · Wyoming", place:"Comments through BLM ePlanning", city:"", region:"WY", cat:"industry", format:"Virtual", note:"Last day of the 30-day comment period on 333 proposed parcels (426,064 acres) for the March 2027 Wyoming sale. Falls on Thanksgiving.", url:"https://www.blm.gov/press-release/blm-invites-additional-public-feedback-march-2027-oil-and-gas-lease-sale-wyoming" },
  { date:"2026-12-08", start:"09:00", title:"WOGCC monthly hearing", org:"Wyoming Oil and Gas Conservation Commission", city:"Casper, WY", region:"WY", cat:"industry", status:"recurring", note:"The commission holds hearings in person on the second Tuesday of each month at 9 AM; this date follows that rule and wasn't posted as a separate listing. A YouTube link is posted on the WOGCC site during hearings, and remote testimony can be arranged in advance. Check the Hearing Docket for the agenda.", url:"https://wogcc.wyo.gov/" },
  { date:"2026-12-09", title:"BLM Wyoming Q4 oil & gas lease sale", org:"Bureau of Land Management · Wyoming", place:"Online (Efficient Markets)", city:"", region:"WY", cat:"museum", format:"Virtual", note:"172 parcels, about 249,573 acres. " + BLM_ONLINE, url:"https://www.blm.gov/press-release/blm-announces-december-2026-sale-oil-and-gas-leases-wyoming", online:{ url:NFLSS, label:"National Fluid Lease Sale System" } },
  { date:"2026-12-10", start:"07:30", finish:"16:00", title:"18th Annual Wildlife & Reclamation Conference", org:"Petroleum Association of Wyoming", place:"Ramkota Hotel, 800 N Poplar", city:"Casper, WY", region:"WY", cat:"conf", cost:"Members $125 · non-members $200 · students $50", note:"Surface reclamation and wildlife issues on oil and gas lands.", url:"https://pawyo.org/reclamation-conference/" },

  // ---- Rest of the Rocky Mountain region ----
  { date:"2026-11-25", end:"2026-12-01", title:"Montana DNRC Q4 state trust land oil & gas lease sale", org:"Montana DNRC · Trust Land Management", place:"Online (Efficient Markets)", city:"", region:"RM", cat:"museum", format:"Virtual", note:"The DNRC lists the sale for the week of Nov 25 – Dec 1. Bidding open and close times aren't stated; bidders must sign up with Efficient Markets.", url:"https://dnrc.mt.gov/TrustLand/subsurface-resources/oil-gas-leasing" },
  { date:"2026-12-31", title:"Protest deadline: BLM New Mexico February 2027 lease sale", org:"Bureau of Land Management · New Mexico", place:"Online", city:"", region:"RM", cat:"industry", format:"Virtual", status:"tentative", note:"BLM's 2027 schedule has the sale notice posting Dec 1 and protests due by Dec 31 for the Feb 4, 2027 sale (about 13–15 parcels in New Mexico and Oklahoma). All dates on the schedule are tentative.", url:"https://www.blm.gov/sites/default/files/docs/2026-06/oil-and-gas-lease-sale-schedule-blm-nm-2027.pdf" },
  { date:"2026-12-02", title:"Utah Board of Oil, Gas & Mining hearing", org:"Utah Board of Oil, Gas and Mining", city:"Salt Lake City, UT", region:"RM", cat:"industry", note:"On the board's posted schedule. Start time and agenda not posted; the board page also links a canceled-meeting notice without saying which meeting it covers, so confirm before going.", url:"https://ogm.utah.gov/board-home/" },
  { date:"2026-12-08", title:"BLM Colorado Q4 oil & gas lease sale", org:"Bureau of Land Management · Colorado", place:"Online (Efficient Markets)", city:"", region:"RM", cat:"museum", format:"Virtual", note:"113 parcels, about 126,440 acres. " + BLM_ONLINE, url:"https://www.blm.gov/press-release/blm-announces-december-2026-sale-oil-and-gas-leases-colorado", online:{ url:NFLSS, label:"National Fluid Lease Sale System" } },
  { date:"2026-12-10", start:"09:00", title:"Montana Board of Oil & Gas Conservation hearing", org:"Montana Board of Oil and Gas Conservation", place:"Board hearing room, 2535 St. Johns Ave", city:"Billings, MT", region:"RM", cat:"industry", note:"The board's business meeting is held at 2 PM the Wednesday before each hearing (Dec 9 by that rule; not listed separately). Application deadline was Nov 5.", url:"https://dnrc.mt.gov/BOGC/hearing-information/" },
  { date:"2026-12-10", title:"Comment deadline: BLM Colorado March 2027 lease sale", org:"Bureau of Land Management · Colorado", place:"Comments through BLM ePlanning", city:"", region:"RM", cat:"industry", format:"Virtual", note:"End of the comment period on 38 proposed parcels (about 65,900 acres) for the March 2027 Colorado sale.", url:"https://www.blm.gov/press-release/blm-invites-additional-public-feedback-march-2027-oil-and-gas-lease-sale-colorado" },
  { date:"2026-12-10", start:"14:00", finish:"16:30", title:"DAPL Holiday Social & Annual Awards", org:"Denver Association of Professional Landmen", place:"The University Club, 1673 Sherman St", city:"Denver, CO", region:"RM", cat:"social", cost:"$50", note:"Registration open on the DAPL site.", url:DAPL + "138" },
  { date:"2026-12-10", end:"2026-12-17", title:"Colorado State Land Board oil & gas lease auction", org:"Colorado State Land Board", place:"Online", city:"", region:"RM", cat:"museum", format:"Virtual", status:"listing", note:"Dates come from a copy of the Land Board's auction schedule (nomination deadline was July 13); the official site blocked automated checking, so confirm on slb.colorado.gov. Online bidding; pre-registration can take up to two weeks.", url:"https://slb.colorado.gov/" },
  { date:"2026-12-17", title:"BLM Utah Q4 oil & gas lease sale", org:"Bureau of Land Management · Utah", place:"Online (Efficient Markets)", city:"", region:"RM", cat:"museum", format:"Virtual", note:"43 parcels, about 74,550 acres. " + BLM_ONLINE, url:"https://www.blm.gov/press-release/blm-announces-december-2026-sale-oil-and-gas-leases-utah", online:{ url:NFLSS, label:"National Fluid Lease Sale System" } },
  { date:"2026-12-17", start:"08:00", title:"North Dakota Industrial Commission oil & gas hearing", org:"North Dakota Industrial Commission · Oil & Gas Division", place:"N.D. Oil & Gas Division, 1000 E Calgary Ave", city:"Bismarck, ND", region:"RM", cat:"industry", note:"9 AM Central. Docket includes Bakken spacing, pooling and SWD cases (Case Nos. 33430–33483). The hearing streams live on the Oil & Gas Division site.", url:"https://www.dmr.nd.gov/oilgas/dockets/2026/docket121726.pdf", online:{ url:"https://www.dmr.nd.gov/oilgas/", label:"Listen live" } },
  { date:"2026-12-17", start:"08:00", finish:"10:00", title:"Board of University & School Lands regular meeting", org:"North Dakota Department of Trust Lands", place:"Governor's Conference Room, State Capitol", city:"Bismarck, ND", region:"RM", cat:"industry", format:"Hybrid", note:"9–11 AM Central. Also streamed on Microsoft Teams; the link is on the Trust Lands events page.", url:"https://www.land.nd.gov/events/board-university-school-lands-next-regular-board-meeting-thursday-december-17th-2026-900-am", online:{ url:"https://www.land.nd.gov/events", label:"Teams details: Trust Lands events" } },
  { date:"2026-12-17", title:"Scoping closes: BLM New Mexico May 2027 lease sale", org:"Bureau of Land Management · New Mexico", place:"Online", city:"", region:"RM", cat:"industry", format:"Virtual", status:"tentative", note:"Public scoping for the Q2 2027 sale (May 20, 2027) runs Nov 17 – Dec 17 on BLM's tentative schedule.", url:"https://www.blm.gov/sites/default/files/docs/2026-06/oil-and-gas-lease-sale-schedule-blm-nm-2027.pdf" },

  // ---- National & online ----
  { date:"2026-12-03", start:"07:00", finish:"16:00", title:"Oklahoma Energy Institute 2026", org:"American Association of Professional Landmen", place:"Devon Energy, 333 W Sheridan Ave", city:"Oklahoma City, OK", region:"NAT", cat:"conf", cost:"See AAPL rates page; member discount", note:"AAPL energy institute, 6 CEU. 8 AM – 5 PM Central.", url:"https://www.landman.org/events/event-calendar/oklahoma-energy-institute-2026.html" },
  { date:"2026-12-09", start:"10:00", finish:"11:00", title:"Beyond the Chat Box: What Effective AI in Operations Actually Looks Like", speaker:"Khalil Benalioulhaj (Benali) & Jerris Johnson", org:AAPL_WEB, place:"Online", city:"", region:"NAT", cat:"club", format:"Virtual", cost:"Free for AAPL members", note:CST_NOTE, url:"https://www.landman.org/events/event-calendar/beyond-the-chat-box-what-effective-ai-in-operations-actually-looks-like.html" },
  { date:"2026-12-15", start:"10:00", finish:"11:00", title:"Lithium Brine – US Regulatory Overview", speaker:"Lindsay Dofelmier (Davis Graham & Stubbs) & Jennifer Horchem (Depew Gillen Rathbun & McInteer)", org:AAPL_WEB, place:"Online", city:"", region:"NAT", cat:"club", format:"Virtual", note:"Introductory level. " + CST_NOTE, url:"https://www.landman.org/events/event-calendar/lithium-brine-us-regulatory-overview.html" },
  { date:"2026-12-16", start:"10:00", finish:"11:00", title:"Navigating AI in Land Management: From Deal Flow to Compliance", speaker:"Tiffany Ganer, Enverus", org:AAPL_WEB, place:"Online", city:"", region:"NAT", cat:"club", format:"Virtual", note:"1 Ethics CEU. Intermediate level. " + CST_NOTE, url:"https://www.landman.org/events/event-calendar/navigating-ai-in-land-management-from-deal-flow-to-compliance.html" }
  ],
  weekly: [
    { title:"WOGCC hearings", url:"https://wogcc.wyo.gov/", detail:"Second Tuesday of each month at 9 AM in Casper, in person, with a YouTube stream. Filing deadlines are on the Hearing Docket page." },
    { title:"Colorado ECMC hearings", url:"https://ecmc.colorado.gov/hearings/attend-the-upcoming-hearing", detail:"Commission hearings are usually held on Wednesdays, with agendas posted about a week ahead. Last year there were no hearings on Dec 24 or Dec 31; the 2026 holiday schedule wasn't confirmed." },
    { title:"BLM quarterly lease sales", url:NFLSS, detail:"BLM Wyoming, Colorado, Utah, Montana-Dakotas and New Mexico each hold quarterly online sales through Efficient Markets. Sale notices, parcel lists and protest periods are on NFLSS and BLM ePlanning." }
  ],
  pending: [
    { title:"WAPL Christmas Party, Casper", detail:"Free this year thanks to sponsors; RSVP by Nov 25. The date and venue are on WAPL's flyer, which couldn't be read. Check the calendar on WAPL's website or ask WAPL." },
    { title:"Colorado ECMC December hearings", detail:"Wednesday hearings expected Dec 2, 9 and 16; the hearing calendar couldn't be checked." },
    { title:"Montana, Utah, Four Corners and Williston Basin landmen's associations", detail:"No public December 2026 calendars found. Holiday luncheons are likely; check with each association." },
    { title:"Wyoming Office of State Lands & Investments", detail:"The Nov 3–10 auction (184 parcels) was the last one posted. The 2027 auction schedule isn't posted yet." }
  ]
};
})();
