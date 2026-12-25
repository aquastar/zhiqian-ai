// Authored month by month, in any order within a month. `kind` drives the
// colour and follows the source legend: NSF grant, NIH grant, other grant,
// paper, review/report. Only months that actually hold something belong here —
// the board generates the empty ones it needs via monthWindow().
export const deadlines = [
  { month: 'Sep 2026', y: 2026, m: 8, items: [
    { d: 15, name: 'Sony Research Award (FRA)', kind: 'other' },
    { d: 18, name: 'ICLR 2027 abstract registration (mandatory)', kind: 'paper' },
    { d: 21, name: 'eBay 2027 eRUPT Academic Research Grants', kind: 'other' },
    { d: 25, name: 'ICLR 2027 full paper', kind: 'paper' },
    { d: 25, name: 'Grammy Museum Scientific Research LOI', kind: 'other' },
    { d: 28, name: 'NIH R16 SuRE', kind: 'nih' },
  ]},
  { month: 'Oct 2026', y: 2026, m: 9, items: [
    { d: 9, name: 'Air Force YIP FY2027 white paper', kind: 'other', href: 'https://afosr.gov1.qualtrics.com/jfe/form/SV_eKuTqm9qezoDYep' },
    { d: 12, name: 'NAACL 2027 (main)', kind: 'paper', star: true },
    { d: 13, name: 'ARPA-H EHI Proposers\' Day', kind: 'other', href: 'https://sam.gov/workspace/contract/opp/97049f3d1bb44fa292b998d15ce99c6a/view' },
    { d: 14, name: 'NSF CIRC report drafted (self-set; due Oct 29)', kind: 'review' },
    { d: 15, name: 'WSDM 2027 demo', kind: 'paper' },
    { d: 16, name: 'NIH R21 new (standing date)', kind: 'nih' },
    { d: 18, name: 'WebConf abstract (research + industry)', kind: 'paper', star: true },
    { d: 25, name: 'WebConf full paper', kind: 'paper' },
    { d: 26, name: 'NIH R15 AREA new (Oct 25 shift)', kind: 'nih' },
    { d: 29, name: 'NSF CIRC final + outcomes report', kind: 'review' },
    { d: 30, name: 'RIT Global Seed', kind: 'other', star: true },
    { d: 30, name: 'ARPA-H EHI Solution Summary (required, 2:00 PM ET)', kind: 'other', href: 'https://sam.gov/workspace/contract/opp/97049f3d1bb44fa292b998d15ce99c6a/view' },
    { d: 30, name: 'Arena Academic Partnerships Program (Fall 2026)', kind: 'other', href: 'https://docs.google.com/forms/d/e/1FAIpQLSdKwhGge-qb8MFvpwk93GBgU0XKkqbGpb6Q3-l9oilRcD7JXg/viewform' },
  ]},
  { month: 'Nov 2026', y: 2026, m: 10, items: [
    { d: 7, name: 'CVPR 2027 abstract', kind: 'paper', est: true },
    { d: 13, name: 'CVPR 2027 main paper', kind: 'paper', est: true },
    { d: 20, name: 'NIH U24 Music Networks Pilot: AD/ADRD (MDRN, 5 PM PT)', kind: 'nih', href: 'https://mdrn.ucsf.edu/funding-opportunities' },
    { d: 23, name: 'AWARE-AI Winter Symposium: send tutorial title', kind: 'talk' },
  ]},
  { month: 'Dec 2026', y: 2026, m: 11, items: [
    { d: 2, name: 'Present our BIBM paper (10 AM, Dallas time)', kind: 'talk', star: true },
    { d: 2, name: 'Keynote (2 PM, Dallas time)', kind: 'talk', star: true, href: 'https://aquastar.github.io/music-to-brain/bibm26-keynote/' },
    { d: 1, name: 'Simons Empire AI (noon ET)', kind: 'other', star: true },
    { d: 2, name: 'NSF Expeditions preliminary proposal', kind: 'nsf' },
    { d: 9, name: 'RIT Grant Writers\' Boot Camp: registration and seed funding proposal', kind: 'other', star: true, href: 'https://www.rit.edu/srs/internal-funding-opportunities' },
  ]},
  { month: 'Jan 2027', y: 2027, m: 0, items: [
    { d: 10, name: 'CHAI Faculty Seed (FaSe) Grant proposal (5 PM, email to chai@rit.edu)', kind: 'other', star: true },
    { d: 12, name: 'AWARE-AI Winter Symposium: tutorial for graduate students (2 to 3 PM, GVP-1200)', kind: 'talk', href: 'https://www.rit.edu/nrtai/' },
    { d: 4, name: 'IJCAI 2027 main track abstract', kind: 'paper', href: 'https://2027.ijcai.org/ijcai-2027-call-for-papers-main-track/', star: true },
    { d: 11, name: 'IJCAI 2027 main track full paper', kind: 'paper', href: 'https://2027.ijcai.org/ijcai-2027-call-for-papers-main-track/', star: true },
    { d: 11, name: 'IJCAI 2027 special track AI, the Arts and Creativity (full paper, no abstract round)', kind: 'paper', href: 'https://2027.ijcai.org/ijcai-2027-call-for-papers-ai-arts-and-creativity/' },
    { d: 11, name: 'IJCAI 2027 special track AI and Health (full paper, no abstract round)', kind: 'paper', href: 'https://2027.ijcai.org/ijcai-2027-call-for-papers-ai-and-health/' },
    { d: 11, name: 'IJCAI 2027 special track AI4Science (full paper, no abstract round)', kind: 'paper', href: 'https://2027.ijcai.org/ijcai-2027-call-for-papers-ai4science/' },
    { d: 11, name: 'IJCAI 2027 special track AI for Social Good (full paper, no abstract round)', kind: 'paper', href: 'https://2027.ijcai.org/ijcai-2027-call-for-papers-ai-for-social-good/' },
    { d: 4, name: 'ACL 2027 ARR submission, long and short papers (other ACL calls not posted yet)', kind: 'paper', href: 'https://2027.aclweb.org/calls/main/', star: true },
    { d: 14, name: 'ICML 2027 abstract (main and position paper track)', kind: 'paper', href: 'https://icml.cc/Conferences/2027/Dates', star: true },
    { d: 22, name: 'ICML 2027 full paper (main and position paper track)', kind: 'paper', href: 'https://icml.cc/Conferences/2027/Dates', star: true },
    { d: 4, name: 'WebConf 2027 notification (research, short papers, demos)', kind: 'paper', href: 'https://www2027.thewebconf.org/' },
    { d: 31, name: 'WebConf 2027 camera ready (research, industry, demos)', kind: 'paper', href: 'https://www2027.thewebconf.org/' },
    { d: 14, name: 'SIGIR 2027 full paper abstract', kind: 'paper', href: 'https://sigir2027.org/pages/submit-tracks.html' },
    { d: 14, name: 'SIGIR 2027 industry track registration', kind: 'paper', href: 'https://sigir2027.org/pages/submit-tracks.html' },
    { d: 15, name: 'SIGIR 2027 workshop proposals', kind: 'paper', href: 'https://sigir2027.org/pages/submit-tracks.html' },
    { d: 21, name: 'SIGIR 2027 full paper', kind: 'paper', href: 'https://sigir2027.org/pages/submit-tracks.html' },
    { d: 21, name: 'SIGIR 2027 industry track papers and proposals', kind: 'paper', href: 'https://sigir2027.org/pages/submit-tracks.html' },
    { d: 28, name: 'SIGIR 2027 perspectives paper abstract', kind: 'paper', href: 'https://sigir2027.org/pages/submit-tracks.html' },
    { d: 29, name: 'COLT 2027 submission', kind: 'paper', href: 'https://learningtheory.org/colt2027/' },
    { d: 30, name: 'SIGIR 2027 short paper abstract', kind: 'paper', href: 'https://sigir2027.org/pages/submit-tracks.html', star: true },
    { d: 20, name: 'NSF CICI', kind: 'nsf' },
    { d: 31, name: 'NSF CISE Core eligible again', kind: 'nsf', star: true },
    { d: 15, name: 'NIH Temporal Knowledge Graph Challenge submission', kind: 'nih', href: 'https://work.crowdplat.com/challenge/nih-temporal-knowledge-graph-challenge' },
    { d: 19, name: 'CNS 2027 late-breaking poster abstract (midnight AoE, members only, $100, regular deadline closed Nov 3)', kind: 'paper', href: 'https://www.cogneurosociety.org/submit-a-poster/' },
    { d: 27, name: 'SfN Neuroscience 2027 session proposals: symposium, minisymposium, workshops (5 PM EST)', kind: 'paper', href: 'https://www.sfn.org/meetings/neuroscience-2027/general-information/dates-and-deadlines' },
  ]},
  { month: 'Feb 2027', y: 2027, m: 1, items: [
    { d: 7, name: 'KDD 2027 Cycle 2 research track abstract', kind: 'paper', est: true, href: 'https://kdd2027.kdd.org/research-track-call-for-papers/', star: true },
    { d: 14, name: 'KDD 2027 Cycle 2 research track full paper', kind: 'paper', est: true, href: 'https://kdd2027.kdd.org/research-track-call-for-papers/', star: true },
    { d: 4, name: 'SIGIR 2027 short paper', kind: 'paper', href: 'https://sigir2027.org/pages/submit-tracks.html', star: true },
    { d: 4, name: 'SIGIR 2027 perspectives paper', kind: 'paper', href: 'https://sigir2027.org/pages/submit-tracks.html' },
    { d: 4, name: 'SIGIR 2027 resource, reproducibility and demo abstracts', kind: 'paper', href: 'https://sigir2027.org/pages/submit-tracks.html' },
    { d: 11, name: 'SIGIR 2027 resource, reproducibility and demo papers', kind: 'paper', href: 'https://sigir2027.org/pages/submit-tracks.html' },
    { d: 25, name: 'SIGIR 2027 tutorial proposals (proposed date) and doctoral colloquium', kind: 'paper', href: 'https://sigir2027.org/pages/submit-tracks.html' },
    { d: 7, name: 'KDD 2027 Cycle 2 abstract: Applied Data Science, Datasets and Benchmarks, AI for Sciences tracks', kind: 'paper', est: true, href: 'https://kdd2027.kdd.org/' },
    { d: 14, name: 'KDD 2027 Cycle 2 full paper: Applied Data Science, Datasets and Benchmarks, AI for Sciences tracks', kind: 'paper', est: true, href: 'https://kdd2027.kdd.org/' },
    { d: 12, name: 'ISMIR 2027 New-to-ISMIR mentoring: mentee application form (23:59 AoE)', kind: 'paper', star: true, href: 'https://ismir2027.ismir.net/new-to-ismir.html' },
    { d: 3, name: 'NIH R35 MIRA for ESIs', kind: 'nih', star: true },
    { d: 8, name: 'NSF GCR', kind: 'nsf', star: true },
    { d: 15, name: 'NeuroArts Fleming (mid Feb)', kind: 'other', est: true },
    { d: 16, name: 'NIH R21 new (standing date)', kind: 'nih', star: true },
    { d: 12, name: 'MICCAI 2027 abstract registration (dates not announced, Auckland Sep 26 to Oct 1)', kind: 'paper', est: true, href: 'https://miccai.org/2026/02/18/announcing-miccai-2027-and-miccai-2028-locations/', star: true },
    { d: 26, name: 'MICCAI 2027 submission', kind: 'paper', est: true, href: 'https://miccai.org/2026/02/18/announcing-miccai-2027-and-miccai-2028-locations/', star: true },
    { d: 25, name: 'NIH R15 AREA new (standing date)', kind: 'nih', star: true },
    { d: 27, name: 'NEMISIG 2027, Northeast music information workshop (date and host not announced, usually Jan to Mar)', kind: 'paper', est: true, href: 'https://groups.google.com/g/nemisig' },
  ]},
  { month: 'Mar 2027', y: 2027, m: 2, items: [
    { d: 15, name: 'ACL 2027 commitment (follows the Jan 4 ARR cycle)', kind: 'paper', est: true, href: 'https://2027.aclweb.org/' },
    { d: 31, name: 'CVPR 2027 demo (historically spring)', kind: 'paper', est: true },
    { d: 19, name: 'ACM-BCB 2027 abstract preregistration (11:59 PM AoE, required for a full paper)', kind: 'paper', href: 'https://acm-bcb.org/research.php' },
    { d: 26, name: 'ACM-BCB 2027 full paper, research and industry tracks (11:59 PM AoE, Boston Aug 10 to 13)', kind: 'paper', href: 'https://acm-bcb.org/research.php' },
    { d: 9, name: 'ISMIR 2027 abstract (tentative)', kind: 'paper', href: 'https://ismir2027.ismir.net/', star: true },
    { d: 16, name: 'ISMIR 2027 full paper (tentative)', kind: 'paper', href: 'https://ismir2027.ismir.net/', star: true },
    { d: 20, name: 'CNS 2027 Annual Meeting, Cognitive Neuroscience Society, Boston (Mar 20 to 23)', kind: 'paper', href: 'https://www.cogneurosociety.org/annual-meeting' },
  ]},
  { month: 'May 2027', y: 2027, m: 4, items: [
    { d: 25, name: 'SfN Neuroscience 2027 abstract (5 PM EDT, opens May 11, Chicago Oct 23 to 27)', kind: 'paper', href: 'https://www.sfn.org/meetings/neuroscience-2027/general-information/dates-and-deadlines' },
  ]},
  { month: 'Jun 2027', y: 2027, m: 5, items: [
    { d: 2, name: 'ISMIR 2027 notification (tentative)', kind: 'paper', href: 'https://ismir2027.ismir.net/' },
  ]},
  { month: 'Jul 2027', y: 2027, m: 6, items: [
    { d: 19, name: 'SIGIR 2027 conference, San Jose (Jul 19 to 24)', kind: 'paper', href: 'https://sigir2027.org/' },
  ]},
  { month: 'Aug 2027', y: 2027, m: 7, items: [
    { d: 12, name: 'SfN Neuroscience 2027 late-breaking abstract (opens Aug 5)', kind: 'paper', href: 'https://www.sfn.org/meetings/neuroscience-2027/general-information/dates-and-deadlines' },
  ]},
  { month: 'Sep 2027', y: 2027, m: 8, items: [
    { d: 6, name: 'ISMIR 2027 conference, London, Queen Mary (Sep 6 to 10)', kind: 'paper', href: 'https://ismir2027.ismir.net/' },
  ]},
  { month: 'Oct 2027', y: 2027, m: 9, items: [
    { d: 23, name: 'SfN Neuroscience 2027, Society for Neuroscience Annual Meeting, Chicago, McCormick Place (Oct 23 to 27)', kind: 'paper', href: 'https://www.sfn.org/meetings/neuroscience-2027' },
    { d: 29, name: 'SANE 2027, Speech and Audio in the Northeast (date not announced, usually late Oct or early Nov, alternates Boston and New York)', kind: 'paper', est: true, href: 'https://groups.google.com/g/nemisig' },
  ]},
];

// Rolling calls have no date of their own. The board pins them to the last day
// it shows, so they sit in the calendar like everything else.
// Events that run over several days but are not travel. Each shows as one
// block in the list and marks every one of its days on the calendar.
export const blocks = [
  { name: 'RIT Grant Writers\' Boot Camp', start: '2027-01-07', end: '2027-01-08', kind: 'other', star: true,
    href: 'https://www.rit.edu/srs/internal-funding-opportunities',
    note: 'Jan 7, 8:30 AM to 4:30 PM. Jan 8, 8:30 AM to 1:30 PM' },
];

export const anytime = [
  { name: 'NSF TTP-E', kind: 'nsf', star: true },
  { name: 'NSF CMMI / IIDS (NSF 26-515)', kind: 'nsf' },
  { name: 'NSF CMMI / EME', kind: 'nsf' },
  { name: 'NSF BIO Core', kind: 'nsf' },
];

// Trips the user has committed to. They share one color, painted across every
// day a trip covers on the board, and get a line in the strip above the grids.
export const trips = [
  { name: 'BIBM 2026', place: 'Dallas', start: '2026-12-01', end: '2026-12-04', href: 'https://ieeebibm.org/BIBM2026/' },
  { name: 'NeurIPS 2026', place: 'Atlanta', start: '2026-12-09', end: '2026-12-11', href: 'https://neurips.cc/Conferences/2026' },
  { name: 'IEEE BigData 2026', place: 'Phoenix', start: '2026-12-14', end: '2026-12-17', href: 'https://bigdataieee.org/BigData2026/' },
];

// Sort on the way out, so an item dropped anywhere in a month still lands in
// date order in both the page and the .ics.
deadlines.forEach((mo) => mo.items.sort((a, b) => a.d - b.d));

const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// The board is a window that rolls with the calendar, so its months are
// generated rather than authored: a quiet month still needs a grid, and a
// month that has rolled out of range should not have to be deleted by hand.
export const monthWindow = (y, m, count) => {
  const authored = new Map(deadlines.map((mo) => [mo.y * 12 + mo.m, mo]));
  return Array.from({ length: count }, (_, i) => {
    const idx = y * 12 + m + i;
    const yy = Math.floor(idx / 12);
    const mm = idx % 12;
    return authored.get(idx) ?? { month: `${MONTH_NAMES[mm]} ${yy}`, y: yy, m: mm, items: [] };
  });
};

export const kindLabels = {
  nsf: 'NSF grant',
  nih: 'NIH grant',
  other: 'Other grant',
  paper: 'Paper',
  review: 'Review / report',
  // talk means giving a talk. Attending an event, if one is added later, gets its own kind and icon.
  talk: 'Giving a talk',
};

