// Shared SEO helpers and location-page content for Hooked Trips.
//
// Imported by BOTH:
//   - the app bundle in index.html (in the browser, via import "/site-seo.js"), and
//   - worker.js (Cloudflare Worker, bundled by wrangler),
// so page titles, descriptions, canonicals and structured data are identical in
// the raw HTML that crawlers see and in the page after the app has rendered.
//
// Keep this file free of browser-only or Worker-only APIs (except applyMeta,
// which is a no-op outside the browser).

export const SITE = 'https://hookedtrips.com';
export const BRAND = 'Hooked Trips';
export const DEFAULT_IMAGE = { url: SITE + '/images/og-default.jpg', width: 1200, height: 630, alt: 'Angler hooked up to a marlin at sunrise — Hooked Trips' };
export const ROBOTS_INDEX = 'index, follow, max-image-preview:large';
export const ROBOTS_NOINDEX = 'noindex, follow';

export const STATE_NAMES = {
  NSW: 'New South Wales', QLD: 'Queensland', NT: 'Northern Territory', VIC: 'Victoria',
  WA: 'Western Australia', SA: 'South Australia', TAS: 'Tasmania', ACT: 'Australian Capital Territory',
};

// ── Location landing pages (/fishing-charters/<key>) ─────────────────────────
// n: display name · short: label used in titles/links · in: phrase after "Fishing Charters"
// st: match operators by state · c: match operators whose listing location contains any of these
// state: which licence answer applies · intro: guide paragraphs · season: best-time answer
export const LOCS = {
  'new-south-wales': {
    n: 'New South Wales', short: 'NSW', in: 'in New South Wales', st: 'NSW', state: 'NSW',
    intro: [
      "New South Wales has some of the most varied charter fishing in Australia. Within a short drive of Sydney you can chase yellowtail kingfish around harbour headlands, drift offshore reefs for snapper, or head out to the continental shelf for marlin, tuna and mahi mahi when the warm currents arrive.",
      "Charters on Hooked Trips run from Sydney Harbour, Manly and Cronulla, north to Port Stephens, Coffs Harbour and South West Rocks, and south to Wollongong and Jervis Bay. Half-day harbour and estuary trips suit families and first-timers, while full-day offshore and game-fishing charters are built for experienced anglers.",
    ],
    season: "Snapper fishing is generally best through the cooler months, roughly April to September. Summer and early autumn (about December to May) is game-fishing season, when warm water brings marlin, mahi mahi and tuna within reach of NSW ports. Kingfish are caught year-round, with the best surface action in the warmer months.",
  },
  'queensland': {
    n: 'Queensland', short: 'Queensland', in: 'in Queensland', st: 'QLD', state: 'QLD',
    intro: [
      "Queensland stretches from the subtropical Gold Coast to the tip of Cape York, and the fishing changes as you head north. Southern charters target snapper, pearl perch and seasonal pelagics like mahi mahi and Spanish mackerel. Further north, the Great Barrier Reef brings coral trout, red emperor, nannygai and giant trevally, while rivers and estuaries hold barramundi and mangrove jack.",
      "Listings cover the Gold Coast, Brisbane and Moreton Bay, the Sunshine Coast, Hervey Bay, Bundaberg, Agnes Water, Yeppoon, Gladstone, the Whitsundays, Townsville, Cairns, Port Douglas and Cooktown.",
    ],
    season: "Reef fishing runs year-round, with calmer seas more common from late winter through spring. Cairns is famous for giant black marlin from roughly September to December. Barramundi have a closed season on Queensland's east coast from 1 November to 31 January (some stocked dams excepted), so check with your operator about what's on offer in that window.",
  },
  'northern-territory': {
    n: 'Northern Territory', short: 'NT', in: 'in the Northern Territory', st: 'NT', state: 'NT',
    intro: [
      "The Northern Territory is Australia's barramundi capital. Charters out of Darwin and into the Top End's rivers, floodplains and wilderness areas — the Mary, Daly and Wildman rivers, Kakadu, Arnhem Land and the Cobourg Peninsula — chase barra alongside saratoga, threadfin salmon and mangrove jack.",
      "Offshore and harbour trips target Spanish mackerel, giant trevally, golden trevally, longtail tuna and sailfish. Many operators run private trips only, so your group has the boat and the guide to itself.",
    ],
    season: "The Top End has three key periods. The run-off after the wet season (roughly March to May) is prime barramundi time as fish move through flooded creeks and floodplains. The dry season (May to September) brings stable weather that suits offshore and reef trips. The build-up (October to December) is hot and humid but can produce big barra on lures.",
  },
  // New states: intro/season below are placeholders until the state agents' sourced guides (data/guides.json)
  // replace them. A state page only goes live once it has at least one listing.
  'western-australia': {
    n: 'Western Australia', short: 'WA', in: 'in Western Australia', st: 'WA', state: 'WA',
    intro: [
      "Western Australia has more than 12,000 km of coastline, from the temperate reefs off Perth and Rottnest Island to Ningaloo Reef at Exmouth and the tropical waters of Broome and the Kimberley.",
      "Charters range from half-day bottom-fishing trips out of Perth to multi-day liveaboards in the Abrolhos Islands and Kimberley barramundi safaris.",
    ],
    season: "Seasons vary hugely across the state: the tropical north fishes best in the dry season (about April to October), while the south-west's reef and game fishing peaks in the warmer months. Check each operator's trips for the best time to go.",
  },
  'tasmania': {
    n: 'Tasmania', short: 'Tasmania', in: 'in Tasmania', st: 'TAS', state: 'TAS',
    intro: [
      "Tasmania combines cold-water ocean fishing with some of the world's best wild trout fishing. Charters work Storm Bay, the Tasman Peninsula and the East Coast, while professional guides take anglers to the lakes and rivers of the Central Highlands.",
      "Saltwater trips target southern bluefin tuna, striped trumpeter and flathead; inland guides specialise in sight-fishing for brown and rainbow trout.",
    ],
    season: "Southern bluefin tuna are an autumn and early-winter target off the Tasman Peninsula and East Coast, while the trout season in most lakes and rivers runs from spring to autumn. Check each operator's trips for exact timing.",
  },
  'victoria': {
    n: 'Victoria', short: 'Victoria', in: 'in Victoria', st: 'VIC', state: 'VIC',
    intro: [
      "Victoria's charter fishing ranges from Port Phillip Bay's famous spring snapper run, minutes from Melbourne, to Western Port, the Gippsland Lakes and the southern bluefin tuna grounds off Portland.",
      "Inland, guides chase Murray cod on the Murray River and in big impoundments, making Victoria one of the few states where you can fish saltwater and native freshwater species on the same trip.",
    ],
    season: "Port Phillip and Western Port snapper fishing peaks in spring and early summer, southern bluefin tuna run off Portland through autumn and winter, and Murray cod have a spring closed season. Check each operator's trips for the best time to go.",
  },
  'sydney': {
    parent: 'new-south-wales',
    n: 'Sydney', short: 'Sydney', in: 'in Sydney', c: ['sydney', 'cronulla', 'manly'], state: 'NSW',
    intro: [
      "Sydney is one of the few big cities in the world where you can catch kingfish, jewfish (mulloway) and snapper within sight of the Opera House. Harbour charters work the headlands, bays and structure of Port Jackson and Middle Harbour, while offshore boats head to the reefs off Sydney Heads and Cronulla for snapper, kingfish, mahi mahi and tuna — and marlin in summer.",
      "Charters depart from all over the city, including Rozelle, Balmain, Manly, Sydney Harbour and Cronulla. Half-day harbour trips are a great option for families and beginners, while full-day offshore charters suit experienced anglers.",
    ],
    season: "Kingfish are caught year-round, with the best surface action in the warmer months. Snapper fire up on the offshore reefs through the cooler months, roughly April to September. From around December to April, warm water brings mahi mahi to the fish aggregating devices (FADs) offshore and marlin to the continental shelf.",
    faq: [
      ["Is a Sydney Harbour fishing charter good for beginners?", "Yes. Harbour trips stay in sheltered water, operators supply rods, tackle and bait, and many trips are run as private charters, so the skipper can tailor the day to your group's experience."],
    ],
  },
  'cairns': {
    parent: 'queensland',
    n: 'Cairns', short: 'Cairns', in: 'in Cairns', c: ['cairns'], state: 'QLD',
    intro: [
      "Cairns is the gateway to some of the best fishing on the Great Barrier Reef. Reef charters target coral trout, red emperor, nannygai and giant trevally, while out on the Ribbon Reefs and the edge of the Coral Sea, Cairns is known worldwide for giant black marlin.",
      "Closer to town, Trinity Inlet — a State Marine Park with more than 100km of creeks and channels — holds barramundi, mangrove jack, fingermark and threadfin, and the Mulgrave and Russell rivers about 40km south are a popular day trip. Up on the Atherton Tablelands, Lake Tinaroo is known for metre-plus impoundment barramundi.",
    ],
    season: "Coral trout, red emperor and nannygai are caught year-round, though bottom fishing can be less predictable in the wet season (January to March), when Spanish mackerel and tuna are often more active. Giant black marlin run from early September to mid-December between Cairns and Lizard Island, and juvenile black marlin are caught within about an hour of Cairns through much of the year. The east-coast barramundi closed season runs from 1 November to 31 January.",
  },
  'darwin': {
    parent: 'northern-territory',
    n: 'Darwin', short: 'Darwin', in: 'in Darwin', c: ['darwin'], state: 'NT',
    intro: [
      "Darwin puts you within reach of both world-class barramundi water and productive offshore reefs. Harbour and estuary charters fish the creeks and mangroves around Darwin Harbour for barra, mangrove jack and threadfin salmon, while bluewater trips head offshore for Spanish mackerel, giant trevally, golden trevally, longtail tuna and sailfish.",
      "Most charters leave from Cullen Bay, Stokes Hill Wharf or the Dinah Beach ramp, and offshore trips work reefs such as Fish Reef, Lorna Shoals and Charles Point, roughly 20–50km out. Tides here often run six to seven metres, which shapes where and when guides fish. Several operators also run day trips to Shoal Bay, Bynoe Harbour, the Adelaide River and Corroboree Billabong.",
    ],
    season: "Golden snapper and black jewfish are caught year-round, and barramundi are in Darwin Harbour all year, with the run-off (roughly March to May) the classic barra window. The dry season (about May to August) is best for trevally, queenfish, mackerel and tuna, while sailfish and marlin show up in the tropical summer.",
  },
  'gold-coast': {
    parent: 'queensland',
    n: 'Gold Coast', short: 'Gold Coast', in: 'on the Gold Coast', c: ['gold coast'], state: 'QLD',
    intro: [
      "The Gold Coast combines quick offshore access through the Gold Coast Seaway with reliable reef and pelagic fishing. Charters target snapper and pearl perch on the inshore and wider reefs, while the warmer months bring mahi mahi, cobia, Spanish mackerel and marlin.",
      "The Broadwater and nearby rivers offer calmer half-day options for flathead, bream and mangrove jack — a good choice for families or when the bar is rough.",
    ],
    season: "Snapper are at their best through the cooler months, roughly May to September. From late spring to autumn (about November to April), warm currents bring mahi mahi, wahoo, cobia and marlin within reach.",
  },
  'port-stephens': {
    parent: 'new-south-wales',
    n: 'Port Stephens', short: 'Port Stephens', in: 'in Port Stephens', c: ['port stephens', 'nelson bay'], state: 'NSW',
    intro: [
      "Port Stephens, just north of Newcastle, is one of the best-known game-fishing ports on the east coast. Charters out of Nelson Bay target marlin on the continental shelf in summer and autumn, plus yellowtail kingfish, snapper and tuna around the offshore islands and reefs.",
      "Inside the port itself there's sheltered fishing for flathead, bream and snapper, making it a good spot for mixed groups and shorter trips.",
    ],
    season: "Marlin season generally runs from around December to May, peaking from February to April. Kingfish are strongest from spring to autumn, snapper are caught year-round, and bluefin tuna can show up in winter (around May to August).",
  },
  'sunshine-coast': {
    parent: 'queensland',
    n: 'Sunshine Coast', short: 'Sunshine Coast', in: 'on the Sunshine Coast', c: ['sunshine coast', 'noosa', 'mooloolaba'], state: 'QLD',
    intro: [
      "The Sunshine Coast offers offshore reef fishing out of Mooloolaba and calmer river and estuary trips around Noosa. Offshore charters fish reefs such as the Barwon Banks for snapper, pearl perch, coral trout and Spanish mackerel.",
      "The Noosa River and its lakes hold flathead, bream and mangrove jack, and are a relaxed option for families or anyone who'd rather avoid the open ocean.",
    ],
    season: "Snapper and pearl perch are reliable through the cooler months, while late spring to autumn (about October to April) brings Spanish mackerel, mahi mahi and wahoo.",
  },
  'wollongong': {
    parent: 'new-south-wales',
    n: 'Wollongong', short: 'Wollongong', in: 'in Wollongong', c: ['wollongong', 'illawarra'], state: 'NSW',
    intro: [
      "Wollongong and the Illawarra coast offer quick access to deep water south of Sydney. Charters fish the Five Islands and nearby reefs for snapper, kingfish, morwong and flathead.",
      "In summer, boats head wide to the continental shelf for marlin, mahi mahi and tuna — a less crowded alternative to the bigger game-fishing ports.",
    ],
    season: "Snapper are caught year-round, with a peak in the cooler months. Kingfish are best from spring to autumn, and the game-fishing season for marlin and mahi mahi generally runs from December to April.",
  },

  // ── Northern Territory hot spots ──────────────────────────────────────────────
  'mary-river': {
    n: 'Mary River', short: 'Mary River', in: 'on the Mary River', parent: 'northern-territory', c: ['mary river'], state: 'NT',
    intro: [
      "The Mary River wetlands east of Darwin are some of the Territory's most famous barramundi water. Charters fish from the Shady Camp ramp — where a barrage separates the fresh and salt water — down towards the river mouth, as well as billabongs like Corroboree, part of the Mary system and about 90 minutes from Darwin.",
      "As well as barramundi, anglers catch threadfin salmon, jewfish and, in the billabongs, saratoga. NT tourism notes that barra up to 1.4m are landed in the wetlands each year. The system also holds one of Australia's largest concentrations of saltwater crocodiles, which is one reason most visitors fish it with an experienced local guide.",
    ],
    season: "The run-off after the wet season — roughly late February to early May — is peak barramundi time, as fish push out of the flooded wetlands. The build-up (about September to November) can also fish well, and saratoga in Corroboree Billabong are a target from around mid-May to November.",
    faq: [
      ["Do I need a permit to fish Shady Camp?", "Mary River National Park requires an NT Parks pass, and camping at Shady Camp has to be booked online. Check with your operator about what's included in your trip."],
    ],
  },
  'kakadu': {
    n: 'Kakadu', short: 'Kakadu', in: 'in Kakadu', parent: 'northern-territory', c: ['kakadu'], state: 'NT',
    intro: [
      "Kakadu National Park, about two and a half hours from Darwin, offers barramundi fishing in a world-heritage landscape: the big tidal South and East Alligator rivers, the Yellow Water floodplain and, beneath the Arnhem Land escarpment, the upper East Alligator above Cahill's Crossing.",
      "Guided fishing inside the park is limited to a small number of operators that meet the park's criteria, and trips generally run from Jabiru. On smaller tides, guides may also head to the reefs off the river mouths for golden snapper and black jewfish.",
    ],
    season: "The run-off, from about March to May, is prime time on the big tidal rivers. Through the dry season (around June to October) the upper East Alligator fishes well, and some barramundi fishing continues at Yellow Water over the wet, when most operators close.",
    faq: [
      ["Do I need a park pass to fish in Kakadu?", "Yes — visitors need a Kakadu park pass, which can be bought online. If you're launching your own boat, check the Bowali Visitor Centre's daily access report for river conditions first."],
    ],
  },
  'daly-river': {
    n: 'Daly River', short: 'Daly River', in: 'on the Daly River', parent: 'northern-territory', c: ['daly river'], state: 'NT',
    intro: [
      "The Daly River, about 210–220km south-west of Darwin, is one of the Territory's great barramundi rivers — and it's reserved for recreational fishing, with no commercial barra fishing allowed. The river runs more than 40km from the Daly River crossing down to Anson Bay, through the Daly–Reynolds floodplains.",
      "Tides of up to seven metres are common and the river can rise and fall by as much as 16m with the seasons, so local knowledge matters. Charters fish the river itself and the coastal creeks of Anson Bay for barramundi, mangrove jack and threadfin salmon.",
    ],
    season: "The run-off, from about March to May, is the classic time, when big tides draw barra off the floodplains. Note that the lower tidal section of the Daly is closed to fishing from 1 October to 31 January.",
    faq: [
      ["What facilities are there at Daly River?", "The township has tourist parks, a pub and motel, boat ramps, a general store, boat hire and guided fishing."],
    ],
  },
  'dundee': {
    n: 'Dundee Beach & Bynoe Harbour', short: 'Dundee Beach', in: 'at Dundee Beach', parent: 'northern-territory', c: ['dundee', 'bynoe'], state: 'NT',
    intro: [
      "Dundee Beach is about 90 minutes from Darwin by sealed road, with a boat ramp protected by a seawall, a beachfront tavern and a holiday park. Barramundi fishing centres on the Finniss River and nearby coastal creeks, while reef and sportfishing grounds stretch out to the Peron Islands and Bateman Shoals.",
      "Nearby Bynoe Harbour is sheltered enough for smaller boats and is launched from Keswick Point or the south-shore ramps. Several Dundee operators offer multi-day packages with their own accommodation.",
    ],
    season: "Barramundi are caught year-round, with October often described as the sweet spot when the tides suit. Big black jewfish are taken close to shore, and the wider grounds produce queenfish, giant trevally, Spanish mackerel, tuna and sailfish. Bynoe Harbour sits in a 'storm alley', so keep an eye on the weather radar.",
  },
  'tiwi-islands': {
    n: 'Tiwi Islands', short: 'Tiwi Islands', in: 'in the Tiwi Islands', parent: 'northern-territory', c: ['tiwi'], state: 'NT',
    intro: [
      "Bathurst and Melville islands lie about 80km north of Darwin and offer remote, lightly fished water. Day charters run from Leaders Creek — the closest ramp to the Tiwis, about an hour from Darwin — past the Vernon Islands and the Adelaide River mouth, while fly-in guests stay at Port Hurd on western Bathurst Island.",
      "The estuaries hold barramundi, threadfin salmon and mangrove jack, while queenfish, giant trevally, golden snapper and black jewfish patrol the rocky headlands.",
    ],
    season: "Golden snapper and black jewfish are caught year-round, joined by queenfish, trevally and Spanish mackerel in the dry season. Tiwi fishing operators generally close over the wet season (roughly December to March).",
    faq: [
      ["Do I need a permit to fish the Tiwi Islands?", "Yes — a permit is needed to visit and fish the Tiwi Islands. Check with your operator about how this is arranged for your trip."],
    ],
  },
  'arnhem-land': {
    n: 'Arnhem Land, Cobourg & Gove', short: 'Arnhem Land', in: 'in Arnhem Land', parent: 'northern-territory', c: ['arnhem', 'cobourg', 'gove', 'nhulunbuy'], state: 'NT',
    intro: [
      "Arnhem Land offers some of the most remote fishing in Australia. Much of the coast can only be visited and fished legally with permits, usually through accredited fishing tour operators — which is why most anglers come on a guided trip or stay at a fly-in lodge.",
      "Options range from Nhulunbuy (Gove), which fishes the reefs off the Gove Peninsula and the Wessel and English Company islands, to fly-in camps and lodges on the Cobourg Peninsula and in East Arnhem. The Cobourg is better known for bluewater species than barra; the rivers of Arnhem and Buckingham bays are barramundi country.",
    ],
    season: "Barramundi fishing peaks in the estuaries during the run-off (around March to June on the Glyde River). Bluewater and reef species — Spanish mackerel, giant trevally, queenfish, longtail tuna, coral trout and golden snapper — are targeted through the dry season. Camping on the Cobourg Peninsula is limited to May to October.",
    faq: [
      ["Do I need a permit to fish in Arnhem Land?", "Yes. Much of the Arnhem Land coast can only be fished with permits, usually arranged through accredited fishing tour operators, and visitors to Nhulunbuy need a general permit for the region."],
    ],
  },

  'gulf-nt': {
    n: 'Gulf of Carpentaria (NT)', short: 'NT Gulf', in: 'in the NT Gulf of Carpentaria', parent: 'northern-territory', c: ['groote', 'roper river', 'borroloola', 'gulf of carpentaria', 'mcarthur river', 'king ash bay'], state: 'NT',
    intro: [
      "The Northern Territory's Gulf of Carpentaria coast is some of the most remote fishing in Australia. Groote Eylandt, off the western Gulf, offers reef and bluewater fishing for golden snapper, coral trout, red emperor and Spanish mackerel, while big tidal rivers such as the Roper — navigable for about 170 km into the Gulf — and the McArthur near Borroloola hold barramundi, threadfin salmon and mangrove jack.",
      "Distances are huge (Borroloola is around 12 hours' drive from Darwin), so most visiting anglers fish here on fly-in or lodge-based trips. Charters on the Roper are run from a mothership reached by seaplane from Darwin, and Groote Eylandt trips are based at the island's lodge.",
    ],
    season: "Barramundi fish best in the run-off (about March to May) and the build-up (September to December), though they're caught year-round. On the Roper, trips run roughly February to October, with clearer dry-season water good for sight-casting on the flats. Reef fishing off Groote runs through the dry season.",
  },
  // ── New South Wales hot spots ───────────────────────────────────────────────
  'central-coast': {
    n: 'Central Coast', short: 'Central Coast', in: 'on the Central Coast', parent: 'new-south-wales', c: ['central coast'], state: 'NSW',
    intro: [
      "Central Coast charters launch from the Haven at Terrigal and are offshore within minutes, fishing the reefs for snapper, jewfish, kingfish, teraglin, morwong, flathead and John Dory. Further south, Hardys Bay on Broken Bay gives access to the reefs and wrecks off the Bouddi Peninsula.",
      "When it's windy outside, Broken Bay and the Hawkesbury River offer calmer water, making the Central Coast a flexible option just north of Sydney.",
    ],
    season: "Snapper are a year-round reef target. Summer brings mahi mahi and seasonal marlin (usually tagged and released). Some operators only run fishing charters over the warmer months, roughly December to April, so check availability.",
  },
  'port-macquarie': {
    n: 'Port Macquarie', short: 'Port Macquarie', in: 'in Port Macquarie', parent: 'new-south-wales', c: ['port macquarie'], state: 'NSW',
    intro: [
      "Port Macquarie offers both offshore reef fishing and some of the best estuary fishing on the Mid North Coast. Offshore boats leave from the town centre and fish the reefs for snapper, pearl perch, kingfish and jewfish.",
      "The Hastings River is tidal for about 32km inland, and guides also fish the Maria River, Limeburners Creek and the Camden Haven, Manning and Macleay rivers for flathead, jewfish, whiting and — from September to May — catch-and-release Australian bass.",
    ],
    season: "Dusky flathead and jewfish are caught year-round in the estuaries, and whiting fire on the sand flats from about October to April. Offshore, snapper are best through spring and summer, with mahi mahi in the warmer months.",
  },
  'south-west-rocks': {
    n: 'South West Rocks', short: 'South West Rocks', in: 'at South West Rocks', parent: 'new-south-wales', c: ['south west rocks'], state: 'NSW',
    intro: [
      "South West Rocks has unusually quick access to good water: the first ocean reef is about ten minutes from the bar, most fishing is done 1–5km out, and the continental shelf is only about 12 nautical miles offshore. The East Australian Current pushes warm water close in, and deep canyons along the shelf hold blue marlin.",
      "When it's rough outside, the Macleay River estuary offers flathead, trevally, bream, whiting, jewfish and mangrove jack.",
    ],
    season: "Snapper and pearl perch are best in winter and spring. Summer is surface-fishing season, with Spanish and spotted mackerel, marlin, sailfish, wahoo and mahi mahi.",
  },
  'yamba': {
    n: 'Yamba & Iluka', short: 'Yamba', in: 'in Yamba', parent: 'new-south-wales', c: ['yamba', 'iluka'], state: 'NSW',
    intro: [
      "Yamba and Iluka sit either side of the Clarence River mouth on the NSW North Coast. Charter grounds run from Evans Head in the north to Sandon in the south and out to the continental shelf, with many reef trips fishing 5–10km off the Clarence River bar.",
      "Snapper and pearl perch are the main reef targets, with mackerel in season, and some operators also run humpback whale watching between Woody Head and Angourie.",
    ],
    season: "Reef fishing for snapper and pearl perch runs through much of the year; mackerel are a seasonal summer target. Ask your operator what's biting when you plan to visit.",
  },
  'ballina-byron': {
    n: 'Ballina & Byron Bay', short: 'Byron Bay', in: 'around Byron Bay and Ballina', parent: 'new-south-wales', c: ['byron', 'ballina', 'evans head', 'brunswick'], state: 'NSW',
    intro: [
      "Charters on the far North Coast work out of Brunswick Heads and Evans Head. Brunswick Heads boats fish off Byron Bay and around the Cape Byron Marine Park for snapper, pearl perch, jewfish and kingfish, while Evans Head operators specialise in deep-water pearl perch about 30km offshore.",
      "In March 2026, NSW DPI deployed a new offshore artificial reef off Ballina — two steel towers in 32m of water about 5km south of the Richmond River mouth — expected to hold mackerel, snapper and jewfish.",
    ],
    season: "Pearl perch are a year-round speciality in deeper water. Reef species are caught through the year, and the warmer months add mackerel, wahoo, tuna and marlin.",
  },
  'jervis-bay': {
    n: 'Jervis Bay & Shoalhaven', short: 'Jervis Bay', in: 'in Jervis Bay', parent: 'new-south-wales', c: ['jervis bay', 'huskisson', 'greenwell point', 'shoalhaven'], state: 'NSW',
    intro: [
      "Jervis Bay pairs a sheltered, crystal-clear bay with deep water and the continental shelf close by. Charters leave from Huskisson on Currambene Creek and from Greenwell Point, and the bay is renowned for squid over the seagrass edges and good bottom fishing for snapper.",
      "Offshore, kingfish, tuna, bonito, salmon and mahi mahi are within easy reach, and the area's ledges are famous for land-based game fishing. The bay is a marine park, so zoning rules apply — your operator will know where you can fish.",
    ],
    season: "Squid and snapper are caught through much of the year in the bay and offshore. The warmer months bring pelagics like mahi mahi and tuna, and the area is known for marlin over summer and autumn.",
  },
  'batemans-bay': {
    n: 'Batemans Bay & Narooma', short: 'Batemans Bay', in: 'around Batemans Bay and Narooma', parent: 'new-south-wales', c: ['batemans bay', 'narooma', 'bermagui'], state: 'NSW',
    intro: [
      "The NSW South Coast offers three great charter ports. Batemans Bay boats leave d'Albora Marina to fish the reefs of the bay and the Tollgate Islands for snapper, kingfish, morwong and flathead. Narooma's town wharf is the closest port to Barunguba (Montague Island), a key reef and game fishing area.",
      "Further south, Bermagui operators run reef, kingfish, tuna and deep-water trips from the harbour at O'Shea Wharf.",
    ],
    season: "Kingfish and reef species are targeted around the islands through much of the year, while yellowfin tuna and other game fish are fished offshore from Bermagui in season. Ask your operator for the best months for your target species.",
  },
  'lord-howe-island': {
    n: 'Lord Howe Island', short: 'Lord Howe Island', in: 'on Lord Howe Island', parent: 'new-south-wales', c: ['lord howe'], state: 'NSW',
    intro: [
      "Lord Howe Island sits on the world's southernmost coral reef, where the East Australian Current pushes deep water up the island's slopes and tropical and temperate species overlap. Its kingfish are famously large, and the marine park also holds some of NSW's biggest silver trevally.",
      "Charters leave from the lagoon jetty. Balls Pyramid, the world's tallest sea stack, is about 23km away and is a premier offshore destination, while the lagoon offers sight-casting for trevally, silver drummer, bluefish and the endemic double header wrasse.",
    ],
    season: "Kingfish are caught year-round, with winter the best time. Yellowfin tuna and wahoo are offshore targets. Spearfishing is banned in the marine park, and bag limits apply to some lagoon species.",
  },

  'newcastle': {
    n: 'Newcastle & Lake Macquarie', short: 'Newcastle', in: 'around Newcastle and Lake Macquarie', parent: 'new-south-wales', c: ['newcastle', 'lake macquarie', 'swansea', 'hunter river', 'tomago'], state: 'NSW',
    intro: [
      "Newcastle offers three very different kinds of fishing within half an hour of each other: the Hunter River and Newcastle Harbour, Lake Macquarie — which NSW DPI describes as Australia's largest coastal saltwater lake — and the offshore reefs reached through Swansea Channel.",
      "Local guides chase dusky flathead and mulloway on lures in the Hunter River and the lake, kingfish around Swansea Bridge and the 'Drop Over' where the channel meets the lake, and reef species offshore. Lake Macquarie hasn't been commercially netted since 2002, and its calm water suits families and first-timers.",
    ],
    season: "Dusky flathead and mulloway are the signature estuary targets for much of the year, with flathead best in the warmer months. Kingfish hang around Swansea Bridge and the channel, and schools of Australian salmon often settle in Swansea Channel in the cooler months.",
  },
  'eden': {
    n: 'Merimbula & Eden', short: 'Merimbula & Eden', in: 'around Merimbula and Eden', parent: 'new-south-wales', c: ['merimbula', 'eden', 'twofold bay', 'pambula', 'sapphire coast'], state: 'NSW',
    intro: [
      "On the far south coast of NSW, Eden's Twofold Bay is one of the deepest natural harbours in the Southern Hemisphere and has no bar to cross, so boats can get out in conditions that close other ports. Charters fish the inshore reefs for snapper, morwong and flathead year-round, run south to 'kingie country' around Mowarry Point and Green Cape, and head to the continental shelf — about 19 nautical miles out — for game fish.",
      "Merimbula, 30 minutes north, adds short reef trips from the town jetty and calm lake fishing for dusky flathead and bream in Merimbula and Pambula lakes. Both towns are also whale-watching hubs during the humpback migration.",
    ],
    season: "Snapper and flathead are caught year-round. Kingfish run from about November to June, and Eden's game season (marlin, yellowfin and albacore tuna) runs from around November to July, with January to March often best for marlin.",
  },
  'tweed': {
    n: 'Tweed Coast', short: 'Tweed', in: 'on the Tweed Coast', parent: 'new-south-wales', c: ['tweed', 'tweed heads', 'kingscliff', 'pottsville', 'cudgen'], state: 'NSW',
    intro: [
      "The Tweed Coast, on the NSW side of the Queensland border, offers both offshore reef fishing and calm-water estuary trips. Charters leave Tweed Marina for reefs that start within about 3 km of the Tweed River entrance and run out towards the continental shelf, targeting snapper, pearl perch, tuskfish, teraglin and sweetlip, with marlin, mahi mahi and mackerel in summer.",
      "Inside, the lower Tweed River's rock walls and bridges hold mulloway, mangrove jack, bream and trevally, the sand flats hold summer whiting, and small creeks such as Mooball Creek at Pottsville suit relaxed family lure-fishing trips. Tweed Marina is about 5 km from Gold Coast Airport.",
    ],
    season: "Reef fishing runs year-round. Summer (about December to March) is game season for marlin, wahoo, mahi mahi and mackerel offshore, and whiting fire on the river flats. The cooler months bring better mulloway and luderick fishing around the deeper rock walls and bridges.",
  },
  'coffs-harbour': {
    n: 'Coffs Harbour', short: 'Coffs Harbour', in: 'in Coffs Harbour', parent: 'new-south-wales', c: ['coffs harbour', 'coffs', 'woolgoolga', 'sawtell', 'solitary islands'], state: 'NSW',
    intro: [
      "Coffs Harbour charters fish the Solitary Islands Marine Park: inshore reefs and islands for snapper, pearl perch and flathead, South Solitary Island (about 18 km north-east) for kingfish, cobia and mackerel, and the continental shelf, FADs and canyons for marlin, mahi mahi, wahoo and tuna.",
      "Boats leave Coffs Harbour International Marina in the Jetty precinct. The marine park has sanctuary zones where no fishing is allowed, so local skippers know where you can and can't drop a line.",
    ],
    season: "Coffs fishes year-round. Local guides rate May to July best for snapper and kingfish and February to March for mackerel, while summer brings marlin, mahi mahi and tuna offshore.",
  },
  // ── Queensland (south) hot spots ────────────────────────────────────────────
  'brisbane': {
    n: 'Brisbane & Moreton Bay', short: 'Brisbane', in: 'in Brisbane and Moreton Bay', parent: 'queensland', c: ['brisbane', 'moreton', 'bribie', 'redcliffe'], state: 'QLD',
    intro: [
      "Brisbane's fishing centres on Moreton Bay. Offshore charters leave Manly Boat Harbour or Sandstone Point near Bribie Island, cross the bay and exit through the South Passage bar to reach grounds like the Point Lookout reefs, Flinders Reef, Hutchinsons Shoals and Square Patch — a run of roughly 75 minutes to two and a half hours.",
      "Inside the bay, Scarborough Reef and the Turner Artificial Reef hold snapper, sweetlip and school mackerel, while the calm Pumicestone Passage behind Bribie Island suits families chasing flathead, bream, whiting and tailor.",
    ],
    season: "Snapper, pearl perch, amberjack, kingfish and teraglin are the main offshore targets in the cooler months. In summer, charters often switch to trolling for marlin, mahi mahi, tuna, wahoo and mackerel. Snapper and pearl perch have a closed season from 15 July to 15 August.",
  },
  'rainbow-beach': {
    n: 'Rainbow Beach & Tin Can Bay', short: 'Rainbow Beach', in: 'at Rainbow Beach', parent: 'queensland', c: ['rainbow beach', 'tin can bay'], state: 'QLD',
    intro: [
      "Charters from Carlo Point at Rainbow Beach and the Tin Can Bay pontoon fish the reefs off Rainbow Beach, Double Island Point and the southern end of K'gari (Fraser Island) for snapper, pearl perch, parrotfish, coral trout and red emperor.",
      "Trips here are usually full days, leaving around first light and returning mid-afternoon, with operators confirming sea conditions the day before. Charter fishing has a long history in the area, with some local boats running for more than 25 years.",
    ],
    season: "Reef fishing runs through the year, weather permitting, with snapper and pearl perch the headline species. Snapper and pearl perch have a Queensland closed season from 15 July to 15 August.",
  },
  'hervey-bay': {
    n: "Hervey Bay & K'gari", short: 'Hervey Bay', in: 'in Hervey Bay', parent: 'queensland', c: ['hervey bay', 'urangan', "k'gari"], state: 'QLD',
    intro: [
      "Hervey Bay is sheltered from the south-east trade winds by K'gari (Fraser Island), so there's usually somewhere fishable. It's also one of the few places where northern and southern species overlap: snapper and whiting alongside threadfin, queenfish, golden trevally and even barramundi.",
      "Charters leave Urangan Boat Harbour for the bay's artificial reefs, ledges such as Moon Ledge, Platypus Bay and the 25 Fathom Hole, while the flats offer sight fishing for golden trevally and longtail tuna on fly or spin.",
    ],
    season: "The snapper run builds from late autumn and peaks in mid-winter as fish follow baitfish into the bay. Longtail tuna, golden trevally, queenfish and juvenile black marlin are seasonal sportfishing targets on the flats and in the bay.",
  },
  'bundaberg': {
    n: 'Bundaberg', short: 'Bundaberg', in: 'in Bundaberg', parent: 'queensland', c: ['bundaberg', 'burnett heads'], state: 'QLD',
    intro: [
      "Bundaberg has a deep-water port at Burnett Heads with no bar crossing and no tidal restrictions, so getting offshore is straightforward. Reef grounds run from a few miles out to around 50 nautical miles at the shelf, and full-day trips often travel two hours or more each way.",
      "The fishing mixes southern species like big snapper with northern ones such as Spanish mackerel and coral trout, and the Burnett River offers calm-water trips for bream, whiting, flathead, mangrove jack and grunter.",
    ],
    season: "Coral trout and red emperor are targeted on the wider reefs, with sweetlip, snapper and Spanish mackerel on the inshore reefs. Snapper and pearl perch have a Queensland closed season from 15 July to 15 August.",
  },
  'yeppoon': {
    n: 'Yeppoon & Capricorn Coast', short: 'Yeppoon', in: 'in Yeppoon', parent: 'queensland', c: ['yeppoon', 'rosslyn bay', 'capricorn coast'], state: 'QLD',
    intro: [
      "Charters leave Rosslyn Bay Marina near Yeppoon to fish the deeper reefs, wrecks and shoals of Keppel Bay for red emperor, goldband snapper, large-mouth nannygai and coral trout. Longer trips of 18–36 hours can reach Heron Reef, Island Head and the Swain Reefs.",
      "The Capricorn Coast is also a base for week-long liveaboard trips to the Swains, which suit experienced groups wanting days of reef fishing far offshore.",
    ],
    season: "Reef fishing runs through the year, weather permitting. On the Swains liveaboards, bottom fishing for red emperor, coral trout and sweetlip is mixed with trolling for mackerel, tuna and wahoo. Coral reef fin fish closures apply around October and November.",
  },

  'gladstone': {
    n: 'Gladstone', short: 'Gladstone', in: 'in Gladstone', parent: 'queensland', c: ['gladstone', 'tannum sands', 'boyne island'], state: 'QLD',
    intro: [
      "Gladstone is the jumping-off point for multi-day reef fishing trips to the southern Great Barrier Reef. Liveaboard charters leave Gladstone Marina for the Capricorn and Bunker Group about 80 km offshore, the remote Swain Reefs around 120 nautical miles out, and on longer trips the Coral Sea reefs.",
      "Trips typically run three to ten days, fishing for coral trout, red throat emperor and red emperor, with mackerel trolled off the reef edges. Some boats fish from dories so small groups can spread out across the reef, and catches are usually cleaned and frozen on board to take home.",
    ],
    season: "Reef fishing runs year-round outside the coral reef fin fish spawning closures (in 2026, 8–12 October and 6–10 November). Operators rate the start of spring as peak Swains season. Check Great Barrier Reef Marine Park zoning — parts of Heron Island and Wistari Reef are green zones.",
  },
  'agnes-water': {
    n: 'Agnes Water & 1770', short: '1770', in: 'at Agnes Water and 1770', parent: 'queensland', min: 1,
    c: ['agnes water', '1770', 'seventeen seventy', 'town of 1770', 'round hill'], state: 'QLD',
    intro: [
      "The Town of 1770 and neighbouring Agnes Water sit where the Great Barrier Reef begins, about halfway between Bundaberg and Gladstone. Charter boats leave Round Hill Creek for deep-water reefs within about 15 nautical miles of the coast, the rocks off Bustard Head, trawler wrecks, and on longer days the southern reefs of the Capricorn and Bunker Group such as Lady Musgrave Island and Fitzroy Reef.",
      "Reef trips target coral trout, red emperor, red throat emperor, nannygai and sweetlip, with cobia, mackerel and tuna around the wrecks. Closer in, Round Hill, Eurimbula, Middle and Pancake creeks hold mangrove jack, barramundi, queenfish, grunter and whiting. Departures are timed around the tide because the Round Hill Creek bar is shallow and always shifting.",
    ],
    season: "Reef fishing is good year-round, but locals rate the cooler months most highly — red emperor school on the pinnacles east of Fitzroy Reef from about May to October. Cobia, tuna and trevally are on the wrecks all year. Mind the closures: coral reef fin fish (8–12 October and 6–10 November in 2026), snapper and pearl perch (15 July–15 August) and barramundi (1 November–31 January).",
  },
  // ── Queensland (north) hot spots ─────────────────────────────────────────────
  'whitsundays': {
    n: 'Whitsundays', short: 'Whitsundays', in: 'in the Whitsundays', parent: 'queensland', c: ['whitsundays', 'whitsunday', 'airlie beach', 'hamilton island', 'shute harbour'], state: 'QLD',
    intro: [
      "The Whitsundays combine island-hopping scenery with serious reef fishing. Charters leave from Coral Sea Marina at Airlie Beach and from Hamilton Island, and fish the island grounds — mostly 40–70m deep — as well as the outer Great Barrier Reef, about 40 nautical miles out.",
      "Coral trout, red emperor, nannygai and sweetlip are year-round targets, Spanish mackerel and sailfish add a pelagic option, and some operators hold access to Marine Park zones others can't fish. On Hamilton Island, several restaurants will even cook your catch.",
    ],
    season: "Reef fishing runs year-round. Sailfish are around all year but peak from about August to December. Coral reef fin fish and Spanish mackerel are subject to seasonal closures around October and November — check the current Queensland rules or ask your operator.",
  },
  'port-douglas': {
    n: 'Port Douglas', short: 'Port Douglas', in: 'in Port Douglas', parent: 'queensland', c: ['port douglas'], state: 'QLD',
    intro: [
      "Port Douglas sits closer to the outer Great Barrier Reef than most mainland ports — larger boats reach the reef grounds in about an hour, and game boats run to the continental shelf for marlin. Charters depart from the Crystalbrook Superyacht Marina on Wharf Street and nearby wharves.",
      "Inshore options include the Port Douglas estuaries, fringing reefs and the Low Isles, making it a good base whether you want a family reef day or a crack at a black marlin.",
    ],
    season: "Reef fishing is year-round, apart from coral reef fin fish closures around October and November. Light-tackle juvenile black marlin run from about July to October, and the giant black marlin season between Cairns and Lizard Island is from around September to mid-December.",
  },
  'mackay': {
    n: 'Mackay', short: 'Mackay', in: 'in Mackay', parent: 'queensland', c: ['mackay'], state: 'QLD',
    intro: [
      "Mackay offers a rare mix: offshore reef fishing among the Cumberland and Sir James Smith island groups, Great Barrier Reef anchorages like Square, Stevens and Chauvel reefs, and the Mackay Net Free Zone — fifteen creek systems from Cape Hillsborough to St Helens Bay — for barramundi, mangrove jack and salmon.",
      "Charters run from Mackay Marina and the Hay Point ramp south of town, and nearby Kinchant, Teemburra and Eungella dams provide stocked impoundment barramundi when the saltwater season is closed.",
    ],
    season: "Creek barramundi, jacks and salmon fish best from about February to May while the water stays warm. Reef species and Spanish mackerel come on from around June as the weather settles, with August and September good for offshore jigging. During the saltwater barra closure (1 November to 31 January) anglers turn to the dams.",
  },
  'townsville': {
    n: 'Townsville', short: 'Townsville', in: 'in Townsville', parent: 'queensland', c: ['townsville', 'magnetic island'], state: 'QLD',
    intro: [
      "Townsville is a gateway to the central Great Barrier Reef. From Breakwater Marina, larger charter boats reach the first reef drop in about 1.5–2 hours, and longer day and overnight trips chase red emperor, nannygai and coral trout on reefs such as Centipede, Grub and Hopkinson.",
      "Across the bay, Magnetic Island has 23 bays and beaches — 14 of them fishable — with wrecks, shoals and mangroves, plus offshore runs of up to 50 nautical miles to the reef shoals.",
    ],
    season: "Reef species are targeted year-round, weather permitting, on both day and night trips. Spotted mackerel and tuna are trolled around Magnetic Island's bays. Coral reef fin fish closures apply around October and November.",
  },
  'daintree': {
    n: 'Daintree', short: 'Daintree', in: 'on the Daintree', parent: 'queensland', c: ['daintree'], state: 'QLD',
    intro: [
      "The Daintree River is the region's largest river, with more than 25km of navigable water lined by mangroves and World Heritage rainforest. Trips leave from the wharf and ramp near the Daintree River ferry crossing.",
      "Barramundi are the main target, caught on lures year-round outside the closed season, and on calm days guides can add the islands, wrecks and inshore reefs off the river mouth, such as Snapper Island. With plenty of saltwater crocodiles and birdlife, many trips double as nature tours.",
    ],
    season: "Barramundi bite every month, with the best fishing from about September to March — but the east-coast barramundi closed season runs from 1 November to 31 January, when guides switch to other species.",
  },
  'weipa': {
    n: 'Weipa & Cape York', short: 'Weipa', in: 'in Weipa', parent: 'queensland', c: ['weipa', 'cape york'], state: 'QLD',
    intro: [
      "Weipa sits on Albatross Bay on the Gulf side of Cape York, about an hour's flight from Cairns, which makes it one of the most accessible remote fishing towns in Australia. South-easterly winds blow offshore for around nine months of the year, keeping the Gulf side fishable.",
      "Guides fish the Mission, Embley, Wenlock and Archer river systems for barramundi, threadfin and jacks, and the flats, beaches and headlands for permit, golden trevally, queenfish and tuna. Most visitors book multi-day packages with accommodation, meals and transfers, and much of the fishing is catch and release.",
    ],
    season: "The guiding season runs from about late March to mid-December; most operators don't run in the wet. Longtail tuna are most prolific from April to July, and Spanish mackerel are around year-round, moving inshore in winter.",
  },
  'karumba': {
    n: 'Karumba & the Gulf', short: 'Karumba', in: 'in Karumba', parent: 'queensland', c: ['karumba'], state: 'QLD',
    intro: [
      "Karumba, at the mouth of the Norman River on the Gulf of Carpentaria, is a classic Gulf fishing town. Estuary trips fish the sheltered Norman River and nearby creeks for barramundi, king and blue threadfin, black jewfish and grunter.",
      "Offshore trips run 40–50km into the Gulf for Spanish mackerel, cobia, fingermark and queenfish when the weather allows, and remote camping trips reach lightly fished rivers around Karumba and Normanton.",
    ],
    season: "Dedicated barramundi trips run from about February to April and again in September and early October; barramundi can't be targeted during the Gulf closed season, which starts on 7 October. Offshore species are fished year-round, weather permitting.",
  },

  'hinchinbrook': {
    n: 'Hinchinbrook & Lucinda', short: 'Hinchinbrook', in: 'around Hinchinbrook and Lucinda', parent: 'queensland', c: ['hinchinbrook', 'lucinda', 'cardwell', 'ingham', 'missionary bay'], state: 'QLD',
    intro: [
      "The Hinchinbrook Channel — a protected, mangrove-lined passage between Hinchinbrook Island and the mainland — is one of north Queensland's best-known barramundi fisheries. Guides launch from the Dungeness ramp at Lucinda, about 15 minutes from Ingham, or from Cardwell for Missionary Bay at the island's northern end.",
      "Besides barramundi, the channel's creeks, flats, rock bars and drains hold mangrove jack, fingermark, threadfin salmon, trevally, queenfish and grunter, and the 5 km Lucinda sugar-loading jetty acts as a giant fish-attracting structure. In good weather larger boats run out to the Great Barrier Reef. It's about 1.5 hours north of Townsville.",
    ],
    season: "Barramundi are the headline species outside the east-coast closed season (1 November to 31 January). Mangrove jack, fingermark, threadfin salmon, trevally and queenfish can be fished year-round, including during the barra closure. Estuarine crocodiles live in the channel, so keep well back from the water's edge.",
  },
  // WA hot spots (full guides in data/guides.json, written by the state-wa agent)
  "perth": {
    n: "Perth & Rottnest", short: "Perth", in: "in Perth", parent: "western-australia", c: ["perth","hillarys","rottnest","fremantle","mindarie"], state: "WA",
    intro: [
      "Perth's offshore fishing has changed. Since 16 December 2025, charter fishing for demersal scalefish such as WA dhufish, pink snapper and baldchin groper has been closed in the Perth metropolitan area, and boat-based recreational demersal fishing across the West Coast bioregion stays closed until spring 2027.",
      "What remains is some of the best summer game fishing in southern Australia. Out past Rottnest Island, the deep water of the Perth trench (Rottnest Trench) draws marlin, mahi mahi, tuna and wahoo, and private gameboats run there from Hillarys Boat Harbour. Licensed West Coast charters can also offer rock lobster fishing.",
    ],
    season: "Charter game fishing in the Perth trench runs from about November to March for marlin, mahi mahi, tuna and wahoo. Boat-based demersal fishing for dhufish and snapper is closed until spring 2027, and charter demersal fishing in the metro area is closed until then too.",
  },
  "exmouth": {
    n: "Exmouth & Ningaloo", short: "Exmouth", in: "in Exmouth and Ningaloo", parent: "western-australia", c: ["exmouth","ningaloo","tantabiddi","coral bay"], state: "WA",
    intro: [
      "Exmouth, on the tip of the North West Cape, is one of the few places in Australia where the continental shelf runs within a short run of the boat ramp. Charter boats leave Exmouth Marina on the Gulf side or Tantabiddi on the Ningaloo side and can be trolling for blue, black and striped marlin and sailfish soon after clearing the reef.",
      "Inside Ningaloo Reef and around the reef edges, charters chase Spanish mackerel, giant trevally, coral trout and spangled emperor, while deeper drops hold red emperor, ruby snapper and goldband snapper. Exmouth Gulf adds sheltered water and, each spring, sailfish packs feeding on bait. Most operators run private day charters for up to six to eight anglers, with some live-aboards to remote islands including the Montebellos.",
    ],
    season: "Fishing runs year round. Local operators say billfish can be caught in every month, with different species peaking at different times, and Exmouth Gulf sailfish sight-casting is sold only in October and November. Reef fishing for red emperor and coral trout is available all year, weather permitting.",
  },
  "broome": {
    n: "Broome", short: "Broome", in: "in Broome", parent: "western-australia", c: ["broome","roebuck bay","cable beach"], state: "WA",
    intro: [
      "Broome sits on Roebuck Bay at the south-west corner of the Kimberley, and its charters split into two styles. Small open boats work the mangrove creeks and bay, including Dampier Creek and Crab Creek, for barramundi, threadfin salmon, mangrove jack and tripletail, timed around big tides. Larger vessels head 10 to 40 nautical miles offshore for red emperor, coral trout, golden snapper and trevally, trolling for Spanish mackerel and tuna along the way.",
      "Dedicated gameboats also chase sailfish and black marlin off Broome, and a few live-aboards run to the Rowley Shoals. Unlike the West Coast, boat-based demersal fishing remains open in the North West.",
    ],
    season: "The dry season, roughly April to October, brings calm mornings and is peak time for offshore reef trips; operators run daily then. Creek barramundi and threadfin fishing is often best around the build-up and wet season from October to March, when some reef boats only run on demand. Tides drive creek trip times all year.",
  },
  "kimberley": {
    n: "Kimberley", short: "Kimberley", in: "in the Kimberley", parent: "western-australia", c: ["kimberley","kununurra","wyndham","kuri bay","ord river"], state: "WA",
    intro: [
      "The Kimberley is Australia's barramundi frontier: a huge, sparsely populated coast of mangrove creeks, rock bars and gorge-lined rivers, most of it reachable only by boat. Fishing here means either a live-aboard mothership working the coast from Broome or Wyndham, or a land-based guide out of Kununurra on the Ord River system.",
      "Live-aboards fish creeks and rivers such as the Glenelg and bays like Talbot, Doubtful and Secure Bay for barramundi, threadfin, mangrove jack and fingermark, with trevally, queenfish and reef fish around the islands. In the east, Lake Kununurra and the Lower Ord hold barramundi year round thanks to regulated river flows, and guides take visitors to remote waterholes on Aboriginal Country.",
    ],
    season: "Kimberley coast live-aboards run in the dry season, roughly late February or April through to October. Some mothership fishing-only trips are timed for October, when big female barramundi gather before the wet. Around Kununurra the dam-regulated Ord gives a year-round river fishery. Check road conditions with the Kununurra Visitor Centre.",
  },
  "geraldton": {
    n: "Geraldton & the Abrolhos", short: "Abrolhos", in: "in Geraldton and the Abrolhos Islands", parent: "western-australia", c: ["geraldton","abrolhos"], state: "WA",
    intro: [
      "The Houtman Abrolhos Islands lie about 60 kilometres west of Geraldton: 122 islands in three groups (Wallabi, Easter and Pelsaert) stretching across 100 kilometres of ocean, protected as a national park. The warm Leeuwin Current lets southern fish like WA dhufish, pink snapper and samsonfish share reefs with coral trout and spangled emperor.",
      "Most visiting anglers fish the islands on three- to six-day live-aboards out of Geraldton, trolling for Spanish mackerel and tuna, working reef edges for baldchin groper and coral trout, and pulling rock lobster pots. Day trips to the islands and near-coast charters also run from Geraldton when weather allows.",
    ],
    season: "Abrolhos live-aboards typically run from late summer into winter, roughly late February to June, with operators setting their own windows. The Abrolhos baldchin groper spawning closure runs 1 October to 31 December. Demersal fishing is now limited: only charters holding West Coast demersal tags can keep demersal fish, so ask your operator before booking.",
  },
  // TAS hot spots (full guides in data/guides.json, written by the state-tas agent)
  "hobart": {
    n: "Hobart & Storm Bay", short: "Hobart", in: "in Hobart", parent: "tasmania", c: ["hobart","storm bay","derwent","margate"], state: "TAS",
    intro: [
      "Hobart's fishing charters work the sheltered water south of the city and the River Derwent estuary. Shared boat trips from Margate Marina, about 15 minutes south of the CBD, bottom fish around Blackmans Bay, Bonnet Hill and Opossum Bay for flathead, Australian salmon, squid and wrasse, and suit beginners and families. Private charters can run offshore into Storm Bay waters for southern bluefin tuna and striped trumpeter.",
      "Hobart is also a base for fly fishing. The lower Derwent estuary holds bream, Australian salmon and sea-run brown trout within minutes of the city, and guides collect anglers from Hobart for day trips to the Derwent Valley rivers and the Central Highlands lakes.",
    ],
    season: "Shared inshore trips target flathead, Australian salmon and squid, while offshore private charters chase tuna and striped trumpeter. Striped trumpeter are closed from 1 September to 31 October, and squid in the south-east region (Lemon Rock to Whale Head) from 15 October to 14 November in 2025 and 2026. Sea-run trout in the Derwent are best from July to September.",
  },
  "tasman-peninsula": {
    n: "Tasman Peninsula", short: "Tasman Peninsula", in: "on the Tasman Peninsula", parent: "tasmania", c: ["tasman peninsula","eaglehawk neck","pirates bay","port arthur"], state: "TAS",
    intro: [
      "Pirates Bay at Eaglehawk Neck is the gateway to the Tasman Peninsula's game fishing water, where the state fisheries agency lists bluefin tuna, mako shark and swordfish among the catch. Charter boats launch here and at Port Arthur for southern bluefin, albacore and striped tuna, and bottom fish the deep reefs for striped trumpeter, tiger flathead, jackass morwong and ocean perch.",
      "The peninsula is about 45 minutes' drive from Hobart Airport. On rough days, calmer bay charters fish Frederick Henry Bay from Dodges Ferry for sand flathead, calamari, Australian salmon and whiting, and some boats run reef trips around Maria Island from Dunalley or Orford.",
    ],
    season: "Local charters run tuna trips from about March to August. Bottom and reef fishing runs all year, outside the striped trumpeter closure (1 September to 31 October). Yellowtail kingfish and snapper turn up in the bays from November to March.",
  },
  "central-highlands": {
    n: "Central Highlands", short: "Central Highlands", in: "in Tasmania's Central Highlands", parent: "tasmania", c: ["central highlands","great lake","miena","arthurs lake","western lakes"], state: "TAS",
    intro: [
      "Tasmania's Central Highlands is a plateau of more than a thousand lakes, lagoons and tarns holding wild brown trout, and it is the heart of the state's fly fishing. Guides base themselves at Miena on yingina / Great Lake, or collect clients from Hobart, and fish by boat or on foot across Great Lake, Arthurs Lake, Penstock and Little Pine lagoons, Lake Crescent and the remote Western Lakes.",
      "Sight fishing is the local speciality: polaroiding cruising fish, casting to tailing trout on flooded margins and fishing mayfly hatches and gum beetle falls. The weather can swing from calm sun to sleet even in summer, so guides plan several options for each day.",
    ],
    season: "Most brown trout waters are open from the first Saturday in August to the Sunday nearest 30 April: 1 August 2026 to 2 May 2027. Great Lake is open all year except Canal Bay (28 November 2026 to 28 March 2027 only). Designated rainbow trout waters open 3 October 2026. Guides report dry fly fishing improving as the weather warms through spring and summer.",
  },
  "launceston": {
    n: "Launceston & the North", short: "Launceston", in: "around Launceston and northern Tasmania", parent: "tasmania", c: ["launceston","tamar","cressy","northern midlands"], state: "TAS",
    intro: [
      "Launceston and the Northern Midlands are Tasmania's river country. Guides based in Launceston and at Cressy in the Northern Midlands fish the meadow streams and tailwaters for wild brown and rainbow trout: Brumbys Creek, the South Esk, Macquarie, Meander, North Esk, St Patricks and Mersey rivers, with most water within an hour's drive of accommodation.",
      "Trips are wading or drifting by raft or boat, and many include tuition, so the region suits first-timers as well as experienced dry fly anglers. Longer trips reach the Central Highlands lakes, the Currawong Lakes private fishery, or the Western Lakes wilderness beside the Walls of Jerusalem National Park.",
    ],
    season: "Most rivers are open from 1 August 2026 to 2 May 2027, and the lower sections of Brumbys Creek and the Macquarie, Meander and South Esk rivers stay open until 30 May 2027. One local river guide says dry fly fishing becomes the norm after early October. The kanamaluka / Tamar below the Charles Street and West Tamar Road bridges is open all year.",
  },
  // VIC hot spots (full guides in data/guides.json, written by the state-vic agent)
  "port-phillip": {
    n: "Melbourne & Port Phillip", short: "Port Phillip", in: "in Melbourne and Port Phillip Bay", parent: "victoria", c: ["port phillip","melbourne","carrum","st kilda","williamstown","sandringham","mornington","queenscliff","geelong","safety beach","blairgowrie"], state: "VIC",
    intro: [
      "Port Phillip is Melbourne's home water: a big, mostly sheltered bay ringed by boat ramps from St Kilda and Black Rock round to Carrum, Mornington, Sorrento and Queenscliff, with Geelong's Corio Bay in the west. Charter boats fish the bay for snapper, King George whiting, flathead and calamari, and the bigger boats head out through the Heads into Bass Strait for gummy shark, kingfish and tuna when the weather allows.",
      "Most Melbourne charters are shared trips of four to five hours, so you can book a single seat or the whole boat. Several operators trailer their boats and choose the ramp a few days out, depending on where the fish are, so confirm the departure point after you book.",
    ],
    season: "Spring is the drawcard. Melbourne operators run their main snapper season from about October to December, with some extending it into January or April, and run three sessions a day at the peak. Whiting and calamari fish well for most of the year, gummy sharks are a cooler-season target from Queenscliff, and kingfish and tuna turn up outside the Heads from about January to early April.",
  },
  "western-port": {
    n: "Western Port & Phillip Island", short: "Western Port", in: "in Western Port and around Phillip Island", parent: "victoria", c: ["western port","westernport","hastings","phillip island","san remo","stony point","cowes","rhyll"], state: "VIC",
    intro: [
      "Western Port lies just east of Port Phillip, wrapped around French Island and Phillip Island, with strong tidal currents and deep channels. Hastings is the charter hub, with boats leaving the Hastings boat ramp and Western Port Marina, and Stony Point and Corinella also used. The bay is known for big spring snapper, King George whiting, and gummy sharks in the channels.",
      "Hastings is also the main launch for Melbourne's offshore trips into Bass Strait, where charters chase kingfish, southern bluefin tuna and mako sharks. Boats range from trailered catamarans for six to eight anglers to a 15 metre vessel that takes groups of up to 20.",
    ],
    season: "Snapper move into Western Port in spring, and operators fish them from about September or October, with Hastings often firing early in the season before the run moves into Port Phillip. Whiting is reliable for much of the year, best from about October to May. Gummy sharks are caught year-round, and offshore kingfish and tuna trips run mostly from summer into autumn.",
  },
  "portland": {
    n: "Portland & the South West", short: "Portland", in: "around Portland and Victoria's south west", parent: "victoria", c: ["portland","port fairy","warrnambool"], state: "VIC",
    intro: [
      "Portland, in Victoria's far south-west, is the state's best-known southern bluefin tuna port. Nutrient-rich water from the Bonney Upwelling and a short run to deep water bring tuna, sharks and big reef fish within reach, and in autumn and winter many Melbourne charter boats join the local fleet. Port Fairy, about an hour east, is the other main base.",
      "Local skippers fish all year, bottom-bouncing for snapper, gummy shark, flathead and nannygai and deep-dropping on the shelf, while tuna days are long, often eight to ten hours. Expect a full day offshore and pack for cold, rough conditions.",
    ],
    season: "Bluefin tuna are the main event from about March to August. Local Portland operators quote May to August for tuna trips, Melbourne operators list school fish from about April to July and big 'barrel' fish from March to October, and some run Portland trips from May to September. Kingfish are a summer target, especially around Port Fairy, and reef fishing runs all year.",
  },
  "gippsland": {
    n: "Gippsland Lakes & Lakes Entrance", short: "Lakes Entrance", in: "on the Gippsland Lakes", parent: "victoria", c: ["lakes entrance","gippsland","metung","paynesville"], state: "VIC",
    intro: [
      "Lakes Entrance sits where the Gippsland Lakes meet Bass Strait, and it is the jumping-off point for East Gippsland's offshore fishing. Charter boats cross the bar from the Skate Park ramp to grounds about 20 to 40 minutes out, targeting snapper, gummy shark and flathead, with sharks and game fish further offshore.",
      "Behind the entrance, the Gippsland Lakes are one of Victoria's best bream fisheries, with big dusky flathead from the entrance up to Metung and Paynesville. Some Lakes Entrance operators also run crabbing and lake trips, so ask what is running when you visit.",
    ],
    season: "Snapper are caught off Lakes Entrance all year, with pinkies arriving in numbers from about May and some of the state's biggest snapper landed between October and April. Gummy sharks build as the water warms towards summer. In the lakes, bream and flathead fish well through the warmer months, and crabbing is best from about October to January.",
  },
  "murray-river": {
    n: "Murray River", short: "Murray River", in: "on the Murray River", parent: "victoria", c: ["murray river","yarrawonga","mulwala","echuca","mildura"], state: "VIC",
    intro: [
      "The Murray forms Victoria's northern border and is the heartland of Murray cod fishing. Lake Mulwala, created by Yarrawonga Weir, is one of the country's top cod fisheries, where fish breed naturally among the drowned timber of the old river bed, and the river downstream towards Echuca and Swan Hill also holds big cod.",
      "Guided trips are small-boat lure fishing for one to three anglers, using surface lures, swimbaits and modern sonar to find fish. Lake Mulwala and the Murray itself are New South Wales waters, so check which licence and rules apply before you fish.",
    ],
    season: "Murray cod can be fished from December to August. The closed season runs from 1 September to 30 November, and the river from Yarrawonga Weir to Tocumwal is closed to all fishing during that time. Summer mornings and evenings suit active fish, winter is the time for trophy cod, and golden perch are a good target in spring.",
  },
  "eildon": {
    n: "Lake Eildon & the High Country", short: "Lake Eildon", in: "around Lake Eildon and the High Country", parent: "victoria", c: ["eildon","mansfield","high country"], state: "VIC",
    intro: [
      "Lake Eildon and the High Country around Mansfield combine a big lake known for trophy Murray cod and golden perch with some of Victoria's most scenic trout streams. Rivers such as the Delatite, Howqua, Jamieson, King and upper Goulburn are fished on foot by fly anglers, while larger tailrace rivers suit drift boats.",
      "Guiding here is usually one guide to one or two anglers, with waders and fly gear supplied, and guided river fishing is mostly catch and release.",
    ],
    season: "Lake Eildon has no Murray cod closed season, so cod can be chased all year there, though more are caught in the warmer months. In rivers, cod follow the statewide closure from 1 September to 30 November, and guided cod drift trips run December to April. Trout rivers have their own season, so check the current VFA rules before planning a river trip.",
  },
  "flinders-island": {"n":"Flinders Island","short":"Flinders Island","in":"on Flinders Island","parent":"tasmania","c":["flinders island","lady barron","whitemark","furneaux"],"state":"TAS","intro":["Flinders Island is the largest of the 52 islands of the Furneaux Group, about 60 km off Tasmania's north-east tip in Bass Strait. Flinders Island Adventures, with skipper James Luddington and a 10-metre powercat, runs day trips and packages with lodging from Lady Barron.","The variety is the draw. Boats fish sheltered bays for squid, whiting and flathead, drift the reefs for gummy shark and snapper, or run about an hour and a half from Lady Barron to the edge of the continental shelf for striped trumpeter, blue-eye trevalla and game fish."],"season":"Flathead and squid are caught all year. Kingfish, snapper and gummy shark fishing picks up as the water warms from October, and marlin and tuna come onto the shelf in season. March to May usually brings the calmest weather, which matters for offshore days. The state's striped trumpeter closure, 1 September to 31 October, applies here too."},
  // AUTO:regions:start (generated by scripts/listings/apply_regions.mjs — edit regions.json and re-run)
  "nsw-north-coast": {"kind":"region","parent":"new-south-wales","state":"NSW","n":"NSW North Coast","short":"North Coast","in":"on the NSW North Coast","hotspots":["tweed","ballina-byron","yamba"],"c":["NSW North Coast fishing charters","Northern Rivers fishing charters","far north coast NSW deep sea fishing","Tweed Heads to Yamba fishing charter","Byron Bay fishing charter","Yamba fishing charter"],"intro":["The NSW North Coast runs from Tweed Heads on the Queensland border south through Brunswick Heads, Byron Bay, Ballina and Evans Head to Yamba and Iluka on the Clarence River. It is where tropical and temperate water meet, so reef trips for snapper and pearl perch share the calendar with summer mackerel, wahoo, mahi mahi and marlin.","Charters here are mostly offshore reef boats that cross a river bar (the Tweed, Brunswick or Clarence) to reach grounds a few kilometres out, with deeper pearl perch reefs about 30 km off Evans Head. Tweed Heads is about 5 km from Gold Coast Airport, which makes the region an easy add-on to a Gold Coast or Byron holiday."],"season":"Snapper and pearl perch are caught year-round, with winter and spring the strongest months. The warmer months, roughly December to March off the Tweed, bring marlin, wahoo, mackerel, mahi mahi and tuna. Humpback whales pass close by from about May to July heading north and September to November heading south, and are often seen from fishing boats."},
  "mid-north-coast-nsw": {"kind":"region","parent":"new-south-wales","state":"NSW","n":"Mid North Coast","short":"Mid North Coast","in":"on the NSW Mid North Coast","hotspots":["coffs-harbour","south-west-rocks","port-macquarie"],"c":["Mid North Coast fishing charters","Coffs Coast fishing charters","Coffs Harbour fishing charter","South West Rocks fishing charter","Port Macquarie fishing charter","Macleay Valley fishing"],"intro":["The Mid North Coast takes in Coffs Harbour, South West Rocks and Port Macquarie, roughly halfway between Sydney and Brisbane. The continental shelf runs unusually close to shore here, only about 12 nautical miles off Laggers Point at South West Rocks, so the East Australian Current can bring marlin, wahoo and mahi mahi within a short run of port.","Offshore boats target snapper, pearl perch and kingfish on the reefs and around islands such as South Solitary and Fish Rock, while estuary guides fish the Hastings, Macleay, Maria and Manning rivers for dusky flathead, mulloway and Australian bass. It is a good region for mixing an offshore day with a calm river session."],"season":"There is fishing all year. Cool-water species such as snapper and kingfish are best from about May to December, and warm-water fish such as mackerel from about January to May. Black marlin turn up from early summer to late autumn, mahi mahi peak in November and December, and estuary flathead and mulloway are caught year-round, with bass trips September to May."},
  "hunter-central-coast": {"kind":"region","parent":"new-south-wales","state":"NSW","n":"Hunter & Central Coast","short":"Hunter & Central Coast","in":"in the Hunter and on the Central Coast","hotspots":["port-stephens","newcastle","central-coast"],"c":["Hunter region fishing charters","Port Stephens fishing charters","Nelson Bay fishing charter","Newcastle fishing charter","Lake Macquarie fishing charter","Central Coast fishing charters","Terrigal fishing charter"],"intro":["North of Sydney, the Hunter and Central Coast pack three very different fisheries into a couple of hours' drive. Port Stephens is the region's game-fishing port, where blue, black and striped marlin can all be caught in a day; Newcastle's guides fish the Hunter River and Lake Macquarie; and Terrigal and Hardys Bay on the Central Coast offer reef trips within minutes of the ramp.","That spread makes it easy to match a trip to a group: sheltered estuary sessions for kids and beginners, half-day reef trips for a feed of snapper and flathead, or a full day on the shelf chasing marlin. Terrigal is about an hour from Sydney and Port Stephens about 2.5 hours."],"season":"Reef and estuary fishing run all year. Port Stephens' marlin and mahi mahi season runs from about December to March at the FADs, with blue marlin over the shelf from January to March and tuna wide of the port from about April to July. Central Coast game boats fish the summer, and Lake Macquarie's flathead are best in the warmer months."},
  "nsw-south-coast": {"kind":"region","parent":"new-south-wales","state":"NSW","n":"NSW South Coast","short":"South Coast","in":"on the NSW South Coast","hotspots":["wollongong","jervis-bay","batemans-bay","eden"],"c":["South Coast NSW fishing charters","NSW South Coast deep sea fishing","Illawarra fishing charters","Shoalhaven fishing charter","Eurobodalla fishing charter","Sapphire Coast fishing charters","Narooma fishing charter","Eden fishing charter"],"intro":["The NSW South Coast runs from Wollongong and Kiama through Jervis Bay and the Shoalhaven, Batemans Bay, Narooma and Bermagui, to Merimbula and Eden near the Victorian border. The continental shelf sits close to much of this coast, about 22 km from Batemans Bay and 20 km off Narooma, so reef, game and deep-drop trips are all a short run from port.","Reef fishing for snapper, morwong and flathead runs all year, island grounds such as Barunguba (Montague Island) hold kingfish, and the game season runs later the further south you go, finishing at the end of July at Eden. Eden's Twofold Bay has no bar to cross, which keeps boats fishing when bar ports are closed."],"season":"Reef fishing runs year-round. Game fishing peaks from December to April off Wollongong, about December to June off Narooma, and November to July at Eden. Tuna come through in winter: June to October off the Illawarra. Deep-drop trips for blue-eye trevalla, gemfish and hapuku run in the cooler months, about May to September off Kiama."},
  "top-end": {"kind":"region","parent":"northern-territory","state":"NT","n":"Top End","short":"Top End","in":"in the Top End","hotspots":["darwin","mary-river","kakadu","daly-river","dundee","tiwi-islands"],"c":["top end fishing charters","top end barramundi fishing","fishing tours near darwin","barra fishing day trips from darwin","nt barramundi charters","top end fishing trips","darwin fishing charters"],"intro":["The Top End is the northern tip of the Northern Territory, and most NT charter fishing happens within a day's drive of Darwin. Harbour and bluewater boats leave from Cullen Bay, Stokes Hill Wharf and Dinah Beach, while barramundi guides collect guests from Darwin hotels before dawn and drive them to the Mary River billabongs, Shoal Bay, Bynoe Harbour or the Adelaide River.","Further out, Dundee Beach (about 90 minutes from Darwin) is the base for reef and sportfishing on the Dundee Coast, the Daly River is a recreational-only barra river about 2.5 hours south-west, Kakadu's Alligator rivers are fished by a few licensed guides from Jabiru, and the Tiwi Islands are reached by day boat from Leaders Creek or by charter flight to a lodge."],"season":"The run-off (about March to May) is the classic time for trophy barramundi on the Mary, Daly and Alligator rivers. The dry season (about May to September) brings stable weather for reef and pelagic trips and billabong barra. The build-up (about September to December) is hot but produces big barra, and calm days off Darwin suit sailfish. Golden snapper and black jewfish bite year-round."},
  "arnhem-land-and-gulf": {"kind":"region","parent":"northern-territory","state":"NT","n":"Arnhem Land & the Gulf of Carpentaria","short":"Arnhem Land & Gulf","in":"in Arnhem Land and the NT Gulf","hotspots":["arnhem-land","gulf-nt"],"c":["arnhem land fishing trips","gove fishing charters","nhulunbuy fishing charter","fly in fishing lodge northern territory","groote eylandt fishing","gulf of carpentaria fishing nt","remote barramundi fishing nt","cobourg peninsula fishing"],"intro":["East of Kakadu, the Northern Territory coast turns into Arnhem Land and then runs south into the Gulf of Carpentaria. This is permit country with few roads, so most visiting anglers fish here on a guided trip: a day charter out of Nhulunbuy on the Gove Peninsula, a fly-in camp or lodge on the Cobourg Peninsula or in East Arnhem, or an all-inclusive package on Groote Eylandt.","The fishing ranges from barramundi and threadfin salmon in the tidal rivers of Arnhem and Buckingham bays and the Glyde River, to coral trout, golden snapper, red emperor, Spanish mackerel and giant trevally on the reefs and islands. In the Gulf, the waters south of Groote Eylandt are known for marlin and sailfish, and the McArthur River at King Ash Bay is a self-drive barra base."],"season":"Barramundi peak in the run-off, around March to June on the Glyde River, and Arnhem lodges fish from about March to December. Reef and bluewater species are targeted through the dry season. Camping on the Cobourg Peninsula is limited to May to October. Marlin and sailfish south of Groote Eylandt run mainly from November to March, and McArthur River barra fish best in the build-up and run-off."},
  "south-east-queensland": {"kind":"region","parent":"queensland","state":"QLD","n":"South East Queensland","short":"South East Queensland","in":"in South East Queensland","hotspots":["gold-coast","brisbane","sunshine-coast"],"c":["south east queensland fishing charters","seq fishing charters","deep sea fishing south east queensland","gold coast brisbane sunshine coast fishing","moreton bay fishing charters","snapper fishing charters queensland","half day fishing charter south east queensland","family fishing trips south east queensland"],"intro":["South East Queensland's fishing charters run from the Gold Coast Seaway in the south, through Moreton Bay at Brisbane, to Mooloolaba, Caloundra and Noosa on the Sunshine Coast. Offshore boats fish subtropical reefs for snapper, pearl perch, teraglin, kingfish, amberjack and cobia, and in the warmer months troll for mahi mahi, mackerel, wahoo, tuna and marlin.","Every offshore trip here crosses a bar: the Gold Coast Seaway, the South Passage between Moreton and North Stradbroke islands, or the Caloundra and Noosa bars. Inside, the Broadwater, Moreton Bay, the Pumicestone Passage, the Brisbane River and the Noosa River give calm-water options for flathead, bream, whiting and mangrove jack."],"season":"Reef fishing runs all year, with snapper and pearl perch at their best through the cooler months (both are closed to take from 15 July to 15 August). From about September to February warmer water brings mahi mahi, mackerel, wahoo, tuna and marlin closer in. Humpback whales pass from about June to October and are often seen from fishing boats."},
  "fraser-coast-bundaberg": {"kind":"region","parent":"queensland","state":"QLD","n":"Fraser Coast & Bundaberg","short":"Fraser Coast & Bundaberg","in":"on the Fraser Coast and around Bundaberg","hotspots":["rainbow-beach","hervey-bay","bundaberg"],"c":["fraser coast fishing charters","k'gari fishing charters","fraser island fishing charter","hervey bay fishing charters","bundaberg fishing charters","rainbow beach fishing charters","great sandy strait fishing","double island point fishing"],"intro":["Between Rainbow Beach and Bundaberg, K'gari (Fraser Island) and the Great Sandy Strait shape the fishing. Rainbow Beach and Tin Can Bay boats run full days to the reefs off Double Island Point and southern K'gari for snapper, pearl perch, coral trout and red emperor. Hervey Bay, sheltered from the south-easterlies by the island, is known for sight fishing the flats for golden trevally and longtail tuna on fly or lure.","Further north, Bundaberg's deep-water port at Burnett Heads has no bar crossing, so boats reach reefs from a few miles out to about 50 nautical miles at the shelf. This is where southern and northern species overlap: snapper and whiting share the water with coral trout, Spanish mackerel, queenfish and threadfin."],"season":"Snapper move into Hervey Bay from late autumn and peak in mid-winter (snapper and pearl perch are closed 15 July-15 August). Longtail tuna are strongest from about February to May, and golden trevally, queenfish and Spanish mackerel fire in late winter and spring. Reef trips from Rainbow Beach and Bundaberg run all year, weather permitting."},
  "southern-great-barrier-reef": {"kind":"region","parent":"queensland","state":"QLD","n":"Southern Great Barrier Reef & Capricorn Coast","short":"Southern Great Barrier Reef","in":"on the Southern Great Barrier Reef","hotspots":["agnes-water","gladstone","yeppoon"],"c":["southern great barrier reef fishing charters","capricorn coast fishing charters","swain reefs fishing charter","capricorn bunker group fishing","1770 fishing charters","gladstone liveaboard fishing","yeppoon fishing charters","reef fishing liveaboard queensland"],"intro":["The Great Barrier Reef begins off the Town of 1770 and Agnes Water, and from there north to Yeppoon the charters fish the southern reefs: the Capricorn and Bunker Group, the Swain Reefs and, on the longest trips, the Coral Sea. Targets are classic reef fish such as coral trout, red emperor, red throat emperor, nannygai and sweetlip, with Spanish mackerel trolled off the reef edges.","Trip styles differ by port. 1770 day boats cross the shallow Round Hill Creek bar on the tide to reach reefs within about 15 nautical miles. Gladstone is the main base for multi-day liveaboards, and Rosslyn Bay near Yeppoon offers both day trips in Keppel Bay and week-long Swains liveaboards."],"season":"Reef fishing runs all year outside the coral reef fin fish spawning closures (8-12 October and 6-10 November in 2026). 1770 locals rate about May to October best, with red emperor schooling on the Fitzroy Reef pinnacles, and Gladstone operators rate early spring as peak Swains season. Barramundi in the estuaries are closed 1 November-31 January."},
  "south-east-tasmania": {"kind":"region","parent":"tasmania","state":"TAS","n":"South East Tasmania","short":"South East Tasmania","in":"in South East Tasmania","hotspots":["hobart","tasman-peninsula"],"c":["fishing charters South East Tasmania","Hobart fishing charter","Tasman Peninsula fishing charter","Eaglehawk Neck tuna charter","southern bluefin tuna charter Tasmania","Storm Bay fishing","Port Arthur fishing charter","Hobart fly fishing guide"],"intro":["South East Tasmania is the state's busiest saltwater charter region, from the sheltered bays south of Hobart to the deep water off the Tasman Peninsula. Shared boats leave Margate Marina for flathead, squid and salmon, while Eaglehawk Neck and Port Arthur are the bases for southern bluefin and albacore tuna and deep-reef striped trumpeter.","The region suits mixed trips. Calmer bay charters run from Dodges Ferry when the open coast is rough, Hobart fly fishing guides fish the Derwent estuary for sea-run trout and bream, and the Tasman Peninsula is about 45 minutes from Hobart Airport."],"season":"Inshore bottom fishing runs all year. Local charters target tuna off the Tasman Peninsula from about March to August, and yellowtail kingfish and snapper turn up in the bays from November to March. Striped trumpeter are closed 1 September to 31 October, and south-east squid 15 October to 14 November in 2025 and 2026."},
  "tasmania-trout-country": {"kind":"region","parent":"tasmania","state":"TAS","n":"Central & Northern Tasmania Trout Country","short":"Tasmanian trout country","in":"in Central and Northern Tasmania","hotspots":["central-highlands","launceston"],"c":["Tasmania fly fishing guide","trout fishing Tasmania","Central Highlands fly fishing","Launceston fly fishing tour","Great Lake trout guide","Western Lakes fly fishing","Brumbys Creek fly fishing","Tasmania trout fishing tours"],"intro":["Central and Northern Tasmania is the state's trout country: the lake-studded Central Highlands plateau around Miena and Great Lake, and the meadow streams and tailwaters of the Northern Midlands around Launceston and Cressy. Professional guides here sight fish for wild brown and rainbow trout by boat, raft or on foot.","Highland guides work Great Lake, Arthurs Lake, the shallow lagoons and the World Heritage Western Lakes, while river guides drift or wade Brumbys Creek, the South Esk, Macquarie and Meander. Many trips include tuition, transfers and lunch, and private fisheries such as Currawong Lakes add another option."],"season":"Most trout waters are open from 1 August 2026 to 2 May 2027; Great Lake (except Canal Bay) is open all year, and the lower Brumbys, Macquarie, Meander and South Esk stay open to 30 May 2027. Discover Tasmania rates mid-October to mid-April as the best fishing, and guides say dry fly takes over on the rivers after early October."},
  "melbourne-bays": {"kind":"region","parent":"victoria","state":"VIC","n":"Melbourne & the Bays","short":"Melbourne Bays","in":"in Melbourne's bays","hotspots":["port-phillip","western-port"],"c":["fishing charters melbourne","melbourne fishing charter","port phillip bay fishing charter","western port fishing charter","snapper charter melbourne","mornington peninsula fishing charter","hastings fishing charter"],"intro":["Melbourne has two charter bays on its doorstep. Port Phillip, ringed by ramps from St Kilda and Carrum to Mornington, Sorrento, Queenscliff and Geelong, is mostly sheltered and suits family trips and shared snapper sessions. Western Port, to the east around French Island and Phillip Island, is tidal and deep-channelled, with Hastings as its charter hub.","Many Melbourne operators work both bays, trailering their boats to whichever ramp is firing, and use Hastings and Queenscliff as launch points for Bass Strait. Most trips are four or five hours, sold by the seat or for the whole boat, with longer offshore days for kingfish, tuna and sharks."],"season":"The spring snapper run is the big event, from about September or October in Western Port and October to December in Port Phillip, with some boats fishing snapper into April. Whiting and calamari fish well most of the year, gummy sharks are year-round (with a dedicated Queenscliff trip from late April to mid-July), and kingfish and tuna appear outside the Heads from about mid-January to early April."},
  "murray-high-country": {"kind":"region","parent":"victoria","state":"VIC","n":"The Murray & High Country","short":"Murray & High Country","in":"in the Murray & High Country","hotspots":["murray-river","eildon"],"c":["murray cod fishing guide","murray cod charter victoria","fly fishing guide victoria","lake eildon fishing guide","lake mulwala fishing charter","high country fly fishing","goulburn river fly fishing guide"],"intro":["Northern and north-eastern Victoria is freshwater country. Along the Murray, Lake Mulwala at Yarrawonga is one of Australia's top Murray cod fisheries, with naturally breeding fish in the drowned timber, and the river downstream towards Echuca holds big cod too. To the south, Lake Eildon is known for trophy Murray cod and golden perch, and the High Country rivers around Mansfield and the Goulburn Valley are classic trout water.","Guiding here is small-scale and personal: usually one guide with one to three anglers, from a bass boat on the lakes or a drift boat or on foot on the rivers. Gear is normally supplied, and big cod and river trout are often released."],"season":"Murray cod are closed from 1 September to 30 November in most rivers and lakes, and the Murray from Yarrawonga Weir to Tocumwal is closed to all fishing then, but Lake Eildon and a few other lakes stay open all year. Summer mornings and evenings suit active cod, winter is the time for trophy fish, and trout rivers follow their own season, so check the current VFA rules."},
  "coral-coast": {"kind":"region","parent":"western-australia","state":"WA","n":"Coral Coast","short":"Coral Coast","in":"on the Coral Coast","hotspots":["geraldton","exmouth"],"c":["coral coast","geraldton","abrolhos","exmouth","ningaloo","tantabiddi"],"intro":["Australia's Coral Coast stretches about 1,100km from Cervantes, two hours north of Perth, to the World Heritage-listed Ningaloo Reef. For anglers it has two main charter bases: Geraldton, the jumping-off point for the Houtman Abrolhos Islands, and Exmouth, where the continental shelf comes within about 12km of the North West Cape.","The two ends fish very differently. At the Abrolhos, the warm Leeuwin Current lets WA dhufish, pink snapper and baldchin groper share reefs with coral trout, and trips are mostly six-night live-aboards or weather-permitting day runs. Off Exmouth, gameboats chase blue, black and striped marlin and sailfish, while day boats and live-aboards fish Ningaloo Reef, the Gulf and islands north to the Montebellos."],"season":"Abrolhos live-aboards from Geraldton run from late February to mid May. Exmouth fishes year round: blue marlin heavy-tackle trips run from October to April, Exmouth Gulf sailfish in October and November, and island live-aboards from April to November. The Abrolhos baldchin groper spawning closure runs 1 October to 31 December."},
  "north-west-kimberley": {"kind":"region","parent":"western-australia","state":"WA","n":"North West & Kimberley","short":"North West & Kimberley","in":"in WA’s North West & the Kimberley","hotspots":["broome","kimberley"],"c":["broome","kimberley","kununurra","roebuck bay","kuri bay","wyndham"],"intro":["Australia's North West, from Broome across the Kimberley to Kununurra, is WA's tropical fishing frontier. Mangrove creeks and tidal flats hold barramundi, threadfin salmon and mangrove jack, offshore reefs hold red emperor and coral trout, and sailfish, marlin and Spanish mackerel run in the bluewater.","Broome is the hub, with day charters on Roebuck Bay and offshore, gameboats for sailfish, and live-aboards heading up the Kimberley coast or out to the Rowley Shoals and Scott Reef. Beyond Broome, anglers fly into remote lodges such as Kuri Bay, or fish the Ord River and East Kimberley with local and Aboriginal guides. The West Coast demersal closure doesn't apply here, so reef fish can still be kept within the North Coast rules."],"season":"The dry season, roughly April to October, is peak time: calm mornings for Broome reef trips, Kimberley live-aboards from April to August, and Broome billfish days from April to November. Live-aboards switch to the Rowley Shoals and Scott Reef from late August. Creek barramundi fishing carries on into the build-up and wet season, and the Ord River around Kununurra fishes year round."},
  "tropical-north-queensland": {"kind":"region","parent":"queensland","state":"QLD","n":"Tropical North Queensland","short":"Tropical North Queensland","in":"in Tropical North Queensland","hotspots":["cairns","port-douglas","daintree"],"c":["tropical north queensland fishing charters","far north queensland fishing charters","fnq fishing charters","cairns and port douglas fishing","great barrier reef fishing charters cairns","black marlin fishing cairns","daintree barramundi fishing","lake tinaroo barramundi charter"],"intro":["Tropical North Queensland runs from Cairns north through Port Douglas to the Daintree, and it is where most visitors fish the Great Barrier Reef. Shared reef boats from Cairns' Marlin Marina and Port Douglas fish for coral trout, red emperor, nannygai and Spanish mackerel, while game boats chase giant black marlin on the reef edge between Cairns and Lizard Island each spring.","Inshore, the region is barramundi country: Trinity Inlet beside Cairns, the Mulgrave and Russell rivers to the south, the Port Douglas estuaries and the rainforest-lined Daintree River, plus stocked metre-plus barramundi in Lake Tinaroo on the Atherton Tablelands. Many guides collect guests from Cairns or Port Douglas accommodation and fish several of these waters."],"season":"Reef fishing runs year-round, with the coral reef fin fish closures around the October and November new moons (8–12 October and 6–10 November in 2026). Giant black marlin run from early September to mid-December. Saltwater barramundi are closed from 1 November to 31 January, when guides switch to mangrove jack and other species or fish Lake Tinaroo."},
  "whitsundays-mackay": {"kind":"region","parent":"queensland","state":"QLD","n":"Whitsundays & Mackay","short":"Whitsundays & Mackay","in":"in the Whitsundays and Mackay region","hotspots":["whitsundays","mackay"],"c":["whitsundays fishing charters","airlie beach fishing charters","hamilton island fishing charter","mackay fishing charters","whitsundays reef fishing","mackay barramundi fishing","seaforth fly fishing","sailfish charters whitsundays"],"intro":["The Whitsundays and Mackay share the central Great Barrier Reef coast. Around the Whitsunday Islands, charters from Airlie Beach, Hamilton Island and Cape Gloucester fish island grounds 40–70 m deep and the outer reef about 40 nautical miles out for coral trout, red emperor, nannygai and sweetlip, with sailfish and light-tackle black marlin offshore.","Mackay, to the south, mixes offshore reef trips from Hay Point among the Cumberland and Sir James Smith islands with the Mackay Net Free Zone's creeks for barramundi, mangrove jack and salmon, the Seaforth flats for permit and golden trevally, and stocked barramundi dams in the Pioneer Valley."],"season":"Reef fishing runs all year, with coral reef fin fish closed 8–12 October and 6–10 November 2026 and northern Spanish mackerel closures in October and November. Sailfish peak from about August to December. Mackay's creek barramundi fish best from February to May, and the stocked dams stay open during the 1 November to 31 January saltwater barra closure."},
  "townsville-hinchinbrook": {"kind":"region","parent":"queensland","state":"QLD","n":"Townsville & Hinchinbrook","short":"Townsville & Hinchinbrook","in":"around Townsville and Hinchinbrook","hotspots":["townsville","hinchinbrook"],"c":["townsville fishing charters","north queensland fishing charters","hinchinbrook barramundi charter","lucinda fishing charter","magnetic island fishing charter","townsville reef fishing","cardwell fishing charter","hinchinbrook channel fishing guide"],"intro":["Townsville and the Hinchinbrook coast to its north make up one of north Queensland's most varied fishing regions. From Townsville's Breakwater Marina, long day, night and extended reef trips run 1.5–2 hours out to the central Great Barrier Reef for red emperor, nannygai and coral trout, and Magnetic Island charters fish the island's bays, wrecks and offshore shoals.","About 1.5 hours' drive north, the Hinchinbrook Channel between Hinchinbrook Island and the mainland is a protected, mangrove-lined barramundi fishery, launched from the Dungeness ramp at Lucinda or from Cardwell. Its creeks, flats and the 5 km Lucinda sugar-loading jetty also hold mangrove jack, fingermark, threadfin, trevally and queenfish."],"season":"Reef trips from Townsville run year-round, weather permitting, apart from the October and November coral reef fin fish closures. Hinchinbrook barramundi are open outside the 1 November to 31 January closure, and mangrove jack, fingermark, threadfin and trevally are fished all year, including during the barra closure."},
  "cape-york-gulf": {"kind":"region","parent":"queensland","state":"QLD","n":"Cape York & the Gulf","short":"Cape York & the Gulf","in":"in Cape York and the Gulf","hotspots":["weipa","karumba"],"c":["cape york fishing charters","gulf of carpentaria fishing charters","weipa fishing charters","karumba fishing charters","remote barramundi fishing queensland","cape york mothership fishing","weipa fly fishing","karumba barramundi charter"],"intro":["Cape York and the Queensland side of the Gulf of Carpentaria offer some of Australia's most remote fishing. Weipa, on Albatross Bay on the Gulf coast of Cape York, is about an hour's flight from Cairns, and its guides fish rivers, flats, beaches and offshore grounds for barramundi, threadfin, permit, golden trevally, queenfish and longtail tuna.","Further south, Karumba sits at the mouth of the Norman River, where charters fish the sheltered river and creeks for barramundi and threadfin and run 40–50 km into the Gulf for Spanish mackerel and cobia. Most visitors book multi-day packages with accommodation and transfers, and mothership and camping trips reach water few anglers see."],"season":"Weipa guides work from about late March to mid December and stop for the wet. The Gulf barramundi closed season starts on 7 October, so Karumba barra charters run February to April and September to early October, while threadfin and offshore species are fished year-round. Cape York mothership trips run from about July to December."},
  // AUTO:regions:end
  // ── Species / style collections (kind: 'species') ──────────────────────────
  // sp: match operators whose species tags contain any of these · tt: match trip-type tags
  // AUTO:species:start (scripts/listings/apply_species.mjs)
  "barramundi": {"kind":"species","n":"Barramundi","short":"Barramundi","h1":"Barramundi Fishing Charters","in":"for barramundi","noun":"barramundi charter","sp":["barramundi"],"desc":"Barra trips from Darwin, the Mary and Daly rivers, Cairns, Hinchinbrook, Weipa and the Kimberley. Best months, closed seasons and half days from $120.","cost":"Shared half days start at about $120 per person in Cairns and $235 in the Territory, and Territory full days are mostly $420 to $600. A private boat is about $650 to $880 for a half day in Far North Queensland and $1,900 to $2,400 for a full day out of Darwin. Fly-in lodges start at about $4,900 per person for three nights.","intro":["Pick the water before you pick the guide. Tidal rivers such as the Mary, Daly and Daintree hold wild fish that move with the tide, so the skipper sets the start time. Billabongs such as Corroboree are still, freshwater and lined with lilies, and hold saratoga too. Stocked dams such as Lake Tinaroo and Kinchant stay open all year and are where Queensland guides go for metre-plus fish.","Most trips are in small open boats with two to four anglers, casting or trolling lures at snags, drains and rock bars. Shared half days in Trinity Inlet at Cairns use live bait instead, which is easier for beginners. Territory day tours start early: guides collect from Darwin hotels at about 4:30 to 5am and are back by mid to late afternoon."],"season":"Top End: March to May is the run-off, the main window for big fish, with a second one in the build-up from about September to December. Queensland's east coast: February to October, as saltwater barramundi are closed 1 November to 31 January. Karumba: February to April, then September to 7 October. Kimberley coast live-aboards: April to August. Stocked lakes: all year."},
  "snapper": {"kind":"species","n":"Snapper","short":"Snapper","h1":"Snapper Fishing Charters","in":"for snapper","noun":"snapper charter","sp":["snapper"],"desc":"Snapper charters in Port Phillip, Western Port, on NSW reefs and in South East Queensland. Best months, the Queensland closure and trips from $80.","cost":"Shared five- to six-hour trips cost about $160 to $240 in Melbourne and $165 to $260 in NSW and Queensland. Short bay trips start at $80 at Geelong, and nine- to ten-hour reef days are $320 to $400.","intro":["You can book a snapper charter in almost every port from Hervey Bay round to Geelong, but the calendar flips as you move south. Queensland anglers want winter. Melbourne wants spring, when the fish run into Port Phillip and Western Port. NSW sits in between, with fish on the reefs in every month.","The trip changes too. In Melbourne you fish a mostly sheltered bay, usually for five hours. In NSW and Queensland you drift over reef in roughly 30 to 100 m, dropping baits to a mix of species. The bay trip is calmer and shorter. The reef trip gives more variety in the esky."],"season":"Port Phillip and Western Port: October to December, with Hastings often starting in September and some boats continuing to April. NSW reefs: all year, with winter and spring strongest on the North Coast. South East Queensland: May to September, closed 15 July to 15 August. Hervey Bay: late autumn to mid-winter. Lakes Entrance: all year, with the largest fish October to April."},
  "kingfish": {"kind":"species","n":"Kingfish","short":"Kingfish","h1":"Kingfish Fishing Charters","in":"for kingfish","noun":"kingfish charter","sp":["kingfish"],"desc":"Kingfish trips on Sydney Harbour, Montague Island, Eden, Lord Howe Island and Port Phillip Heads. Seasons, methods and shared seats from about $250.","cost":"Shared kingfish trips cost about $250 to $350 per person. A private fly or lure day on Sydney Harbour starts at $1,022 for one angler, and private offshore boats run from about $1,200 to $2,400.","intro":["Yellowtail kingfish hold around structure: reefs, wrecks, islands, bridges and boat moorings. A hooked fish tries to get back to it, so expect strong tackle and a skipper who wants you winding straight away. Jigging for them is hard work. Someone who only wants to hold a rod and look at the view may prefer a different trip.","The trips fall into two groups. Harbour and estuary guides take one to four anglers in calm water with squid baits, stickbaits or flies. Offshore boats jig or live-bait the reefs, often as part of a mixed day with snapper and morwong. If kingfish are the point of the trip, book a boat that names them, because on a general reef day they are a bonus."],"season":"Sydney: all year, with the peak from about September to December. Eden: November to June. Narooma and Montague Island: all year. South West Rocks: May to December. Victoria: about January to April. South East Queensland: the cooler months. Lord Howe Island: all year, and strongest in winter. Tasmania's bays: November to March."},
  "marlin": {"kind":"species","n":"Marlin","short":"Marlin","h1":"Marlin Fishing Charters","in":"for marlin","noun":"marlin charter","sp":["marlin","black marlin","striped marlin","blue marlin"],"desc":"Where and when to catch black, blue and striped marlin: Cairns, Port Stephens, Sydney, Exmouth and more. Private days $1,800 to $4,000, seats from $365.","cost":"A private marlin boat costs about $1,800 to $4,000 a day, depending on the port. Shared seats are rarer: $570 a day at Broome, or $365 for a half day at the Port Stephens fish aggregating devices. Most live-aboard trips are priced on enquiry.","intro":["Three marlin species reach charter range in Australia, and they are three different trips. Giant black marlin mean heavy tackle and several days living aboard on the northern Great Barrier Reef. Striped marlin and smaller blacks are light-tackle day trips off NSW and southern Queensland. Blue marlin live over deep water beyond the shelf, so you want a port where the shelf is close.","This page is about choosing the port, month and boat for a marlin. If you'd be as happy with tuna, wahoo or mahi mahi, or want a cheaper shared day offshore, start with our game fishing page: many of the same boats sell those trips for less and in more months."],"season":"Cairns to Lizard Island: September to mid-December for giant blacks. Hervey Bay flats: October to December for juveniles. Gold Coast: about November to February. Port Stephens to Sydney: December to April, with blue marlin latest. Eden: November to July, often strongest January to late March. Exmouth: all year, blues October to April. Perth: November to March. Broome: April to November."},
  "bluefin-tuna": {"kind":"species","n":"Southern Bluefin Tuna","short":"Southern Bluefin Tuna","h1":"Southern Bluefin Tuna Charters","in":"for southern bluefin tuna","noun":"bluefin tuna charter","sp":["southern bluefin tuna"],"desc":"Southern bluefin tuna trips from Portland, Port Fairy, Western Port and the Tasman Peninsula. When barrels and school fish run, and seats from $300.","cost":"Shared seats cost about $300 to $500 per person, with ten-hour barrel days at the top of that range. A private boat for the day is about $1,800 to $2,800.","intro":["Bluefin trips divide by the size of the fish. Tuna Champions, a University of Tasmania and recreational fishing project, says young bluefin gather near the surface off the southern coast from about December to April, while fish over five years old are seldom seen close to shore. That is why Melbourne boats catch school tuna in late summer, and why the very large 'barrels' mean long days in open ocean off Portland in autumn and winter.","Several Melbourne operators tow their boats to Portland for the season, so you may book with a Carrum or Mornington business and drive to the far south-west to fish. Read the listing for the departure port before you plan accommodation. The forecast decides everything else: allow a spare day, and expect the skipper to move the date."],"season":"Bass Strait off Melbourne: about mid-January to April for school fish. Portland and Port Fairy: about March to August, with most barrel trips from May. Tasman Peninsula: generally March to June as the water cools, then on into winter. NSW: a short, unpredictable run off Sydney around late July and August. Dates shift from year to year."},
  "coral-trout": {"kind":"species","n":"Coral Trout","short":"Coral Trout","h1":"Coral Trout Fishing Charters","in":"for coral trout","noun":"coral trout charter","sp":["coral trout"],"desc":"Where to catch coral trout, from 1770 and the Whitsundays to Port Douglas, Arnhem Land and Exmouth. Size limits, 2027 closures and half days from $250.","cost":"Shared reef days cost about $340 to $600 per person. Half days start at $250 in the Whitsundays, $275 at Bundaberg and $320 at 1770.","intro":["Coral trout is the fish many visitors hope to eat after a day on the Great Barrier Reef, and tropical reef charters put it near the top of their species lists. You don't need skill to catch one. You do need a boat that fishes close to coral, a legal-size fish, and dates outside the spawning closures.","Because trout stay near coral, where you leave from affects your odds. Ports with a short run to reef, or islands with fringing coral, give you more time over the right ground. Shared reef boats catch them as part of a mix with nannygai, sweetlip and red emperor. Nobody can promise you a trout, but reef days from Cairns to the Swains are built around them."],"season":"All year. On the Great Barrier Reef, avoid 26 to 30 October and 25 to 29 November in 2027, when coral reef fish are closed. Calmer weather from late winter into spring makes the outer reef easier to reach, and 1770 locals rate May to October. In the Territory and at Broome, go in the dry season. Exmouth fishes all year."},
  "spanish-mackerel": {"kind":"species","n":"Spanish Mackerel","short":"Spanish Mackerel","h1":"Spanish Mackerel Fishing Charters","in":"for Spanish mackerel","noun":"Spanish mackerel charter","sp":["spanish mackerel"],"desc":"Spanish mackerel trips from South West Rocks to Darwin and Broome. Queensland's one-fish limit, 2027 closure dates, and shared days from about $340.","cost":"Shared reef days that troll for mackerel cost about $340 to $600 per person, and a private boat in Queensland is about $1,650 to $2,700 for a day. Broome's shared billfish day, which also meets mackerel, is $570.","intro":["Spanish mackerel are caught fast and near the surface, often in the travel time between bottom-fishing spots. That's why few boats sell a mackerel-only trip. Most reef charters in the north will tow a lure or a rigged bait when the fish are about, so your best move is to ask the skipper what they've been catching that week.","The rules now shape the trip as much as the season does. On Queensland's east coast each angler may hold only one, and four is the most for a boat with four or more people. If you want a day with several mackerel, look at the Gulf of Carpentaria, where the limit is higher, or the Territory and WA, which set their own."],"season":"NSW Mid North Coast: from the start of summer to early winter. Southern Queensland: the warmer months, outside the February and March closures. Hervey Bay: late winter and spring. Mackay: from June. From Mackay north, avoid 26 October to 16 November and 25 November to 16 December in 2027. Darwin and the Tiwis: the dry season, May to August. Broome: April to October. Weipa: all year, closer inshore in winter."},
  "giant-trevally": {"kind":"species","n":"Giant Trevally","short":"Giant Trevally (GT)","h1":"Giant Trevally (GT) Fishing Charters","in":"for giant trevally","noun":"giant trevally charter","sp":["giant trevally"],"desc":"Topwater GT charters at Cairns, Port Douglas, Breaksea Spit, Exmouth and Arnhem Land. Is it for you, what to practise, and private days from $1,650.","cost":"A private topwater day on the reef from Cairns or Port Douglas costs about $1,650 to $2,350 per boat. At Breaksea Spit, Saltwater Playground Co. charges $1,000 each for three anglers. Expeditions of three to seven days are priced on enquiry.","intro":["GT fishing is a workout with fish in it. You throw a heavy surface lure as far as you can, work it back hard and do it again, for hours. When a fish takes, you have to stop it before it reaches the coral. People either love it or never do it twice.","So book it deliberately. Many reef and barra charters list giant trevally because one turns up now and then on bait or a small lure. That isn't a GT trip. Look for the words topwater, popping or sportfishing, a private boat, and no more than three or four anglers, because casting heavy lures takes room."],"season":"All year on the reef, whenever wind allows. Low wind and a running tide matter more than the month. River fish: May to August in the Mulgrave and Russell rivers south of Cairns. Top End and Arnhem Land: the dry season, about May to September. Kuri Bay: March to January. Montebello Islands: about April to November. Queensland's October and November reef fish closures don't cover trevally."},
  "trout": {"kind":"species","n":"Trout","short":"Trout","h1":"Trout Fishing Guides","in":"for trout","noun":"trout fishing guide","sp":["brown trout","rainbow trout","trout"],"desc":"Fly fishing guides in Tasmania's Central Highlands, Launceston, Hobart, Mansfield and the Goulburn. Season dates, licences and half days from $450.","cost":"Half days start at $450 for one or two people in Victoria and $500 for one angler near Launceston. Full days are $750 or more per booking in Victoria and about $425 to $980 per person in Tasmania, depending on group size. Tasmanian packages with lodging run from about $1,600 to $4,250.","intro":["A trout guide is a different purchase from a boat charter. You book a person, not a seat: one guide with one or two anglers, on foot, in a raft or in a drift boat, choosing the water that morning from the wind, light and river level. Two people sharing pay much less each than one, so it is worth finding a partner.","Tasmania and Victoria suit different trips. Tasmania is a destination for wild fish and sight fishing, best given three days or more. Victoria's rivers around Mansfield, Thornton and Alexandra are close enough to Melbourne for a weekend, and Goulburn drift boats let you cover water without wading. Both work for beginners, and much of the fishing is catch and release."],"season":"Tasmania's brown trout waters open from the first Saturday in August to the Sunday nearest 30 April, so the current season ends on 2 May 2027 and the next opens on 7 August 2027. Discover Tasmania rates mid-October to mid-April highest. Great Lake is open all year except Canal Bay. Victorian rivers close from the King's Birthday weekend in June to the first Friday in September."},
  "murray-cod": {"kind":"species","n":"Murray Cod","short":"Murray Cod","h1":"Murray Cod Fishing Guides","in":"for Murray cod","noun":"Murray cod fishing guide","sp":["murray cod"],"desc":"Guided Murray cod fishing at Yarrawonga's Lake Mulwala and around Mansfield and Lake Eildon. Lure or fly, closed season, licences and prices from $700.","cost":"A guided half day on Lake Mulwala is $700, and full days are $990 to $1,200 per boat for up to two or three anglers. Tackle is supplied, and Lake Mulwala Sportfishing includes the NSW licence.","intro":["Murray cod are Australia's largest freshwater fish. The Australian Museum lists them to 1.8 m and 113 kg, though most seen are under 70 cm and 10 kg. A guided day means casting at drowned trees and banks, again and again, for a small number of strikes.","Specialist cod guides are few, and they work differently. Lake Mulwala Sportfishing casts lures from a bass boat with modern sonar, among the drowned timber of the old river bed. Back of Beyond Fly Fishing fishes for cod with a fly rod, from a drift boat on rivers near Mansfield, and releases every fish. Choose by tackle first, then by place."],"season":"Cod fishing opens on 1 December and runs to 31 August in most Victorian and Murray River waters. December to April brings active fish at dawn and dusk, and suits first-timers. Winter is for anglers who will trade bites for size. In the September to November closure, guides turn to golden perch, or to Lake Eildon, where cod have no closed season."},
  "reef-fishing": {"kind":"species","n":"Reef Fishing","short":"Reef Fishing","h1":"Reef Fishing Charters","in":"for reef fishing","noun":"reef fishing charter","tt":["reef fishing","great barrier reef"],"desc":"Compare reef trips by how long the boat takes to get there, from Port Douglas to Kiama. Fish, closures, and seats from about $165 a half day.","cost":"Shared seats cost about $165 to $315 for five to seven hours in the south, and $340 to $600 for a full day on tropical reefs. Private boats range from about $1,200 to $6,800, depending on size, hours and distance.","intro":["The question to ask about a reef charter is how long you spend getting there. Port Douglas boats reach coral in 30 to 60 minutes. From Townsville it takes up to two hours, which is why its reef trips run nine hours or more. From Terrigal or Wollongong you can be on a reef within minutes of leaving harbour. Travel time decides trip length, price and how your stomach copes.","This page covers trips where the aim is a mixed bag for dinner. Operators in NSW and South East Queensland often sell the same thing as 'deep sea fishing', so read that page if you're comparing depths or thinking about electric-reel fishing. If you'd rather troll for one big fish, look at game fishing."],"season":"Tropical Queensland: all year except the two reef fish closures, 26 to 30 October and 25 to 29 November in 2027, with calmer seas from late winter into spring. Darwin and Broome: the dry season, about April to October. Exmouth: all year. NSW: all year. South East Queensland: the cooler months, outside the 15 July to 15 August snapper and pearl perch closure."},
  "deep-sea-fishing": {"kind":"species","n":"Deep Sea Fishing","short":"Deep Sea Fishing","h1":"Deep Sea Fishing Charters","in":"for deep sea fishing","noun":"deep sea fishing charter","tt":["deep sea"],"desc":"How deep each deep sea charter really fishes, from 30 m Gold Coast reefs to 400 m shelf drops off Kiama. Seats from about $165, plus seasickness advice.","cost":"Shared offshore trips cost about $165 to $260 for four to six and a half hours and $205 to $350 for seven to eight. True deep-drop boats with electric reels are mostly booked whole, at about $2,800 to $3,000.","intro":["'Deep sea fishing' is an advertising term, and it covers two trips. The common one crosses the bar or leaves the heads and drifts over reefs for snapper, pearl perch, morwong and kingfish. You need no experience, and it's sold by the seat. The rare one runs to the edge of the continental shelf for blue-eye trevalla, gemfish and hapuku.","Ask one question to tell them apart: how deep will we fish? Under about 150 m it is a reef trip, and our reef fishing page compares run times by port. At 200 m or more it is deep dropping, with electric reels, a long day and a higher price. Trolling for tuna or marlin is different again; that's game fishing."],"season":"Shared offshore trips run all year when the weather allows. Off Brisbane and the Gold Coast the cooler months are better for bottom fishing, because strong summer currents can keep boats on the closer reefs or push them to trolling. Shelf deep-dropping is a cool-season trip: about May to September off Kiama, with gemfish and blue-eye off Sydney in July and August."},
  "game-fishing": {"kind":"species","n":"Game Fishing","short":"Game Fishing","h1":"Game Fishing Charters","in":"for game fishing","noun":"game fishing charter","tt":["game fishing"],"desc":"Troll for mahi mahi, tuna, wahoo, sailfish and marlin from Sydney, Port Stephens, Exmouth, Broome and Portland. Seats from $365, boats from $1,800.","cost":"A seat on a full game fishing day costs about $300 to $600, and a private boat for four to eight people is usually $1,800 to $4,000. A half day at the fish aggregating devices off Port Stephens is $365 a seat.","intro":["Game fishing is defined by how you fish, not by one species. The boat keeps moving, lures or baits run behind it, and the target is whatever the current has brought in: mahi mahi one week, yellowfin the next. That makes it the right booking if you want fast, open-water fishing and don't mind which fish takes the line.","If only a marlin will do, go to our marlin page, which sorts ports by species and month. If you mainly want fillets, a reef or deep sea trip is better value, because game days can end with one fish or none. Many boats mix the two: an hour or two trolling, then the reef on the way home."],"season":"East coast: December to April for mahi mahi, wahoo and marlin, then tuna from about April to October off NSW. Eden: November to July. Portland: bluefin March to August. Whitsundays: sailfish August to December. Exmouth: all year, with Gulf sailfish in October and November. Perth: November to March. Broome: April to November. Darwin: October to December for sailfish."},
  "estuary-fishing": {"kind":"species","n":"Estuary Fishing","short":"Estuary Fishing","h1":"Estuary Fishing Charters","in":"for estuary fishing","noun":"estuary fishing charter","tt":["estuary fishing"],"desc":"Calm-water river, harbour and creek trips for flathead, bream, mangrove jack and barramundi. Lure guides or bait boats, with shared half days from $100.","cost":"Shared half days cost $100 to $150 per person in most ports, and more in Townsville and the Territory. A private guide is about $450 to $700 per boat for a half day in the south, $650 to $880 in Far North Queensland and $1,200 to $2,000 in Darwin.","intro":["An estuary charter is the closest thing to a private lesson. Boats are small, most carry one to four anglers, and the guide moves from bank to bridge to sand flat as the tide changes. You'll cast more and wait less than on a reef boat, and learn things you can use on your own water.","It suits keen lure anglers, couples, and anyone who gets seasick. Families fish estuaries too, but if children's ages, toilets and trip length are what you're weighing up, begin with our family fishing page. This one is about where to go, what you'll catch and which style of guide to book."],"season":"Southern estuaries fish all year. Flathead and whiting are best in the warmer months, and Australian salmon move into Lake Macquarie's Swansea Channel in the cooler ones. The Gippsland Lakes peak in summer. In north Queensland, guides switch to mangrove jack, fingermark and threadfin while barramundi are closed, 1 November to 31 January. In the Top End, go from March to May or just before the wet."},
  "fly-fishing": {"kind":"species","n":"Fly Fishing","short":"Fly Fishing","h1":"Fly Fishing Charters and Guides","in":"for fly fishing","noun":"fly fishing guide","tt":["fly fishing"],"desc":"Fly fishing guides for trout in Tasmania and Victoria, and saltwater flats at Hervey Bay, Mackay, Weipa and the Kimberley. Trout half days from $450.","cost":"Guided trout half days start at about $450 to $500. Saltwater fly guides charge from $750 for a half day and about $1,000 to $1,650 for a full day. Lodge packages at Weipa and in the Kimberley cost more and are quoted on request.","intro":["Freshwater and saltwater fly fishing share a casting stroke and little else. On a Tasmanian river the guide can teach you from nothing. On a tropical flat you're casting at moving fish you can see, often in wind, and the chance may last seconds. Decide which you want before you look at places.","If you're new, start in fresh water or take a casting lesson first. Sydney Flyfishing Tours, run by a certified casting instructor, sells 90-minute lessons as well as harbour trips. If trout is all you're after, our trout page compares lakes, rivers and guides in detail; this page gives more room to salt water."],"season":"Trout: August to the start of May in most Tasmanian waters, and September to early June in Victorian rivers. Weipa: late March to mid-December. Kuri Bay in the Kimberley: March to January, with the best weather May to August. Broome sailfish on fly: May to October. Hervey Bay: longtail tuna February to May, black marlin on the flats October to December."},
  "family-fishing": {"kind":"species","n":"Family Fishing","short":"Family Fishing","h1":"Family Fishing Charters","in":"for families","noun":"family fishing charter","tt":["family friendly","kids welcome"],"desc":"Charters that take kids, with minimum ages boat by boat: Geelong, the Gold Coast, Port Stephens, Cairns, Darwin and more. Seats from about $80.","cost":"Shared seats on sheltered water start at about $80 to $175 per adult, and some boats have child fares. Private family trips range from $300 plus GST for a three-hour kids' trip at Newcastle to $1,400 for a family of five on Darwin Harbour.","intro":["A good family trip is decided before you leave the wharf, by four things: how long it is, how flat the water is, whether there's a toilet, and whether the boat takes children your age. This page answers those with real limits from the operators. We'd pick calm water and a short trip over a better-known fishing spot every time.","Most of these trips fish estuaries, so our estuary page covers what you'll catch and how. Here the focus is on the children. As a rule of thumb, book two to four hours for under-eights, and up to five for primary-school children who already like fishing. Save the reef for those who've enjoyed a calm trip first."],"season":"School holidays fill first, so book early for summer and Easter. Calm-water trips run all year in most ports, and a sheltered estuary is still fishable on many windy days. Melbourne's snapper season starts in October. In the tropics, May to September is drier and cooler. Terrigal Fishing Tours runs only from December to April."},
  "multi-day-fishing": {"kind":"species","n":"Multi-Day & Liveaboard Fishing","short":"Liveaboard & Multi-Day","h1":"Liveaboard and Multi-Day Fishing Trips","in":"for liveaboard and multi-day trips","noun":"multi-day fishing trip","tt":["multi-day","overnight"],"desc":"Swain Reefs, Abrolhos and Kimberley liveaboards, Arnhem Land and Tiwi lodges, and cheaper packages on land. What's included, seasons and real prices.","cost":"Expect about $2,800 to $5,300 per person for three to seven nights with meals. A week on the Swain Reefs with Eastern Voyager is $3,900 to $4,350. Cheaper packages with a bed on land start at $500 for two nights and two days' fishing at South West Rocks.","intro":["More nights buy you distance. The Swain Reefs are about 120 nautical miles off Gladstone, the Cobourg Peninsula camp is an hour's charter flight from Darwin, and most of the Kimberley coast is reached only by boat or seaplane. None of them works as a day trip. If the fish you want live near a town, day charters and a motel will cost less.","Before comparing prices, find out how guided the trip is. On most Gladstone and Yeppoon liveaboards you bring your own tackle and drive a dory with friends. On a Territory mothership or lodge a guide runs each boat, tackle is supplied and someone cooks dinner. Both are good trips, for very different groups."],"season":"Swain Reefs: all year outside the October and November reef closures. Territory barramundi motherships: March to May. Tiwi Islands and Melville Island: April or May to November. Kimberley live-aboards: April to August, then Rowley Shoals and Scott Reef to November. Abrolhos: late February to mid-May. Montebellos: about April to November. Weipa: late March to mid-December."},
  // AUTO:species:end
};

for (const [k, L] of Object.entries(LOCS)) L.key = k;

export const STATE_KEYS = ['new-south-wales', 'queensland', 'victoria', 'tasmania', 'western-australia', 'northern-territory'];
export const CITY_KEYS = ['sydney', 'port-phillip', 'gold-coast', 'brisbane', 'sunshine-coast', 'cairns', 'whitsundays', 'port-douglas', 'darwin', 'exmouth', 'hobart', 'port-stephens', 'hervey-bay'];
export const SPECIES_KEYS = Object.keys(LOCS).filter((k) => LOCS[k].kind === 'species');
export const isSpecies = (L) => L && L.kind === 'species';
// Region hubs group several destinations in a state ("Tropical North Queensland").
export const isRegion = (L) => L && L.kind === 'region';
export const regionOf = (key) => Object.keys(LOCS).find((k) => isRegion(LOCS[k]) && (LOCS[k].hotspots || []).includes(key)) || null;

// A destination/species page only exists while it has enough real operators
// (states: 1+, everything else: MIN_LOC_ITEMS+). Below that it 404s and drops
// out of links, the sitemap and the footer automatically.
export const MIN_LOC_ITEMS = 2;
const liveCache = new WeakMap();
let lastLive = null; // most recent live set (used by breadcrumbs, which don't receive the cards)
export function liveLocKeys(cards) {
  if (cards && liveCache.has(cards)) return liveCache.get(cards);
  const keys = Object.keys(LOCS).filter((k) => {
    const n = locItems(cards, LOCS[k]).length;
    // L.min lets a high-demand destination with a full guide go live with fewer listings.
    return LOCS[k].st ? n >= 1 : n >= (LOCS[k].min || MIN_LOC_ITEMS);
  });
  if (cards) { liveCache.set(cards, keys); lastLive = new Set(keys); }
  return keys;
}
// Species and trip-style pages that apply to a set of listings (one charter, or everything at a
// destination), most relevant first: [[key, number of these listings on that page], …].
export function collectionsFor(items, cards, max = 8) {
  const live = new Set(liveLocKeys(cards));
  return Object.keys(LOCS).filter((k) => isSpecies(LOCS[k]) && live.has(k))
    .map((k) => [k, items.filter((c) => inLoc(c, LOCS[k])).length])
    .filter(([, n]) => n > 0).sort((a, b) => b[1] - a[1]).slice(0, max);
}
export const isLive = (cards, key) => liveLocKeys(cards).includes(key);
// Live destination pages inside a state (for state hub pages), largest first.
export function childLocs(cards, stateKey) {
  return liveLocKeys(cards).filter((k) => LOCS[k].parent === stateKey && !isRegion(LOCS[k]))
    .sort((a, b) => locItems(cards, LOCS[b]).length - locItems(cards, LOCS[a]).length);
}
const bySize = (cards) => (a, b) => locItems(cards, LOCS[b]).length - locItems(cards, LOCS[a]).length;
export const regionLocs = (cards, stateKey) => liveLocKeys(cards).filter((k) => isRegion(LOCS[k]) && LOCS[k].parent === stateKey).sort(bySize(cards));
// Chip groups shown under a page's intro: regions + destinations on a state page,
// destinations on a region page, the region and its other destinations on a destination page.
export function subLocGroups(cards, key) {
  const L = LOCS[key]; const live = liveLocKeys(cards);
  if (!L || isSpecies(L)) return [];
  if (L.st) return [[`Regions in ${L.n}`, regionLocs(cards, key)], [`Fishing destinations in ${L.n}`, childLocs(cards, key)]].filter(([, k]) => k.length);
  if (isRegion(L)) return [[`Fishing destinations ${L.in}`, (L.hotspots || []).filter((k) => live.includes(k)).sort(bySize(cards))]].filter(([, k]) => k.length);
  const reg = regionOf(key);
  if (reg && live.includes(reg)) return [[`More fishing ${LOCS[reg].in}`, [reg, ...LOCS[reg].hotspots.filter((k) => k !== key && live.includes(k))]]];
  return [];
}
export const locH1 = (L) => L.h1 || `Fishing Charters ${L.in}`;

const LICENCE = {
  NSW: ["Do I need a fishing licence on a charter in NSW?", "No. Anglers fishing from a boat that holds a NSW charter fishing boat licence are covered by the operator's licence, so you don't need to pay the NSW recreational fishing fee for the trip. You'll need your own licence if you fish from the shore or a private boat."],
  QLD: ["Do I need a fishing licence in Queensland?", "No. Queensland doesn't require a general recreational fishing licence for saltwater fishing, so you won't need one for a reef, offshore or estuary charter. A Stocked Impoundment Permit is only needed for certain freshwater dams. Size and bag limits still apply."],
  WA: ["Do I need a fishing licence on a charter in Western Australia?", "No. WA's fisheries department (DPIRD) says paying guests on licensed charter fishing tours don't need a Recreational Fishing from Boat Licence. Recreational bag and size limits still apply, and West Coast demersal scalefish (such as dhufish and snapper) have special rules and closures. Fishing from your own powered boat does need a licence."],
  TAS: ["Do I need a fishing licence in Tasmania?", "Not for rod-and-line fishing in the sea: Tasmania only requires sea licences for things like rock lobster, abalone, scallops, nets and set lines. Inland waters are different. Anyone 14 or older fishing for trout needs their own Inland Fisheries Service angling licence, including on a guided trip; 48-hour, 7-day, 28-day and season licences are available."],
  VIC: ["Do I need a fishing licence on a charter in Victoria?", "Usually, yes. Unlike NSW, Victoria has no charter-boat exemption: unless you're personally exempt (for example under 18, aged 70 or over, or holding certain concession cards), you need your own Victorian Recreational Fishing Licence, which you can buy online in minutes. Murray cod also have a closed season from 1 September to 30 November in most waters."],
  NT: ["Do I need a fishing licence in the Northern Territory?", "No. The NT doesn't require a recreational fishing licence. Possession and size limits apply (including for barramundi), and some areas — such as parts of Arnhem Land and other Aboriginal land and waters — need access permits, so check with your operator."],
};

// ── small utils ──────────────────────────────────────────────────────────────
export const money = (v) => '$' + Number(v).toLocaleString('en-AU');
export function list(a) {
  a = a.filter(Boolean);
  return a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1];
}
const plural = (n, one, many) => (n === 1 ? one : many);
const unitText = (u) => (/person/.test(u) ? 'per person' : 'per group');
const clip = (s, n) => {
  s = (s || '').replace(/\s+/g, ' ').trim();
  if (s.length <= n) return s;
  const cut = s.slice(0, n - 1);
  return cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:—–-]$/, '') + '…';
};

// ── location matching + stats ────────────────────────────────────────────────
export function inLoc(card, L) {
  if (L.hotspots) return L.hotspots.includes(card.hotspot) || (card.also_serves || []).some((k) => L.hotspots.includes(k));
  if (L.sp) {
    // exact species names (so "Golden Snapper" doesn't land on the Snapper page)
    const tags = [...(card.species_tags || []), ...(card.species || [])].map((s) => s.toLowerCase());
    return L.sp.some((x) => tags.includes(x));
  }
  if (L.tt) {
    const tags = [...(card.trip_type_tags || []), ...(card.experience_tags || [])].map((s) => s.toLowerCase());
    return L.tt.some((x) => tags.includes(x));
  }
  if (L.st) return card.state === L.st;
  // Listings carry their assigned hot spot; use it exactly when present (so e.g.
  // "Manly, Brisbane & Moreton Bay" never lands on the Sydney page). Location-text
  // matching is only a fallback for listings without one.
  if (card.hotspot) return card.hotspot === L.key || (card.also_serves || []).includes(L.key);
  const loc = (card.location || '').toLowerCase();
  return (L.c || []).some((x) => loc.includes(x));
}
export const activeCards = (cards) => cards.filter((c) => c.status === 'active');
// Listings with real photos first (stable otherwise) — completeness/photo quality drives ranking.
// Default order: complete listings first (photos, then a published price), and within that a mix of
// places rather than one state after another. Nothing here depends on who the operator is.
export function photoFirst(cards) {
  const score = (c) => (c.image ? 2 : 0) + (c.price ? 1 : 0);
  const states = new Set(cards.map((c) => c.state));
  const groupOf = states.size > 1 ? (c) => c.state : (c) => c.hotspot || '';
  const out = [];
  for (const tier of [3, 2, 1, 0]) {
    const groups = new Map();
    for (const c of cards) if (score(c) === tier) { const g = groupOf(c); if (!groups.has(g)) groups.set(g, []); groups.get(g).push(c); }
    const queues = [...groups.values()].sort((a, b) => b.length - a.length);
    while (queues.some((q) => q.length)) for (const q of queues) if (q.length) out.push(q.shift());
  }
  return out;
}
// Listings based at the destination first, then nearby operators that also run trips there.
export const locItems = (cards, L) => {
  const items = photoFirst(activeCards(cards).filter((c) => inLoc(c, L)));
  const home = (c) => (L.key && c.hotspot && c.hotspot !== L.key ? 1 : 0);
  // Species pages: boats that lead with the fish, then those that headline it, then those that only sometimes catch it.
  const lead = (c) => {
    if (!L.sp) return 0;
    const i = (c.species || []).findIndex((x) => L.sp.includes(x.toLowerCase()));
    return i === 0 ? 0 : i > 0 ? 1 : 2;
  };
  return items.map((c, i) => [c, i]).sort((a, b) => home(a[0]) - home(b[0]) || lead(a[0]) - lead(b[0]) || a[1] - b[1]).map(([c]) => c);
};

// Best-matching location page for an operator card: a city page first, else its state page.
// Pass `cards` to only consider destination pages that are currently live.
export function locFor(card, cards) {
  const ok = (k) => !cards || liveLocKeys(cards).includes(k);
  if (card.hotspot && LOCS[card.hotspot] && !isSpecies(LOCS[card.hotspot]) && ok(card.hotspot)) return [card.hotspot, LOCS[card.hotspot]];
  const entries = Object.entries(LOCS).filter(([k, L]) => !isSpecies(L) && ok(k));
  return entries.find(([, L]) => !L.st && inLoc(card, L)) || entries.find(([, L]) => L.st && inLoc(card, L)) || null;
}

export function locStats(items) {
  const counts = new Map();
  for (const c of items) for (const s of c.species || []) counts.set(s, (counts.get(s) || 0) + 1);
  const species = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([s]) => s);
  const priced = items.filter((c) => c.price > 0);
  const per = priced.filter((c) => /person/.test(c.priceUnit)).map((c) => c.price);
  const grp = priced.filter((c) => !/person/.test(c.priceUnit)).map((c) => c.price);
  return {
    count: items.length,
    species,
    minPerson: per.length ? Math.min(...per) : null,
    minGroup: grp.length ? Math.min(...grp) : null,
  };
}

// Short form for meta descriptions: "Shared trips from $180 per person, private charters from $650 per group."
function priceSentence(st) {
  const parts = [];
  if (st.minPerson) parts.push(`trips from ${money(st.minPerson)} per person`);
  if (st.minGroup) parts.push(`private charters from ${money(st.minGroup)} per group`);
  if (!parts.length) return '';
  const s = parts.join(', ');
  return s.charAt(0).toUpperCase() + s.slice(1) + '.';
}
// Full sentence for the FAQ answer.
function priceClause(st) {
  if (st.minPerson && st.minGroup) return `shared trips start from ${money(st.minPerson)} per person and private charters from ${money(st.minGroup)} per group`;
  if (st.minPerson) return `trips start from ${money(st.minPerson)} per person`;
  if (st.minGroup) return `private charters start from ${money(st.minGroup)} per group`;
  return '';
}

// ── page meta builders ───────────────────────────────────────────────────────
// Every builder returns { title, desc, path, robots, image, ld } — consumed by
// applyMeta() in the browser and by the Worker when it writes the <head>.

function crumbs(items) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE + path })),
  };
}
function itemList(cards) {
  return {
    '@type': 'ItemList',
    numberOfItems: cards.length,
    itemListElement: cards.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, url: SITE + '/charters/' + c.slug })),
  };
}

const LICENCE_ANY = ["Do I need a fishing licence on a charter?", "It depends on the state. In NSW, anglers on a licensed charter boat are covered by the operator's licence. Queensland and the Northern Territory don't require a recreational fishing licence for saltwater fishing. Size and bag limits apply everywhere."];

// Where a species collection's operators are, as [[label, count], …] using the city/state pages.
function placesOf(items) {
  const m = new Map();
  for (const c of items) {
    const lf = locFor(c);
    const city = lf && !lf[1].st;
    const label = city ? lf[1].n : `elsewhere in ${STATE_NAMES[c.state] === 'Northern Territory' ? 'the Northern Territory' : STATE_NAMES[c.state] || c.state}`;
    m.set(label, (m.get(label) || 0) + 1);
  }
  // cities first (largest first), then the "elsewhere in …" groups
  return [...m.entries()].sort((a, b) => (a[0].startsWith('elsewhere') - b[0].startsWith('elsewhere')) || b[1] - a[1]);
}


// ── answer-first page summary + "which charter suits you" facets + published sources ──
const firstSentence = (t) => ((t || '').match(/^.*?[.!?](\s|$)/) || [t || ''])[0].trim();
function autoSummary(L, items, st) {
  const who = isSpecies(L) ? `${st.count} ${plural(st.count, L.noun, L.noun + 's')}` : `${st.count} fishing ${plural(st.count, 'charter', 'charters')} ${L.in}`;
  const one = st.count === 1;
  const parts = [`Hooked Trips lists ${who}, ${one ? '' : 'each '}checked against the operator's own website.`];
  if (st.species.length && !isSpecies(L)) parts.push(`${one ? 'It mainly targets' : 'They mainly target'} ${list(st.species.slice(0, 4))}.`);
  const p = priceClause(st); if (p) parts.push(p.charAt(0).toUpperCase() + p.slice(1) + '.');
  const sea = firstSentence(L.season); if (sea) parts.push(sea);
  return parts.join(' ');
}
const hasTag = (c, ...t) => t.some((x) => (c.trip_type_tags || []).includes(x) || (c.experience_tags || []).includes(x));
const perPerson = (c) => c.price > 0 && /person/.test(c.priceUnit);
// Data-driven answers to the follow-up questions people (and AI assistants) ask about a place:
// families, budget, private groups, game fishing, fly, multi-day. Names only — every fact is from the listing.
export function suitsRows(items) {
  if (!items || items.length < 2) return [];
  const names = (arr, f) => list(arr.slice(0, 3).map((c) => (f ? `${c.name} (${f(c)})` : c.name)));
  const by = (...fns) => (a, b) => { for (const f of fns) { const d = f(b) - f(a); if (d) return d; } return 0; };
  const rows = [];
  // tag facets that match (nearly) every listing don't help anyone choose, so they're left out
  const add = (label, arr, f, always) => { if (arr.length && (always || items.length < 4 || arr.length / items.length <= 0.8)) rows.push([label, names(arr, f)]); };
  add('Families and first-timers', items.filter((c) => hasTag(c, 'Family Friendly', 'Families', 'Beginner Friendly'))
    .sort(by((c) => hasTag(c, 'Half Day'), (c) => hasTag(c, 'Family Friendly', 'Families'), (c) => -(c.price || 9999))));
  add('On a budget', items.filter(perPerson).sort((a, b) => a.price - b.price), (c) => `from ${money(c.price)} per person`, true);
  add('Private groups', items.filter((c) => hasTag(c, 'Private Charter') && c.max_capacity > 0).sort((a, b) => b.max_capacity - a.max_capacity), (c) => `up to ${c.max_capacity} guests`, true);
  add('Game fishing', items.filter((c) => hasTag(c, 'Game Fishing')).sort(by((c) => hasTag(c, 'Deep Sea', 'Offshore'), (c) => c.price || 0)));
  add('Barramundi', items.filter((c) => hasTag(c, 'Barramundi Fishing')).sort(by((c) => (c.species || [])[0] === 'Barramundi')));
  add('Fly fishing', items.filter((c) => hasTag(c, 'Fly Fishing')).sort(by((c) => /fly/i.test(c.name))));
  add('Calm water (estuary, river or bay)', items.filter((c) => hasTag(c, 'Estuary Fishing', 'River Fishing', 'Bay Fishing', 'Harbour Fishing', 'Lake Fishing'))
    .sort(by((c) => !hasTag(c, 'Offshore', 'Deep Sea'), (c) => hasTag(c, 'Half Day'))));
  add('Multi-day and overnight trips', items.filter((c) => hasTag(c, 'Multi-Day', 'Overnight')).sort(by((c) => hasTag(c, 'Multi-Day'), (c) => !hasTag(c, 'Half Day'))));
  return rows.length >= 2 ? rows : [];
}
export function sourceLabel(u) {
  try { return new URL(u).hostname.replace(/^www\./, ''); } catch { return u; }
}
export function reviewedLabel(d) {
  if (!d) return '';
  const [y, m, day] = d.split('-').map(Number);
  const M = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  return `${day} ${M[m - 1]} ${y}`;
}
const guideExtras = (L, items, st) => ({
  summary: L.summary || autoSummary(L, items, st),
  sources: (L.sources || []).filter((u) => /^https?:\/\//.test(u)),
  reviewed: L.reviewed || '',
});

const aOr = (noun) => `${/^[aeiou]/i.test(noun) ? 'an' : 'a'} ${noun}`;

function speciesGuide(L, items, cards) {
  const st = locStats(items);
  const faq = [];
  // The hand-written cost answer prices trips of this kind; the listings' overall minimums would mix in other trips.
  const p = priceClause(st);
  if (L.cost) faq.push([`How much does ${aOr(L.noun)} cost?`, L.cost]);
  else if (p) faq.push([`How much does ${aOr(L.noun)} cost?`, `Across the ${st.count} ${L.noun}s listed on Hooked Trips, ${p}. Prices depend on trip length, boat size and location, so check each operator's trips for exact pricing.`]);
  const where = placesOf(items);
  if (where.length) faq.push([`Where can I book ${aOr(L.noun)}?`, `Hooked Trips lists ${L.noun}s in ${list(where.slice(0, 9).map(([n, c]) => `${n} (${c})`))}.`]);
  faq.push([`When is the best time for ${aOr(L.noun)}?`, L.season]);
  faq.push(LICENCE_ANY);
  for (const qa of L.faq || []) faq.push(qa);
  // Data-driven: where the listed operators for this species/style are, with examples.
  const byDest = new Map();
  for (const c of items) {
    const lf = locFor(c, cards);
    const label = lf ? lf[1].n : (STATE_NAMES[c.state] || c.state);
    if (!byDest.has(label)) byDest.set(label, []);
    byDest.get(label).push(c.name);
  }
  const dests = [...byDest.entries()].sort((a, b) => b[1].length - a[1].length).slice(0, 12)
    .map(([d, names]) => [d, names.length <= 3 ? list(names) : `${names.length} operators, including ${list(names.slice(0, 3))}`]);
  const auto = dests.length ? [{ h: `Where to book ${aOr(L.noun)}`, p: [], items: dests }] : [];
  return { heading: `${L.n}: what to know`, paras: L.intro, sections: [...(L.sections || []), ...auto], compare: [], compareTitle: '', suits: [], suitsTitle: '', faq, ...guideExtras(L, items, st) };
}

export function locGuide(L, items, cards) {
  if (isSpecies(L)) return speciesGuide(L, items, cards);
  const st = locStats(items);
  const faq = [];
  const p = priceClause(st);
  if (p) {
    faq.push([`How much does a fishing charter ${L.in} cost?`,
      `Across the ${st.count} ${plural(st.count, 'charter', 'charters')} listed ${L.in} on Hooked Trips, ${p}. Prices depend on trip length, boat size and season, so check each operator's trips for exact pricing.`]);
  }
  if (st.species.length) {
    faq.push([`What fish can you catch ${L.in}?`,
      `Charters ${L.in} most often target ${list(st.species.slice(0, 6))}. Each listing shows the species that operator targets and when they're in season.`]);
  }
  faq.push([`When is the best time to go fishing ${L.in}?`, L.season]);
  if (LICENCE[L.state]) faq.push(LICENCE[L.state]);
  for (const qa of L.faq || []) faq.push(qa);
  // sections: [{ h: 'Where the charters fish', p: ['…'], items: [['Name', 'detail'], …] }]
  return { heading: `Fishing ${L.in}`, paras: L.intro, sections: L.sections || [], compare: !L.st && items.length <= 20 ? compareRows(items) : [], compareTitle: `Compare fishing charters ${L.in}`,
    suits: suitsRows(items), suitsTitle: `Which charter ${L.in} suits you?`, faq, ...guideExtras(L, items, st) };
}

// One row per listing for the "compare charters" table on destination pages.
const STYLE_SHORT = [['Private Charter', 'Private'], ['Shared Charter', 'Shared'], ['Game Fishing', 'Game'], ['Reef Fishing', 'Reef'],
  ['Sportfishing', 'Sportfishing'], ['Barramundi Fishing', 'Barra'], ['Estuary Fishing', 'Estuary'], ['River Fishing', 'River'],
  ['Fly Fishing', 'Fly'], ['Offshore', 'Offshore'], ['Multi-Day', 'Multi-day']];
export function compareRows(items) {
  return (items || []).map((c) => ({
    slug: c.slug, name: c.name,
    from: (c.location || '').split(',')[0].trim(),
    styles: STYLE_SHORT.filter(([t]) => (c.trip_type_tags || []).includes(t)).map(([, s]) => s).slice(0, 4).join(', '),
    duration: c.duration || '',
    price: c.price ? `${money(c.price)} / ${/person/.test(c.priceUnit) ? 'person' : 'group'}` : 'On enquiry',
    species: (c.species || []).slice(0, 3).join(', '),
  }));
}

// Share image: a real photo from one of the page's own listings (for a species page, one that leads with that fish).
function pageImage(L, items) {
  const own = (c) => /^\/images\/operators\/[^/]+\//.test(c.image || '');
  const c = (L.sp && items.find((x) => own(x) && L.sp.includes(((x.species || [])[0] || '').toLowerCase()))) || items.find(own);
  if (!c) return DEFAULT_IMAGE;
  return { url: SITE + c.image.replace(/[^/]+$/, 'og.jpg'), width: 1200, height: 630, alt: cardAlt(c) };
}

export function locMeta(key, L, items) {
  const st = locStats(items);
  const base = isSpecies(L) ? L.h1 : `${L.short} Fishing Charters`;
  const title = st.count === 1
    ? `${base}: Trips, Prices & Local Guide | ${BRAND}`
    : `${base}: Compare ${st.count} ${plural(st.count, 'Operator', 'Operators')} | ${BRAND}`;
  // Build the longest description that fits in ~160 characters.
  const lead = (nSp) => {
    const sp = st.species.slice(0, nSp);
    if (isSpecies(L)) {
      const states = [...new Set(items.map((c) => c.state))].map((s) => (s === 'NT' ? 'the NT' : s));
      return `Compare ${st.count} ${plural(st.count, L.noun, L.noun + 's')} across ${list(states)}.`;
    }
    const what = st.count === 1 ? `Book a fishing charter ${L.in}` : `Compare ${st.count} fishing charters ${L.in}`;
    return `${what}${sp.length ? ` for ${list(sp)}` : ''}.`;
  };
  const ps = priceSentence(st);
  const psShort = st.minPerson ? `Trips from ${money(st.minPerson)} per person.` : ps;
  const tail = ' Enquire direct with the operator.';
  const options = [];
  for (const n of [3, 2, 1, 0]) for (const p of [ps, psShort, '']) for (const t of [tail, '']) options.push(lead(n) + (p ? ' ' + p : '') + t);
  const desc = L.desc || options.find((d) => d.length <= 160) || lead(0);
  const path = '/fishing-charters/' + key;
  const g = locGuide(L, items);
  return {
    title, desc, path, robots: ROBOTS_INDEX, image: pageImage(L, items),
    h1: locH1(L),
    ld: {
      '@context': 'https://schema.org',
      '@graph': [
        crumbs(locTrail(key, L)),
        { '@type': 'WebPage', '@id': SITE + path, url: SITE + path, name: title.split(' | ')[0], description: clip(g.summary, 300), inLanguage: 'en-AU',
          ...(g.reviewed ? { dateModified: g.reviewed } : {}), ...(g.sources.length ? { citation: g.sources } : {}) },
        itemList(items),
        ...(isSpecies(L) ? [] : [{
          '@type': 'TouristDestination', '@id': SITE + path + '#destination', name: L.n,
          description: clip(g.summary || (L.intro || [])[0] || '', 300),
          ...(L.state ? { containedInPlace: { '@type': 'State', name: STATE_NAMES[L.state] || L.state } } : {}),
          touristType: 'Recreational fishing',
        }]),
        { '@type': 'FAQPage', mainEntity: g.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
      ],
    },
  };
}

const STATE_CODE = /,\s*(NSW|QLD|NT|VIC|WA|SA|TAS|ACT)$/;
const CITY_HINTS = ['sydney', 'cairns', 'darwin', 'gold coast', 'port stephens', 'sunshine coast', 'wollongong'];
function placeFor(op) {
  const parts = (op.primary_location || '').replace(STATE_CODE, '').split(',').map((s) => s.trim()).filter(Boolean);
  const nameL = (op.name || '').toLowerCase();
  const free = parts.filter((p) => !nameL.includes(p.toLowerCase()));
  return free.find((p) => CITY_HINTS.includes(p.toLowerCase())) || free[0] || '';
}
export function cheapestTrip(op) {
  return (op.trips || []).filter((t) => t.price > 0).sort((a, b) => a.price - b.price)[0] || null;
}
export function charterImages(op) {
  const g = (op.gallery || []).filter(Boolean);
  if (!g.length && op.hero_image) g.push(op.hero_image);
  return g.map((u) => (u.startsWith('http') ? u : SITE + u));
}

// ── charter page guide content (shared by the SSR worker and the app) ───────
// Everything here is derived from the verified listing record, so it can be
// shown to people, search engines and AI assistants without extra checking.
const STYLE_ORDER = ['Game Fishing', 'Reef Fishing', 'Sportfishing', 'Barramundi Fishing', 'Estuary Fishing', 'River Fishing',
  'Fly Fishing', 'Lure Fishing', 'Offshore', 'Deep Sea', 'Bay Fishing', 'Harbour Fishing', 'Light Tackle', 'Great Barrier Reef'];
// Part days count as days: a 31-hour overnight trip is "2 days".
export const hrs = (h) => (h >= 24 ? `${Math.ceil(h / 24)} ${Math.ceil(h / 24) === 1 ? 'day' : 'days'}` : `${h} ${h === 1 ? 'hour' : 'hours'}`);
function durationRange(trips) {
  const h = trips.map((t) => t.duration_hours).filter((x) => x > 0);
  if (!h.length) return '';
  const lo = Math.min(...h), hi = Math.max(...h);
  return lo === hi ? hrs(lo) : `${hrs(lo).replace(/ hours?$/, hi < 24 ? '' : ' hours')}${hi < 24 ? '–' : ' – '}${hrs(hi)}`;
}
const an = (w) => (/^[aeiou]/i.test(w) ? 'an' : 'a');
const MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
// "2026-10-29" -> "October 2026"
export const checkedLabel = (d) => (/^\d{4}-\d{2}/.test(d || '') ? `${MONTH_NAMES[+d.slice(5, 7) - 1]} ${d.slice(0, 4)}` : '');
const capacityOf = (op) => Math.max(0, op.max_capacity || 0, ...(op.trips || []).map((t) => t.max_group || 0));
function townOf(op) {
  const t = (op.primary_location || '').split(',')[0].trim();
  return t;
}
// The destination page a charter belongs to (city/region page if it has one).
function charterPlace(op, cards) {
  const card = (cards || []).find((c) => c.slug === op.slug) || { location: op.primary_location, state: op.state, hotspot: op.hotspot };
  const lf = locFor(card, cards);
  const L = lf && !lf[1].st ? lf[1] : null;
  return { key: L ? lf[0] : null, L, in: L ? L.in : `in ${STATE_NAMES[op.state] === 'Northern Territory' ? 'the Northern Territory' : STATE_NAMES[op.state] || op.state}`, short: L ? L.short : '' };
}
function styleWords(op) {
  const tags = op.trip_type_tags || [];
  const mode = tags.includes('Private Charter') && tags.includes('Shared Charter') ? 'private and shared'
    : tags.includes('Private Charter') ? 'private' : tags.includes('Shared Charter') ? 'shared' : '';
  const kinds = STYLE_ORDER.filter((t) => tags.includes(t)).slice(0, 2)
    .map((t) => ({ Sportfishing: 'sport', 'Light Tackle': 'light-tackle', 'Deep Sea': 'deep-sea', 'Great Barrier Reef': 'Great Barrier Reef' })[t]
      || t.replace(/ Fishing$/, '').toLowerCase());
  return { mode, kinds };
}
const MONTHS = /^(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)/i;
// Lower-case a list item's first letter for mid-sentence use, but leave
// acronyms ("BYO"), proper nouns we can spot and month names alone.
const PLACES = /^(Darwin|Cairns|Broome|Exmouth|Hobart|Launceston|Sydney|Melbourne|Brisbane|Perth|Gove|Jabiru|Daly|Kakadu|Tiwi|Weipa|Starlink|Shimano|Daiwa|Penn|Sage|NSW|Victorian|Tasmanian|Australian|Bimini|Garmin|Lowrance|Christmas|Esky)\b/;
const lc = (x) => (/^[A-Z][a-z]/.test(x) && !MONTHS.test(x) && !PLACES.test(x) ? x[0].toLowerCase() + x.slice(1) : x);
function seasonOf(op, name) {
  const s = (op.all_species || []).find((x) => x.name === name);
  return s && s.season ? s.season : '';
}

// Alt text for a listing card photo.
export const cardAlt = (c) => `${c.name}${/charter|fishing/i.test(c.name) ? '' : ' fishing charter'}, ${c.location}`;

// "departs 6:30 AM", but "Darwin hotel pick-up" and "Set by the tide" stand on their own.
export const departs = (t) => (/^(from |about |around )?\d/i.test(t) ? `departs ${t}` : lcFirst(String(t).replace(/^departs /i, 'departs ')));
const lcFirst = (t) => (/^(morning|afternoon|early|hotel|pick|set|varies|first|pre-|usually|your|confirmed|charter|light|board|arrive|meet|sunset|by|evening|departs)/i.test(t) ? t[0].toLowerCase() + t.slice(1) : t);

// Listing photos also come 800px wide (NN-800.webp, made by scripts/listings/small_photos.py).
export const photoSmall = (u) => String(u).replace(/(\/images\/operators\/[^/]+\/\d\d)\.webp$/, '$1-800.webp');
export const photoSet = (u) => (photoSmall(u) === u ? undefined : `${photoSmall(u)} 800w, ${u} 1600w`);
// 62vw on small screens: phones with 3x displays get the 800px photo, which is still about twice their width.
export const PHOTO_SIZES = '(max-width: 900px) 62vw, 1180px';

// How many people the group-size pickers offer. Falls back to 12 when the operator doesn't publish a limit.
export const groupMax = (op, trip) => (trip && trip.max_group) || op.max_capacity
  || Math.max(0, ...(op.trips || []).map((t) => t.max_group || 0)) || 12;

// Descriptive alt text for gallery photos: "Saltwater Playground Co. fishing charter, Hervey Bay — photo 2".
export function photoAlt(op, i = 0, cards) {
  const p = charterPlace(op, cards);
  const where = p.L ? p.L.short : townOf(op);
  const sp = (op.primary_species || [])[0];
  const what = /charter|fishing|sportfish/i.test(op.name) ? op.name : `${op.name} fishing charter`;
  return i === 0
    ? `${what}${where ? `, ${where}` : ''}${sp ? ` — ${sp.toLowerCase().replace(/^./, (c) => c.toUpperCase())} fishing` : ''}`
    : `${what}${where ? `, ${where}` : ''} — photo ${i + 1}`;
}

export function charterGuide(op, cards) {
  const place = charterPlace(op, cards);
  const trips = op.trips || [];
  const ct = cheapestTrip(op);
  const cap = capacityOf(op);
  const town = townOf(op);
  const tags = op.trip_type_tags || [];
  const exp = op.experience_tags || [];
  const areas = op.areas_fished || [];

  const facts = [];
  facts.push(['Location', [town, place.L ? place.L.n : ''].filter((x, i, a) => x && a.indexOf(x) === i).join(', ') + (op.state ? `, ${op.state}` : '')]);
  if (op.departure_address) facts.push(['Departs from', op.departure_address]);
  if (areas.length) facts.push(['Fishing grounds', list(areas.slice(0, 6))]);
  const styles = tags.filter((t) => t !== 'Half Day' && t !== 'Full Day' && t !== 'Family Friendly');
  if (styles.length) facts.push(['Trip styles', styles.join(', ')]);
  if (trips.length) facts.push(['Trips', `${trips.length} ${plural(trips.length, 'trip', 'trips')}${durationRange(trips) ? ` · ${durationRange(trips)}` : ''}`]);
  facts.push(['Price', ct ? `From ${money(ct.price)} ${unitText(ct.price_model)}` : 'Price on enquiry']);
  if (cap) facts.push(['Group size', `Up to ${cap} guests`]);
  if ((op.primary_species || []).length) facts.push(['Target species', op.primary_species.join(', ')]);
  if (exp.length) facts.push(['Suits', exp.join(', ')]);
  const boat = [op.boat_name, [op.boat_length_m && !/\d\s?(m|ft|foot|metre)\b/i.test(op.boat_type || '') && `${op.boat_length_m}m`, op.boat_type].filter(Boolean).join(' ')].filter(Boolean);
  if (boat.length) facts.push(['Boat', boat.join(' — ')]);
  if (op.years_in_business) facts.push(['In business', `${op.years_in_business}+ years`]);
  if (checkedLabel(op.verified_at)) facts.push(['Listing checked', `${checkedLabel(op.verified_at)}, against the operator's own website`]);

  const N = op.name;
  const faq = [];
  // Where
  {
    const base = [town, place.L && !town.includes(place.short) ? place.L.n : ''].filter(Boolean).join(', ');
    let a = `${N} departs from ${base || (STATE_NAMES[op.state] || op.state)}.`;
    if (op.departure_address) a += ` Meeting point: ${op.departure_address.replace(/\.$/, '')}.`;
    if (areas.length) a += ` Trips fish ${list(areas.slice(0, 6))}.`;
    if (place.L) a += ` See all fishing charters ${place.in} on Hooked Trips to compare nearby operators.`;
    faq.push([`Where does ${N} depart from?`, a]);
  }
  // Price
  {
    const priced = trips.filter((t) => t.price > 0).sort((a, b) => a.price - b.price).slice(0, 4);
    const a = priced.length
      ? `${list(priced.map((t) => `${t.name}${t.duration_hours ? ` (${hrs(t.duration_hours)})` : ''} is ${money(t.price)} ${unitText(t.price_model)}`))}. Prices are as published by the operator — confirm the current price when you enquire.`
      : `${N} doesn't publish prices online. Send an enquiry through Hooked Trips with your dates and group size for a quote.`;
    faq.push([`How much does a fishing charter with ${N} cost?`, a]);
  }
  // Species
  if ((op.primary_species || []).length) {
    // Skip a generic name when a more specific one is listed ("Tuna" after "Southern Bluefin Tuna"), and keep the
    // season in one set of brackets ("September to March, peak November to December").
    const tags = op.species_tags && op.species_tags.length ? op.species_tags : op.primary_species;
    const sp = tags.filter((x) => !tags.some((y) => y !== x && y.endsWith(' ' + x))).slice(0, 8)
      .map((x) => (seasonOf(op, x) ? `${x} (${lc(seasonOf(op, x)).replace(/\s*\((.*)\)\s*$/, ', $1')})` : x));
    faq.push([`What fish can you catch with ${N}?`, `${N} targets ${list(sp)}. What's biting depends on the season and conditions on the day.`]);
  }
  // Group size / private vs shared
  {
    const bits = [];
    if (cap) bits.push(`Trips take up to ${cap} guests.`);
    if (tags.includes('Private Charter')) bits.push('Private charters book the whole boat for your group.');
    if (tags.includes('Shared Charter')) bits.push('Shared trips let individuals and small groups join other anglers.');
    if (bits.length) faq.push([`How many people can go on ${an(N)} ${N} trip?`, bits.join(' ')]);
  }
  // Suitability
  {
    const ok = ['Beginner Friendly', 'Families', 'Kids Welcome'].filter((t) => exp.includes(t));
    if (ok.length) {
      const who = ok.map((t) => ({ 'Beginner Friendly': 'beginners', Families: 'families', 'Kids Welcome': 'kids' })[t]);
      faq.push([`Is ${N} suitable for ${list(who)}?`, `Yes. ${N} welcomes ${list(who)}${exp.includes('Experienced Anglers') ? ', and also suits experienced anglers' : ''}. Mention who's coming when you enquire so the crew can plan the right trip.`]);
    }
  }
  // Inclusions
  if ((op.whats_included || []).length) {
    let a = `${N} includes ${list(op.whats_included.slice(0, 8).map(lc))}.`;
    if ((op.what_to_bring || []).length) a += ` Bring ${list(op.what_to_bring.slice(0, 6).map(lc))}.`;
    faq.push([`What's included on ${an(N)} ${N} trip?`, a]);
  }
  // Operator-specific questions (researched and sourced per listing)
  for (const f of op.faqs || []) if (f && f.q && f.a) faq.push([f.q, f.a]);
  if (LICENCE[op.state]) {
    const [lq, la] = LICENCE[op.state];
    const cod = [...(op.species_tags || []), ...(op.primary_species || [])].includes('Murray Cod');
    faq.push([lq, cod ? la : la.replace(/\s*Murray cod[^.]*\./, '')]);
  }

  return { facts, faq, place, highlights: op.highlights || [], lead: op.lead || '' };
}

export function charterMeta(op, cards) {
  const place = charterPlace(op, cards);
  const town = townOf(op);
  const nameL = (op.name || '').toLowerCase();
  // Lead with the destination people search for ("Hervey Bay"), not the marina suburb.
  // Only fall back to the departure town when the listing has no destination page.
  const where = place.L ? (nameL.includes(place.short.toLowerCase()) ? '' : place.short) : (town && !nameL.includes(town.toLowerCase()) ? town : '');
  let t;
  if (!where) t = `${op.name} – ${/fishing|charter/i.test(op.name) ? 'Trips & Prices' : 'Fishing Charter Trips & Prices'}`;
  else if (/fishing|charter/i.test(op.name)) t = `${op.name}, ${where}`;
  else t = `${op.name} – ${where} Fishing Charter`;
  // A hand-written title (partner listings) wins over the generated one.
  if (op.seo_title) t = op.seo_title;
  // Long operator names: drop the brand suffix rather than truncate the useful part.
  const title = `${t} | ${BRAND}`.length <= 65 ? `${t} | ${BRAND}` : t;

  const sp = (op.primary_species || []).slice(0, 3);
  const ct = cheapestTrip(op);
  const { mode, kinds } = styleWords(op);
  const whatOf = (withKinds) => [mode, withKinds && kinds.length ? list(kinds) : '', 'fishing charters'].filter(Boolean).join(' ');
  const from = town && place.short && !place.short.toLowerCase().includes(town.toLowerCase()) && !town.toLowerCase().includes(place.short.toLowerCase()) ? ` from ${town}` : '';
  const mk = (fromTxt, nSp, withKinds = true) => `${op.name} runs ${whatOf(withKinds)} ${place.L ? place.in : town ? `from ${town}` : place.in}${place.L ? fromTxt : ''}`
    + (nSp ? `, targeting ${list(sp.slice(0, nSp))}` : '') + '.' + (ct ? ` From ${money(ct.price)} ${unitText(ct.price_model)}.` : '');
  // Keep it to ~160 characters: drop the suburb, then trim the species list. If even one species won't fit, drop the
  // style words rather than the species (species are what people search for).
  const sn = (k) => Math.min(k, sp.length);
  let desc = [[from, 3, true], ['', 3, true], ['', 2, true], ['', 1, true], ['', 3, false], ['', 2, false], ['', 1, false], ['', 0, true]]
    .map(([f, k, w]) => mk(f, sn(k), w)).find((d) => d.length <= 160) || mk('', 0, false);
  const tail = ' Compare trips and enquire direct.';
  if ((desc + tail).length <= 160) desc += tail;
  // Hand-written description. "{from}" is filled with the live cheapest price so it can't go stale.
  if (op.seo_description && (ct || !op.seo_description.includes('{from}'))) {
    const own = op.seo_description.replace('{from}', ct ? `${money(ct.price)} ${unitText(ct.price_model)}` : '');
    if (own.length <= 165) desc = own;
  }

  const path = '/charters/' + op.slug;
  const url = SITE + path;
  const imgs = charterImages(op);
  const image = op.og_image
    ? { url: SITE + op.og_image, width: 1200, height: 630, alt: op.name }
    : imgs[0] ? { url: imgs[0], alt: op.name } : DEFAULT_IMAGE;

  const trips = op.trips || [];
  const prices = trips.map((x) => x.price).filter((x) => x > 0);
  const g = charterGuide(op, cards);
  const sameAs = [...new Set([op.website, op.facebook, op.instagram, ...(op.same_as || [])].filter((u) => /^https?:\/\//.test(u || '')).map((u) => u.replace(/\/$/, '')))];
  const areas = [place.L && place.L.n, ...(op.areas_fished || []), ...(op.location_tags || [])].filter((x, i, a) => x && a.indexOf(x) === i);
  const biz = {
    '@type': 'LocalBusiness',
    '@id': url + '#business',
    name: op.name,
    description: clip(op.lead || op.description, 300),
    url,
    address: {
      '@type': 'PostalAddress',
      ...(op.departure_address ? { streetAddress: op.departure_address } : {}),
      addressLocality: town || undefined,
      addressRegion: STATE_NAMES[op.state] || op.state,
      addressCountry: 'AU',
    },
    areaServed: areas.map((n) => ({ '@type': 'Place', name: n })),
  };
  if (sameAs.length) biz.sameAs = sameAs;
  if ((op.species_tags || op.primary_species || []).length) {
    const spAll = [...new Set([...(op.primary_species || []), ...(op.species_tags || [])])];
    // "Tuna" adds nothing next to "Southern Bluefin Tuna"
    biz.knowsAbout = spAll.filter((x) => !spAll.some((y) => y !== x && y.endsWith(' ' + x))).map((s) => `${s} fishing`);
  }
  if (op.abn) biz.taxID = op.abn;
  const crew = (op.captains || []).filter((c) => c.name);
  if (crew.length) biz.employee = crew.map((c, i) => ({ '@type': 'Person', name: c.name, ...(i === 0 ? { jobTitle: 'Skipper' } : {}),
    ...(c.bio ? { description: clip(c.bio, 240) } : {}), ...(c.photo_url ? { image: c.photo_url.startsWith('http') ? c.photo_url : SITE + c.photo_url } : {}) }));
  if (op.latitude && op.longitude) biz.geo = { '@type': 'GeoCoordinates', latitude: op.latitude, longitude: op.longitude };
  if (imgs.length) biz.image = imgs;
  if (prices.length) {
    const lo = Math.min(...prices), hi = Math.max(...prices);
    biz.priceRange = lo === hi ? money(lo) : `${money(lo)}–${money(hi)}`;
  }
  if (trips.length) {
    biz.makesOffer = trips.map((x) => {
      const d = [x.duration_hours && hrs(x.duration_hours), x.departure_time && departs(x.departure_time),
        x.max_group && `up to ${x.max_group} guests`, (x.target_species || []).length && `targets ${list(x.target_species.slice(0, 4))}`].filter(Boolean).join(', ');
      const o = { '@type': 'Offer', name: x.name, itemOffered: { '@type': 'TouristTrip', name: x.name, ...(d ? { description: d } : {}), provider: { '@id': url + '#business' } } };
      if (x.price > 0) {
        o.price = x.price;
        o.priceCurrency = 'AUD';
        o.priceSpecification = { '@type': 'UnitPriceSpecification', price: x.price, priceCurrency: 'AUD', unitText: unitText(x.price_model) };
      }
      return o;
    });
  }
  const trail = charterTrail(op, cards);
  const webPage = { '@type': 'WebPage', '@id': url + '#webpage', url, name: title, isPartOf: { '@id': SITE + '/#website' },
    about: { '@id': url + '#business' }, inLanguage: 'en-AU', ...(op.verified_at ? { dateModified: op.verified_at } : {}),
    ...(image && image.url ? { primaryImageOfPage: { '@type': 'ImageObject', url: image.url } } : {}) };
  const faqLd = { '@type': 'FAQPage', '@id': url + '#faq', mainEntity: g.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) };

  return {
    title, desc, path, robots: ROBOTS_INDEX, image,
    ld: { '@context': 'https://schema.org', '@graph': [webPage, biz, crumbs(trail), faqLd] },
  };
}

// Up to `max` other charters for internal linking: same city page first, then same state.
// Breadcrumb trail for a charter page: Home › Fishing Charters › <city or state> › <operator>
export function charterTrail(op, cards) {
  const card = (cards || []).find((c) => c.slug === op.slug) || { location: op.primary_location, state: op.state };
  const lf = locFor(card, cards);
  const trail = lf ? locTrail(lf[0], lf[1]) : [['Home', '/'], ['Fishing Charters', '/charters']];
  trail.push([op.name, '/charters/' + op.slug]);
  return trail;
}
export function locTrail(key, L) {
  const t = [['Home', '/'], ['Fishing Charters', '/charters']];
  if (L.parent && LOCS[L.parent]) t.push([LOCS[L.parent].n, '/fishing-charters/' + L.parent]);
  const reg = !L.st && !isSpecies(L) && !isRegion(L) ? regionOf(key) : null;
  if (reg && (!lastLive || lastLive.has(reg))) t.push([LOCS[reg].n, '/fishing-charters/' + reg]);
  t.push([L.n, '/fishing-charters/' + key]);
  return t;
}

// ── search + filters (homepage search box and /charters filter bar) ─────────
const STOP = new Set(['fishing', 'fish', 'charter', 'charters', 'trip', 'trips', 'tour', 'tours', 'in', 'at', 'near', 'the', 'and', 'for', 'a', 'boat']);
const norm = (s) => String(s || '').toLowerCase().replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();

// Where the homepage search should go: an exact destination/species page if the
// query names one, otherwise the filtered charter list.
export function searchRoute(query, groupSize, cards) {
  const q = norm(query);
  const ok = (k) => !cards || liveLocKeys(cards).includes(k);
  const gs = groupSize ? `group_size=${encodeURIComponent(groupSize)}` : '';
  if (q) {
    const core = q.split(' ').filter((w) => !STOP.has(w)).join(' ');
    for (const [k, L] of Object.entries(LOCS)) {
      const names = [k.replace(/-/g, ' '), norm(L.n), norm(L.short), ...(L.c || []), ...(L.sp || [])];
      if ((names.includes(core) || names.includes(q)) && ok(k)) return `/fishing-charters/${k}` + (gs ? '?' + gs : '');
    }
  }
  const p = [];
  if (q) p.push('location=' + encodeURIComponent(String(query).trim()));
  if (gs) p.push(gs);
  return '/charters' + (p.length ? '?' + p.join('&') : '');
}

// Does a listing card match free-text search? Every meaningful word must match
// its name, location, state, species or trip type (so "barra darwin" works).
export function matchesQuery(card, query) {
  const words = norm(query).split(' ').filter((w) => w && !STOP.has(w));
  if (!words.length) return true;
  const lf = locFor(card);
  const hay = norm([card.name, card.location, card.state, STATE_NAMES[card.state], lf && lf[1].n,
    ...(card.species || []), ...(card.species_tags || []), ...(card.trip_type_tags || [])].join(' '));
  return words.every((w) => hay.includes(w) || (w === 'barra' && hay.includes('barramundi')) || (w === 'gt' && hay.includes('giant trevally')));
}

export const GROUP_OPTIONS = [['1', '1 angler'], ['2', '2 anglers'], ['3-4', '3–4 anglers'], ['5-6', '5–6 anglers'], ['7-10', '7–10 anglers'], ['whole', 'Whole boat charter']];
export const groupLabel = (v) => (GROUP_OPTIONS.find(([k]) => k === v) || [v, v])[1];

// Can this operator take a group of the requested size?
export function fitsGroup(op, size) {
  if (!op || !size) return true;
  // Works on a full record or a listing card (cards carry max_capacity + whole).
  const trips = op.trips || [];
  if (size === 'whole') return op.whole ?? (trips.some((t) => !/person/.test(t.price_model || '')) || (op.trip_type_tags || []).some((t) => /private/i.test(t)));
  const need = parseInt(String(size).split('-').pop(), 10) || 1;
  const cap = Math.max(0, ...trips.map((t) => t.max_group || 0), op.max_capacity || 0);
  // Unknown capacity: keep the listing rather than hide a possible fit.
  return cap === 0 || cap >= need;
}

export const FILTER_SPECIES = ['Barramundi', 'Marlin', 'Kingfish', 'Snapper', 'Golden Snapper', 'Coral Trout', 'Red Emperor', 'Giant Trevally', 'Spanish Mackerel', 'Mahi Mahi', 'Tuna', 'Southern Bluefin Tuna', 'Mangrove Jack', 'Flathead', 'Brown Trout', 'Murray Cod'];
export const FILTER_TRIP_TYPES = [['Private', 'Private charter'], ['Shared', 'Shared trip'], ['Reef', 'Reef fishing'], ['Game', 'Game fishing'], ['Estuary', 'Estuary fishing'], ['River', 'River fishing']];

// Suggestions for the homepage search box.
export function searchSuggestions(cards) {
  const out = new Set();
  const liveKeys = liveLocKeys(cards || []);
  for (const k of [...CITY_KEYS, ...STATE_KEYS]) if (LOCS[k] && liveKeys.includes(k)) out.add(LOCS[k].n);
  for (const c of activeCards(cards || [])) {
    const town = (c.location || '').split(',')[0].trim();
    if (town) out.add(town);
  }
  for (const k of SPECIES_KEYS) out.add(LOCS[k].n);
  return [...out];
}

export function relatedCharters(op, cards, max = 6) {
  const act = activeCards(cards).filter((c) => c.slug !== op.slug);
  const me = (cards || []).find((c) => c.slug === op.slug) || { location: op.primary_location, state: op.state };
  const lf = locFor(me, cards);
  const near = lf && !lf[1].st ? act.filter((c) => inLoc(c, lf[1])) : [];
  const state = act.filter((c) => c.state === op.state && !near.includes(c));
  return { loc: lf, items: [...near, ...state].slice(0, max) };
}

// Home page guide + FAQ, built from the live data so it stays accurate.
const pct = (arr, q) => { const a = [...arr].sort((x, y) => x - y); return a.length ? a[Math.min(a.length - 1, Math.floor(q * (a.length - 1)))] : 0; };
const r10 = (v) => Math.round(v / 10) * 10;
const HOME_HOOKS = { NSW: 'Sydney Harbour kingfish', QLD: 'Great Barrier Reef reef fishing', NT: 'Top End barramundi', WA: 'Ningaloo billfish', TAS: 'Tasmanian wild trout', VIC: 'Port Phillip snapper' };
const LICENCE_SHORT = {
  NSW: 'NSW: you’re covered by the charter boat’s licence.',
  QLD: 'Queensland: no saltwater licence is needed.',
  VIC: 'Victoria: you need your own Recreational Fishing Licence unless exempt.',
  TAS: 'Tasmania: no licence for sea rod-and-line fishing, but trout anglers 14 and over need an Inland Fisheries Service licence.',
  WA: 'WA: paying charter guests don’t need a boat fishing licence.',
  NT: 'NT: no recreational fishing licence is needed.',
};
export function homeGuide(cards) {
  const act = activeCards(cards || []);
  const states = ['NSW', 'QLD', 'VIC', 'TAS', 'WA', 'NT'].filter((st) => act.some((c) => c.state === st));
  const live = liveLocKeys(cards || []);
  const dests = live.filter((k) => !LOCS[k].st && !isSpecies(LOCS[k]) && !isRegion(LOCS[k]));
  const per = act.filter((c) => c.price > 0 && /person/.test(c.priceUnit)).map((c) => c.price);
  const grp = act.filter((c) => c.price > 0 && !/person/.test(c.priceUnit)).map((c) => c.price);
  const top = [...dests].sort(bySize(cards)).slice(0, 6).map((k) => `${LOCS[k].n} (${locItems(cards, LOCS[k]).length})`);
  const faq = [];
  if (per.length || grp.length) {
    const bits = [];
    if (per.length) bits.push(`shared, per-person trips start from ${money(Math.min(...per))}, and most sit between ${money(r10(pct(per, 0.25)))} and ${money(r10(pct(per, 0.75)))} per person`);
    if (grp.length) bits.push(`private charters, where your group has the boat, start from ${money(Math.min(...grp))} and typically run ${money(r10(pct(grp, 0.25)))}–${money(r10(pct(grp, 0.75)))}`);
    faq.push(['How much does a fishing charter cost in Australia?', `Across the ${act.length} operators on Hooked Trips, ${bits.join('; ')}. Multi-day liveaboards and remote lodges cost more. Each listing shows its trips and published prices.`]);
  }
  faq.push(['Do I need a fishing licence on a charter?', `It depends on the state. ${states.map((st) => LICENCE_SHORT[st]).join(' ')} Size and bag limits apply everywhere, and each state page explains the local rules.`]);
  if (top.length) faq.push(['Where are the best places to book a fishing charter in Australia?', `The destinations with the most charters on Hooked Trips are ${list(top)}. Each destination page has a local guide to where the charters fish, the best seasons, departure points and rules.`]);
  faq.push(['How do I book a fishing charter on Hooked Trips?', 'Choose a charter, pick a trip and send an enquiry with your dates and group size. Enquiring is free and there is no payment on the site: we pass your enquiry to the operator, who confirms availability and price with you.']);
  faq.push(['Are the charters on Hooked Trips real businesses?', 'Yes. Every listing is a real charter or fishing-guide business. We check each one against the operator’s own website or tourism listing before it goes live, and re-check regularly. Each charter page shows when it was last checked.']);
  return {
    h: 'Fishing charters in Australia',
    paras: [
      `Hooked Trips lists ${act.length} fishing charter and fishing-guide operators across ${stateList(cards)}, from ${list(states.map((st) => HOME_HOOKS[st]))}.`,
      `Browse ${dests.length} destination guides, compare trips, prices, target species and boats side by side, then send an enquiry straight to the operator.`,
    ],
    faq,
  };
}

// About-page "how we check listings" (shown to people, search engines and AI assistants).
export function methodology(cards) {
  const n = activeCards(cards || []).length;
  return {
    label: 'Our standards',
    h: 'How we check every listing',
    paras: [
      "Every operator on Hooked Trips is a real fishing charter or fishing-guide business. Before a listing goes live we check it against the operator's own website or social pages and its tourism listing, and we only publish details we can source there: trips, prices, boats, departure points and target species.",
      "We re-check listings regularly and show the month each one was last checked on its page. If we can't confirm a business is still trading, we hold the listing back until we can. Operators can update their listing at any time by emailing hello@hookedtrips.com.",
    ],
    items: [
      [`${n} operators listed`, `across ${stateList(cards)}, each linked to its destination guide`],
      ['Sourced details only', 'prices and trips are as published by each operator, so confirm the current price when you enquire'],
      ['No pay-to-play rankings', "listings aren't ordered by who pays us"],
      ['Enquire direct', 'send an enquiry through Hooked Trips and we pass it straight to the operator'],
    ],
  };
}

// "NSW, Queensland and the NT" — the states that currently have listings.
const STATE_SHORT = { NSW: 'NSW', QLD: 'Queensland', NT: 'the NT', WA: 'WA', VIC: 'Victoria', TAS: 'Tasmania', SA: 'SA' };
export function stateList(cards) {
  const order = ['NSW', 'QLD', 'VIC', 'TAS', 'WA', 'SA', 'NT'];
  const have = new Set(activeCards(cards || []).map((c) => c.state));
  const states = order.filter((s) => have.has(s));
  // Many states: use the short codes so titles/descriptions stay within ~160 characters.
  const names = states.map((s) => (states.length > 3 ? (s === 'NT' ? 'the NT' : s) : STATE_SHORT[s]));
  return names.length ? list(names) : 'Australia';
}
export function pageMeta(path, ctx = {}) {
  const n = ctx.count || 0;
  const where = ctx.cards ? stateList(ctx.cards) : 'NSW, Queensland and the NT';
  const base = { path, robots: ROBOTS_INDEX, image: DEFAULT_IMAGE, ld: null };
  switch (path) {
    case '/':
      return { ...base,
        ...(ctx.cards ? { ld: { '@context': 'https://schema.org', '@graph': [{ '@type': 'FAQPage', '@id': SITE + '/#faq',
          mainEntity: homeGuide(ctx.cards).faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }] } } : {}),
        title: `${BRAND} – Compare & Book Fishing Charters in Australia`,
        desc: `Find and compare ${n} fishing charters across ${where} — reef, game and barramundi trips with prices and target species. Enquire direct.` };
    case '/charters':
      return { ...base,
        title: `Fishing Charters Australia: Compare ${n} Operators | ${BRAND}`,
        desc: `Browse ${n} fishing charters across ${where}. Filter by species, trip type and region, compare prices and enquire direct.`,
        ld: ctx.cards ? { '@context': 'https://schema.org', '@graph': [crumbs([['Home', '/'], ['Fishing Charters', '/charters']]), itemList(ctx.cards)] } : null };
    case '/about':
      return { ...base,
        title: `About ${BRAND} – An Australian Fishing Charter Platform`,
        desc: 'Hooked Trips is an Australian fishing charter platform built by a lifelong angler: an honest way to find local charters and a fairer deal for operators.' };
    case '/list-your-charter':
      return { ...base,
        title: `List Your Fishing Charter – Free to List | ${BRAND}`,
        desc: 'Reach more anglers with a free Hooked Trips listing: no monthly fees, no pay-to-play rankings and a flat 10% commission on completed bookings.' };
    case '/contact':
      return { ...base,
        title: `Contact Us | ${BRAND}`,
        desc: 'Questions about a charter, updating a listing, or working with Hooked Trips? Get in touch with our Australian team — we usually reply within a few hours.' };
    case '/terms':
      return { ...base, title: `Terms of Service | ${BRAND}`, desc: 'The terms that apply when you use Hooked Trips to find, compare and enquire about fishing charters in Australia.' };
    case '/privacy':
      return { ...base, title: `Privacy Policy | ${BRAND}`, desc: 'How Hooked Trips collects, uses and protects your personal information when you browse charters, send an enquiry or list your business.' };
    case 'admin':
      return { ...base, path: null, robots: 'noindex, nofollow', title: `Admin | ${BRAND}`, desc: '' };
    default: // 404
      return { ...base, path: null, robots: ROBOTS_NOINDEX, title: `Page not found | ${BRAND}`, desc: "This page doesn't exist. Browse fishing charters across Australia on Hooked Trips." };
  }
}

// ── browser: write a meta object into <head> ─────────────────────────────────
export function applyMeta(m) {
  if (typeof document === 'undefined' || !m) return;
  const h = document.head;
  const upsert = (sel, make, attr, val) => {
    let e = h.querySelector(sel);
    if (val == null || val === '') { if (e) e.remove(); return; }
    if (!e) { e = make(); h.appendChild(e); }
    e.setAttribute(attr, val);
  };
  const meta = (k, key) => () => { const e = document.createElement('meta'); e.setAttribute(k, key); return e; };
  const name = (key, val) => upsert(`meta[name="${key}"]`, meta('name', key), 'content', val);
  const prop = (key, val) => upsert(`meta[property="${key}"]`, meta('property', key), 'content', val);
  const url = m.path ? SITE + m.path : null;
  const img = m.image || DEFAULT_IMAGE;

  document.title = m.title;
  name('description', m.desc);
  name('robots', m.robots || ROBOTS_INDEX);
  upsert('link[rel="canonical"]', () => { const e = document.createElement('link'); e.rel = 'canonical'; return e; }, 'href', url);
  prop('og:title', m.title);
  prop('og:description', m.desc);
  prop('og:url', url);
  prop('og:image', img.url);
  prop('og:image:width', img.width ? String(img.width) : null);
  prop('og:image:height', img.height ? String(img.height) : null);
  prop('og:image:alt', img.alt || null);
  name('twitter:title', m.title);
  name('twitter:description', m.desc);
  name('twitter:image', img.url);

  let ld = h.querySelector('script[data-ld="page"]');
  if (!m.ld) { if (ld) ld.remove(); }
  else {
    if (!ld) { ld = document.createElement('script'); ld.type = 'application/ld+json'; ld.setAttribute('data-ld', 'page'); h.appendChild(ld); }
    ld.textContent = JSON.stringify(m.ld);
  }
}
