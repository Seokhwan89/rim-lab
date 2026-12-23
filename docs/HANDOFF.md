# 작업 인수인계 (세션 간 컨텍스트)

> 새 세션은 CLAUDE.md의 작업 규칙을 따르고, 이 문서로 진행 상황을 파악한다.
> 완료된 항목을 처리하면 이 문서를 갱신하고 함께 커밋한다.

_최종 갱신: 2026-09-23 (T-ASE 게재 반영 · MEE1006 강의 개설 세션)_

## 완료된 것

- 메일 점검 (2026-12-23, 교수 "업데이트 및 CV 반영할 것 찾기", 12/12 이후): ①**2열 하네스 정규출원** KR 10-2026-0271318
  (2026-12-23, 10/12 가출원 10-2026-0195251의 국내우선권주장, 명칭 '2열 하네스 케이블 자동 조립장치', 정석환·서준호·최은규) →
  patents.ts 기존 패밀리의 제목·번호·note 갱신(새 항목 아님), Latest Updates Patent 1줄. ②CV: task-017이 미수행(공개 PDF 12/20본)이라
  브릿지 **task-018**로 통합(TBME Early Access 표기 + 하네스 특허 줄 교체 + 머리글 12/23). ③그 밖에 새 논문 채택·수상·위촉·강연 없음.
  채널 공개 영상 33편 그대로. 메일 스캔은 서브에이전트에 위임(좁은 검색 14회) 후 특허 건만 직접 재확인 — 본 세션 컨텍스트 절약용.

- 방문 통계 점검 + 수동 스냅샷 (2026-12-22, 교수 "홈페이지 통계 봐봐"): `scripts/snapshot-analytics.py --days 40`을 이 세션에서 실행해
  11/21~12/21 31일분을 visitors.json·visitors.md에 보존(누적 일별 방문자 합 1,659). **자동 Routine 'RIM Lab 방문통계 스냅샷'이
  11/16·12/1·12/16에 실행은 됐지만(상태 SUCCEEDED) main에 커밋이 하나도 안 들어와, 11/5~11/20 16일분은 무료 플랜 31일 한도를 넘어
  영구 유실.** 원격에 그 세션들의 브랜치도 없음 — 원인(토큰 미설정·push 거부 등)은 해당 세션 보고를 교수가 열어 봐야 확인 가능.
  다음 자동 실행은 2027-01-01. 그 전에 원인을 못 고치면 12/22 이후 수치는 1/22경부터 사라지니, 대화형 세션에서 위 명령을 수동 실행할 것.
  참고: 'RIM Lab weekly news update' Routine도 12/21 실행이 9초 만에 끝남 — 정상 수행 여부 의심, 교수에게 알림.

- Team의 연구 공간 사진을 방별로 묶음 (2026-12-22, 교수 지적 — workspace가 섞여 보임): `labGallery`(한 줄 그리드) →
  `workspaces`(content/team.ts, 방마다 label·room·building·note·photos). Team 페이지 'Lab & Facilities'가 Workspace 1 RA313 ·
  2 TE608A · 3 R614 블록으로 나뉘고, 블록마다 머리줄(번호·호실·건물·설명·사진 수)과 사진 그리드. 사진 설명에서 'Workspace N (호실) —'
  접두어는 뺌. **새 사진은 해당 방의 photos에, 새 방은 블록을 추가.** 1280px·390px 캡처로 확인.

- R614 새 연구실 오픈 반영 (2026-12-22, 교수 지시 "장소 있는 곳 업데이트, 뉴스도, 새 연구실 오픈" + 사진 7장): 뉴스를
  'New lab space opens in R614'로 교체(간판·문패·실험 공간·작업대·모션캡처·3D 프린팅실·사무 공간·탕비 8장, `r614-*.webp`),
  Team 갤러리 R614 6장으로 교체, Team 히어로 'Lab: R614 · RA313', 푸터 주소 'R614 (Ricci Hall) · RA313 (Ricci Hall A), …',
  Latest Updates는 R614(12/22)와 로봇팔(12/20) 두 줄로 분리. 12/20의 야간 사진 3장(workspace-r614-2~4)은 삭제.
  문패: 614 = 로봇공학 및 지능형 메커니즘 연구실, 614A = 정석환 교수연구실. Advisor의 교수 연구실(Room 236, Building K)은 그대로.
  **교수 확인(같은 날)**: RA313은 계속 사용 — 주소·히어로에 R614와 함께 유지. **CY507은 반납**(방 뺌) → Team 갤러리에서 삭제,
  공간 번호를 Workspace 1 RA313 · 2 TE608A · 3 R614로 다시 매김(사진 파일 workspace-cy507.webp 삭제, AX 소개자료 content.json도 수정).
  2026.07 뉴스 'Workspace 3 moved to TE608A'는 당시 기록이라 그대로 둠.
  **FR5 실물 사진(같은 날, 교수가 새로 온 로봇팔 사진 전달)**: Equipment의 FAIRINO FR5를 제조사 이미지에서 연구실 실물 사진
  (`equipment-fairino-fr5-lab.webp`, 세로 사진을 4:3으로 크롭)으로 교체, '(image: FAIRINO)' 표기 삭제, 제조사 이미지 파일 삭제.
  교수 지시로 문구에 '(2 units)' 추가 — 2대째 입고(2026-12).

- 새 로봇팔 2종 + R614 새 공간 (2026-12-20, 교수 지시): ①Team > Equipment 맨 앞에 'Dual-arm manipulation platform — two AgileX
  NERO arms…'(김도영 12/15 메일 실물 사진을 검은 4:3 캔버스에 배치, `equipment-agilex-dual-arm.webp`)와 'FAIRINO FR5 — collaborative
  robot arm, 5 kg payload, 922 mm reach (image: FAIRINO)'(실물 사진이 없어 제조사 fairino.com 제품 이미지, `equipment-fairino-fr5.webp`
  — 실물 사진을 받으면 교체). FR5는 11월 1대 입고, 추가 구매는 진행 중이라 대수는 적지 않음. ②R614: Team > Lab 갤러리에
  'Workspace 4 (R614)' 3장 + 뉴스 'New workspace: R614'(Lab Life, 사진 4장 `workspace-r614(-2,-3,-4).webp`) + Latest Updates 1줄.
  R614를 '네 번째 공간(추가 배정)'으로 적음 — 기존 공간 대체인지는 교수 확인 필요.

- Publications에 **Preprint 구분 신설** (2026-12-19, 교수 지적 — 학회 투고 후 arXiv에 먼저 올린 논문이 JOURNAL로 표기됨):
  Pub.type에 'preprint' 추가, arXiv만 있는 3편(길항 건구동 로봇 핸드 2609.36241, Torque-Observation Alignment 2609.29031,
  Ultra-Low-Impedance Gripper 2608.09198)을 journal → preprint로. 페이지에 Preprints 탭·PREPRINT 칩(amber)·히어로 집계 추가
  (저널 편수는 3 줄어듦). **채택되면 type을 journal/conference로, venue·note를 실제 게재처로 바꿀 것.**
  **CV에도 반영(2026-12-20, 교수 지시)**: 브릿지 **task-016** — CV에 '▶ Preprints (arXiv)' 소제목을 만들고, Journal Articles에
  있던 arXiv 항목("Why Look at It at All?…" in Arxiv)을 옮기고 사이트 Preprint 3편을 추가, 머리글 12/20. CV에는 그 3편이 원래
  없었고 'Under review: Two journal paper' 줄만 있었음 — 그 줄은 건드리지 않음(중복 여부는 교수 판단).

- MEE4033 Lecture 19~23 슬라이드 추가 (2026-12-17): 19 Active Filter (with Experiment, 24쪽 2.6 MB) · 20 Semiconductors and Diode
  (29쪽 2.9 MB) · 21 Bipolar Junction Transistor (BJT) (17쪽 1.6 MB) · 22 MOSFET (25쪽 2.7 MB) · 23 MOSFET (with Experiment, 17쪽 1.5 MB).
  **Lecture 17·18은 받은 적 없어 목록에서 비어 있음** — 교수가 보내면 추가. Latest Updates 미게재 규칙 유지.

- 포스코DX 산학프로젝트 킥오프 뉴스 (2026-12-16, 교수 지시 — AX대학원 홈페이지 12/4 공지 링크 전달, "사진 그대로 가져와도 됨"):
  뉴스 'Kickoff of the POSCO DX industry–academia project on humanoid VLA'(Grant, 사진 3장 `2026-12-poscodx-kickoff(-2,-3).webp`,
  출처 링크·사진 출처 표기) + Latest Updates(12/04). **이로써 '포스코DX VLA 과제 게시 안 함' 규칙은 이 공개 공지 범위
  (과제명·참여 교수·킥오프 사실)까지는 풀림** — 그 밖의 과제 세부(예산·내부 일정·회의록·셋업 상세)는 여전히 게시하지 않는다.
  ax.sogang.ac.kr는 서버가 중간 인증서를 안 보내 curl이 실패함 — leaf의 AIA(crt.sectigo.com)에서 중간 인증서를 받아
  `--cacert`에 합쳐 검증 후 접속(검증 끄지 않음). 게시글 본문은 `/bbs/ax/918/<글번호>/artclView.do`.

- IEEE TBME 논문 게재 승인 반영 (2026-12-16, 교수 지시 — Yash Chitalia 12/15 메일): "Some Robots Downstairs: Do robots have a place in
  Sterile Processing?"(루이빌대 주도 narrative review, 교수는 공저자·교신은 Y. Chitalia, TBME-02292-2026.R1). publications.ts 최상단
  (note 'Accepted Dec 2026', 링크 없음), 뉴스(Publication, 사진 없음), Latest Updates 1줄. CV는 브릿지 **task-015**.
  arXiv 등록 반영(2026-12-18): arXiv:2612.29047(12/17 게시) → publications.ts `link`·note, 뉴스 `links`.
  썸네일(같은 날, 교수 지시): 원고 Fig. 2(세척 스테이션 사진 3컷 — 저자 촬영분)를 pubs 이미지로, 뉴스에도 같은 그림. Fig. 1(워크플로
  다이어그램)은 가로로 너무 길어(약 6.7:1) 3:2 썸네일 칸에서 안 보여 제외, Fig. 6·7·9·10은 타 논문 재사용 그림이라 제외.
  CV는 task-015 수행 확인(공개 PDF 머리글 December 16, 2026, Journal Articles 첫 줄에 TBME 논문 '2026 (Accepted)', 7쪽).
  **IEEE Xplore Early Access 반영(2026-12-23, 교수가 IEEE 메일 캡처 전달)**: document/11856776, DOI 10.1109/TBME.2026.3766311 →
  publications.ts 링크를 Xplore로·note 'Early Access on IEEE Xplore · DOI … · arXiv:2612.29047', 뉴스에 Xplore 링크와 문장 추가,
  Latest Updates 1줄(12/23). CV는 브릿지 **task-017**('2026 (Accepted)' → 'Early Access, Dec. 2026, doi: …', 머리글 12/23).
  권·호·쪽이 나오면 note와 CV를 다시 갱신.

- 양팔 로봇 사진 뉴스 + 2027-2 TO 표시 (2026-12-16, 교수 지시): ①김도영 12/15 메일 첨부(zip)의 실물 사진 1장을 뉴스
  'New dual-arm robot platform set up in the lab'(Lab Life, `2026-12-dual-arm-platform.webp`)로 게시 — 장비 소개로만 쓰고
  과제·기업명은 적지 않음, 3D 렌더 6장은 미사용. ②Opening의 Graduate Program 첫 줄에 'Fall 2027 admission (2027-2): 2 openings
  for the Ph.D. and integrated M.S./Ph.D. programs · 2027년 2학기 입학: 박사 및 석박통합과정 TO 2명'. Latest Updates 2줄.
  이 줄은 교수 지시로 **주황색(orange-400) 굵게** 표시(app/opening/page.tsx `HIGHLIGHT` 접두어로 판별, 국문은 다음 줄) —
  TO가 바뀌면 문구와 `HIGHLIGHT`를 함께 고칠 것.
  **추가(같은 날, 교수 지시)**: "석사 입학은 AX대학원 입학 조건만 가능, TO 3명" → 기존 'M.S. program (considered when continuing
  toward a Ph.D.)'와 'AI Graduate School: 3 positions…' 두 줄을 'M.S. admission: only through the AX Graduate School (AI dept.
  affiliation, same lab) — 3 openings · 석사 입학: AX대학원 입학 조건으로만 가능 — TO 3명' 한 줄로 합침(주황 강조). AX대학원 =
  기존 'AI Graduate School / AI Convergence Program' 줄과 같은 과정이라고 보고 합친 것 — 교수에게 알림.
  **AX대학원 링크(교수 지시)**: 그 줄의 'AX Graduate School'·'AX대학원'을 https://ax.sogang.ac.kr 로 연결(`AX_URL`, 새 탭).
  주소 출처는 AX대학원 2027 전기 신입생 모집 공고(김박사넷 게시, 문의처가 AX사업단 메일과 일치) — 교수 메일에는 9월 입학설명회
  신청 폼 링크뿐이었음. 이 환경에서는 해당 사이트가 열리지 않아(HTTPS 인증서 검증 실패, HTTP는 오류 페이지) 실제 접속은 교수 확인 필요.

- 홈페이지·CV 정기 점검 (2026-12-12, 교수 "오랜만에 연구실 홈페이지 및 CV 업데이트하자", 11/12 이후 메일 확인):
  ①ICROS 2027–2028 선출평의원(Elected Council Member) → advisor.ts editorial + Latest Updates(Service, 12/10).
  ②CV: 공개 CV PDF가 아직 10/26본(task-011·012 미수행) → 브릿지 **task-014**로 통합(US19/265,263·EP21793176.5
  approved 2026.11, ICROS 선출평의원 줄, 머리글 12/12). PC 세션이 꺼져 있으면 교수가 Word에서 직접 4곳 수정.
  완료 여부는 공개 CV PDF 머리글 날짜로 확인(Advisor의 CV 링크 id를 drive.usercontent.google.com/download?id=… 로 curl → pdftotext).
  ③그 밖의 후보는 공개 전이거나 교수 결정이 필요한 건이라 채팅으로만 보고함 — **공개 리포인 이 문서에는 비공개 건의
  내용을 적지 않는다**(2026-12-12부터). 채널 공개 영상 33편 확인 — 연구 영상은 모두 사이트에 있음.
  ④교수 결정(2026-12-12 "빼자"): 채팅으로 보고한 후보 3건은 모두 게시하지 않음 — 기업 관련 소식(기술이전·사업화 등)과
  수업 영상(채널의 '지능형 기계설계생산 입문' 프로젝트 영상)은 교수가 따로 지시하기 전에는 사이트·CV에 올리지 않는다.

- Advisor 카드 Research Interests 표시 수정 (2026-12-12, 교수가 모바일 캡처로 지적 — 형광 테두리가 글자를 가로지름):
  원인은 ①여러 줄로 접히는 긴 문구에 알약형 `.chip`(rounded-full)을 써서 테두리가 글자 위를 지나감, ②md~lg 폭(모바일
  '데스크톱 사이트'·인앱 브라우저 ~980px 포함)에서 사진·관심분야·연락처 3단이 되어 관심분야 칸이 ~170px로 눌림.
  조치(app/advisor/page.tsx): 관심분야 라벨을 rounded-xl + px-3 py-1.5 + leading-snug 전용 스타일로, 연락처 블록은
  xl(1280px) 미만에서 관심분야 아래로 내려 2단. 360/800/980/1280/1440px 캡처로 확인. 다른 페이지의 `.chip`은 한 줄짜리라 그대로.
- 지원서 응답 분석 (2026-12-10, 교수 질문 "왜 한국 지원자는 없고 외국 지원자만"): 응답 시트 119건 월별 집계 — 해외 지원은
  9/24 지원 버튼 전면 배치·10/8 form 일원화+영어 병기 직후 폭증(10월 16, 11월 12; 파키스탄 최다), 국내는 5월부터 감소
  (학부 인턴 2월 12건 → 월 0~1건). 사이트 변경 없음 — 외국인 전용 문항/조건 명시, 인턴 문구 완화는 교수 결정 대기.

- 서준호·최은규 석사 최종 디펜스 뉴스 (2026-12-08, 교수가 사진 6장 전달): news.ts 최상단 'Joonho Seo and Eunkyu Choi
  successfully defend their M.S. theses'(Members; 사진 2장 `2026-12-ms-defense-seo/choi.webp` — 각자 웃는 근접 사진 1장씩, 나머지 4장은
  미사용) + Latest Updates Team 행. 논문 제목은 표지 슬라이드 그대로(하네스 과제 — 제목 외 기술 내용은 적지 않음).
  교수 확인: 둘 다 통과 — "successfully defended"로 표기. 졸업(2027.02) 때 Alumni 이동·진로는 교수 지시로.

- 이데일리 인터뷰 기사 뉴스 (2026-12-08, 교수가 링크 전달 "기사 인터뷰함"): 「춤추고 권투하는 휴머노이드…정작 일할 곳이
  없다」(신영빈 기자, 12/8) — 오링 교체·조립 사례, AI 대비 하드웨어 발전 속도, 충돌 충격은 기계 특성이 좌우한다는 교수 발언.
  news.ts 최상단(Announcement, 기사 링크) + Latest Updates 1줄. **사진 없음** — 기사 사진·그래픽은 이데일리/애지봇 등
  저작물이라 복제하지 않음(교수가 본인 사진을 주면 추가).
- GSC 12/7 메일 "robots.txt에 의해 차단됨"(2026-12-07): /lectures/ PDF를 의도적으로 막아 둔 결과 — 조치 없음.

- 이에드가 박사학위 디펜스 뉴스 (2026-12-01, 교수 지시): 연구실 1호 박사. news.ts 최상단
  'Dr. Edgar Lee passes his Ph.D. defense — RIM Lab's first Ph.D.'(Members, 사진
  `2026-12-edgar-lee-defense.webp` — 교수가 두 번째로 보낸 사진으로 교체. /images는 30일 캐시라 사진 교체 시 파일명을 바꿔야 함), Latest Updates에 Team 행.
  교수 확인: 디펜스 통과 — "successfully defended", "Dr. Lee" 호칭 사용. team.ts는 그대로 —
  졸업 후 Alumni 이동·진로는 교수 지시 때 반영.

- 유튜브 영상 전수 배치 (2026-09-25): 채널 공개 영상 24편(강의 영상 6편 제외) +
  재생목록·논문 영상을 연구 페이지 Demonstrations에 모두 배치(31편, oEmbed 전부 200).
  DDD Gripper는 Robotic Hands·AI Grasping 양쪽. 조지아텍 시절 영상(COAST, 소아
  신경외과 도구, FLEXotendon Glove-II/III, 흡착컵 외골격)은 영상별 `note`로
  "Work performed at Georgia Tech (Desai Lab) · © 연도 IEEE"를 제목 아래 표시(IEEE
  영상 게시 원칙), KAIST 박사과정 영상은 "Ph.D. work at KAIST". 하지 외골격·광학
  힘센서 페이지는 해당 영상이 채널에 없어 비어 있음. 새 영상이 올라오면
  projects.ts videos에 추가하고 GT/IEEE 영상이면 note를 달 것.

- 메인 히어로에 '최신 소식 5개' 패널 (2026-09-25, 학과 홈페이지 방식): 버튼 아래
  Latest News 박스 — news.ts 앞에서 5개(전 카테고리), 제목·카테고리 칩·날짜,
  클릭 시 /news#<앵커>로 해당 카드까지 이동(content/news.ts `newsAnchor`, News
  카드에 id). ⚠️ 테마 색은 CSS 변수(`var(--rim-line)` 등)라 Tailwind 투명도 수식어
  (`divide-rim-line/70`, `border-rim-line/60`, `bg-rim-cyan/10` …)는 **CSS가 생성되지
  않는다** → 테두리가 기본 회백색(#e5e7eb)으로 튄다. rim-line 자체가 이미 반투명이니
  수식어 없이 쓸 것. 이번에 강의 목록·졸업생 표의 흰 구분선도 같이 고침.

- 메일함 소식 반영 (2026-09-25, 교수 선택 1·3·4·5 + arXiv): ①News — 표진우
  (Ginwoo Pyo) 한국연구재단 박사과정생 연구장려금 선정(2026.09–2028.08,
  5천만 원; 학생이 쓴 학과 게시 문구 근거). ②patents.ts COAST — 미국 등록
  US 12,752,086(USPTO Issue Notification, 발행일 2026-10-06). ③advisor.ts —
  ICRA 2027 AE, KRoC 2027 조직위. ④publications.ts — 김도영 외 arXiv
  2609.29031 "Simple Torque-Observation Alignment …"(RA-L 투고 중, 교수가 직접
  arXiv 등록), 대표 figure는 arXiv 원고 figure1을 WebP로. ⑤CV에 ③ 두 줄 추가는
  PC 브릿지 task-005 — **완료 확인**(Drive PDF 2026-09-25 수정본에 두 줄 +
  "September 25, 2026"). 보류: ㈜아이디티 기술이전·RISE 실용화 사업(계약 체결
  후 함께), 10/21 기술설명회(공개 전 특허라 게시 안 함).
  **추가 (2026-09-25, "1245 반영하고 3번도 지금")**: ⑥산학 프로젝트 챌린지
  본선 진출 뉴스는 올렸다가 교수 지시("내가 실수했네")로 **당일 삭제** — 교수가
  다시 지시하기 전에는 게시하지 않는다. ⑦CV 미국 특허 줄 "US17/919,763 (approved)" → "US12,752,086B2, (2026.10.6)"을
  10/6 기다리지 않고 지금 브릿지 task-006으로 교체(발행일 확정 통지 근거).
  send_later 예약(trig_01LePxihKCs6SPrwBGHn7Tn9, 2026-10-07 09:00 KST)은 발행
  확인 + patents.ts 비고("issues Oct 6, 2026" → 발행 완료) 갱신만 하도록 수정함.

- 새 유튜브 영상 te3rbLkJntU (2026-09-25): 김도영 외 arXiv 2609.29031 "Simple
  Torque-Observation Alignment …" 데모. AI-based Multifinger Grasping 페이지에
  DDD Gripper 다음(2번째)으로, Robotic Hands 페이지에도 같은 위치로(교수 지시), Publications 해당 항목 video 필드에 연결.

- Latest Updates에서 강의 항목 제외 (2026-10-13, 교수 지시): updates.ts의 Lecture 6줄 삭제, UpdateKind에서 'Lecture' 제거
  (다시 넣으면 타입 에러로 막힘), /updates 필터·설명 문구 정리, CLAUDE.md 규칙 갱신. 강의는 /lectures에만.
- MEE4033 Lecture 9 — Passive Filter Experiments 슬라이드 추가 (2026-10-13, 30쪽, 4.7 MB).
- IROS 2026 Outstanding Associate Editor Award **Finalist** (2026-10-13, 교수 지시 "홈페이지에 기재" — CV는 요청에서
  빠짐): 10/13 Eiichi Yoshida(EiC) 메일 + 첨부 인증서 PDF → 뉴스(인증서 WebP), Advisor honors, Latest Updates.
  '수상(winner)'이 아니라 '최종 후보(finalist)'로 정확히 표기.
  교수가 보낸 발표 슬라이드 사진(16명 finalist 명단)은 GT Lunar Lab(Lu Gan, 공동 finalist) 블로그 갤러리 이미지와
  동일 → 한때 대표 이미지+출처 링크로 올렸다가, 교수 지시로 **사진 내림**(10/13). 교수가 Lu Gan 교수
  (lgan@gatech.edu)에게 홈페이지 게시 허락 메일 발송 → 10/13 Lu Gan 회신으로 **허락 받음**("you are very
  welcome to use it on your lab's website and for personal purposes", 사진은 Lu Gan 지인이 촬영, 별도 크레딧
  문구 요구 없음). 커밋 8a2d71d의 사진을 되살려 대표 이미지로 복원, 인증서는 갤러리, 출처 링크
  "Finalists slide photo courtesy of Lunar Lab @ Georgia Tech" 유지(메일에서 'credit to your lab' 약속).

- 새 소식 2건 (2026-10-12, 교수 "1, 2 올려줘"): ①KSRM 2026(제45회 대한미세수술학회) 초청강연 10/23 11:05,
  세종대 컨벤션홀, 세션 Innovation 1 (Robotic Microsurgery), 제목은 9/23 최종 안내 기준 "Muscle, Tendon,
  Sensing and Feedback: What Robotic Hands Still Lack for Surgical Use". ②KSME 2026 기존 예정 뉴스 보강 —
  교수 구두 2건(00249·00126) + 연구실 구두 6건(00814·00810·00702·00804·00764·00852). 발표자는 프로그램에
  확인된 하창욱(11/13 로봇공학II)만 이름 표기, 주제는 일반 표현(하네스 2열 조립은 10/12 특허 출원 건이라
  기술 내용 미기재). 보류: 토론토대–서강대 AI 공동워크숍(10/28, 일정 미확정), KSME 좌장 2건(수락 여부
  미확인), DDD 그리퍼 언론 인터뷰(The Primary, 기사 미게재), 연구년 승인(내부 행정).
  유튜브 "RIM Hand Test 1"(10/8)·"RIM Hand Test 2"(10/15)는 10/16 교수 지시("왜 반영이 안 되어 있지?")로 게시:
  Robotic Hands 페이지 Demonstrations 3·4번째(DDD·te3rbLkJntU 다음), Latest Updates 1줄. 둘 다 Research 재생목록에
  있어 메인 영상 그리드는 재배포 시 자동 반영(빌드 때 재생목록을 받아오므로 새 업로드는 배포가 있어야 보임).
- 영상 카드 제목 → 유튜브 링크 (2026-12-01, 교수 제안 "제목을 누르면 유튜브로 연결"): `components/VideoTitle.tsx` 추가 — 메인 대표 영상·Research
  재생목록 그리드·연구 페이지 Demonstrations의 제목이 새 탭으로 유튜브 시청 페이지를 연다(↗ 아이콘, hover 시 시안). 썸네일 클릭은 기존대로 제자리 재생.
- DD-NETS 영상(DH5Q59xpyS4, 2026-11-30 전체 공개 확인 — 채널 공개 목록·Research 재생목록 둘 다 포함) 게시: 교수 지시로 메인 대표영상 2개 중
  오른쪽(featuredVideos[1], 왼쪽은 DDD Gripper 유지 — Blind Grasping은 3번째로 밀려 메인 그리드로 이동), Robotic Hands 페이지 Demonstrations
  맨 위, Latest Updates 1줄. 관련 특허는 '준직구동 기반 로봇 핸드 구동장치'(KR 10-2025-0097452 외) — 유튜브 설명란 Patent 문구 제안함.
- MEE4033 Lecture 15(Motor Control 4: Simulation with MATLAB Simulink, 16p, 2.1 MB)·16(Motor Control 5: Motor Driver and
  Position Control Experiment, 15p, 2.0 MB) 게시 (2026-11-29, 교수 "이거 올리자"). Latest Updates에는 넣지 않음(강의 규칙).
- **과거 행사 사진 발굴 — Drive 경유 (2026-11-29, 교수 재지시 "구글 포토 들어가서 다시 봐봐, 행사·사진 둘 다 적절하면 올리게 추려봐")**:
  구글 포토는 여전히 클라우드 접근 불가(Chrome·PC 폴더 연결 없음, PC 브릿지 task-013 무응답) → **Google Drive에 올라간 행사 사진**을
  캘린더와 대조. 유용한 Drive 폴더: 'Seminar'(1hivgyNGdy3bcy4O0DkFD_Jzb-NUAaj5k, 초청강연별 하위 폴더), '랩행사'
  (1_9E5cujRa5xiv3paFWGn46GEY3SYoD6-, 회식·졸업식·학술제), 출장 폴더(대부분 영수증·참가확인서라 부적합).
  게시: ①2022.12 UNIST 초청 세미나(12/8, 제목은 Drive '영문 초록_정석환.docx') ②2023.10 한동대 스마트융합기술세미나(10/24, 포스터 사진에
  제목·일시) — News + Latest Updates 'Archive:' 2줄. 교수 확인 대기(후보 시트 전송): 2022.09 연구실 단체사진, 2022.07 회식, 2023.12 회식,
  2023.12 장민수 박사(동문, SAIT) 초청 세미나, 2026.03 AMC 명찰 사진(학회 자체 사진 없음). 이미 게시된 것과 중복: 2022.08 초청강연,
  2022.12 학술제, 2023.08 졸업식, 리모델링. 제외: 최현진 교수(타 연구실) 세미나, KTX·참가확인서 등 증빙.
- **유튜브 '일부 공개' 영상 사이트 제외 (2026-11-29, 교수 지시 "일부 공개 영상은 홈페이지에 올리지 말자 — 일부러 그렇게 둔 것")**:
  조사 결과 Research 재생목록(33편)에 연구실 채널의 일부 공개 영상이 4편 들어 있었고, 메인 그리드·히어로 릴이 재생목록을 그대로
  받아오기 때문에 전부 메인에 노출되고 있었음(그중 2편은 projects/publications에도 직접 연결돼 있었음 — 조지아텍 시절 논문 영상).
  조치: ①projects.ts·publications.ts에서 해당 2편 제거 ②`lib/playlist.ts` — 재생목록 항목 중 연구실 채널 영상은 채널 **공개 업로드
  목록(UU…)** 에 있는 것만 통과(fail-closed: 둘 중 하나라도 못 읽으면 공개 영상만 든 정적 스냅샷 사용) ③HeroVideo의 브라우저 측
  재생목록 병합도 서버가 승인한 ID만 사용 ④`scripts/check-video-visibility.py` 추가 ⑤CLAUDE.md 규칙. **일부 공개 영상 ID·제목은
  이 공개 리포에 적지 않는다**(링크=접근 권한). 판별법: 시청 페이지의 `isUnlisted`(클라우드 IP는 봇 차단으로 자주 실패) 또는 채널
  /videos 페이지를 Playwright로 끝까지 스크롤해 얻은 공개 목록(현재 31편)과 대조. 다른 채널 영상(교수 개인 채널 12편 공개 확인,
  MSC KAIST·MERRIC·KROS 연구회)은 그대로 둠.
  **예외(교수 11/29 "조지아텍 논문 영상 2편은 괜찮음 — 이미 publish된 논문이고 유튜브용으로 올린 것")**: 두 편을
  projects.ts·publications.ts에 원래대로 복원하고 `content/videos.ts`의 `unlistedAllowedIds`로 메인 그리드·히어로에도 통과시킴.
  나머지 일부 공개 2편(새 데모 영상)은 계속 제외 — 아래 후속의 ①은 이걸로 처리 완료.
  **후속(교수 지시 11/29 "나중에 전체 공개로 전환되면 그때 올리자")**: 메인 그리드·히어로는 공개 전환 후 10분 내 자동 반영.
  수동으로 되돌릴 것 — ①조지아텍 논문 2건(T-RO 2-DoF meso-scale continuum tool, FLEXotendon Glove-II voice-controlled)의
  publications.ts `video`·projects.ts videos 항목(GT/IEEE note 포함, git 이력 a0168b6 직전 참고) ②새 데모 2편은 공개되면 채널 공개 목록에
  새 영상으로 잡히므로 평소대로 연구 페이지 Demonstrations + Latest Updates에 추가. 유튜브 점검 때 공개 목록과 사이트를 대조할 것.
- **과거 행사 사진 발굴 (2026-11-27 진행 중, 교수 지시 "예전 사진 중에 올릴 거 찾아봐 — 구글 포토·캘린더 참고")**:
  캘린더 2021-09~2026-11 전체를 받아 학회·강연·전시·연구실 행사를 추림 → 뉴스에 없는 행사/사진 없는 뉴스 목록을
  `bridge/TASKS.md` task-013에 날짜와 함께 기록(구글 포토는 클라우드 접근 불가 → PC 브릿지 위임, 자료함 폴더는 현재 비어 있음).
  PC가 `backlog_<날짜>_<행사>_<n>.jpg`로 자료함에 올리고 SendMessage로 보고하면: ①사진 확인(타인 얼굴·화면·미공개 슬라이드 점검)
  ②교수에게 게시 후보 목록 확인받기 ③뉴스 추가(논문/발표 사실은 publications.ts·메일로 확인된 것만). PC는 11/4 이후 무응답(task-011·012
  미수행) — task-013에 011·012 선수행을 포함시킴. PC가 꺼져 있으면 교수가 구글 포토 공유 앨범 링크를 주는 방법도 있음
  (`scripts/fetch-shared-album.py`).
- LG전자 생산기술원 초청 특강 게시 (2026-11-26, 교수가 강연장 사진 전달 + "메일 참고해봐, LG 생기연 강연임"): News 맨 위
  (Announcement) + Latest Updates 1줄. 근거: 11/16 LG 교육서비스센터 강의의뢰 메일(11/26 13:00–16:20, LG디지털파크 러닝센터,
  주제 Robot Hands & Physical AI Manipulation) + 사진 속 표지 슬라이드 제목. 사내 과정명(AF On-Track W/S)·함께 강의한 타 교수 실명은
  기재하지 않음. 사진은 처음엔 표지 슬라이드+연단만 크롭해 올렸으나 **교수 지시("그냥 전체 사진으로")로 강연장 전경 원본(1200px)으로 교체** —
  앞자리 노트북 화면은 게시 해상도에서 판독 불가 확인.
  ※ 'LG PRI 협업 논의' 자체는 여전히 비게시(이번 건은 공개 강연만).
- Smart&Soft 2026 초청강연 사진 게시 (2026-11-23, 교수가 발표 당일 사진 2장 전달 "이거도 업데이트"): 뉴스 제목에서
  (upcoming) 제거(앵커 `2026-11-invited-talk-at-smart-soft-2026-jeju`, updates.ts 기존 href 수정 + 11.23 새 줄), 본문 과거형,
  사진 2장 WebP(대표: "Sensory feedback and motor control" 슬라이드 — 연구실 자체 내용, 갤러리: AI 제어 사례 소개 슬라이드 —
  Meta·ETH·MIT·DLR 인용 그림이 출처 표기와 함께 보임).
- KSME 2026 사진 게시 (2026-11-20, 교수가 사진 7장 전달 "홈페이지에 업데이트"): 뉴스 제목에서 (upcoming) 제거(앵커
  `2026-11-ksme-annual-meeting-2026-jeju`, updates.ts 기존 href도 수정), 본문 과거형, 사진 6장 WebP(대표: 그리퍼 발표,
  갤러리: 하네스·토크리플·연단·Q&A·저녁 회식). **Q&A 사진은 앞쪽 노트북 화면(Gmail 받은편지함)이 찍혀 있어 아래 31% 크롭.**
  7장 중 "이송계의 진동/슬로싱" 슬라이드 발표 사진 1장은 연구실 발표인지 불명이라 미게시 — 교수 확인 대기.
  하네스 사진엔 실험 결과 표(성공률 등)가 작게 보임 — 10/12 출원 후 학회 공개 발표분이라 게시, 교수에게 고지.
  KSRM 뉴스(10/23)도 교수 승인으로 (upcoming) 제거·과거형(앵커 `2026-10-invited-talk-at-ksrm-2026-seoul`, updates href 수정).
  Smart&Soft(11/23)는 아직 예정이라 그대로 — 행사 후 같은 방식으로 정리할 것.
- MEE4033 Lecture 14 — Motor Control 3: Time Constants and Model Identification 슬라이드 추가 (2026-11-17, 22쪽, 2.8 MB).
- 새 유튜브 2편 (2026-11-13, 교수 "유튜브 몇 개 업데이트 했는데 홈페이지도 반영"): hoO7AxQQLcg "Blind bold screwing using
  DDD gripper"(11/13, 0:46; 사이트 제목은 bold→Bolt로 교정) · RLBloUT9N3E "Demo 1 using DDD gripper - Nut & Bolt assembly"
  (11/10, 1:41; Research 재생목록엔 있으나 채널 동영상 탭엔 안 보임 — 일부 공개일 가능성, 교수에게 알림). Robotic Hands·
  AI Grasping 양쪽 te3rbLkJntU 다음에 배치, Latest Updates 1줄. 메인 그리드는 ISR로 자동 반영.
- 메일 점검 + GSC 알림 (2026-11-12, 교수 "확인해봐, 업데이트할 거 있나"): ①GSC 11/12 메일의 새 이유는 **"리디렉션이 포함된
  페이지"** — 11/9에 넣은 옛 주소 301 리다이렉트를 구글이 재크롤해 404 → 리디렉션으로 재분류한 정상 결과, 조치 불필요
  (사이트맵 URL은 모두 리다이렉트 없는 최종 주소). ②**COAST 유럽출원 EP 21793176.5 등록예정**(EPO Intention to Grant,
  11/11 Troutman 메일; GT가 FR·UK·DE 검증 + 단일특허 진행 회신, 기한 2027-03-09) → patents.ts note, Latest Updates 1줄,
  CV 브릿지 task-012. **task-011(US 19/265,263)은 11/4 이후 PC 미수행** — Drive PDF 10/26 그대로. ③게시 안 함: 유온로보틱스
  강연(11/10, 교수 지시), 현대차 제조AI 과제 미진행, LG PRI 협업 논의, KSME 심사위원·KAIA 평가위원 위촉, RA-L/ICRA 심사 건.
- 오타 정정 (2026-11-10, 교수 지적): Publications의 Ultra-Low-Impedance Gripper(이준·최아리, arXiv 2608.09198) venue
  "ICRA 2027 late-breaking result" → **ICRA 2026** (LBR 발표는 2026년 6월 ICRA, arXiv 게시는 8월).
- MEE4033 Lecture 12 (Motor Control 1: Sensors for Motor Control, 22쪽 2.5 MB)·Lecture 13 (Motor Control 2: DC Motor
  Modeling, 21쪽 2.4 MB) 슬라이드 추가 (2026-11-09).
- Search Console 색인 오류 대응 (2026-11-09, 교수가 GSC 메일 "찾을 수 없음(404)" + "사용자가 선택한 표준이 없는 중복
  페이지" 캡처 → "고쳐봐"): ①layout.tsx `alternates.canonical: './'` → 모든 페이지에 rim.sogang.ac.kr 절대 canonical
  (빌드 HTML 확인). ②next.config.mjs redirects — rim-lab.vercel.app 호스트 → rim.sogang.ac.kr 301(중복 원인),
  /home·/index.html·/index.php·/main → /, /members·/people → /team, /professor → /advisor, /publication·/papers →
  /publications, /projects → /research, /contact·/recruit(ing) → /opening. 이어 교수가 크롬 Claude로 GSC 404 목록 13건을
  뽑아 줌 → 옛 사이트 체계 매핑 추가: /research-projects(/overview) → /research, /research-projects/:slug·/projects/:slug →
  /research/:slug, …/factory-automation-harness-cable-assembly → /research/factory-automation, /research-statement·
  /research-advisor → /advisor, /publications-0 → /publications. 중복 2건(/lectures, /research-projects/compact-variable-
  transmission)은 canonical+리다이렉트로 해소. 교수가 크롬 Claude로 두 항목 모두 **유효성 검사 시작**(2026-11-09).
  결과 메일(통과/실패)이 오면 확인; 보통 1~2주.
- AI Grasping 페이지 특허 보강 (2026-11-04, 교수 "특허가 1개만 있는데 맞아? 그리퍼 관련?"): patents.ts의 project를
  배열 허용(string | string[])으로 넓히고, DDD 그리퍼(KR 10-2026-0005274·PCT)와 손끝 3축 힘 추정(KR 10-2026-0177849)을
  robotic-hands + ai-based-multifinger-grasping 양쪽에 표시(기존엔 단축 힘센서 파지 제어 1건만). patentsByProject가 배열 처리.
- 메일 점검 (2026-11-04, 교수 "홈페이지 업데이트할 거 메일에서 찾아봐", 10/25~11/4): ①**US 19/265,263 등록결정**
  (산학협력단 11/4 메일, 「능동 가변 강성 및 변속 메커니즘이 적용된 보행 로봇」, 교수는 분할출원 안 함) → patents.ts
  note "allowed 2026.11", Latest Updates 1줄, CV는 브릿지 task-011("(approved 2026.11)"). 등록번호 나오면 재갱신.
  ②그 외 게시 대상 없음: TMECH-04-2026-24530 Accepted는 교수가 TE로 다룬 타인 논문, 삼성휴먼테크(김도영)는 심사 중,
  KSME 동제로 특별세션(송가혜 KIST, 11/13)은 기존 KSME 뉴스에 포함된 발표, 포스코DX 착수회의·삼성미래기술 제안은 비공개,
  KRoC 2027 조직위는 Advisor에 이미 있음.
- MEE4033 Lecture 11 — Digital System Implementation: Interrupt Experiments 슬라이드 추가 (2026-11-03, 15쪽, 1.9 MB).
- 표진우(랩장) 메일 주소 변경 (2026-10-31, 본인 메일 요청 → 교수 "읽어봐"): ryan8834@gmail.com → ryan8834@sogang.ac.kr
  (team.ts, site.ts labContact — Opening의 Lab meeting inquiries 버튼도 같은 값).
- 검색·AI 노출 + 봇 정책 정리 (2026-10-30, 교수 "AI검색·검색엔진에 잘 노출되게, 무료 한도 지키고 악성 봇은 차단"):
  ①robots.txt 전면 개정 — 검색엔진과 AI 검색/답변 봇(OAI-SearchBot·ChatGPT-User·PerplexityBot·Claude-SearchBot·
  Bingbot·Applebot·Yeti 등)과 예의 바른 AI 학습 크롤러(GPTBot·ClaudeBot·Google-Extended)는 **허용**(단 /lectures/
  PDF는 전부 제외), 대량 스크레이퍼·SEO 수집기(Bytespider·CCBot·PetalBot·Amazonbot·meta-externalagent·Ahrefs·
  Semrush·MJ12·DotBot·BLEXBot·Diffbot)는 차단 유지. ②/llms.txt 신설(AI 시스템용 사이트 요약·페이지 목록).
  ③layout.tsx에 ResearchOrganization JSON-LD 추가. ④Vercel Firewall Bot Protection(challenge)은 API(PATCH/PUT
  모두 "Seawall Config not found" 404)로 못 켬 — 대시보드 Firewall 탭에서 최초 1회 켜야 하는 듯, 교수에게 안내.
  ⑤Google Search Console: 교수가 10/30 등록(소유권 DNS 자동 확인) → 교수 PC의 Claude in Chrome으로 sitemap.xml 제출
  (처리 완료, 발견 18페이지), /·/publications·/advisor 색인 요청(셋 다 이미 색인돼 있었고 실제 URL 테스트 "등록 가능"
  → **방화벽 챌린지가 Googlebot을 막지 않음** 확인), robots.txt "유효". 교수가 Vercel Bot Protection도 켬(사이트 응답에
  x-vercel-mitigated: challenge; API는 여전히 Seawall 404라 설정 조회 불가). 네이버 서치어드바이저는 미등록.
  다음 점검: 11월 중순 Search Console 실적·페이지 보고서 해석.
- MEE4033 Lecture 10 — Digital System Implementation: Interrupts 슬라이드 추가 (2026-10-29, 22쪽, 3.4 MB; Latest Updates 미게재 규칙 유지).
- 하네스 가출원 게시 (2026-10-26, 교수 "하네스 케이블 특허 최근 가출원 올라갔나"): 산학협력단 10/12 메일 —
  「2열 플렉시블 리본형 하네스 케이블의 자동 조립 시스템」 KR 10-2026-0195251 (2026-10-12 가출원, 발명자 정석환·
  서준호·최은규; 국내우선권 정규출원 P2026-0178KR 진행, 발명자 미팅 10월 말~11월 초) → patents.ts 맨 위(제목·
  번호·출원일만, 도면/기술 내용·이미지 없음 — 공개 전), Latest Updates 1줄. CV는 10/25 PDF에 이 건과 9/17 출원
  KR 10-2026-0177849(손끝 3축 힘 추정, 정석환·이준·최아리)가 둘 다 빠져 있어 브릿지 task-009로 두 줄 추가 지시
  → **PC 수행 완료**(Drive PDF 10/26 05:03Z, 7쪽; 클라우드가 디코드로 두 줄 + 머리글 "October 26, 2026" 확인).
- 방문자 통계 요청 (2026-10-29, 교수 "통계 보여줘 → 크롬 조작해서"): 클라우드엔 크롬 확장·VERCEL_TOKEN 모두 없어
  브릿지 task-010(PC 로그인 크롬으로 Vercel Analytics 캡처 + 숫자 보고, PNG는 자료함)으로 위임. 교수가 Vercel
  로그인은 해 둠 → 이어서 교수가 **Vercel MCP 연동을 켬**("통계기능 켰다"): 클라우드가 직접 조회 성공, task-010은
  취소 표기. 조회 결과 **Web Analytics 기능이 10/29에야 켜진 상태** — 9/30~10/28 모두 0, 10/29 방문자 1·뷰 2
  (/ 1건, KR, desktop; 교수 본인 확인 방문으로 추정). 9/19부터 쌓였다는 README 가정은 틀렸던 것이라 README
  정정. 이어 교수가 VERCEL_TOKEN 등록 → 스냅샷 첫 실행. 교수 지시로 **상위 페이지·유입·국가도 저장**하도록
  스크립트 확장(aggregate API, 뷰가 있는 날만, 각 10개; md에 월별 상세 표). 검증 중 **count API가 KST 날짜 경계를
  UTC 날로 잘라 그날 데이터를 통째로 빠뜨리는 것**을 발견(KST 하루 → 0, UTC 하루 → 3뷰)해 저장 단위를 UTC
  날짜(=KST 09:00~익일 09:00)로 바꾸고 visitors.json을 새로 만듦. 10/29(UTC) 데이터는 10/30 실행부터 들어감.
- 메일 점검 업데이트 (2026-10-25, 교수 "홈페이지 업데이트할 거 메일에서 찾고 CV에도 반영해 PDF 업데이트"):
  ①「하지 근력 보조 장치」KR 10-2980945 등록(2026-06-17; 산학협력단 10/20 메일 + Google Patents KR102980945B1
  등록공고 2026-06-24) → patents.ts registered·링크, Latest Updates 1줄. CV는 브릿지 task-008(줄 교체 + 머리글
  10/25 + PDF 재출력; CV는 교수 PC 원본 → Drive 자동 동기화라 홈페이지 CV 링크는 그대로) — **PC 수행 완료**
  (Drive PDF 10/25 01:32Z 갱신, 7쪽; 클라우드가 PDF 디코드로 "South Korea Patent, 10-2980945 (2026)" 줄과
  머리글 "October 25, 2026" 7곳 확인, 'patent pending' 잔여 없음). ②서강–토론토 AI
  공동워크숍 10/28 일정 확정(앵커사업단 10/21 메일 PDF): 교수 발표 "Mechanism and Control Co-Design for
  Dexterous Robotic Hands and Grippers in Physical AI", Session 2 (Physical AI…), A401B 16:40 → 뉴스 + Latest
  Updates에 올렸다가 **교수 지시로 내림(10/25, 게시 안 함)**. 유온로보틱스 초청강연(11/2)도 교수 지시로 게시 안 함. ③10/23 "로봇용 핸드" 10-2927194 등록 메일은 이미 사이트·CV 반영분(중복). ④CV 10/13자 PDF에 IROS
  finalist가 교수 손으로 이미 들어가 있음(Honors). CV에는 초청강연 절이 없어 강연은 CV에 넣지 않음.
  **보류(교수 확인)**: TBME 리뷰논문(Chitalia 외) minor revision(게재 전), 현대모비스 산학 미팅·피아로보틱스 TRL
  제안서(비공개), ICRA 2027 T-ASE 발표옵션 제출(결과 전).
- 메인 페이지 ISR 10분 (2026-10-16, 교수 지시): app/page.tsx `revalidate = 600`, lib/playlist.ts fetch
  `next: { revalidate: 600 }` → Research 재생목록 새 영상이 재배포 없이 ~10분 내 메인 그리드·히어로 첫 클립 목록에
  반영. 배포 저장소 미사용, 갱신은 10분에 최대 1회(방문 있을 때만). 런타임 재생성 중 유튜브 fetch가 실패해
  스냅샷으로 떨어지면 throw → 직전 정상 페이지 유지(빌드 때는 기존대로 스냅샷 폴백).
  히어로 배경 영상은 원래 브라우저가 유튜브에서 직접 재생목록을 받아오므로 Vercel 자원과 무관.

- 랩미팅 문의 버튼에 랩장 표기 (2026-10-08, 교수 지시 — 교수 메일로 착각 방지): "Lab meeting inquiries ·
  Lab manager Ginwoo Pyo ✉ ryan8834@gmail.com". 이름은 content/site.ts `labManager`, 메일은 `labContact` —
  랩장 교체 시 두 값만 바꾸면 됨.

- 지원 경로 = Application Form 일원화 (2026-10-08, 교수 지시 "메일로 물어보면 놓치니까 모두 form으로"):
  ApplyCard(Opening 상단·메인 Join Us 공용)에서 seokhwan@ 메일 버튼 삭제, 리드 문구를 "form으로 지원, 메일
  지원은 보내지 말 것", 안내문에 "특수한 사정이 있을 때만 메일(seokhwan@)로 사유와 함께" 추가. Opening의
  KITECH 공동과정 bullet도 메일 → form으로. Postdoc bullet은 메일 유지(지원서 form이 대학원/인턴용이라).
  Footer·Advisor·Team의 연락처 메일은 지원 경로가 아니라서 유지. 교수가 Google Form 설명도 함께 개편함.

- 특허 등록 일괄 점검 (2026-10-08, 교수 "메일에 온 미국 특허 확인해서 홈페이지·CV 반영"): 10/7 메일 2건 —
  ①US 12,752,086 Letters Patent(COAST, 이미 반영) ②**CA 3,132,642**(내시경 도구, 2026-09-29 등록; Troutman
  메일 + CIPO DB 확인). 멀티에이전트 스윕(Gmail 6/1 이후) + 공식 DB 교차검증으로 추가 발견: **US 12,557,970 B2**
  (내시경 분할출원 19/196,285, 2026-02-24) · **US 12,576,517 B2**(Voice-Activated 계속출원 18/924,569,
  2026-03-17) — 둘 다 USPTO 공보 1면 확인, 사이트 note 연도는 맞았으나 번호가 출원번호로만 있었고 CV는
  pending. 사이트 수정: 두 패밀리 numbers를 등록번호로, COAST CN→115916317B, **하지 근력 보조 장치 KR
  10-2023-0152159는 'registered 2025.05'가 실은 공개일(KR 10-2025-0066312 A, 2025-05-13)** → status filed.
  CV는 브릿지 task-007: CA3132642C·US12557970B2(분할)·US12576517B2(계속) 반영, 교수 기존 US 표기
  ("US12318067B2 (2025.6.3)", 쉼표 없음)로 통일(task-006의 "US12,752,086B2, (2026.10.6)"도 정정),
  JP7411317 저자 정정(공보상 Desai·Jeong·Tran·Wang — CV엔 Chitalia·Chern으로 잘못 적혀 있었음),
  Japen→Japan, KR 10-1870733 (2017→2018, 등록 2018-06-19), 로봇용 핸드 (2026) 추가, 머리글 October 8.
  3-렌즈 적대적 리뷰(사실·CV과제·렌더링) 통과 후 배포. JP 날짜는 공보 발행일이 아니라 등록일 기준
  (JP7411317 등록 2023-12-27). **교수 확인 필요**: CV '로봇용 핸드'(10-2927194) 발명자가 Google Patents엔
  5명(김형철·박준건·정석환·정성호·손유진, 유진엠에스 공동)인데 CV엔 3명. 진행 중(등록 아님):
  EP 21793176.5·EP 20766820.3·EP 20766664.5, KR 10-2024-0038169, CA 3175811·3132645.
- COAST 미국 특허 발행 확인 (2026-10-07, 예약 작업 trig_01LePxihKCs6SPrwBGHn7Tn9): USPTO 공보 PDF
  (image-ppubs.uspto.gov/.../downloadPdf/12752086) 1면에서 US 12,752,086 B2, Date of Patent Oct. 6, 2026
  확인. patents.ts COAST note → "US 12,752,086 B2, Oct 6, 2026", link → USPTO 공보 PDF(Google Patents는
  이 환경에서 503이라 미확인), Latest Updates 등록. 브릿지 task-006도 완료 확인 — Drive CV PDF(9/25 11:33Z
  수정)에 "US12,752,086B2, (2026.10.6)" 반영, KroC 2027/2024 줄도 정상.
- MEE4033 Lecture 8 — Frequency Response and System Concepts 슬라이드 추가 (2026-10-06, 34쪽, 3.9 MB), Latest Updates 등록.
- 업데이트 점검 (2026-10-04, "홈페이지 업데이트할거 없나?"): 9/25 이후 메일 검토. 추가 — Smart&Soft 2026
  초청강연(11/23 16:30 Eorimok, ABST-000011 "AI-Optimized Multi-DoF Gripper & Hand Hardware and Control
  Platform", 프로그램 xlsx에서 확인) 뉴스. 보류/제외 — IES ICM2027 특별세션(공동조직위 'prospective' 단계),
  산학 챌린지(교수 지시로 게시 안 함), 20260129 가출원(공개 전 특허), ICNR Best Poster(교수는 심사위원),
  ICCAS 2026 세션 사회(교수 불참 회신). 채널 신규 영상은 강의용 RL Circuit 데모뿐(제외).
- 논문 추가 (2026-10-03): arXiv 2609.36241 "Design and Validation of an Antagonistic Tendon-Driven Dexterous Robotic Hand with Bidirectional Operation" (이충현·권혁준·김성언·문세현·정석환*, ICRA 2027 투고 #2965 — 'Under review'로 표기). 대표 figure는 arXiv Fig.1 크롭→WebP. Robotic Hands 프로젝트 대표논문 목록 맨 위에도 추가. 데모 영상은 아직 채널에 없음(올라오면 video 필드·프로젝트 영상 추가).
- MEE4033 Lecture 7 — Circuit Basic Experiments 슬라이드 추가 (2026-10-01, 23쪽, 2.3 MB; NI myDAQ/ELVISmx 실습), Latest Updates 등록.
- MEE4033 Lecture 6 — Transient Analysis 슬라이드 추가 (2026-09-30, 41쪽, 5.4 MB), Latest Updates에도 등록.

- Undergraduate Intern 문구 완화 (2026-09-27, 교수 지시): "seriously considering…only",
  "단독 단기/여름 인턴 운영 안 함" 문장을 빼고 "진학 희망 또는 진학 전 탐색을 위해 연구
  경험을 원하는 학부생 대상, 개별 조율"로 변경. Opening 카드(칩 Selective→By application)·
  ApplyCard 안내문·메인 Join Us 인턴 카드 세 곳 동일 톤.
  같은 날 추가(교수 지시): "단순 연구 경험 목적(타 대학 졸업요건 인턴 포함)의 인턴 요청은
  받지 않는다"는 줄을 Opening 인턴 카드·ApplyCard에 명시 — 9월 해외 인턴 문의 4건
  (UCL 1학년, 인도 2, 스리랑카 Moratuwa 졸업요건 6개월) 대응 기준과 일치.

- 학부 팰로우 3명(황의수·김성언·최경서) background에 'B.S. student, Sogang Univ.' 추가
  (2026-09-25, 교수 지시 "학사 소속 넣자"). 학과·졸업예정연도는 메일에서 확인 못 해
  미기재 — 교수가 알려주면 'B.S. student, Mechanical Eng., Sogang Univ. (2027)' 식으로 보강.

- Latest Updates (2026-09-25, 교수 지시): 히어로 박스를 뉴스 전용에서 "사이트에 올라온
  모든 것"(뉴스·논문·특허·유튜브·강의·구성원·학술활동)으로 변경. 소스는
  content/updates.ts(수동 로그, 최신순, YYYY.MM.DD) — 9/9 이후 커밋 이력으로 초기
  13건 채움. 콘텐츠 추가 시 여기 한 줄 추가하는 규칙을 CLAUDE.md에 명시.
  히어로 박스의 링크는 "All updates →"로 새 /updates 페이지(전체 목록 + 종류 필터,
  메뉴에는 없음, sitemap 포함)에 연결.

- 메인 레이아웃 (2026-09-25, 교수 지시 "학과 홈페이지 배치 참고"): Latest News 박스를
  히어로 오른쪽 칼럼(lg 이상 360px, 모바일은 버튼 아래)으로 옮기고 항목을 제목 +
  [카테고리 칩 · 날짜] 한 줄로 압축, "All news →"는 박스 머리에. 히어로 제목은
  lg에서 2.75rem, xl 이상 3.6rem. Research 영역 카드("길이 줄여줘")는 아이콘·제목을
  한 줄로, 패딩·간격·섹션 여백(py-24→16) 축소, 제목 한 줄.

- 지원서(Google Form) 노출 강화 (2026-09-24): 교수가 리뉴얼 후 국내 지원서 제출이
  줄었다고 함. forms-receipts 알림 메일 집계(월별 응답): 2월 19 · 3월 11 · 4월 11 ·
  5월 6 · 6월 8 · 7월 4 · 8월 3(리뉴얼 후 1) · 9월 2(~9/24). 감소는 리뉴얼 전(봄)부터
  시작됐지만, 학기 초인 9월이 2월(19건)과 달리 바닥인 점이 이상 신호. 조치:
  ①`components/ApplyCard.tsx`로 How-to-apply 블록 공용화 — Opening 최상단 +
  메인 Join Us 섹션(기존엔 페이지 맨 끝 한 줄 텍스트 링크뿐이었음). ②(Opening 히어로의 지원서
  버튼은 교수 지시로 제거 — 카드 하나만 둠. PageHero `actions` prop은 남겨 둠.) ③메인 히어로의 "Join the Lab" 버튼을
  "Apply · 지원서 작성"(→ /opening)으로 교체(교수 지시로 제목 위 필은 제거). ④버튼 라벨에 '지원서' 한글 병기.
  ⑤메인 Intern 카드의 "Short- and long-term research internships" 문구가 단기 인턴
  불가 정책과 모순이라 수정. 랩미팅 담당 메일은 `site.labContact`로 이동.
  교수 측 확인 필요: 폼 제목이 5월부터 '대학원 입학 지원서'로 바뀌어(이전: '대학원
  입학 / 학부 팰로우 / 인턴 지원') 학부생이 자기 대상이 아니라고 여길 수 있음.

- T-ASE 하네스 논문 게재 반영 (2026-09-23): IEEE Xplore Early Access 공개
  (document/11701309, DOI 10.1109/TASE.2026.3735421). publications.ts는 링크를
  arXiv → Xplore로 바꾸고 note를 'Early Access on IEEE Xplore · DOI …'로,
  news.ts의 2026.09 항목은 '게재'로 갱신하고 links에 Xplore·arXiv 두 개를 달았다
  (accepted 항목을 따로 두지 않고 같은 항목을 갱신). projects.ts의 pubs 줄도 정리.
  정식 issue(volume/number/page)가 나오면 note를 그때 값으로 교체할 것.
- MEE1006 C 프로그래밍 기초 강의 개설 (2026-09-22): Week 4-2 슬라이드 업로드와
  함께 Lectures 페이지에 두 번째 과목 카드 신설. 주차제 과목을 위해 Lecture 타입에
  `label`(예 '4-2')을 추가했고, 없으면 기존처럼 `no`를 0채움해 표시한다.
  **2026-10-08 내림**: 교수 지시 — MEE1006은 사이버캠퍼스로 운영하는 과목이라 홈페이지에 게시하지
  않는다(과목 카드·PDF·Latest Updates 줄 모두 삭제, `label` 필드 지원 코드는 남겨 둠). 이후 MEE1006
  자료 업로드 요청이 와도 홈페이지가 아니라 사이버캠퍼스용인지 먼저 확인할 것.

- AX대학원 입학설명회 소개자료 (2026-09-21): AX사업단(신은영) 요청으로 연구실
  소개 PPT 10장 제작. 내용은 전부 `content/*.ts` 실측값만 사용. 생성기는
  `docs/decks/ax-2026/`에 커밋(content.json + render.js/layout.js + build/pdf/QA
  스크립트, README에 재생성 절차). 산출물 pptx/pdf/jpg는 커밋하지 않음 —
  `make-images.py` → `build.js` → `pdf.js`로 재생성한다.
  ⚠️ 발견한 사실 2가지: ①**특허는 19패밀리(등록 9·출원 10)**다. 기존에 쓰던
  "20건(등록 10)"은 patents.ts의 타입 정의 줄(`status: 'registered' | 'filed';`)이
  grep에 같이 잡힌 결과였다. 사이트 표시값도 19가 맞다.
  ②`content/projects.ts`의 factory-automation은 하네스 논문을 아직
  'under review, 2026'으로 적고 있는데 publications.ts·news.ts는 'Accepted Sep 2026'
  이다 — projects.ts 갱신 누락, 별건으로 고칠 것.
  교수 확인 대기: AX대학원 = 리포의 'AI Graduate School / AI Convergence Program'과
  같은 과정인지(같으면 10쪽에 모집 인원 3명을 되살릴 수 있다), 풀브라이트
  파견 기간(2027) 지도 방식 Q&A 답변.
  ⚠️ 이 컨테이너에서 **LibreOffice(soffice)는 모든 파일 변환에 실패**한다.
  그래서 render.js가 같은 좌표로 HTML 트윈을 그리고 Playwright로 스크린샷을 떠
  시각 검수하며, PDF도 그 HTML을 인쇄해 만든다. 다음 세션도 이 경로를 쓸 것.

- 방문 통계 장기 보존 (2026-09-19): Hobby는 조회 1개월뿐이라
  `scripts/snapshot-analytics.py`로 Vercel API(`/v1/query/web-analytics/visits/count`,
  projectId=rim-lab, slug=sogang-me)에서 일별 방문자·페이지뷰를 긁어
  `docs/analytics/visitors.{json,md}`에 누적. 이미 기록된 날은 덮어쓰지 않고,
  31일보다 오래된 0값은 '만료'로 보고 버린다(재실행 안전). Routine
  "RIM Lab 방문통계 스냅샷"이 매월 1·16일 09:07 KST에 새 세션으로 실행.
  ⚠️ `VERCEL_TOKEN` 환경변수 등록은 교수가 해야 함(vercel.com/account/tokens,
  scope sogang-me) — 미등록 시 스크립트가 안내 후 종료.
- 방문자 집계 도입 (2026-09-19): Vercel Web Analytics(@vercel/analytics)를
  app/layout.tsx에 추가. 쿠키리스라 동의 배너 불필요. 그 전에는 어떤 분석
  도구도 없었으므로 **리뉴얼~9/18 방문 기록은 소급 불가**(집계는 배포 시점
  부터). Hobby 조건: 월 5만 이벤트(초과 시 3일 유예 후 수집 중단, 7일 뒤 재개),
  **조회 기간 1개월** — 장기 추이가 필요하면 매월 스냅샷을 남기거나 GA4(무료,
  14개월 보관) 병행이 필요. 대시보드: 프로젝트 → Analytics 탭.
- Vercel 배포 저장소 75% 경고 (2026-09-17, 팀 sogang-me, 10GB 중 7.5GB):
  원인은 우리 프로젝트 — 8/20 이후 main 96회 + 작업 브랜치 프리뷰 배포, 회당
  ~70MB 산출물이 전부 보존됨. 조치: ①vercel.json으로 작업 브랜치 프리뷰
  배포 비활성화, ②교수가 프로젝트 Settings → Security → Deployment Retention
  Policy에서 Production 7일·Pre-Production/Canceled/Errored 1일로 설정(요청함),
  ③산출물 자체는 WebP 전환으로 65→34MB. 이후에도 높으면 강의 PDF(20MB)를
  별도 저장소로 분리하는 것이 다음 수단.
- 무료 한도 최적화 (2026-09-17, 기계과 사이트가 Hobby 한도 초과로 정지된
  사례 대응): Hobby 월 한도 = 전송 100GB·이미지 최적화 변환 5천·함수 100만.
  우리 사이트는 정적+YouTube라 위험은 대역폭뿐 → ①사진 218장 전부 WebP
  (긴 변 1200, q76)로 전환, 참조 223건 .jpg→.webp 일괄 치환: 43.8→12.5MB,
  News 페이지 첫 방문 34.5→2.4MB, Team 6.4→0.8MB. ②next.config headers:
  /images·/logo 30일, /lectures 1일 캐시. ③robots.txt로 AI/대량 크롤러 차단
  + /lectures 검색 제외, app/sitemap.ts 신설. 강의 PDF 압축은 교수 지시로
  보류. 원본 JPEG는 git 이력(커밋 ba2042a 이전)에 있음. Vercel Firewall의
  봇 차단은 대시보드 설정이라 교수가 켜야 함(Firewall → Bot Protection).
- COAST 가이드와이어 특허 호주 등록 반영 (2026-09-13): AU 2021259459
  (등록공고 2026-09-03, 만료 2041-04-21) — patents.ts 번호·비고 갱신.
  CV(Drive docx 30MB + PDF)는 PC 브릿지 task-004로 수정(Word COM 치환,
  같은 이름으로 PDF 덮어쓰기 → Drive id 유지). 환경 사실 3건: ①Drive
  커넥터는 10MB 초과 파일 다운로드 불가, update_file은 제목·폴더만 바꾸고
  내용 덮어쓰기 불가 → 로컬 파일 수정은 PC 브릿지 경로가 정답. ②PC 세션의
  90초 감시 루프는 죽어 있을 수 있음("Background command failed") — 교수가
  PC 세션에 "TASKS.md 다시 읽어 task-N 수행 후 감시 루프 재가동" 한 줄로
  복구됨. ③클라우드 세션 표시 이름이 'Untitled session'→'RIM Lab 홈페이지
  관리'로 바뀌어 PC는 새 이름으로 SendMessage(TASKS.md 머리말 갱신).
  ⚠️ 교수는 평소 Drive for Desktop 동기화를 **꺼 둔다**(작업 중 오류 방지).
  PC에서 G:\My Drive 파일을 고친 뒤에는 교수가 동기화를 잠시 켜야 클라우드
  Drive(홈페이지 링크)에 반영되므로, 브릿지 결과 검증 전 동기화 요청 필수.
- 전수 점검 (2026-09-04): 17개 페이지 데스크톱·모바일 렌더, 내부 자산
  220건·외부 링크 85건·유튜브 ID 30건·콘텐츠 참조 222건 검사. 수정 5건 —
  ①구글 스칼라 ID 오류(Vd9OOGIAAAAJ→_e2qTHcAAAAJ, 옛 ID는 404),
  ②푸터 기계공학과 링크 mech.sogang.ac.kr(도메인 소멸)→me.sogang.ac.kr,
  ③송한결 풀브라이트 뉴스의 서강대 게시판 링크 404→scc.sogang.ac.kr 기사,
  ④Team 모바일 10px 가로 넘침(긴 이메일 nowrap이 grid 최소폭을 키움 →
  MemberCard Reveal에 min-w-0), ⑤News·Publications가 클라이언트 컴포넌트라
  <title>이 기본값이던 것 → app/news·publications/layout.tsx에 metadata.
  참고: 컨테이너 Chromium은 i.ytimg.com 등 외부 TLS가 리셋되므로 유튜브
  썸네일 '깨짐'은 환경 문제(oEmbed로 30편 전부 유효 확인). Sage/Elsevier/
  Wiley 403은 봇 차단이며 DOI 해석 정상.
- Lectures 섹션 신설(2026-09-01): 메뉴 맨 뒤 'Lectures' 추가.
  content/lectures.ts(과목·강의 데이터) + app/lectures/page.tsx.
  MEE4033 Mechatronics(Fall 2026) Lecture 1 게시. 매 강의 후 교수가 PDF를
  올리면 public/lectures/mee4033-fall-2026/lecture-NN-<slug>.pdf 저장 후
  lectures.ts에 {no,title,date,file,pages,size} 추가만 하면 됨.
- 사이트 구축·배포: main push → Vercel 자동 배포 (https://rim-lab.vercel.app)
- **도메인 rim.sogang.ac.kr 연결 완료(2026-08-31)**: 8/29 디지털정보처
  김현일 선생님께 DNS 변경 신청 → 8/31 오전 "변경 완료" 회신. 8/31 10:37
  기준 CNAME → 728b851d8e151a2a.vercel-dns-017.com, _vercel TXT
  (vc-domain-verify) 등록 확인, Vercel Domains 두 도메인 모두 Valid
  Configuration, https://rim.sogang.ac.kr 이 새 홈페이지를 HTTPS로 정상
  서빙(HTTP/2 200, server: Vercel). 일부 리졸버(dns.google 등)엔 옛
  ghs.googlehosted.com 캐시가 최대 수 시간 남아 있을 수 있음(정상).
  예약했던 재확인 Routine은 삭제함.
- 히어로: YouTube Research 재생목록(PLAUadnYJsReuafzkvid6k_3qI1vjicdvk)에서
  영상 목록을 받아 셔플 → 랜덤 구간 10초씩 더블버퍼 크로스페이드 재생
  (components/HeroVideo.tsx, 구간 고정은 content/videos.ts heroHighlights)
- 특허: CV(2026.08 지원서) 기준 18개 패밀리 content/patents.ts +
  Publications 페이지 Patents 탭 + 각 연구 프로젝트 페이지에 표시
- 논문: video 필드(유튜브 ID/URL/사이트 경로) + image(대표 figure) +
  videoThumb 필드 지원. 유튜브 영상은 옛 홈페이지 전수 대조를 마쳤고
  대표 figure는 43편 전편에 연결됨
- 사진: 드라이브 6장(교수 증명사진, 랩 단체사진, 연구실 공간·장비 3장,
  KROS 수상식) + 옛 홈페이지 이관분 — public/images/
- 자동화: 매주 월 09:00 KST Routine "RIM Lab weekly news update"
  (trig_01FjM6GumiF94pdYYDCiDZdQ) — Gmail 스캔 → PR 제안. 첫 실행 시
  Gmail 커넥터가 안 붙어 있으면 claude.ai Routines 설정에서 붙여야 함
- 옛 홈페이지 이미지 이관 (2026-08-30): 구 사이트에서 299장을 수집해
  실제 사용분만 커밋. 멤버 개별사진 26장(PI는 기존 드라이브 원본 유지),
  뉴스 25장, 논문 대표 figure 41편 전편, 연구 프로젝트 대표 그림 9개.
  `Project`에 `image`/`imageCaption` 필드와 상세 페이지 렌더링 추가,
  Alumni 표에 얼굴 사진 칸 추가
- Alumni 전수 검증 완료: 옛 team 페이지와 content/team.ts가 재학생 15명·
  alumni 10명 전원 일치 (Samuel Mekonnen 소속만 여전히 교수 확인 대기)
- 논문–영상 오배정 5건 교정 (YouTube oEmbed 제목 대조로 확인):
  RIM Hand는 프로토타이핑 클립(4oIh14FL_44) → 논문 영상(9866GYPbY-E),
  Magnetic Gear Actuator(RA-L 2023)는 HTXwTqTGt8E → 64h1yNFKHZI,
  HTXwTqTGt8E는 원 주인인 Glove-II Suction Cups(RA-L 2020)로 이동,
  2-Speed dog clutch(RA-L 2018)는 RxmGPmoC-yg → 전용 영상 Y1uceDzhjKY,
  AIS 2024 모듈러 플랫폼은 잘못 붙은 영상 제거(원본은 Wiley 부록 zip)
- 누락 논문 1편 추가: Ultra-Low-Impedance Robotic Gripper
  (J. Lee, A. Choi, S. Jeong*, arXiv 2608.09198, ICRA 2027 LBR)

- 2차 이관 (2026-08-30): /news 118장을 전량 재수집(구글 이미지 URL은
  단기 서명형 — 페이지 HTML 수신 직후 즉시 받으면 됨, 1.3~1.6초 간격이면
  403 없음). 지각해시로 기존 84장과 대조해 신규 37장 식별, 눈으로 확인된
  것만 반영. 뉴스 `images[]` 다중 사진 필드 신설(19개 항목 갤러리),
  미배정 10장은 public/images/news/unmatched/ (2021~2022 항목 부재분)
- Lab & Facilities: 옛 team 페이지에서 장비 6종+Workspace 2·3을 원본
  화질(w1600)로 재수집해 Equipment 섹션 신설
- Advisor: 옛 사이트 프로필 사진으로 교체(seokhwan-jeong-portrait.jpg),
  콘텐츠를 CV(Drive, 2026.05.24) 기준으로 전면 동기화 — 학술활동·수상
  전체 목록 반영. 단 ICRA 2026 AE는 CV에 없어 제외(옛 사이트에는 있었음,
  교수 확인 필요)
- 연구비: CV 연구비 목록 전체를 projects.ts funding에 배분, 뉴스 Grant
  3건 추가(KEITI 환경부 2026.07 킥오프, 대하전선 2022.04, 그린벤처
  이큐브랩 2022.04 — 협약 메일 확인)
- 링크: 프로젝트 페이지 논문(제목 매칭→링크)·특허(Google Patents) 클릭
  가능, Publications Patents 탭에도 link/image 렌더
- 특허 대표도 1건: 준직구동 로봇핸드 — Drive의 P2026-0084DE 출원서류에서
  Fig.1 추출(/images/patents/quasi-direct-drive-hand.jpg)

- 메인 유튜브 섹션 (2026-08-30): 대표 대형 2개(featuredVideos[0..1],
  교수가 바꾸라고 할 때만 변경)는 유지하고, 그 아래에 Research 재생목록
  전체를 그리드로 표시. 목록은 빌드 시 lib/playlist.ts가 유튜브
  innertube(공개 웹 키, browseId=VL<재생목록ID>)로 받아오며 — 새
  lockupViewModel/구 playlistVideoRenderer 두 구조 모두 파싱 — 실패 시
  RSS(15개)→content/videos.ts의 playlistSnapshot 순으로 폴백. 매 배포
  시점에 갱신되므로 주간 Routine 배포로 새 영상이 자동 반영됨.
- 프로젝트 상세 페이지 리디자인 (2026-08-30): 논문 프로젝트 페이지 스타일 —
  Overview(2단: 요약+티저 figure) / Highlights / Demonstrations /
  **Representative Publications를 figure 썸네일+저자+저널+Paper·Video 버튼
  카드 그리드**로(pubs 문자열을 publications.ts와 fuzzy 매칭해 전체 서지
  표시, 미매칭 시 텍스트 폴백) / Patents·Funding 2단 카드 / Prev·Next.
- Advisor 프로필 사진을 상반신 크기(md:w-72)로 확대. CV(Drive 공개 링크)
  'Curriculum Vitae' 버튼을 Advisor 연락처 아래 추가.
- Team 멤버 카드 얼굴 사진 확대(h-14→h-20, object-top).

- 뉴스 이미지 표시 규칙 (2026-08-30, v2): components/NewsImages.tsx —
  갤러리는 캔버스 휘도 샘플로 '문서(상장·스캔)'와 '일반 사진'을 구분한다.
  문서 판정: 세로 && (밝은픽셀(L>195) 비율>0.45 && 평균>160) || 평균>168.
  (전 뉴스 이미지로 검증 — 사진 최고 평균 143, 문서 최저 174.) 문서는
  h-72~80로 글씨가 읽히게, 그 외 사진은 방향 무관 h-44~52 균일 행 높이,
  items-center 정렬. 단독은 가로 max-w-2xl / 세로 h-[360px]. 세로 사진을
  전부 키우면 조화가 깨진다는 교수 피드백에 따른 설계이므로 유지할 것.
- 로봇신문 항목: 대표 사진은 기사 본문의 교수 인터뷰 사진
  (2026-04-robot-news-2.jpg), 기사 헤드라인 캡처(2026-04-robot-news-3.jpg)와
  옛 사이드바 캡처를 갤러리로 — 사진 3장+기사 링크. 헤드라인 캡처 제작법:
  브라우저는 irobotnews.com 직접 접속이 차단되므로 curl로 HTML+CSS+이미지를
  받아 로컬화(file://)한 뒤 Playwright로 렌더·크롭(스크립트: scratchpad
  rnews/). 분류기는 배너(가로비>1.6) 제외 후 밝은 이미지를 문서로 취급.
- **브라우저로 외부 사이트 라이브 접속하는 법** (2026-08-30 해결): 사이트
  차단이 아니라 Chromium의 TLS 핸드셰이크가 TLS 재종단 프록시와 비호환
  (터널은 열리나 ClientHello 직후 리셋; --proxy-server, ECH/ML-KEM 비활성
  모두 무효). 우회: page.route('**/*')로 전 요청을 가로채 Node fetch로
  대신 받아 route.fulfill — `NODE_USE_ENV_PROXY=1
  NODE_EXTRA_CA_CERTS=/root/.ccr/ca-bundle.crt node script.js`
  (스크립트 예: scratchpad/test3.js). irobotnews.com 라이브 렌더 확인됨.
- 멤버 얼굴 사진 파이프라인: YuNet(cv2.FaceDetectorYN, 모델
  scratchpad/yunet.onnx)로 얼굴 검출 → 얼굴폭 2.5배 정사각 크롭(얼굴이
  중심 약간 위) → 800px 상한. 27장 전원 적용, 원본은 scratchpad/team_orig.
  advisor 상반신(seokhwan-jeong-portrait.jpg)은 크롭 제외. 새 멤버 사진이
  오면 같은 파이프라인 적용.
- NANO KOREA 2026 전시 뉴스 추가 (2026.07, KINTEX 나노융합 성과전시 —
  9-DOF 그리퍼 + 김형준 교수팀 고유전 전기접착 패드 데모; 근거:
  최아리 8/3 메일·서강 기사). 부적절한 번개 그래픽(nrf-materials)은 삭제.
- 신소재 과제 funding 문구 보강 (2025.07–2028.12, 35억, KETI·GIST·연세,
  UW-Madison·U.Louisville 국제협력).


- 2026-11-29: 구글 포토 백로그 사진으로 과거 행사 뉴스 18건 추가(content/news.ts, public/images/news/*.webp 36장). 대상: AMC 2026, 연세대 세미나, ICCAS 2022/2023/2025, IROS 2025, Humanoids 2025, Automation World 2025, KSME 2024, 국방로봇학회 2024, RoboWorld 2024, KSME 동역학제어 2024, CES 2024, ICRA 2023, 경희대 세미나, BioRob 2022, ICROS 2022, KROC 2022. 본문은 사진으로 확인 가능한 사실만 적음(수상자, 발표자 등 미기재). 2024-10-26~27 학생 산행 사진은 연구실 행사 여부 미확인이라 보류. 자료함 원본은 교수가 정리 예정. 같은 날 교수 지시로 updates.ts를 사건 발생일 기준 최신순으로 정렬(과거 행사 아카이브 글은 게시일이 아니라 행사일로 기록, 묶음 1줄 대신 행사별 1줄).

- 2026-11-29(2차, 교수 지시): AMC 2026 문구를 튜토리얼 발표("How Far Can We Expand the Role of DOB? From Low-Level Control to Learning", 메일 'AMC 2026발표자료 준비 관련'과 현장 슬라이드 사진으로 확인) + TPC 위원으로 수정. 랩 리노베이션은 Before/After 배치(news.ts beforeAfter 필드, app/news/page.tsx), Teacher's Day는 largeImages로 확대. KSME 동역학 2024 무관 사진 제거, 경희대 항목 삭제, KSPE 중복 사진 제거. 수상자 기재: KROC 2024(허정우=Jungwoo Hur, 송한결), ICROS 2023(정성호, 손유진=Eugene Sohn, 메일 표기명), KSPE 2021(이에드가, 송한결, 정진욱), 첫 논문 저자.

## 남은 작업 (우선순위순)

0. ~~구글 포토 사진 2장~~ 완료(2026-08-30): 교수가 채팅으로 5장 업로드.
   TE608A 2장 → labGallery 'Workspace 3 (TE608A)', ProJet MJP 2500 Plus →
   equipment 카드. 구글 포토 자동 접근은 API 폐지로 불가 — 사진은 교수가
   직접 준다(채팅 업로드 권장; 공유 링크는 scripts/fetch-shared-album.py).
   **PC 브릿지 가동(2026-08-30, task-000 왕복 검증 완료)**: 클라우드→PC
   직접 메시징(SendMessage·트리거)은 인증 차단으로 불가하지만 우회 확립 —
   ①지시: bridge/TASKS.md에 task 추가+push → PC 세션(claude-project-40,
   DESKTOP-TD61GAQ)이 90초 주기 GitHub API 감시로 수행. ②보고: PC가
   SendMessage로 클라우드에 회신(수신 확인됨). PC 창이 켜져 있어야 하며,
   PC 세션 재시작 시 감시 루프 지시문을 다시 붙여야 할 수 있다.
   급한 건 교수가 PC 창에 직접 지시하는 것이 0초로 가장 빠름.
   **상설 수거함(2026-08-30)**: Drive 폴더 'RIM 홈페이지 자료함'
   (id 1sZwOkfRWHPYOfoCm-SxeKTQhXSVAWXw7). 교수 PC의 codex가 구글 포토 등
   접근 불가 소스에서 자료를 꺼내 이 폴더에 넣는 브릿지 구조 — 세션은
   사진·자료 작업 시작 시 이 폴더를 확인하고, 수확한 파일은 trash_file로
   정리해 비워 둔다.

1. **특허 대표도 잔여분**: 완료 4건 — 준직구동(DE 출원서류 Fig.1),
   로봇용핸드(KM23109 출원서류 도2), 동축자석기어 제어(P2023-0021KR
   명세서 도3), 하지보조(10-2023-0152159 출원서 도1). 명세서 위치는
   Drive `Sogang University/특허/` 가족별 폴더.
   잔여: 하네스(특허출원 명세서 초안.zip, id 1h68NrI3pBcIJ-d3E22esOCUbBLKogro-),
   4-bar VTM(P2025-0018US_출원서류.pdf, id 1Z867nmhi-6NlYWf1WLX7bmAYOIVaMn-2),
   툴체인저·로봇다리변속·유연핸드·하이브리드변속 폴더는 미탐색.
   방법: `download_file_content` 결과가 로컬 파일로 저장됨 → base64 디코드
   → pymupdf 렌더 → autocrop. Drive MCP 세션이 수 분마다 만료되므로
   만료 시 재연결 대기 후 재시도.
   ⚠️ **원칙 확정(교수 지시, 2026-08-30)**: 공개공보 전 출원의 도면은
   게시하지 않는다. 준직구동 가족 대표도도 이 원칙에 따라 내림 —
   공개공보 발행(우선일+18개월, 2027 초 예상) 후 다시 게시.
   현재 게시 3건은 모두 등록특허(로봇용핸드·동축자석기어·하지보조).
2. **뉴스 이미지 이관 완결** (2026-08-30 3차): 옛 /news 116장을 섹션별
   전수 감사해 사용 가능한 전부를 배선 — 총 111장 사용, 제외 5장은
   로고 2장 + 중복 3장(agenda 다이어그램 유사본 35, 강의실 연속컷 78,
   KSPE 상장 중복 111·112). AIM↔ICROS 오배정 교정(003·004는 대구),
   옛 페이지의 외부 링크 4종(로봇신문, 서강피플, Wiley, 인스타/블로그)
   반영, `links[]` 필드 신설. 갤러리 타일은 4:3 크롭 대신 letterbox
   contain으로 변경(세로 사진 잘림 방지). Experimental Setups(2023.11)
   항목 신설
3. **미확인 뉴스 후보** (교수 확인 대기): 공과대학 뉴스레터 인터뷰.
   (㈜아이디티 기술이전은 **교수 지시로 게시 안 함**(2026-12-12). 포스코DX VLA 과제도 교수 지시로 게시 안 함.)
3-1. ~~NANO KOREA 사진~~ 완료: Drive의 결과보고서 PDF(1-wOAws2nz…)에서
   pymupdf로 현장 사진 추출 — 데모·쇼케이스·부스 명패 3장 게시.
   (Gmail 첨부는 get_message RAW로 받을 수 있으나 수 MB 이상이면 MCP
   세션이 끊겨 불가 — 큰 첨부는 Drive 사본을 찾는 것이 정공법.)
4. **Samuel Mekonnen 현재 소속 확인** (교수 확인 대기): 옛 홈페이지에도
   "KangWoon"으로만 적혀 있어 근거가 없다. 메일 근거는 2026.04 UST-KIST
   박사과정 지원 + 교수 추천서까지이며 합격 여부는 미확인. 현재 team.ts는
   소속 없이 비워 둔 상태가 맞다.
5. **Publications 영상 잔여분 3편**: 옛 홈페이지 전수 대조를 끝냈고, 남은
   것은 IEEE Xplore 부록 전용이라 기관 로그인이 필요한 3편뿐이다 —
   Glove-II 8957079, Continuum 9248011, Mitral 카테터 9561146.
   (HANDOFF에 있던 8957292는 유튜브 영상 HTXwTqTGt8E가 확인돼 해결됨.)
   호스팅은 public/videos/pubs/ + ffmpeg 포스터(videoThumb) 방식이나,
   **저작권 구분을 지킬 것**(2026-08-30 확인): ⑴ CC-BY 등 오픈액세스 논문
   (예: AIS 2024 aisy.202300566, CC-BY 4.0)의 부록 영상은 출처 표기만으로
   자유 재사용 가능 — 그대로 호스팅한다. ⑵ IEEE 등 저작권 이전 논문은
   **Xplore에서 받은 파일을 재게시하지 않는다**. 대신 교수 보유 원본
   영상을 쓰고, 캡션에 논문 인용 + "© 20XX IEEE"를 병기한다(IEEE PSPB
   8.1.9: 저자는 자신의 accepted 버전 자료를 개인·기관 사이트에 게시 가능,
   출판사 최종본은 불가). 유튜브 채널 업로드 후 링크하는 방식도 동일 근거로
   안전하며 기존 논문들과 표시가 일관된다.
6. 히어로 배경 heroHighlights 미세조정 (교수가 장면 지정해주면)

## 주의사항

- 뉴스/실적은 메일 등으로 사실 확인된 것만 반영 (협상 중·비공개 건 제외)
- 이미지는 리사이즈(뉴스 1600px, 인물 800px, JPEG q82) 후 커밋
- push 전 npm run build 필수 (CLAUDE.md 규칙)
