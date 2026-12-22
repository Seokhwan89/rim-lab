export type Member = {
  name: string;
  role?: string;
  topic?: string;
  background?: string;
  email?: string;
  /** Optional portrait (path under /public), e.g. '/images/team/name.webp' */
  photo?: string;
  /** Small chip next to the name, e.g. 'Ph.D. track' for fellows heading to the integrated program */
  badge?: string;
};

export type Alum = { name: string; degree: string; date: string; position?: string; photo?: string };

export const pi: Member = {
  name: 'Seokhwan Jeong',
  role: 'Principal Investigator · Associate Professor',
  email: 'seokhwan@sogang.ac.kr',
  photo: '/images/team/seokhwan-jeong.webp',
};

/** Group photo shown at the top of the Team page */
export const groupPhoto = {
  src: '/images/lab/group-photo.webp',
  caption: 'RIM Lab members in the renovated lab space (RA313), 2025',
};

/** Lab spaces, shown on the Team page grouped by workspace (one block per room).
 *  New photo → add it to the `photos` of the room it was taken in; new room → add a block. */
export const workspaces: { id: string; label: string; room: string; building: string; note: string; photos: { src: string; caption: string }[] }[] = [
  {
    id: 'ra313',
    label: 'Workspace 1',
    room: 'RA313',
    building: 'Ricci Hall A',
    note: 'Main research space',
    photos: [
      { src: '/images/lab/lab-space-1.webp', caption: 'Main research space' },
      { src: '/images/lab/lab-equipment.webp', caption: 'Robot experiment area' },
      { src: '/images/lab/lab-space-2.webp', caption: 'Renovated interior' },
    ],
  },
  {
    id: 'te608a',
    label: 'Workspace 2',
    room: 'TE608A',
    building: 'Teilhard Hall',
    note: 'Moved in July 2026',
    photos: [
      { src: '/images/lab/workspace-te608a.webp', caption: 'Lab space' },
      { src: '/images/lab/workspace-te608a-2.webp', caption: 'Student work area' },
    ],
  },
  {
    id: 'r614',
    label: 'Workspace 3',
    room: 'R614',
    building: 'Ricci Hall',
    note: 'Opened in December 2026',
    photos: [
      { src: '/images/lab/r614-sign.webp', caption: 'Lab sign at the entrance' },
      { src: '/images/lab/workspace-r614.webp', caption: 'Office and meeting area' },
      { src: '/images/lab/r614-workbench.webp', caption: 'Electronics workbench and desks' },
      { src: '/images/lab/r614-mocap.webp', caption: 'Motion-capture (OptiTrack) experiment area' },
      { src: '/images/lab/r614-3dprint.webp', caption: '3D printing room' },
      { src: '/images/lab/r614-floor.webp', caption: 'Open experiment floor' },
    ],
  },
];


/** Equipment & facilities (from the lab's own records) */
export const equipment: { src?: string; caption: string; icon?: 'hand' | 'sensor' }[] = [
  { src: '/images/lab/equipment-agilex-dual-arm.webp', caption: 'Dual-arm manipulation platform — two AgileX NERO arms with grippers on a mobile stand' },
  { src: '/images/lab/equipment-fairino-fr5-lab.webp', caption: 'FAIRINO FR5 (2 units) — collaborative robot arm, 5 kg payload, 922 mm reach' },
  { src: '/images/lab/equipment-manipulator.webp', caption: 'Robotic manipulator' },
  { src: '/images/lab/equipment-mini-arm.webp', caption: 'Mini robot arm' },
  { src: '/images/lab/equipment-3d-printing.webp', caption: '3D printing lab (SLA, FDM)' },
  { src: '/images/lab/equipment-projet-mjp2500.webp', caption: 'ProJet MJP 2500 Plus (3D Systems) — MJP 3D printer' },
  { src: '/images/lab/equipment-laser-cutter.webp', caption: 'Laser cutter' },
  { src: '/images/lab/equipment-optitrack.webp', caption: 'Vision tracking system (OptiTrack)' },
  { src: '/images/lab/equipment-tesollo-dg5fm.webp', caption: 'Tesollo DG-5F-M — five-finger robotic hand (image: Tesollo)' },
  { src: '/images/lab/equipment-mecheye-nano.webp', caption: 'Mech-Mind Mech-Eye Nano — 3D vision system with Mech-Vision, Mech-Viz, and deep-learning toolkit (image: Mech-Mind)' },
  { src: '/images/lab/equipment-tools.webp', caption: 'Mechanical tools' },
];

export const staff: Member[] = [
  { name: 'Eunjin Yang', role: 'Administrative Staff', topic: 'Administrative Staff', email: 'yangeunjin@gmail.com', photo: '/images/team/eunjin-yang.webp' },
];

export const phd: Member[] = [
  { name: 'Edgar Lee', topic: 'Reinforcement Learning-based In-Hand Manipulation', background: 'B.S. Sogang Univ. (2021)', email: 'edgarlee21@sogang.ac.kr', photo: '/images/team/edgar-lee.webp' },
  { name: 'Joon Lee', topic: 'Robot Hand Design and Actuation', background: 'B.S. Sogang Univ. (2023)', email: 'hnj1208@naver.com', photo: '/images/team/joon-lee.webp' },
  { name: 'Seungbeom Noh', topic: 'Metal 3D Printing', background: 'M.S. DGIST · B.S. Tech Univ. of Korea', email: 'suny1357913@kitech.re.kr', photo: '/images/team/seungbeom-noh.webp' },
  { name: 'Yundong Kim', topic: 'Axial Flux Motor', background: 'B.S. Sogang Univ. (2024)', email: 'kydong05020@naver.com', photo: '/images/team/yundong-kim.webp' },
  { name: 'Ginwoo Pyo', topic: 'Robotic Hand Design', background: 'M.S./B.S. Kangwon Nat’l Univ. (2025/2023)', email: 'ryan8834@sogang.ac.kr', photo: '/images/team/ginwoo-pyo.webp' },
  { name: 'Ari Choi', topic: 'Gripper Actuation Mechanism and Control', background: 'M.S. Sogang Univ. (2026) · B.S. Pusan Nat’l Univ. (2023)', email: 'cheg1541@naver.com', photo: '/images/team/ari-choi.webp' },
  { name: 'Chanhyeok Lee', topic: 'LLM-based Robotic Lab Automation', background: 'M.S. Sogang Univ. (2026) · B.S. Hanyang Univ. (2024)', email: 'chanhyeok.lee.development@gmail.com', photo: '/images/team/chanhyeok-lee.webp' },
  { name: 'Junho Choi', topic: 'Variable Transmission Mechanism, MPC Control', background: 'B.S. Sogang Univ. (2024)', email: 'wnsgh3810@naver.com', photo: '/images/team/junho-choi.webp' },
];

export const ms: Member[] = [
  { name: 'Eunkyu Choi', topic: 'Harness Cable Assembly', background: 'B.S. Sogang Univ. (2025)', email: 'greenwarp99@gmail.com', photo: '/images/team/eunkyu-choi.webp' },
  { name: 'Joonho Seo', topic: 'Harness Cable Assembly', background: 'B.S. Kangwon Nat’l Univ. (2025)', email: 'seojh996@naver.com', photo: '/images/team/joonho-seo.webp' },
  { name: 'Doyoung Kim', topic: 'Reinforcement Learning-based In-Hand Manipulation', background: 'B.S. Sogang Univ. (2026)', email: 'wtiger57@sogang.ac.kr', photo: '/images/team/doyoung-kim.webp' },
  { name: 'Hyukjun Kwon', topic: 'Novel Robotic Motor', background: 'B.S. Sogang Univ. (2026)', email: 'dragonian1030@gmail.com', photo: '/images/team/hyukjun-kwon.webp' },
  { name: 'Changwuk Ha', topic: 'Novel Robotic Motor', background: 'B.S. DGIST (2025)', email: 'airincheon@sogang.ac.kr', photo: '/images/team/changwuk-ha.webp' },
];

export const undergrad: Member[] = [
  { name: 'Uisu Hwang', role: 'Undergraduate Fellow', badge: 'Ph.D. track', topic: 'Robot Gripper', background: 'B.S. student, Sogang Univ.', email: 'dmltn3906@sogang.ac.kr', photo: '/images/team/uisu-hwang.webp' },
  { name: 'Sungeon Kim', role: 'Undergraduate Fellow', badge: 'Ph.D. track', topic: 'Robot Hand', background: 'B.S. student, Sogang Univ.', email: 'sungeon200102@gmail.com', photo: '/images/team/sungeon-kim.webp' },
  { name: 'Gyungseo Choi', role: 'Undergraduate Fellow', badge: 'Ph.D. track', background: 'B.S. student, Sogang Univ.', email: 'gomdore1000@naver.com', photo: '/images/team/gyungseo-choi.webp' },
];

export const alumni: Alum[] = [
  { name: 'Chunghyeon Lee', degree: 'M.S.', date: '2026.08', position: 'Ph.D. student, Texas A&M University', photo: '/images/team/chunghyeon-lee.webp' },
  { name: 'Jeongyoon Han', degree: 'M.S.', date: '2025.02', position: 'LG Electronics, Production Technology Division', photo: '/images/team/jeongyoon-han.webp' },
  { name: 'Jeongwoo Ha', degree: 'M.S.', date: '2025.02', position: 'Samsung Electronics, DX Division', photo: '/images/team/jeongwoo-ha.webp' },
  { name: 'Andrew Jeong', degree: 'M.S.', date: '2024.08', position: 'Ph.D. student, KAIST', photo: '/images/team/andrew-jeong.webp' },
  { name: 'Samuel Mekonnen', degree: 'M.S.', date: '2024.08', photo: '/images/team/samuel-mekonnen.webp' },
  { name: 'Sungho Chung', degree: 'M.S.', date: '2024.02', position: 'LG Electronics, H&A Division', photo: '/images/team/sungho-chung.webp' },
  { name: 'Seungmin Lee', degree: 'M.S.', date: '2024.02', position: 'LG Electronics, H&A Division', photo: '/images/team/seungmin-lee.webp' },
  { name: 'Jaehyun Lee', degree: 'M.S.', date: '2024.02', photo: '/images/team/jaehyun-lee.webp' },
  { name: 'Hangyeol Song', degree: 'M.S.', date: '2023.08', position: 'Ph.D. student, Georgia Tech (Fulbright Scholar)', photo: '/images/team/hangyeol-song.webp' },
  { name: 'Seung Kyo Jeong', degree: 'M.S.', date: '2023.08', position: 'LG Electronics, Production Technology', photo: '/images/team/seungkyo-jeong.webp' },
];
