const COLLEGE_SOURCE_NOTE =
  "Latest school facts and city-living notes come from Meditaliano's 2026/27 public-school guide pages. Cutoff history is compiled from IMATBuddy (2023), AlphaMedSchool (2024 and 2025), with 2025 non-EU gaps cross-checked against WAU and Perga guides. Treat all cutoff tables as planning references and verify the official ranking PDFs before making application decisions.";

const COMMON_SOURCES = [
  { label: "Latest public-school guide (2026/27)", url: "https://meditaliano.com/italian-medical-schools" },
  { label: "IMAT 2023 cutoff history", url: "https://www.imatbuddy.com/imat-2023-analysis-what-changed/" },
  { label: "IMAT 2024 cutoff history", url: "https://alphamedschool.com/imat-2024-ranking-and-analysis/" },
  { label: "IMAT 2025 cutoff history", url: "https://alphamedschool.com/imat-2025-ranking/" },
  { label: "2025 first-round EU comparison", url: "https://wauimat.com/anonymous-ranking-imat/" },
  { label: "2025 non-EU cross-check", url: "https://www.pergaegitim.com/imat-cut-off-scores-by-university/" },
];

const COLLEGES = [
  {
    id: "sapienza",
    name: "Sapienza University of Rome",
    city: "Rome",
    region: "Lazio",
    campus: "Rome",
    ranking: "#92",
    tuition: "Approx. EUR 1,500/year",
    bestFor: "Students who want maximum prestige, a huge clinical network, and big-city energy.",
    overview:
      "Sapienza combines one of Italy's strongest medical reputations with the scale of Rome and high-volume clinical exposure at Policlinico Umberto I.",
    budget: "Approx. EUR 800-1,250/month",
    rent: "EUR 400-700/month",
    accommodation:
      "Shared apartments are common in San Lorenzo and Tiburtina, both well connected to campus by metro and bus.",
    image:
      "https://th.bing.com/th/id/OIP.B2Zc4rZHVVwyIsthPqW_nAHaE8?pid=ImgDetMain&rs=1",
    officialUrl: "https://www.uniroma1.it/en",
    guideUrl: "https://meditaliano.com/sapienza",
    tourUrl: "https://www.youtube.com/results?search_query=Sapienza+University+of+Rome+campus+tour",
    pros: [
      "Top-name university with broad international recognition.",
      "Huge hospital exposure and strong research infrastructure.",
      "Rome gives unmatched cultural life and travel access.",
    ],
    cons: [
      "One of the toughest IMAT targets every year.",
      "Large public-university bureaucracy can feel slow.",
      "Living costs are noticeably higher than southern-school options.",
    ],
    cutoffs: {
      2023: { eu: 46.7, nonEu: 50.8 },
      2024: { eu: 62.1, nonEu: 73.8 },
      2025: { eu: 62.4, nonEu: 65.8 },
    },
    sources: COMMON_SOURCES,
  },
  {
    id: "bologna",
    name: "University of Bologna",
    city: "Bologna",
    region: "Emilia-Romagna",
    campus: "Bologna",
    ranking: "#87",
    tuition: "Approx. EUR 2,500-3,315/year",
    bestFor: "Students who want elite academics inside Italy's most iconic student city.",
    overview:
      "Bologna pairs old-world prestige with a famously social student scene, strong mobility options, and a central rail location.",
    budget: "Approx. EUR 700-1,050/month",
    rent: "EUR 400-600/month",
    accommodation:
      "Most students rent shared flats inside or just outside the city walls, but demand is high so early searching matters.",
    image:
      "https://images.unsplash.com/photo-1590113823432-332964175349?crop=entropy&fit=crop&h=400&q=80&w=600",
    officialUrl: "https://www.unibo.it/en",
    guideUrl: "https://meditaliano.com/bologna",
    tourUrl: "https://www.youtube.com/results?search_query=University+of+Bologna+medicine+campus+tour",
    pros: [
      "World-famous university brand and strong Erasmus culture.",
      "Possibly the best all-round student lifestyle in Italy.",
      "Fast rail links to Milan, Florence, Venice, and Rome.",
    ],
    cons: [
      "Very high cutoff pressure, especially for EU students.",
      "Competitive housing market in the center.",
      "Older buildings and admin systems can be less streamlined.",
    ],
    cutoffs: {
      2023: { eu: 43.9, nonEu: 59.1 },
      2024: { eu: 65.6, nonEu: 74.5 },
      2025: { eu: 61.2, nonEu: 70.3 },
    },
    sources: COMMON_SOURCES,
  },
  {
    id: "milan-statale",
    name: 'University of Milan "Statale"',
    city: "Milan",
    region: "Lombardy",
    campus: "Milan",
    ranking: "#80 (Medicine)",
    tuition: "Approx. EUR 3,000-4,100/year",
    bestFor: "Students aiming for top-tier research visibility and a fast-paced international city.",
    overview:
      "IMS Milan is one of the most competitive IMAT destinations, backed by a strong hospital ecosystem, research profile, and major-city opportunities.",
    budget: "Approx. EUR 1,000-1,500/month",
    rent: "EUR 500-800+/month",
    accommodation:
      "Students usually share flats around Citta Studi or metro-linked neighborhoods; Milan's market moves quickly, so start very early.",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c3/Milan_skyline_skyscrapers_of_Porta_Nuova_business_district_%28cropped%29.jpg/330px-Milan_skyline_skyscrapers_of_Porta_Nuova_business_district_%28cropped%29.jpg",
    officialUrl: "https://www.unimi.it/en",
    guideUrl: "https://meditaliano.com/milano-statale",
    tourUrl: "https://www.youtube.com/results?search_query=University+of+Milan+International+Medical+School+tour",
    pros: [
      "Excellent research name and high-status city network.",
      "Strong clinical partnerships and international profile.",
      "Best fit for students who like a big, ambitious urban environment.",
    ],
    cons: [
      "One of Italy's priciest places to live.",
      "Cutoffs are routinely among the highest in the country.",
      "Big-city pace and commuting can feel intense.",
    ],
    cutoffs: {
      2023: { eu: 47.6, nonEu: 60.2 },
      2024: { eu: 69.2, nonEu: 73.8 },
      2025: { eu: 66.2, nonEu: 72.9 },
    },
    sources: COMMON_SOURCES,
  },
  {
    id: "bicocca",
    name: "University of Milan-Bicocca",
    city: "Bergamo",
    region: "Lombardy",
    campus: "Bergamo",
    ranking: "#401-450",
    tuition: "Approx. EUR 1,256/year",
    bestFor: "Students who want a modern course feel and northern-Italy quality of life without Milan prices.",
    overview:
      "Bicocca's English medical course in Bergamo leans modern, practical, and tech-aware, with access to Papa Giovanni XXIII Hospital.",
    budget: "Approx. EUR 650-950/month",
    rent: "EUR 300-500/month",
    accommodation:
      "Single rooms in shared flats are usually easier to find than in Milan, and university residences are available too.",
    image:
      "https://www.informatoreorobico.it/wp-content/uploads/2021/09/01.-esterno-Ospedale-Papa-Giovanni-XXIII-Bergamo-1-1-1021x580.jpg",
    officialUrl: "https://en.unimib.it",
    guideUrl: "https://meditaliano.com/bicocca",
    tourUrl: "https://www.youtube.com/results?search_query=University+of+Milan+Bicocca+Bergamo+medicine+tour",
    pros: [
      "Modern teaching profile with strong hospital infrastructure.",
      "Bergamo is calmer and more affordable than Milan.",
      "Scholarship support can make it financially attractive.",
    ],
    cons: [
      "Still highly competitive despite the smaller-city feel.",
      "Less central nightlife than Rome, Milan, or Bologna.",
      "Some students may prefer a more traditional historic-campus atmosphere.",
    ],
    cutoffs: {
      2023: { eu: 46.3, nonEu: 54.2 },
      2024: { eu: 66.7, nonEu: 72.7 },
      2025: { eu: 64.6, nonEu: 65.1 },
    },
    sources: COMMON_SOURCES,
  },
  {
    id: "tor-vergata",
    name: 'University of Rome "Tor Vergata"',
    city: "Rome",
    region: "Lazio",
    campus: "Suburban Rome",
    ranking: "#251-300",
    tuition: "Approx. EUR 2,500/year",
    bestFor: "Students who want Rome access but prefer a more self-contained campus setup.",
    overview:
      "Tor Vergata offers a more campus-driven medical experience than central Rome, with housing options close to the university and hospital.",
    budget: "Approx. EUR 800-1,250/month",
    rent: "EUR 400-700/month",
    accommodation:
      "Campus X residence is the best-known option near the university; nearby shared apartments are another common choice.",
    image:
      "https://th.bing.com/th/id/OIP.Vi5JlRTq4X92Evo1dPNnfQHaDv?pid=ImgDetMain&rs=1",
    officialUrl: "https://web.uniroma2.it",
    guideUrl: "https://meditaliano.com/tor-vergata",
    tourUrl: "https://www.youtube.com/results?search_query=Tor+Vergata+medicine+campus+tour",
    pros: [
      "More campus cohesion than many Italian public schools.",
      "Rome opportunities without needing to live in the busiest center.",
      "Campus X makes student housing more straightforward than usual.",
    ],
    cons: [
      "Suburban location can mean more commute planning.",
      "Rome costs are still mid-to-high for student life.",
      "Prestige perception is often below Sapienza and Milan.",
    ],
    cutoffs: {
      2023: { eu: 40.2, nonEu: 53.4 },
      2024: { eu: 62.0, nonEu: 60.6 },
      2025: { eu: 58.9, nonEu: 69.1 },
    },
    sources: COMMON_SOURCES,
  },
  {
    id: "padua",
    name: "University of Padua",
    city: "Venice",
    region: "Veneto",
    campus: "Venice",
    ranking: "#112",
    tuition: "Approx. EUR 2,900/year",
    bestFor: "Students who want historic prestige plus a highly distinctive study location.",
    overview:
      "Padua's English medical program is currently presented around its Venice campus, giving students a rare mix of old prestige and global-tourism city life.",
    budget: "Approx. EUR 850-1,350/month",
    rent: "EUR 450-800+/month",
    accommodation:
      "Many students live in Mestre or Marghera for better prices and commute in, because historic Venice housing is expensive and scarce.",
    image:
      "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?crop=entropy&fit=crop&h=400&q=80&w=600",
    officialUrl: "https://www.unipd.it/en",
    guideUrl: "https://meditaliano.com/padua",
    tourUrl: "https://www.youtube.com/results?search_query=University+of+Padua+Venice+medicine+campus+tour",
    pros: [
      "Strong academic name with long medical history.",
      "Studying in Venice is visually and culturally unique.",
      "International environment suits globally minded students.",
    ],
    cons: [
      "Housing is one of the biggest pain points in Italy.",
      "Daily logistics are trickier than in normal student cities.",
      "Tourism pressure can make local life feel crowded or costly.",
    ],
    cutoffs: {
      2023: { eu: 41.1, nonEu: 49.5 },
      2024: { eu: 64.6, nonEu: 71.6 },
      2025: { eu: 59.8, nonEu: 65.4 },
    },
    sources: COMMON_SOURCES,
  },
  {
    id: "pavia",
    name: "University of Pavia",
    city: "Pavia",
    region: "Lombardy",
    campus: "Pavia",
    ranking: "#201-250",
    tuition: "Approx. EUR 4,500/year",
    bestFor: "Students who want a classic IMAT choice with strong tradition and a residential-college culture.",
    overview:
      "Pavia remains a favorite among IMAT applicants because of its long English-program history, San Matteo links, and the city's college system.",
    budget: "Approx. EUR 600-920/month",
    rent: "EUR 300-500/month",
    accommodation:
      "The famous collegi system can bundle meals and community life; otherwise shared flats across the compact city stay relatively affordable.",
    image:
      "https://th.bing.com/th/id/OIP.gfAV60A4JnViyX5_OvNtWAHaE8?c=7&h=180&o=5&pid=1.7&r=0&w=251",
    officialUrl: "https://en.unipv.it",
    guideUrl: "https://meditaliano.com/pavia",
    tourUrl: "https://www.youtube.com/results?search_query=University+of+Pavia+Harvey+course+tour",
    pros: [
      "One of the oldest and most established English MD tracks in Italy.",
      "Collegi culture can be a real quality-of-life advantage.",
      "Affordable, walkable, and very student-centered city.",
    ],
    cons: [
      "Still a strongly competitive school, especially for non-EU students.",
      "Higher tuition than several other public options.",
      "Quiet city rhythm may feel too small for some students.",
    ],
    cutoffs: {
      2023: { eu: 39.8, nonEu: 53.3 },
      2024: { eu: 61.8, nonEu: 71.5 },
      2025: { eu: 60.5, nonEu: 73.0 },
    },
    sources: COMMON_SOURCES,
  },
  {
    id: "vanvitelli",
    name: 'University of Campania "Luigi Vanvitelli"',
    city: "Caserta / Naples",
    region: "Campania",
    campus: "Caserta / Naples",
    ranking: "#251-300",
    tuition: "Approx. EUR 2,800/year",
    bestFor: "Students who want southern affordability with a relatively large international intake.",
    overview:
      "Vanvitelli is a practical choice for students looking at Campania because it pairs decent name recognition with lower living costs and multiple hospital links.",
    budget: "Approx. EUR 550-850/month",
    rent: "EUR 200-350/month in Caserta, EUR 250-450/month in Naples",
    accommodation:
      "Students can choose quieter, cheaper housing in Caserta or live in Naples for a busier city feel and more nightlife.",
    image:
      "https://th.bing.com/th/id/OIP.9k5EenuE-LleqDbn2lbVHgHaEB?pid=ImgDetMain&rs=1",
    officialUrl: "https://www.unicampania.it",
    guideUrl: "https://meditaliano.com/campania",
    tourUrl: "https://www.youtube.com/results?search_query=Luigi+Vanvitelli+medicine+tour",
    pros: [
      "Affordable compared with northern-city options.",
      "Strong seat availability has historically helped some applicants.",
      "Access to Campania's hospital network and Naples culture.",
    ],
    cons: [
      "Split-city setup can complicate everyday logistics.",
      "International branding is weaker than Milan, Bologna, or Sapienza.",
      "Southern bureaucracy can require patience.",
    ],
    cutoffs: {
      2023: { eu: 37.0, nonEu: 47.3 },
      2024: { eu: 59.5, nonEu: 63.2 },
      2025: { eu: 56.6, nonEu: 66.2 },
    },
    sources: COMMON_SOURCES,
  },
  {
    id: "messina",
    name: "University of Messina",
    city: "Messina",
    region: "Sicily",
    campus: "Messina",
    ranking: "#401-450",
    tuition: "Approx. EUR 2,650/year",
    bestFor: "Students who want the lowest-cost path plus a more accessible entry profile.",
    overview:
      "Messina stands out for affordability, a big non-EU intake, and its Mayo Clinic partnership, which makes it uniquely international for the price.",
    budget: "Approx. EUR 450-670/month",
    rent: "EUR 200-350/month",
    accommodation:
      "Housing near the Policlinico or the center is generally affordable, and the student community helps with finding roommates quickly.",
    image:
      "https://th.bing.com/th/id/OIP.SBmW6Pvtv1E8is_WbwQgaQHaEH?c=7&h=180&o=5&pid=1.7&r=0&w=306",
    officialUrl: "https://international.unime.it",
    guideUrl: "https://meditaliano.com/messina",
    tourUrl: "https://www.youtube.com/results?search_query=University+of+Messina+medicine+tour",
    pros: [
      "Exceptionally low living costs for a European medical degree.",
      "Mayo Clinic collaboration adds a distinctive career angle.",
      "Historically more reachable cutoff profile than top northern schools.",
    ],
    cons: [
      "Remote location for students wanting easy mainland travel.",
      "Lower international ranking than the best-known IMAT names.",
      "Infrastructure and admin pace can feel less polished.",
    ],
    cutoffs: {
      2023: { eu: 35.2, nonEu: 36.9 },
      2024: { eu: 57.6, nonEu: 61.8 },
      2025: { eu: 55.3, nonEu: 58.2 },
    },
    sources: COMMON_SOURCES,
  },
  {
    id: "parma",
    name: "University of Parma",
    city: "Piacenza",
    region: "Emilia-Romagna",
    campus: "Piacenza",
    ranking: "#451-500",
    tuition: "Approx. EUR 2,925/year",
    bestFor: "Students who want a newer English program in a safe, practical northern city.",
    overview:
      "Parma's English medical course is based in Piacenza and works well for students who want a more manageable city without giving up north-Italy access.",
    budget: "Approx. EUR 600-925/month",
    rent: "EUR 300-500/month",
    accommodation:
      "Piacenza usually has affordable shared flats and student residences, and the compact city means commute time stays modest.",
    image:
      "https://citynews-ilpiacenza.stgy.ovh/~media/original-hi/60120837064121/welcome-day-medicine-and-surgery-di-piacenza-universita-di-parma-2-jpg-png-2.jpg",
    officialUrl: "https://www.unipr.it/en",
    guideUrl: "https://meditaliano.com/parma",
    tourUrl: "https://www.youtube.com/results?search_query=University+of+Parma+Piacenza+medicine+tour",
    pros: [
      "Safer, calmer city than the biggest IMAT destinations.",
      "Northern location keeps travel and internships practical.",
      "More affordable housing than Milan, Bologna, or Venice.",
    ],
    cons: [
      "English course is newer than legacy programs like Pavia or Milan.",
      "City energy is quieter if you want a classic student-metropolis vibe.",
      "Non-EU thresholds jumped sharply in 2025, so demand is rising.",
    ],
    cutoffs: {
      2023: { eu: 37.6, nonEu: 50.1 },
      2024: { eu: 60.3, nonEu: 59.1 },
      2025: { eu: 58.0, nonEu: 67.6 },
    },
    sources: COMMON_SOURCES,
  },
  {
    id: "bari",
    name: 'University of Bari "Aldo Moro"',
    city: "Bari",
    region: "Puglia",
    campus: "Bari",
    ranking: "#451-500",
    tuition: "Approx. EUR 2,400/year",
    bestFor: "Students who want a coastal southern city with lower costs and a friendlier entry profile.",
    overview:
      "Bari is a practical IMAT option with lower rents, a pleasant Adriatic setting, and a smaller-scale feel than Rome or Milan.",
    budget: "Approx. EUR 450-730/month",
    rent: "EUR 200-400/month",
    accommodation:
      "Most students rent around the Policlinico area, where the atmosphere is student-oriented and costs remain manageable.",
    image:
      "https://th.bing.com/th/id/OIP.47Tic9hbb_r_MjP7kKWgWgHaEM?c=7&h=180&o=5&pid=1.7&r=0&w=300",
    officialUrl: "https://www.uniba.it/en",
    guideUrl: "https://meditaliano.com/bari",
    tourUrl: "https://www.youtube.com/results?search_query=University+of+Bari+medicine+tour",
    pros: [
      "Affordable cost base and attractive coastal lifestyle.",
      "Historically lower cutoffs than the most elite schools.",
      "Good fit if you want a welcoming southern-city pace.",
    ],
    cons: [
      "Less international brand visibility than Rome, Milan, or Bologna.",
      "Fewer big-city academic networks and events.",
      "Administrative pace can be uneven.",
    ],
    cutoffs: {
      2023: { eu: 36.2, nonEu: 31.2 },
      2024: { eu: 59.1, nonEu: 65.8 },
      2025: { eu: 56.5, nonEu: 49.3 },
    },
    sources: COMMON_SOURCES,
  },
  {
    id: "catania",
    name: "University of Catania",
    city: "Catania",
    region: "Sicily",
    campus: "Catania",
    ranking: "#401-450",
    tuition: "Approx. EUR 2,306/year",
    bestFor: "Non-EU students who want a low-cost Sicilian base and a large recent quota.",
    overview:
      "Catania's English medicine track is still relatively new, but its affordability and large recent non-EU quota make it a serious option.",
    budget: "Approx. EUR 450-680/month",
    rent: "EUR 200-350/month",
    accommodation:
      "Shared rooms and flats in the center or near the Policlinico stay affordable, and the city is active enough that finding flatmates is usually easier.",
    image:
      "https://th.bing.com/th/id/OIP.aEexvdmymEnblog5UZrFFgHaE8?pid=ImgDetMain&rs=1",
    officialUrl: "https://www.unict.it/en",
    guideUrl: "https://meditaliano.com/catania",
    tourUrl: "https://www.youtube.com/results?search_query=University+of+Catania+medicine+tour",
    pros: [
      "Very low living costs with a lively urban setting.",
      "Large recent non-EU quota is attractive for international applicants.",
      "Sicily lifestyle, food, and climate are a strong draw.",
    ],
    cons: [
      "EU seat availability has been unstable recently.",
      "Program is newer and less battle-tested than old IMAT favorites.",
      "Infrastructure can feel rougher than in northern Italy.",
    ],
    cutoffs: {
      2023: { eu: 34.9, nonEu: null },
      2024: { eu: 58.4, nonEu: 57.2 },
      2025: { eu: null, nonEu: 61.6 },
    },
    sources: COMMON_SOURCES,
  },
  {
    id: "cagliari",
    name: "University of Cagliari",
    city: "Cagliari",
    region: "Sardinia",
    campus: "Cagliari",
    ranking: "#551-600",
    tuition: "Approx. EUR 3,800/year",
    bestFor: "Students who care about island lifestyle, beaches, and a calmer pace.",
    overview:
      "Cagliari is one of the newest IMAT choices and offers a distinctive Sardinian setting with lower rent than mainland capitals.",
    budget: "Approx. EUR 525-785/month",
    rent: "EUR 250-400/month",
    accommodation:
      "Student housing is usually affordable, with shared apartments across the city and bus links connecting the university sites.",
    image:
      "https://th.bing.com/th/id/OIP.i-EEIckcbPOVYaURhSg2sQHaDv?c=7&h=176&o=5&pid=1.7&r=0&w=300",
    officialUrl: "https://www.unica.it/unica/en/homepage.page",
    guideUrl: "https://meditaliano.com/cagliari",
    tourUrl: "https://www.youtube.com/results?search_query=University+of+Cagliari+medicine+tour",
    pros: [
      "Relaxed, scenic Mediterranean lifestyle.",
      "Affordable rent relative to many mainland options.",
      "Could suit students who want lower-noise daily life.",
    ],
    cons: [
      "Newer program with less historical track record.",
      "Island location means heavier dependence on flights or ferries.",
      "Smaller academic and hospital ecosystem than Rome or Milan.",
    ],
    cutoffs: {
      2023: { eu: null, nonEu: null },
      2024: { eu: 56.9, nonEu: 56.5 },
      2025: { eu: 54.8, nonEu: 54.2 },
    },
    sources: COMMON_SOURCES,
  },
  {
    id: "turin",
    name: "University of Turin",
    city: "Turin",
    region: "Piedmont",
    campus: "Turin / Orbassano",
    ranking: "#251-300",
    tuition: "Approx. EUR 2,800/year",
    bestFor: "Students who want a major city with more affordability and order than Milan.",
    overview:
      "Turin offers a polished northern-city feel, a respected university, and an integrated medical environment near San Luigi Hospital in Orbassano.",
    budget: "Approx. EUR 650-990/month",
    rent: "EUR 350-550/month",
    accommodation:
      "Student neighborhoods like Vanchiglia and San Salvario stay relatively affordable, with public transport reaching the medical campus.",
    image:
      "https://th.bing.com/th/id/OIP.5xNhCvqDklR_X31d_-49TgHaE8?c=7&h=193&o=5&pid=1.7&r=0&w=290",
    officialUrl: "https://en.unito.it",
    guideUrl: "https://meditaliano.com/turin",
    tourUrl: "https://www.youtube.com/results?search_query=University+of+Turin+medicine+tour",
    pros: [
      "Excellent balance of city life, affordability, and reputation.",
      "Elegant urban environment with easy access to the Alps.",
      "Less overheated housing market than Milan.",
    ],
    cons: [
      "Medical campus setup can mean some commuting to Orbassano.",
      "Colder winters than southern options.",
      "Competition still rose sharply in the 2024-2025 cycle.",
    ],
    cutoffs: {
      2023: { eu: 39.0, nonEu: 49.0 },
      2024: { eu: 62.4, nonEu: 70.6 },
      2025: { eu: 59.5, nonEu: 67.1 },
    },
    sources: COMMON_SOURCES,
  },
  {
    id: "marche",
    name: "Marche Polytechnic University",
    city: "Ancona",
    region: "Marche",
    campus: "Ancona",
    ranking: "#551-600",
    tuition: "Approx. EUR 2,315/year",
    bestFor: "Students interested in a newer medicine-and-technology angle in a low-cost coastal city.",
    overview:
      "Marche is different from the classic IMAT schools because its English track has a technology-forward identity and sits in a compact Adriatic city.",
    budget: "Approx. EUR 440-700/month",
    rent: "EUR 200-350/month",
    accommodation:
      "Shared apartments are generally affordable, and Ancona's compact layout makes day-to-day student life straightforward.",
    image:
      "https://th.bing.com/th/id/OIP.wwdknrZRjNpaEQxZJVwR1QHaEH?c=7&h=180&o=5&pid=1.7&r=0&w=310",
    officialUrl: "https://www.univpm.it/Entra/",
    guideUrl: "https://meditaliano.com/marche",
    tourUrl: "https://www.youtube.com/results?search_query=Marche+Polytechnic+University+medicine+tour",
    pros: [
      "Low-cost city with a quieter, easier student setup.",
      "Technology-oriented profile can appeal to future-facing students.",
      "One of the more budget-friendly options in the current IMAT list.",
    ],
    cons: [
      "Newer English program with a shorter history.",
      "Smaller city and smaller academic brand internationally.",
      "Lifestyle is calmer, so it may feel too quiet for some people.",
    ],
    cutoffs: {
      2023: { eu: 37.5, nonEu: 43.0 },
      2024: { eu: 60.2, nonEu: 60.3 },
      2025: { eu: 57.8, nonEu: 58.2 },
    },
    sources: COMMON_SOURCES,
  },
  {
    id: "federico-ii",
    name: 'University of Naples "Federico II"',
    city: "Naples",
    region: "Campania",
    campus: "Naples",
    ranking: "#201-250",
    tuition: "Approx. EUR 2,500/year",
    bestFor: "Students who want a historic name, big-city energy, and southern affordability.",
    overview:
      "Federico II is one of Europe's oldest public universities and gives students a serious academic legacy inside one of Italy's most vivid cities.",
    budget: "Approx. EUR 520-840/month",
    rent: "EUR 250-450/month",
    accommodation:
      "Students often share apartments in the historic center, Vomero, or near the Policlinico, where rent stays lower than in Rome or Milan.",
    image:
      "https://th.bing.com/th/id/OIP.kIRdkOsom7m8w3C0xD1yHAHaE8?c=7&h=180&o=5&pid=1.7&r=0&w=252",
    officialUrl: "https://www.unina.it/en_GB/home",
    guideUrl: "https://meditaliano.com/naples",
    tourUrl: "https://www.youtube.com/results?search_query=University+of+Naples+Federico+II+medicine+tour",
    pros: [
      "Historic institutional weight and good academic reputation.",
      "Naples gives huge culture and value for money.",
      "More affordable than most big northern-city options.",
    ],
    cons: [
      "Urban chaos and admin friction are real considerations.",
      "Non-EU competition can still be high.",
      "Daily city experience is intense if you prefer order and quiet.",
    ],
    cutoffs: {
      2023: { eu: 45.2, nonEu: 52.0 },
      2024: { eu: 64.0, nonEu: 68.1 },
      2025: { eu: 60.2, nonEu: 63.1 },
    },
    sources: COMMON_SOURCES,
  },
];

globalThis.IMAT_COLLEGE_SOURCE_NOTE = COLLEGE_SOURCE_NOTE;
globalThis.IMAT_COLLEGES = COLLEGES;
