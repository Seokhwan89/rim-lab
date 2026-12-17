// 강의 자료. 새 강의 슬라이드가 오면:
//  1) PDF를 public/lectures/<course.id>/lecture-NN-<slug>.pdf 로 저장
//     (주차제 과목은 week-WW-S-<slug>.pdf)
//  2) 해당 course의 lectures 배열에 항목 추가 (no 내림차순 정렬은 페이지가 함)
//     주차제 과목은 no를 정렬용 일련번호로 쓰고 label에 '4-2'처럼 표기한다
export type Lecture = {
  /** Sort key within a course (descending). */
  no: number;
  /** Shown instead of `no` when a course numbers sessions by week, e.g. '4-2'. */
  label?: string;
  title: string;
  date: string; // YYYY-MM-DD (uploaded/lectured)
  file: string; // public path to the PDF
  pages?: number;
  size?: string; // human-readable, e.g. '2.9 MB'
};

export type Course = {
  id: string;
  code: string; // e.g. MEE4033
  title: string;
  semester: string; // e.g. Fall 2026
  level: 'Undergraduate' | 'Graduate';
  desc: string;
  ta?: { name: string; email?: string };
  active: boolean; // currently running course
  lectures: Lecture[];
};

export const courses: Course[] = [
  {
    id: 'mee4033-fall-2026',
    code: 'MEE4033',
    title: 'Mechatronics',
    semester: 'Fall 2026',
    level: 'Undergraduate',
    desc: 'Principles and applications of electrical engineering for mechanical engineers — circuits, electronics, sensors, actuators, and feedback control that bring machines to life.',
    ta: { name: 'Hyukjun Kwon', email: 'dragonian1030@gmail.com' },
    active: true,
    lectures: [
      {
        no: 23,
        title: 'MOSFET (with Experiment)',
        date: '2026-12-17',
        file: '/lectures/mee4033-fall-2026/lecture-23-mosfet-with-experiment.pdf',
        pages: 17,
        size: '1.5 MB',
      },
      {
        no: 22,
        title: 'MOSFET',
        date: '2026-12-17',
        file: '/lectures/mee4033-fall-2026/lecture-22-mosfet.pdf',
        pages: 25,
        size: '2.7 MB',
      },
      {
        no: 21,
        title: 'Bipolar Junction Transistor (BJT)',
        date: '2026-12-17',
        file: '/lectures/mee4033-fall-2026/lecture-21-bipolar-junction-transistor-bjt.pdf',
        pages: 17,
        size: '1.6 MB',
      },
      {
        no: 20,
        title: 'Semiconductors and Diode',
        date: '2026-12-17',
        file: '/lectures/mee4033-fall-2026/lecture-20-semiconductors-and-diode.pdf',
        pages: 29,
        size: '2.9 MB',
      },
      {
        no: 19,
        title: 'Active Filter (with Experiment)',
        date: '2026-12-17',
        file: '/lectures/mee4033-fall-2026/lecture-19-active-filter-with-experiment.pdf',
        pages: 24,
        size: '2.6 MB',
      },
      {
        no: 16,
        title: 'Motor Control 5: Motor Driver and Position Control Experiment',
        date: '2026-11-29',
        file: '/lectures/mee4033-fall-2026/lecture-16-motor-control-5-motor-driver-and-position-control-experiment.pdf',
        pages: 15,
        size: '2.0 MB',
      },
      {
        no: 15,
        title: 'Motor Control 4: Simulation with MATLAB Simulink',
        date: '2026-11-29',
        file: '/lectures/mee4033-fall-2026/lecture-15-motor-control-4-simulation-with-matlab-simulink.pdf',
        pages: 16,
        size: '2.1 MB',
      },
      {
        no: 14,
        title: 'Motor Control 3: Time Constants and Model Identification',
        date: '2026-11-17',
        file: '/lectures/mee4033-fall-2026/lecture-14-motor-control-3-time-constants-and-model-identification.pdf',
        pages: 22,
        size: '2.8 MB',
      },
      {
        no: 13,
        title: 'Motor Control 2: DC Motor Modeling',
        date: '2026-11-09',
        file: '/lectures/mee4033-fall-2026/lecture-13-motor-control-2-dc-motor-modeling.pdf',
        pages: 21,
        size: '2.4 MB',
      },
      {
        no: 12,
        title: 'Motor Control 1: Sensors for Motor Control',
        date: '2026-11-09',
        file: '/lectures/mee4033-fall-2026/lecture-12-motor-control-1-sensors-for-motor-control.pdf',
        pages: 22,
        size: '2.5 MB',
      },
      {
        no: 11,
        title: 'Digital System Implementation: Interrupt Experiments',
        date: '2026-11-03',
        file: '/lectures/mee4033-fall-2026/lecture-11-digital-system-implementation-interrupt-experiments.pdf',
        pages: 15,
        size: '1.9 MB',
      },
      {
        no: 10,
        title: 'Digital System Implementation: Interrupts',
        date: '2026-10-29',
        file: '/lectures/mee4033-fall-2026/lecture-10-digital-system-implementation-interrupts.pdf',
        pages: 22,
        size: '3.4 MB',
      },
      {
        no: 9,
        title: 'Passive Filter Experiments',
        date: '2026-10-13',
        file: '/lectures/mee4033-fall-2026/lecture-09-passive-filter-experiments.pdf',
        pages: 30,
        size: '4.7 MB',
      },
      {
        no: 8,
        title: 'Frequency Response and System Concepts',
        date: '2026-10-06',
        file: '/lectures/mee4033-fall-2026/lecture-08-frequency-response-and-system-concepts.pdf',
        pages: 34,
        size: '3.9 MB',
      },
      {
        no: 7,
        title: 'Circuit Basic Experiments',
        date: '2026-10-01',
        file: '/lectures/mee4033-fall-2026/lecture-07-circuit-basic-experiments.pdf',
        pages: 23,
        size: '2.3 MB',
      },
      {
        no: 6,
        title: 'Transient Analysis',
        date: '2026-09-30',
        file: '/lectures/mee4033-fall-2026/lecture-06-transient-analysis.pdf',
        pages: 41,
        size: '5.4 MB',
      },
      {
        no: 5,
        title: 'AC Network Analysis 2',
        date: '2026-09-16',
        file: '/lectures/mee4033-fall-2026/lecture-05-ac-network-analysis-2.pdf',
        pages: 39,
        size: '4.2 MB',
      },
      {
        no: 4,
        title: 'AC Network Analysis 1',
        date: '2026-09-10',
        file: '/lectures/mee4033-fall-2026/lecture-04-ac-network-analysis-1.pdf',
        pages: 30,
        size: '4.5 MB',
      },
      {
        no: 3,
        title: 'Resistive Network Analysis',
        date: '2026-09-09',
        file: '/lectures/mee4033-fall-2026/lecture-03-resistive-network-analysis.pdf',
        pages: 36,
        size: '4.9 MB',
      },
      {
        no: 2,
        title: 'Circuit Basics 1 — Fundamentals of Electric Circuits',
        date: '2026-09-03',
        file: '/lectures/mee4033-fall-2026/lecture-02-fundamentals-of-electric-circuits.pdf',
        pages: 38,
        size: '3.3 MB',
      },
      {
        no: 1,
        title: 'Introduction of Mechatronics',
        date: '2026-09-01',
        file: '/lectures/mee4033-fall-2026/lecture-01-introduction-of-mechatronics.pdf',
        pages: 27,
        size: '3.0 MB',
      },
    ],
  },
];

export const lectureNotice =
  'Lecture materials are provided for enrolled students and personal study. Please do not redistribute or repost the files elsewhere.';
