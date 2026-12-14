/* Integrative Intelligence — organizational activity-routing scan map.
   ILLUSTRATIVE SEED DATA demonstrating the methodology — not assessments of the named organizations.
   The scheduled scanning task (runs locally in Claude) replaces/extends these records over time. */
window.SCAN_INDEX = [
  {
    "id": "buurtzorg",
    "name": "Buurtzorg Nederland",
    "country": "Netherlands",
    "lat": 52.3508,
    "lng": 6.6678,
    "note": "Anchor case of the book - trust-based self-managed care; refreshed 2026-11-13 from archived public sources (official model and ICT pages, a peer-reviewed scaling study, a government answer)",
    "scores": {
      "worldview": 4.6,
      "context": 4.4,
      "swa": 4.3,
      "practice": 4.2,
      "routing": 4.6,
      "trust": 4.8
    },
    "evidence": [
      {
        "signal": "Official model of care: the professional attunes to the client's context and informal network (family, neighbours, clubs) to build a solution with them",
        "url": "https://www.buurtzorg.com/about-us/buurtzorgmodel/",
        "date": "2026-08-24"
      },
      {
        "signal": "Official: Buurtzorgweb was built specifically to support the Buurtzorg way of working - to reduce bureaucracy, increase productivity and improve quality of care",
        "url": "https://www.buurtzorg.com/innovation/buurtzorg-web/",
        "date": "2026-08-24"
      },
      {
        "signal": "Peer-reviewed (Journal of Organization Design): lower overhead (8% vs industry 25%) and fewer hours per client need with better outcomes, across hundreds of self-managing teams",
        "url": "https://link.springer.com/article/10.1007/s41469-024-00184-y",
        "date": "2026-08-24"
      },
      {
        "signal": "Government (answer to parliamentary questions, VWS): client-profile funding work explored deriving care intensity from existing classifications such as Omaha",
        "url": "https://www.tweedekamer.nl/kamerstukken/kamervragen/detail?id=2024D24838&did=2024D24838",
        "date": "2026-08-24"
      }
    ],
    "updated": "2026-11-13"
  },
  { id: "dabbawala", name: "Mumbai Dabbawalas", country: "India", lat: 19.0760, lng: 72.8777,
    note: "Often-cited companion example (not in the book) - lunch-delivery network run on shared ownership and simple, low-technology coordination. Refreshed 2026-10-13: evidence is partly dated (2010-11) and the Six Sigma figure is a secondhand claim (Forbes 1998), not independently verified here; trust score lowered because no source captured evidences trust directly",
    scores: { worldview: 4.4, context: 4.2, swa: 4.5, practice: 4.5, routing: 3.8, trust: 4.6 },
    evidence: [
      { signal: "Official site: 5,000-member team-based network since 1890; stated aim of feeding almost 200,000 Mumbaikars; cites a Six Sigma rating (self-reported)", url: "https://mumbaidabbawala.in/", date: "2026-10-13" },
      { signal: "HBS case 9-610-059 abstract (Sinha and Thomke, 2010): 6 Sigma-equivalent performance with 'a low-cost and very simple operating system'; logistics firms visit to learn", url: "https://digitalcommons.kennesaw.edu/facpubs/4930/", date: "2026-10-13" },
      { signal: "The Edge Malaysia (2011): every dabbawala a shareholder with equal income share; owner-partner profit-sharing since 1983; performance 'because of its people, not because of technology'", url: "https://theedgemalaysia.com/article/what-harvard-learning-mumbai-dabbawalas", date: "2026-10-13" }
    ], updated: "2026-10-13" },
  { id: "praan", name: "Praan Group", country: "Netherlands", lat: 52.0907, lng: 5.1214,
    note: "The authors' consultancy — II practice home",
    scores: { worldview: 4.5, context: 4.5, swa: 4.2, practice: 4.3, routing: 4.0, trust: 4.4 },
    evidence: [
      { signal: "Integrative Intelligence consultancy practice and publications", url: "https://www.praan.nl/", date: "2026-06-11" }
    ], updated: "2026-06-11" },
  {
    "id": "vu-amsterdam",
    "name": "Vrije Universiteit Amsterdam",
    "country": "Netherlands",
    "lat": 52.334,
    "lng": 4.8666,
    "note": "Knowledge organization - refreshed 2026-11-13 from the same evidence set as the university scans: value-driven 'A Broader Mind' vision recognised by an independent NVAO panel, community-engaged learning; no public signal on how routine work is routed, so routing holds",
    "scores": {
      "worldview": 3.8,
      "context": 3.6,
      "swa": 3.4,
      "practice": 3.3,
      "routing": 2.9,
      "trust": 3.4
    },
    "evidence": [
      {
        "signal": "Academic worldview plurality institutionalized; routing pressures from compliance systems",
        "url": "https://vu.nl/en",
        "date": "2026-06-11"
      },
      {
        "signal": "Official 'A Broader Mind': every student is challenged to look beyond their discipline, at society and at themselves, via the Broader Mind Course, Community Service Learning and VU Dream Teams",
        "url": "https://vu.nl/en/about-vu/more-about/a-broader-mind",
        "date": "2026-11-13"
      },
      {
        "signal": "Official: Community Service Learning connects students with societal actors on real-world challenges and the SDGs; lecturers are encouraged to embed it in courses",
        "url": "https://vu.nl/en/about-vu/more-about/transform-your-education-with-community-service-learning",
        "date": "2026-11-13"
      },
      {
        "signal": "Official: the Amsterdam Centre for Religion and Sustainable Development seeks 'a dynamic interaction between religion, theology, scientific disciplines and societal partners' through research, education and societal projects",
        "url": "https://vu.nl/en/about-vu/research-institutes/amsterdam-centre-for-religion-and-sustainable-development",
        "date": "2026-11-13"
      },
      {
        "signal": "IXA: knowledge transfer runs through a shared valorisation office of four Amsterdam institutions (Amsterdam UMC, HvA, UvA, VU)",
        "url": "https://www.ixa.nl/about/",
        "date": "2026-11-13"
      },
      {
        "signal": "VU news (2026): NVAO's independent ITK panel judged VU positive on all four standards, praised 'A Broader Mind' as ambitious and value-driven, and found the vision broadly recognised by students and staff; recognition runs to 2 September 2032",
        "url": "https://vu.nl/nl/nieuws/2026/positieve-itk-voor-vu-erkenning-en-aanmoediging-onderwijsvisie-en-kwaliteitscultuur",
        "date": "2026-11-13"
      },
      {
        "signal": "Official governance page: three-member Executive Board under a Supervisory Board; mission and core values 'scientific and value-driven education, research and valorisation, with responsibility for people and the planet'",
        "url": "https://vu.nl/en/about-vu/more-about/governance-of-vu-amsterdam",
        "date": "2026-11-13"
      }
    ],
    "updated": "2026-11-13"
  },
  { id: "patagonia", name: "Patagonia", country: "United States", lat: 34.2746, lng: -119.2290,
    note: "Purpose-trust ownership (2022): Earth as only shareholder. 2026-12-13 refresh: the Work in Progress report openly names the tension between purpose and product footprint (context up); 2024 layoffs keep trust mixed; routing dimension still has no public signal.",
    scores: { worldview: 4.3, context: 3.5, swa: 3.0, practice: 4.0, routing: 2.5, trust: 3.5 },
    evidence: [
      { signal: "Official announcement: ownership transferred to Patagonia Purpose Trust and Holdfast Collective", url: "https://www.patagoniaworks.com/press/2022/9/14/patagonias-next-chapter-earth-is-now-our-only-shareholder", date: "2026-06-12" },
      { signal: "HBS case on the Earth-as-shareholder ownership redesign", url: "https://www.hbs.edu/faculty/Pages/item.aspx?num=63834", date: "2026-06-12" },
      { signal: "Ownership page: non-reinvested profit distributed to protect the planet (~$100m/yr)", url: "https://www.patagonia.com/ownership/", date: "2026-06-12" },
      { signal: "Press analysis of governance effect: voting stock held by purpose trust guiding board and charter", url: "https://www.retaildive.com/news/patagonia-founder-transfers-ownership-earth-shareholder/631893/", date: "2026-06-12" },
      { signal: "Fortune (Nov 2025) on Patagonia's first Work in Progress report: CEO calls the company 'a paradox' whose products take irreplaceable resources; PFAS eliminated from new products, 95%+ Fair Trade factories, 39% paying a living wage; Holdfast has committed $142m+", url: "https://fortune.com/2025/11/14/patagonia-founder-yvon-chouinard-work-in-progress-planet-is-in-bad-shape/", date: "2026-12-13" },
      { signal: "Retail Dive (Oct 2024): 41 HQ layoffs after restructuring around product, storytelling and impact, the second round of cuts that year (90 remote customer-service workers offered relocation or severance)", url: "https://www.retaildive.com/news/patagonia-lays-off-41-following-corporate-restructuring/728661", date: "2026-12-13" }
    ], updated: "2026-12-13" },
  { id: "toyota", name: "Toyota Motor Corporation", country: "Japan", lat: 35.0824, lng: 137.1563,
    note: "TPS as routing exemplar: jidoka automates only the specifiable, andon trusts frontline judgment; swa dimension no public signal",
    scores: { worldview: 3.5, context: 4.0, swa: 2.5, practice: 3.5, routing: 4.0, trust: 4.0 },
    evidence: [
      { signal: "Official TPS philosophy: jidoka (automation with a human touch) and just-in-time; respect for people", url: "https://global.toyota/en/company/vision-and-philosophy/production-system/index.html", date: "2026-06-12" },
      { signal: "Peer-reviewed (J. of Operations Management): TPS practices turn frontline employees into decision makers", url: "https://doi.org/10.1002/joom.1266", date: "2026-06-12" },
      { signal: "Genchi genbutsu and andon: go-and-see context adoption; workers empowered to stop the line", url: "https://mag.toyota.co.uk/jidoka-toyota-production-system/", date: "2026-06-12" }
    ], updated: "2026-06-12" },
  { id: "mondragon", name: "Mondragon Corporation", country: "Spain", lat: 43.0631, lng: -2.4900,
    note: "Worker-cooperative federation; one-member-one-vote self-governance read against swa- foundations and trust",
    scores: { worldview: 4.0, context: 3.0, swa: 3.5, practice: 2.5, routing: 3.0, trust: 4.0 },
    evidence: [
      { signal: "Official: cooperative principles with one-person-one-vote governance; member-owners co-decide strategy at general assemblies", url: "https://www.mondragon-corporation.com/en/about-us/", date: "2026-06-15" },
      { signal: "Scholarly (Springer): governance of multistakeholder cooperatives in Mondragon — evolving balance among member constituencies", url: "https://doi.org/10.1007/978-3-031-17403-2_10", date: "2026-06-15" },
      { signal: "Independent press (Christian Science Monitor, 2024): pay capped near 6:1, ~85% member-owners — participatory, trust-based economic model", url: "https://www.csmonitor.com/Business/2024/0513/income-inequality-capitalism-mondragon-corporation", date: "2026-06-15" },
      { signal: "Independent reference corroborating scale (260 cooperatives, ~70,000 employees, EUR 11.2bn revenue 2024) and self-governance design", url: "https://en.wikipedia.org/wiki/Mondragon_Corporation", date: "2026-06-15" }
    ], updated: "2026-06-15" },
  { id: "interface", name: "Interface, Inc.", country: "United States", lat: 33.7490, lng: -84.3880,
    note: "Carpet-tile manufacturer; regenerative worldview. Mission Zero -> Climate Take Back -> 2026 'all in on carbon negative by 2040, without offsets'. 2026-12-13 refresh: measured reductions in the 2025 Impact Report raise practice; disclosure under GRI/SASB/TCFD supports trust.",
    scores: { worldview: 4.0, context: 3.0, swa: 2.5, practice: 3.5, routing: 3.0, trust: 3.2 },
    evidence: [
      { signal: "Official: mission to be a restorative, regenerative enterprise — business as a force to reverse global warming", url: "https://www.interface.com/US/en-US/sustainability/our-mission.html", date: "2026-06-15" },
      { signal: "Independent press (PR Newswire): Mission Zero declared a success in 2019 ahead of its 2020 target; commits to carbon-negative Climate Take Back", url: "https://www.prnewswire.com/news-releases/interface-announces-mission-zero-success-commits-to-climate-take-back-300949740.html", date: "2026-06-15" },
      { signal: "Official sustainability program: biomimetic/carbon-negative product redesign as embodied, restorative practice", url: "https://www.interface.com/US/en-US/sustainability.html", date: "2026-06-15" },
      { signal: "Interface 2025 Impact Report (GRI/SASB/TCFD-aligned): 'all in' on carbon negative by 2040 without offsets; Scope 1+2 down 28% and Scope 3 down 37% vs 2019; 450+ carbon-negative flooring options; supplier carbon-maturity scores in procurement", url: "https://www.interface.com/content/dam/interfaceinc/interface/sustainability/global/esg/esg-report/Interface%202025%20Impact%20Report.pdf", date: "2026-12-13" },
      { signal: "Floor Covering News (June 2026): independent trade report of the 2025 Impact Report and the carbon-negative-by-2040, no-offsets commitment", url: "https://www.fcnews.net/2026/06/interface-2025-impact-report-highlights-carbon-reduction-progress/", date: "2026-12-13" }
    ], updated: "2026-12-13" },
  { id: "tata-group", name: "Tata Group", country: "India", lat: 18.9322, lng: 72.8347,
    note: "Mumbai (Bombay House) — trust-owned Indian conglomerate; trusteeship philosophy read for worldview plurality and trust",
    scores: { worldview: 4.0, context: 2.5, swa: 3.5, practice: 3.5, routing: 2.5, trust: 4.0 },
    evidence: [
      { signal: "Official (Tata Trusts): roughly two-thirds of Tata Sons is held by philanthropic trusts; 'the community is the very purpose of business' — constructive-philanthropy worldview", url: "https://www.tatatrusts.org/about-tatatrusts", date: "2026-06-29" },
      { signal: "Official (Tata group newsroom): 75-year account of the trusts channelling group wealth into nation-building — trusteeship as surrendered ownership (samarpan-like)", url: "https://www.tata.com/newsroom/community/tata-trusts-affair-heart-75-years", date: "2026-06-29" },
      { signal: "Independent press (The Week): Tata Trusts profiled as a role model for philanthropy; trust ownership insulates the group from short-term/quarterly pressure", url: "https://www.theweek.in/theweek/cover/2018/10/05/tata-trusts-a-role-model-for-philanthropy.html", date: "2026-06-29" },
      { signal: "Insufficient public signal on context-adoption and activity-routing dimensions; scored at default", url: "https://www.tatatrusts.org/about-tatatrusts", date: "2026-06-29" }
    ], updated: "2026-06-29" },
  { id: "decathlon", name: "Decathlon", country: "France", lat: 50.6204, lng: 3.1372,
    note: "Villeneuve-d'Ascq — sporting-goods retailer/manufacturer; 'Trust the People, Trust the Process' vision and subsidiarity-based self-management",
    scores: { worldview: 3.5, context: 3.0, swa: 3.0, practice: 3.0, routing: 3.5, trust: 4.0 },
    evidence: [
      { signal: "Facilitator account (bluenove): Decathlon's Vision 2030 built on 'Trust the People, Trust the Process' and subsidiarity — decisions taken as close as possible to their consequences; entreprise-liberee posture (Laloux-inspired)", url: "https://www.bluenove.com/en/blog/decathlon-vision-2030-to-2021/", date: "2026-06-29" },
      { signal: "Independent vendor case (Cisco): local engineers given autonomy and responsibility for managing networks/sites across countries — decentralised activity routing", url: "https://www.cisco.com/site/us/en/about/case-studies-customer-stories/decathlon.html", date: "2026-06-29" },
      { signal: "Official corporate site: Decathlon's stated purpose to make sport accessible, with entrepreneurship encouraged at all levels", url: "https://www.decathlon.com/", date: "2026-06-29" }
    ], updated: "2026-06-29" },
  { id: "amul-gcmmf", name: "Amul / GCMMF", country: "India", lat: 22.5645, lng: 72.9289,
    note: "Farmer-owned dairy cooperative federation (GCMMF, est. 1973; HQ Anand, Gujarat) with 3.64 million producer members, three-tier democratic governance and automated, transparent village-level milk collection and payment; context and routing dimensions single-source",
    scores: { worldview: 3.5, context: 3, swa: 4.5, practice: 3.5, routing: 3, trust: 4 },
    evidence: [
      { signal: "Official GCMMF organisation page: apex marketing federation owned by 3.64 million milk producer members through 18,600 village societies and 18 district unions, with farmer-elected chairman/vice-chairman, stating the dual aim of remunerative returns to farmers and value-for-money products for consumers", url: "https://amul.com/organisation", date: "2026-07-02" },
      { signal: "NDDB (National Dairy Development Board) resource on the Automatic Milk Collection System deployed at village cooperative societies: automated weight/fat/SNF measurement and payment calculation to ensure measurement transparency and accurate, prompt farmer payment — automation limited to the specifiable while cooperative decisions remain with elected member bodies", url: "https://www.nddb.coop/resources/amcs", date: "2026-07-02" },
      { signal: "Peer-reviewed teaching case (Manikutty, Asian Case Research Journal, 2002, DOI 10.1142/S0218927502000233): GCMMF's separation of member-elected governing boards from professional management reduced agency problems typical of cooperatives, across its three-tier federated structure", url: "https://ideas.repec.org/a/wsi/acrjxx/v06y2002i02ns0218927502000233.html", date: "2026-07-02" },
      { signal: "Doughnut Economics Action Lab case story documenting Amul's farmer-owned, distributive-by-design enterprise model returning value-chain ownership and margins to producers", url: "https://doughnuteconomics.org/stories/amul-doughnut-design-case-study-9554cada-3890-4247-89e1-ae06c2a7355f", date: "2026-07-02" },
      { signal: "Dairy Knowledge Portal profile of GCMMF describing the three-tier 'Anand Pattern' cooperative structure (village society, district union, state federation) replicated across India", url: "https://www.dairyknowledge.in/dkp/link/gcmmf-gujarat-cooperative-milk-marketing-federation", date: "2026-07-02" }
    ], updated: "2026-07-02" },
  { id: "mayo-clinic", name: "Mayo Clinic", country: "USA", lat: 44.0225, lng: -92.4668,
    note: "Not-for-profit integrated multispecialty medical practice (HQ Rochester, Minnesota) whose stated primary value is 'the needs of the patient come first', with physician-led governance, salaried team-based care, and structured adoption of AI and digital tools; official mayoclinic.org pages block automated verification, so record is scored from independent case-study and scholarly sources; swa and routing dimensions single-source",
    scores: { worldview: 3.5, context: 3.5, swa: 3, practice: 3.5, routing: 3, trust: 3 },
    evidence: [
      { signal: "Commonwealth Fund independent case study (McCarthy et al., 2009): multidisciplinary teamwork, salary-based compensation fostering peer accountability, physician-led governance and the 'needs of the patient come first' ideal sustaining a patient-centered culture at Mayo Clinic", url: "https://www.commonwealthfund.org/sites/default/files/documents/___media_files_publications_case_study_2009_aug_1306_mccarthy_mayo_case_study.pdf", date: "2026-07-02" },
      { signal: "Peer-reviewed article ('The Mayo Clinic: a digital health centre of excellence', PMC9707876): scholarly account of Mayo Clinic's deliberate, structured approach to adopting digital health and AI in clinical care", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9707876/", date: "2026-07-02" },
      { signal: "Encyclopedic reference documenting Mayo Clinic's not-for-profit status, integrated multispecialty group-practice model and scale (reference for organizational form; stable public page)", url: "https://en.wikipedia.org/wiki/Mayo_Clinic", date: "2026-07-02" }
    ], updated: "2026-07-02" },
  { id: "novo-nordisk", name: "Novo Nordisk", country: "Denmark", lat: 55.7626, lng: 12.4552,
    note: "Foundation-controlled pharmaceutical company (HQ Bagsvaerd; Novo Nordisk Foundation holds majority votes via Novo Holdings) managed through the values-based 'Novo Nordisk Way' with facilitator-audited adherence and Triple Bottom Line reporting; routing dimension no usable public signal",
    scores: { worldview: 4, context: 3.5, swa: 4, practice: 4, routing: 2.5, trust: 3 },
    evidence: [
      { signal: "Official 'Who we are' page: the Novo Nordisk Way and its Essentials define values and behaviours that set the direction for strategy, decisions and actions for all employees, anchored in the Triple Bottom Line principle (financially, socially and environmentally responsible)", url: "https://www.novonordisk.com/about/who-we-are.html", date: "2026-07-02" },
      { signal: "Official corporate governance page: Novo Nordisk Foundation controlling ownership through Novo Holdings A/S combines long-term foundation stewardship with stock-exchange transparency, reported against Danish Corporate Governance Recommendations", url: "https://www.novonordisk.com/about/corporate-governance.html", date: "2026-07-02" },
      { signal: "Annual Report 2025 corporate governance section publicly documenting the governance structure, board composition and comply-or-explain positions", url: "https://annualreport.novonordisk.com/2025/governance/corporate-governance.html", date: "2026-07-02" },
      { signal: "Peer-reviewed study (Morsing & Oswald, 2009, Corporate Governance, DOI 10.1108/14720700910936083): how Novo Nordisk's management control systems and organizational culture embed sustainability leadership at the operational level", url: "https://research.cbs.dk/en/publications/sustainable-leadership-management-control-systems-and-organizatio", date: "2026-07-02" },
      { signal: "Stanford GSB case 'Novo Nordisk (A): Global Coordination': the Novo Nordisk Way of Management created after a 1990s regulatory crisis, including a dedicated group of facilitators who audit units' adherence to the values framework in practice", url: "https://www.gsb.stanford.edu/faculty-research/case-studies/novo-nordisk-global-coordination", date: "2026-07-02" },
      { signal: "Insufficient public signal on AI/automation decision-routing governance", url: "https://www.novonordisk.com/about/corporate-governance.html", date: "2026-07-02" }
    ], updated: "2026-07-02" },
  { id: "grameen-bank", name: "Grameen Bank", country: "Bangladesh", lat: 23.8103, lng: 90.4125,
    note: "Bangladeshi microfinance pioneer; collateral-free trust- and peer-group-based lending with self-reliance and the Sixteen Decisions as embodied commitments; Nobel Peace Prize 2006",
    scores: { worldview: 3, context: 3, swa: 4, practice: 3, routing: 3, trust: 4 },
    evidence: [
      { signal: "Official Grameen Bank site describes collateral-free micro-credit built on trust and small peer groups rather than legal instruments, with ~97% women borrowers", url: "https://grameenbank.org.bd/about/introduction", date: "2026-07-06" },
      { signal: "Nobel Peace Prize 2006 (independent) recognises Grameen Bank and Muhammad Yunus for advancing economic and social development from below", url: "https://www.nobelprize.org/prizes/peace/2006/summary/", date: "2026-07-06" },
      { signal: "Grameen Foundation operating guidelines document the Sixteen Decisions and the self-reliance/self-employment orientation central to the model", url: "https://grameenfoundation.org/documents/GrameenGuidelines.pdf", date: "2026-07-06" }
    ], updated: "2026-07-06" },
  { id: "natura-co", name: "Natura &Co", country: "Brazil", lat: -23.5505, lng: -46.6333,
    note: "Brazilian cosmetics group; triple-bottom-line worldview via Integrated Profit & Loss (IP&L), with sustainability targets embedded in bylaws and remuneration; world's largest publicly traded B Corp; Swa- (self-goals) dimension single-source",
    scores: { worldview: 4, context: 3, swa: 2.5, practice: 3, routing: 3, trust: 3 },
    evidence: [
      { signal: "Peer-reviewed study (Environment Systems and Decisions, Springer 2022) analyses Natura &Co's sustainable ethos and the integration of social/environmental purpose into strategy", url: "https://link.springer.com/article/10.1007/s10669-022-09890-y", date: "2026-07-06" },
      { signal: "Chapter Zero Alliance case study documents Natura's Integrated Profit & Loss (IP&L) integrating natural, human and social value alongside financial results in decision-making", url: "https://hub.chapterzeroalliance.org/article/case-study-natura-co-ipl-circular-carbon-and-a-triple-bottom-line-approach", date: "2026-07-06" },
      { signal: "ICAEW (independent professional body) profiles Natura as an integrated-reporting pioneer embedding socio-environmental indicators in performance and remuneration", url: "https://www.icaew.com/insights/viewpoints-on-the-news/2022/dec-2022/natura-brazils-integrated-reporting-pioneers", date: "2026-07-06" },
      { signal: "Insufficient public signal for the Swa- foundations (self-goals) dimension (sources above searched)", url: "https://link.springer.com/article/10.1007/s10669-022-09890-y", date: "2026-07-06" }
    ], updated: "2026-07-06" },
  { id: "triodos-bank", name: "Triodos Bank", country: "Netherlands", lat: 52.0523, lng: 5.2790,
    note: "Driebergen-Zeist — values-based bank whose shares are held in trust by SAAT, a foundation mandated to safeguard the bank's mission and independence, with a 10% cap on any single shareholding; context dimension single-source; routing dimension has no usable public signal",
    scores: { worldview: 4, context: 3, swa: 3.5, practice: 3.5, routing: 2.5, trust: 3.5 },
    evidence: [
      { signal: "Official (Governance): the bank's mission is to make money work for positive social, environmental and cultural change, and its ownership and governance structure is explicitly designed to protect that mission and identity", url: "https://www.triodos.com/en/governance", date: "2026-07-13" },
      { signal: "Official (Stakeholders): stakeholder-engagement model spanning depository-receipt holders, co-workers and customers, including an Impact Collective advisory body, alongside Global Alliance for Banking on Values and B Corp memberships", url: "https://www.triodos.com/en/stakeholders", date: "2026-07-13" },
      { signal: "Independent (Global Alliance for Banking on Values): Triodos listed as a GABV member, with its trust-foundation (SAAT) share structure and the cap on shareholding described by a third party", url: "https://www.gabv.org/members/triodos-bank", date: "2026-07-13" },
      { signal: "Insufficient public signal on the activity-routing dimension (automation/AI decision governance); scored at default", url: "https://www.triodos.com/en/governance", date: "2026-07-13" }
    ], updated: "2026-07-13" },
  { id: "ecosia", name: "Ecosia", country: "Germany", lat: 52.5200, lng: 13.4050,
    note: "Berlin — search engine converted to steward-ownership in 2018: the founder gave up the right to sell the company or extract profit, and a Purpose Foundation golden share can veto any sale or change of mission; context and routing dimensions have no usable public signal",
    scores: { worldview: 4, context: 2.5, swa: 4, practice: 3, routing: 2.5, trust: 3.5 },
    evidence: [
      { signal: "Official (founder Christian Kroll, 'Trees not profits', Oct 2018): legally binding and irreversible restrictions — shares cannot be sold at a profit or held by people outside the company, and no profits can be taken out of the company", url: "https://blog.ecosia.org/trees-not-profits/", date: "2026-07-13" },
      { signal: "Independent (Purpose Foundation): profile of Ecosia's 2018 transition to steward-ownership via the Golden Share model, stating that no one in or outside the company holds economic rights to Ecosia", url: "https://purpose-economy.org/en/companies/ecosia/", date: "2026-07-13" },
      { signal: "Insufficient public signal on the context-adoption and activity-routing dimensions; scored at default", url: "https://blog.ecosia.org/trees-not-profits/", date: "2026-07-13" }
    ], updated: "2026-07-13" },
  { id: "john-lewis-partnership", name: "John Lewis Partnership", country: "United Kingdom", lat: 51.5074, lng: -0.1278,
    note: "London — employee-owned retailer governed by a written Constitution (first published 1928) under which power is shared between the Chairman, the Partnership Board and a democratically elected Partnership Council that can dismiss the Chairman; peer-reviewed ethnographic research documents the contested, managerially-pressured reality of that democracy. Strongest triangulation this run (official + parliamentary record + peer-reviewed); context and routing dimensions have no usable public signal",
    scores: { worldview: 3.5, context: 2.5, swa: 3.5, practice: 3, routing: 2.5, trust: 4 },
    evidence: [
      { signal: "Official (Constitution of the John Lewis Partnership, July 2025 edition): sets out the Partnership's Purpose, Principles and Rules — including the pay cap (Rule 63) and the requirement of a two-thirds Partnership Council majority together with the Chairman to amend the Constitution (Rule 110)", url: "https://www.johnlewispartnership.co.uk/~/media/Files/J/john-lewis/corp/documents/constitution-of-the-john-lewis-partnership.pdf", date: "2026-07-13" },
      { signal: "Official public record (UK Parliament, BEIS Committee written evidence CGV0099): power shared between three governing authorities; the democratically elected Partnership Council can dismiss the Chairman, and five of the fifteen Board directors are elected by Partners", url: "https://committees.parliament.uk/writtenevidence/74324/html/", date: "2026-07-13" },
      { signal: "Peer-reviewed (Cathcart, 'Directing democracy: Competing interests and contested terrain in the John Lewis Partnership', Journal of Industrial Relations 55(4): 601-620, 2013): ethnographic study finding that management and Partners hold competing visions of partnership, with an ongoing struggle contested through the organisation's democratic structures", url: "https://journals.sagepub.com/doi/10.1177/0022185613489424", date: "2026-07-13" },
      { signal: "Insufficient public signal on the context-adoption and activity-routing dimensions (Constitution and governance sources searched); scored at default", url: "https://www.johnlewispartnership.co.uk/~/media/Files/J/john-lewis/corp/documents/constitution-of-the-john-lewis-partnership.pdf", date: "2026-07-13" }
    ], updated: "2026-07-13" },
  { id: "robert-bosch", name: "Robert Bosch GmbH", country: "Germany", lat: 48.7758, lng: 9.1829, note: "Engineering and technology group, Gerlingen/Stuttgart; a steward-ownership structure in which the charitable Robert Bosch Stiftung holds about 92% of the share capital while voting rights sit with Robert Bosch Industrietreuhand KG - separating economic benefit from control to secure long-term, purpose-aligned independence. Context-adoption and embodied-practice dimensions rest on limited integrative-intelligence signal (single-source) and stay near the default.", scores: { worldview: 3, context: 2.5, swa: 3, practice: 2.5, routing: 3, trust: 3.5 }, evidence: [
      { signal: "Independent (encyclopedic reference): the Robert Bosch Stiftung holds ~92% of Bosch share capital while Robert Bosch Industrietreuhand KG holds the voting rights, a structure established from the founder's testamentary provisions to separate capital ownership from voting control and secure long-term governance continuity", url: "https://en.wikipedia.org/wiki/Bosch_(company)", date: "2026-07-20" },
      { signal: "Independent (encyclopedic reference): the Robert Bosch Stiftung is a charitable foundation whose dividends fund work in health, science, education and international understanding - the higher-purpose anchor of the ownership design", url: "https://en.wikipedia.org/wiki/Robert_Bosch_Stiftung", date: "2026-07-20" },
      { signal: "Official (Bosch): the company's corporate profile presents its purpose ('We are Bosch') and its special ownership structure combining commercial activity with charitable foundation ownership", url: "https://www.bosch.com/company/", date: "2026-07-20" }
    ], updated: "2026-07-20" },
  { id: "danone", name: "Danone", country: "France", lat: 48.8566, lng: 2.3522, note: "Multinational food company, Paris; in 2020 it became the first listed company to adopt France's 'Entreprise a Mission' status, embedding social, societal and environmental objectives in its articles of association under the 'One Planet. One Health' frame, overseen by an independent Mission Committee. The 2021 ouster of the CEO who led the change illustrates the fragility of the model, so the trust/simplification dimension is scored cautiously.", scores: { worldview: 4, context: 3, swa: 3, practice: 3, routing: 3.5, trust: 2.5 }, evidence: [
      { signal: "Official (Danone, via GlobeNewswire): Danone became the first listed company to adopt the French 'Entreprise a Mission' model (99% shareholder approval, June 2020), embedding its 'One Planet. One Health' objectives and nine integrated strategic goals in its articles of association, with progress verified by an independent third party and overseen by a Mission Committee of ~10 global experts", url: "https://www.globenewswire.com/news-release/2020/05/20/2036111/0/en/Danone-to-pioneer-French-Entreprise-%C3%A0-Mission-model-to-progress-stakeholder-value-creation.html", date: "2026-07-20" },
      { signal: "Independent (The Conversation): analysis 'Danone, une illustration des fragilites du statut d'entreprise a mission' examines the tension between the mission status and shareholder pressure that culminated in leadership change", url: "https://theconversation.com/danone-une-illustration-des-fragilites-du-statut-dentreprise-a-mission-156544", date: "2026-07-20" },
      { signal: "Independent (encyclopedic reference): Emmanuel Faber, who led the mission-driven transformation, was removed as chair and CEO by the board in March 2021 amid investor pressure - evidence bearing on the durability of the trust/simplification design", url: "https://en.wikipedia.org/wiki/Emmanuel_Faber", date: "2026-07-20" }
    ], updated: "2026-07-20" },
  { id: "tonys-chocolonely", name: "Tony's Chocolonely", country: "Netherlands", lat: 52.3676, lng: 4.9041, note: "Mission-led chocolate company, Amsterdam; describes itself as 'an impact company that sells chocolate, not a chocolate company that makes an impact', pursuing a 100% slave-free cocoa industry through a fully traceable bean-to-bar supply chain, five sourcing principles and living-income pricing. Its purpose is legally protected by 'Tony's Mission Lock' and independent Mission Guardians. Independent reporting on residual child labour keeps the scores conservative.", scores: { worldview: 4, context: 3.5, swa: 3, practice: 3.5, routing: 3, trust: 3 }, evidence: [
      { signal: "Company report (Tony's Chocolonely Annual/Impact report): sets out the 100% slave-free mission, five sourcing principles, traceable bean-to-bar supply chain with the Bean Tracker platform, higher-than-market cocoa prices and long-term cooperative contracts", url: "https://respect.international/wp-content/uploads/2022/05/Tonys-Chocolony-annual-report.pdf", date: "2026-07-20" },
      { signal: "Independent (press, Confectionery Production): coverage of Tony's Chocolonely reporting progress against its 'slave-free' cocoa-sector mission, including farmer-cooperative sourcing and living-income efforts", url: "https://www.confectioneryproduction.com/feature/35196/focus-tonys-chocolonely-reveals-progress-against-its-slave-free-cocoa-sector-mission/", date: "2026-07-20" },
      { signal: "Independent (critical press, Logistics Manager): reporting that more than 1,700 child workers were identified within Tony's Chocolonely-linked supply chains, a check on the mission's claims and grounds for a conservative trust score", url: "https://www.logisticsmanager.com/more-than-1700-child-workers-involved-in-production-of-slave-free-tonys-chocoloney/", date: "2026-07-20" }
    ], updated: "2026-07-20" }
];
