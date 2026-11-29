// Site-wide update log shown as "Latest Updates" on the home hero (top 5).
// Add one line here whenever any content goes up — a news item, paper, patent,
// YouTube video, lecture, team change, etc. Newest first; date = day it went live.

// Lecture slides are NOT logged here (professor's decision 2026-10-13) — they live only on /lectures.
export type UpdateKind = 'News' | 'Publication' | 'Patent' | 'Video' | 'Team' | 'Award' | 'Service';

export type UpdateItem = {
  date: string; // YYYY.MM.DD
  kind: UpdateKind;
  title: string;
  /** Site path (or external URL) the entry links to */
  href: string;
};

export const updates: UpdateItem[] = [
  { date: '2026.11.29', kind: 'News', title: 'Archive: 18 past conference, exhibition and seminar posts with photos added (2022 to 2026)', href: '/news' },
  { date: '2026.11.29', kind: 'News', title: 'Archive: invited seminar at Handong Global University (Oct 2023)', href: '/news#2023-10-invited-seminar-at-handong-global-university' },
  { date: '2026.11.29', kind: 'News', title: 'Archive: invited seminar at UNIST (Dec 2022)', href: '/news#2022-12-invited-seminar-at-unist' },
  { date: '2026.11.26', kind: 'News', title: 'Prof. Jeong gave an invited lecture at LG Electronics PRI', href: '/news#2026-11-invited-lecture-at-lg-electronics-production-engineering-research-instit' },
  { date: '2026.11.23', kind: 'News', title: 'Prof. Jeong gave an invited talk at Smart&Soft 2026, Jeju', href: '/news#2026-11-invited-talk-at-smart-soft-2026-jeju' },
  { date: '2026.11.20', kind: 'News', title: 'Photos from the KSME Annual Meeting 2026 in Jeju — eight talks from the lab', href: '/news#2026-11-ksme-annual-meeting-2026-jeju' },
  { date: '2026.11.13', kind: 'Video', title: 'New videos: DDD gripper nut-and-bolt assembly and blind bolt screwing', href: '/research/robotic-hands' },
  { date: '2026.11.12', kind: 'Patent', title: 'COAST steerable guidewire patent allowed in Europe (EPO intention to grant, EP 21793176.5)', href: '/publications' },
  { date: '2026.11.04', kind: 'Patent', title: 'US patent allowed: actively variable stiffness and transmission mechanism for robots (US 19/265,263)', href: '/publications' },
  { date: '2026.10.26', kind: 'Patent', title: 'Patent application filed: automated assembly system for two-row flexible ribbon harness cables (KR 10-2026-0195251)', href: '/publications' },
  { date: '2026.10.25', kind: 'Patent', title: 'Korean patent granted for the lower-limb force assistance device (KR 10-2980945, with NRC and Sejong Univ.)', href: '/publications' },
  { date: '2026.10.16', kind: 'Video', title: 'New videos: RIM Hand Test 1 & 2', href: '/research/robotic-hands' },
  { date: '2026.10.13', kind: 'Award', title: 'Prof. Jeong named a finalist for the IROS 2026 Outstanding Associate Editor Award', href: '/news#2026-10-prof-jeong-named-a-finalist-for-the-iros-2026-outstanding-associate-edit' },
  { date: '2026.10.12', kind: 'News', title: 'Prof. Jeong to give an invited talk at KSRM 2026, Seoul (Oct 23)', href: '/news#2026-10-invited-talk-at-ksrm-2026-seoul' },
  { date: '2026.10.12', kind: 'News', title: 'KSME Annual Meeting 2026: two talks by Prof. Jeong and six lab oral presentations (Nov 11–14, Jeju)', href: '/news#2026-11-ksme-annual-meeting-2026-jeju' },
  { date: '2026.10.08', kind: 'Patent', title: 'Canadian patent granted for steerable robotic endoscopic tools (CA 3,132,642); 2026 US grants added for the endoscopic-tool and voice-activated families', href: '/publications' },
  { date: '2026.10.07', kind: 'Patent', title: 'COAST steerable guidewire patent issued in the US — US 12,752,086 B2 (Oct 6, 2026)', href: '/publications' },
  { date: '2026.10.04', kind: 'News', title: 'Prof. Jeong to give an invited talk at Smart&Soft 2026, Jeju (Nov 23)', href: '/news#2026-11-invited-talk-at-smart-soft-2026-jeju' },
  { date: '2026.10.03', kind: 'Publication', title: 'Preprint: Antagonistic Tendon-Driven Dexterous Robotic Hand with Bidirectional Operation', href: '/publications' },
  { date: '2026.09.25', kind: 'Video', title: 'New video: Zero-shot sim-to-real grasping with the direct-drive gripper', href: '/research/ai-based-multifinger-grasping' },
  { date: '2026.09.25', kind: 'Publication', title: 'Preprint: Simple Torque-Observation Alignment for Zero-Shot Sim-to-Real Grasping', href: '/publications' },
  { date: '2026.09.25', kind: 'Award', title: 'Ginwoo Pyo selected for NRF Ph.D. Research Fellowship', href: '/news#2026-09-ginwoo-pyo-selected-for-nrf-ph-d-research-fellowship' },
  { date: '2026.09.25', kind: 'Patent', title: 'COAST steerable guidewire: US issue notification received (US 12,752,086)', href: '/publications' },
  { date: '2026.09.25', kind: 'Service', title: 'Prof. Jeong named Associate Editor for IEEE ICRA 2027', href: '/advisor' },
  { date: '2026.09.25', kind: 'Video', title: 'All lab YouTube videos now on their research project pages', href: '/research' },
  { date: '2026.09.23', kind: 'Publication', title: 'Harness assembly paper published in IEEE T-ASE', href: '/news#2026-09-harness-assembly-paper-published-in-ieee-t-ase' },
  { date: '2026.09.18', kind: 'Patent', title: 'US continuation filed for the COAST guidewire patent family', href: '/publications' },
  { date: '2026.09.13', kind: 'Patent', title: 'COAST steerable guidewire patent granted in Australia', href: '/publications' },
  { date: '2026.09.09', kind: 'Team', title: 'Gyungseo Choi joins as an undergraduate fellow', href: '/team' },
];

export const updateColors: Record<UpdateKind, string> = {
  News: 'text-cyan-300 border-cyan-300/40 bg-cyan-300/10',
  Publication: 'text-violet-300 border-violet-300/40 bg-violet-300/10',
  Patent: 'text-emerald-300 border-emerald-300/40 bg-emerald-300/10',
  Video: 'text-rose-300 border-rose-300/40 bg-rose-300/10',
  Team: 'text-slate-300 border-slate-300/40 bg-slate-300/10',
  Award: 'text-amber-300 border-amber-300/40 bg-amber-300/10',
  Service: 'text-teal-300 border-teal-300/40 bg-teal-300/10',
};
