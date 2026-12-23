// Site-wide update log shown as "Latest Updates" on the home hero (top 5).
// Add one line here whenever any content goes up — a news item, paper, patent,
// YouTube video, lecture, team change, etc. Newest first by when it happened: date = the event/announcement date (for archive posts of past events, the event date, not the posting date).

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
  { date: '2026.12.23', kind: 'Patent', title: 'Patent application filed: automated assembly apparatus for two-row harness cables (KR 10-2026-0271318, regular filing)', href: '/publications' },
  { date: '2026.12.23', kind: 'Publication', title: 'TBME review paper on robots for hospital sterile processing is now on IEEE Xplore (Early Access)', href: '/news#2026-12-review-paper-on-robots-for-hospital-sterile-processing-accepted-to-ieee-' },
  { date: '2026.12.22', kind: 'News', title: 'New lab space opens in R614', href: '/news#2026-12-new-lab-space-opens-in-r614' },
  { date: '2026.12.20', kind: 'News', title: 'New robot arms on the Team page: AgileX NERO dual-arm platform and FAIRINO FR5', href: '/team' },
  { date: '2026.12.16', kind: 'News', title: 'Fall 2027 openings: 2 positions for the Ph.D. and integrated M.S./Ph.D. programs', href: '/opening#graduate' },
  { date: '2026.12.15', kind: 'Publication', title: 'Paper accepted to IEEE TBME: a review of robots for hospital sterile processing (with Univ. of Louisville)', href: '/news#2026-12-review-paper-on-robots-for-hospital-sterile-processing-accepted-to-ieee-' },
  { date: '2026.12.15', kind: 'News', title: 'New dual-arm robot platform set up in the lab', href: '/news#2026-12-new-dual-arm-robot-platform-set-up-in-the-lab' },
  { date: '2026.12.10', kind: 'Service', title: 'Prof. Jeong elected to the ICROS Council for 2027–2028', href: '/advisor' },
  { date: '2026.12.08', kind: 'Team', title: 'Joonho Seo and Eunkyu Choi successfully defended their M.S. theses', href: '/news#2026-12-joonho-seo-and-eunkyu-choi-successfully-defend-their-m-s-theses' },
  { date: '2026.12.08', kind: 'News', title: 'Prof. Jeong interviewed by Edaily on the hardware limits of humanoid robots', href: '/news#2026-12-prof-jeong-interviewed-by-edaily-on-the-hardware-limits-of-humanoid-robo' },
  { date: '2026.12.04', kind: 'News', title: 'Kickoff of the POSCO DX industry–academia project on humanoid VLA (Sogang AX Graduate School)', href: '/news#2026-12-kickoff-of-the-posco-dx-industry-academia-project-on-humanoid-vla' },
  { date: '2026.12.01', kind: 'Team', title: "Dr. Edgar Lee passed his Ph.D. defense — RIM Lab's first Ph.D.", href: '/news#2026-12-dr-edgar-lee-passes-his-ph-d-defense-rim-lab-s-first-ph-d' },
  { date: '2026.11.30', kind: 'Video', title: 'New video: DD-NETS — direct-drive actuation with nonlinear elastic tension sensing for robotic hands', href: '/research/robotic-hands' },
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
  { date: '2026.03.09', kind: 'News', title: 'Prof. Jeong gave a tutorial talk on DOB and learning at IEEE AMC 2026, Daegu', href: '/news#2026-03-tutorial-talk-at-ieee-amc-2026-daegu' },
  { date: '2026.02.11', kind: 'News', title: 'Prof. Jeong gave an invited seminar at Yonsei University', href: '/news#2026-02-invited-seminar-at-yonsei-university' },
  { date: '2025.11.04', kind: 'News', title: 'ICCAS 2025', href: '/news#2025-11-iccas-2025' },
  { date: '2025.10.19', kind: 'News', title: 'IROS 2025, Hangzhou, China', href: '/news#2025-10-iros-2025-hangzhou-china' },
  { date: '2025.10.01', kind: 'News', title: 'Humanoids 2025, Seoul', href: '/news#2025-10-humanoids-2025-seoul' },
  { date: '2025.03.12', kind: 'News', title: 'Automation World 2025', href: '/news#2025-03-automation-world-2025' },
  { date: '2024.11.13', kind: 'News', title: 'Korea Defense Robotics conference 2024', href: '/news#2024-11-korea-defense-robotics-conference-2024' },
  { date: '2024.11.06', kind: 'News', title: 'KSME Annual Meeting 2024, Jeju', href: '/news#2024-11-ksme-annual-meeting-2024-jeju' },
  { date: '2024.10.23', kind: 'News', title: 'RoboWorld 2024', href: '/news#2024-10-roboworld-2024' },
  { date: '2024.04.24', kind: 'News', title: 'KSME Dynamics and Control Division Spring Conference 2024', href: '/news#2024-04-ksme-dynamics-and-control-division-spring-conference-2024' },
  { date: '2024.01.09', kind: 'News', title: 'CES 2024, Las Vegas, USA', href: '/news#2024-01-ces-2024-las-vegas-usa' },
  { date: '2023.10.24', kind: 'News', title: 'Prof. Jeong gave an invited seminar at Handong Global University', href: '/news#2023-10-invited-seminar-at-handong-global-university' },
  { date: '2023.10.17', kind: 'News', title: 'ICCAS 2023', href: '/news#2023-10-iccas-2023' },
  { date: '2023.05.29', kind: 'News', title: 'ICRA 2023, London, UK', href: '/news#2023-05-icra-2023-london-uk' },
  { date: '2022.12.08', kind: 'News', title: 'Prof. Jeong gave an invited seminar at UNIST', href: '/news#2022-12-invited-seminar-at-unist' },
  { date: '2022.11.27', kind: 'News', title: 'ICCAS 2022', href: '/news#2022-11-iccas-2022' },
  { date: '2022.08.21', kind: 'News', title: 'BioRob 2022, Seoul', href: '/news#2022-08-biorob-2022-seoul' },
  { date: '2022.06.22', kind: 'News', title: 'ICROS 2022', href: '/news#2022-06-icros-2022' },
  { date: '2022.05.11', kind: 'News', title: 'KROC 2022', href: '/news#2022-05-kroc-2022' },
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
