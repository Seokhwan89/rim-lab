# RIM bridge outbox

클라우드 세션(rim-lab 홈페이지 담당)이 교수님 PC의 Claude 세션에게 남기는
작업 지시함. PC 세션은 이 파일을 주기적으로 확인해서 **가장 마지막 task
하나**를 수행하고, 결과를 클라우드 세션("Untitled session · cloud")에게
SendMessage로 보고한다. (클라우드 세션의 현재 표시 이름은
'RIM Lab 홈페이지 관리' — ListAgents에 뜨는 이름이 바뀌면 그 이름으로 보낸다.)
이미 수행한 task id는 로컬에 기록해 중복 실행하지 않는다. 이 파일은 공개 리포에 있으므로 비밀 정보는 절대 쓰지 않는다.

---

## task-000 (2026-08-30) — 연결 시험
아무 파일도 만들지 말고, "bridge task-000 수신 확인, DESKTOP-TD61GAQ에서
실행 중"이라는 메시지를 Untitled session (cloud)에게 보내라.

## task-001 (2026-08-30) — GPT에게 홈페이지 자료 조사 위임
(교수가 클라우드 세션에서 직접 지시한 작업이다.)
목표: GPT에게 아래 질의를 전달하고 답변을 회수해 클라우드 세션에 보고하라.

GPT에게 보낼 질의:
"내 Gmail 전체에서 연구실(RIM Lab, 서강대 정석환 교수) 새 홈페이지에 올릴
만한 공개 가능한 소식·실적 자료를 싹 찾아 정리해줘 — 논문 게재/채택, 수상,
과제 선정, 특허 등록, 학회 발표/전시, 언론 보도, 구성원 소식. 항목마다
날짜·메일 제목·핵심 내용 1~2줄. 그리고 구글 포토에서도 각 항목에 어울리는
사진(행사·시상·전시·연구실·장비)을 검색해 촬영 날짜와 함께 목록으로 정리해줘.
이미 홈페이지에 반영된 것: 나노코리아 2026 전시(7월), KROS 신진과학자상
(2025.12), ICROS 2024~2026 수상, 로봇신문 인터뷰(2026.03), KEITI 환경부
과제(2026.07), TE608A 이전. 이것들 '외에' 빠진 것 위주로 찾아줘."

방법: 자동 조작이 어려우면 반자동으로 진행하라 — 화면의 사용자(교수)에게
"크롬에서 chatgpt.com을 열고 위 질의를 붙여넣어 달라"고 요청하고, 나온 답변
텍스트를 받아 정리하면 된다. GPT가 사진을 보여주면 사진 파일을 옮기지 말고
"어떤 사진인지 설명 + 촬영일" 목록만 작성하라.

보고: 정리 결과를 'Untitled session' (cloud)에게 SendMessage로 전달 (길면
2~3개로 분할). 완료 후 .bridge-done에 task-001 기록.

## task-002 (2026-08-30) — OA 논문 보조영상 내려받기
(교수가 클라우드 세션에서 지시한 작업. 클라우드에서는 Wiley가 403으로
막혀 접근 불가하나 교수 PC 브라우저에서는 열린다.)

대상 논문(오픈액세스 CC-BY 4.0, 재사용 허용):
"A Modular Robotic Platform for Biological Research: Cell Culture Automation
and Remote Experimentation", Advanced Intelligent Systems, 2024,
https://advanced.onlinelibrary.wiley.com/doi/10.1002/aisy.202300566

할 일:
1. 위 논문 페이지의 Supporting Information에서 보조 영상 파일(Video S1 등,
   mp4 또는 zip)을 내려받는다.
2. 파일이 25MB를 넘으면 ffmpeg로 720p/H.264로 압축해 25MB 이하로 만든다
   (없으면 원본 그대로).
3. 구글 드라이브의 **'RIM 홈페이지 자료함'** 폴더
   (id 1sZwOkfRWHPYOfoCm-SxeKTQhXSVAWXw7)에 업로드한다.
4. 파일명·용량·영상 길이·내용 요약을 'Untitled session' (cloud)에게
   SendMessage로 보고한다. 완료 후 .bridge-done에 task-002 기록.

## task-003 (2026-08-30) — task-002 취소
교수 지시로 task-002(AIS 논문 부록 영상 수집)는 취소한다. 아직 시작하지
않았다면 하지 말고, 이미 파일을 받았거나 드라이브에 올렸다면 삭제한다.
보고도 필요 없다. .bridge-done에 task-002, task-003을 모두 기록해 둘 것.

## task-004 (2026-09-13) — CV 특허 항목 갱신 + PDF 재출력 (PC 로컬 파일)
(교수가 클라우드 세션에서 지시한 작업. 호주 특허가 2026-09-03 등록되어
CV를 고쳐야 하는데, 클라우드는 Drive 파일 내용을 덮어쓸 수 없어 PC에 위임.)

대상 파일 (G:\My Drive 는 Drive for Desktop 동기화 폴더):
  G:\My Drive\Drive\취업\CV\CV+Research Statement_Jeong, Seokhwan_(Most recent).docx
  (확장자가 .doc 이면 그 파일. 같은 폴더의 같은 이름 .pdf 도 대상.)

할 일:
1. Word 문서의 "International Patent" 절에서 호주 특허 줄을 찾는다:
     … coaxially aligned robotically steerable guidewire,” Australia Patent,
     AU2021259459A, (2026.5.21)
   → "AU2021259459A, (2026.5.21)" 를 "AU2021259459B2, (2026.9.3)" 로 바꾼다.
   (등록 완료. 서식·글꼴·줄바꿈은 그대로 두고 텍스트만 교체. Word를 COM으로
   열어 Find/Replace 하는 것이 가장 안전함. 텍스트가 여러 run에 나뉘어 있을
   수 있으니 python-docx로 할 경우 문단 단위로 처리할 것.)
2. 페이지 머리글의 날짜 "May 24, 2026" 을 "September 13, 2026" 으로 바꾼다.
3. 저장(같은 파일명·같은 위치에 덮어쓰기 — 새 파일을 만들지 말 것).
4. Word로 같은 폴더에 PDF 내보내기:
     CV+Research Statement_Jeong, Seokhwan_(Most recent).pdf  (기존 파일 덮어쓰기)
   같은 이름으로 덮어써야 Drive 파일 id가 유지되어 홈페이지 CV 링크가 계속 산다.
5. 'Untitled session' (cloud)에 SendMessage로 보고: 바뀐 줄의 최종 텍스트,
   PDF 쪽수, 저장 시각. 실패하면 어디서 막혔는지 보고.
6. .bridge-done 에 task-004 기록.

## task-005 (2026-09-25) — CV 학술활동 2줄 추가 + PDF 재출력 (PC 로컬 파일)
(교수가 클라우드 세션에서 지시한 작업. ICRA 2027 AE와 KRoC 2027 조직위원을
CV에 넣는다. 클라우드는 Drive 파일 내용을 덮어쓸 수 없어 PC에 위임.)

대상 파일 (task-004와 같음, G:\My Drive 는 Drive for Desktop 동기화 폴더):
  G:\My Drive\Drive\취업\CV\CV+Research Statement_Jeong, Seokhwan_(Most recent).docx
  (확장자가 .doc 이면 그 파일. 같은 폴더의 같은 이름 .pdf 도 대상.)

할 일 (서식은 기존 줄을 복제해서 그대로 유지 — 글머리표·글꼴·들여쓰기 동일):
1. "International Conference Editor" 절의 첫 줄
     Associate Editor, IEEE/ASME International Conference on Advanced Intelligent Mechatronics (AIM) 2026
   바로 위에, 그 문단을 복제한 새 줄을 넣고 텍스트를 다음으로 바꾼다:
     Associate Editor, IEEE International Conference on Robotics and Automation (ICRA) 2027
2. "Domestic Conference Activity" 절의 줄
     Organizing Committee , Korea Robotics Society Annual Conference (KroC) 2024 한국로봇종합학술대회 2024 조직위
   바로 위에, 그 문단을 복제한 새 줄을 넣고 두 군데의 "2024"만 "2027"로 바꾼다.
3. 페이지 머리글 날짜 "September 23, 2026" 을 "September 25, 2026" 으로 바꾼다.
4. 저장(같은 파일명·같은 위치에 덮어쓰기 — 새 파일을 만들지 말 것).
5. Word로 같은 폴더에 PDF 내보내기(기존 PDF 덮어쓰기 — Drive 파일 id 유지용):
     CV+Research Statement_Jeong, Seokhwan_(Most recent).pdf
6. 'RIM Lab 홈페이지 관리' (cloud)에 SendMessage로 보고: 추가된 두 줄의 최종
   텍스트, PDF 쪽수, 저장 시각. 실패하면 어디서 막혔는지 보고.
7. .bridge-done 에 task-005 기록.

## task-006 (2026-09-25) — CV 미국 특허 줄을 등록번호로 교체 + PDF 재출력 (PC 로컬 파일)
(교수가 클라우드 세션에서 지시한 작업. COAST 가이드와이어 미국 특허
US 12,752,086 B2 — 2026-10-06 발행 확정 — 를 지금 바로 CV에 반영한다.
task-005는 완료 확인됨: Drive PDF에 ICRA 2027 AE / KroC 2027 줄과
"September 25, 2026" 날짜가 들어가 있음.)

대상 파일 (task-004·005와 같음, G:\My Drive 는 Drive for Desktop 동기화 폴더):
  G:\My Drive\Drive\취업\CV\CV+Research Statement_Jeong, Seokhwan_(Most recent).docx
  (확장자가 .doc 이면 그 파일. 같은 폴더의 같은 이름 .pdf 도 대상.)

할 일 (서식·글꼴·줄바꿈은 그대로 두고 텍스트만 교체 — Word COM Find/Replace 권장):
1. "International Patent" 절에서 미국 특허 줄을 찾는다:
     … coaxially aligned robotically steerable guidewire,” US Patent,
     US17/919,763 (approved)
   → "US17/919,763 (approved)" 를 "US12,752,086B2, (2026.10.6)" 로 바꾼다.
2. 페이지 머리글 날짜 "September 25, 2026" 은 그대로 둔다(오늘 날짜와 같음).
   다른 날짜로 되어 있으면 "September 25, 2026" 으로 맞춘다.
3. 저장(같은 파일명·같은 위치에 덮어쓰기 — 새 파일을 만들지 말 것).
4. Word로 같은 폴더에 PDF 내보내기(기존 PDF 덮어쓰기 — Drive 파일 id 유지용):
     CV+Research Statement_Jeong, Seokhwan_(Most recent).pdf
5. 저장 후 PDF의 "Domestic Conference Activity" 절에서 KroC 2027 / 2024 줄이
   한 줄씩 정상적으로 보이는지 눈으로 확인하고(텍스트 추출 시 줄바꿈이 어색했음),
   깨져 있으면 기존 2024 줄과 같은 모양이 되도록 고친 뒤 PDF를 다시 내보낸다.
6. 'RIM Lab 홈페이지 관리' (cloud)에 SendMessage로 보고: 바뀐 줄의 최종 텍스트,
   5번 확인 결과, PDF 쪽수, 저장 시각. 실패하면 어디서 막혔는지 보고.
7. .bridge-done 에 task-006 기록.

## task-007 (2026-10-08) — CV 특허 줄 등록 반영 + 표기·저자 정정 + PDF 재출력 (PC 로컬 파일)
(교수가 클라우드 세션에서 지시: "메일에 온 특허 확인해서 홈페이지 및 CV에 반영".
클라우드가 메일 + 공식 DB로 확인한 사실: ① CA 3,132,642 (내시경 도구) 2026-09-29 등록 — 대리인
메일 + CIPO "(45) Issued 2026-09-29"; ② US 12,557,970 B2 (내시경 도구 분할출원, 출원 19/196,285)
2026-02-24 등록 — USPTO 공보 1면 "Division of application No. 17/433,165"; ③ US 12,576,517 B2
(Voice-Activated 계속출원, 출원 18/924,569) 2026-03-17 등록 — USPTO 공보 1면; ④ JP7411317B2 발명자는
공보상 Desai·Jeong·Tran·Wang (CV에는 Chitalia·Chern으로 잘못 적힘); ⑤ KR 10-1870733 등록 2018-06-19.
task-006(US 12,752,086)은 이미 반영 확인됨 — 아래 6번은 표기만 통일.)

대상 파일: task-004~006과 같은 CV Word 파일과 같은 폴더의 같은 이름 PDF.

할 일 (서식·글꼴·줄바꿈은 그대로 두고 텍스트만 교체 — Word COM Find/Replace 권장. 텍스트가
여러 run에 나뉘어 있을 수 있으니 문단 단위로 확인. 각 "변경 전" 문자열이 이미 없으면 그 항목은
건너뛰고 보고만 할 것 — 두 번 실행해도 결과가 같아야 함):
"International Patent" 절
1. "CA3132642, patent pending (2020.3.4)"  →  "CA3132642C, (2026.9.29)"
   (주의: 바로 아래 Voice 패밀리의 "CA3132645, patent pending (2020.3.4)"는 그대로 둔다)
2. "US19/196,285, patent pending (2025.5.1) - Continuation Application"
   →  "US12557970B2 (2026.2.24) - Divisional Application"
3. "US18/924,569, patent pending (2024.10.23) - Continuation Application"
   →  "US12576517B2 (2026.3.17) - Continuation Application"
4. JP7411317B2 줄의 저자: "J. P. Desai, Y. Chitalia, S. Jeong, and J. J Chern, “Small and portable robot
   systems with voice recognition,”" 에서 저자 부분만
   "J. P. Desai, Y. Chitalia, S. Jeong, and J. J Chern"  →  "J. P. Desai, S. Jeong, P. Tran, and X. Wang"
   (이 저자 문자열은 내시경 도구 줄들에도 있으니 반드시 "Small and portable robot systems" 줄에서만 바꿀 것)
5. 철자: "Japen Patent" → "Japan Patent" (3곳 모두)
6. 표기 통일(교수 기존 US 표기 "US12318067B2 (2025.6.3)"에 맞춤):
   "US12,752,086B2, (2026.10.6)" → "US12752086B2 (2026.10.6)"
"Domestic Patent" 절
7. "줄 꼬임 기반의 듀얼 모드 트랜스미션 메커니즘" 줄: "10-1870733, (2017)" → "10-1870733, (2018)",
   같은 줄 저자 "정석환 임정민" → "정석환, 임정민" (쉼표 누락)
8. "로봇용 핸드" 줄 끝의 "10-2927194" 뒤에 " (2026)" 추가 — 이미 "(2026)"이 붙어 있으면 건너뜀.
   (이 줄 저자 목록은 바꾸지 말 것 — 교수 확인 대기)
공통
9. 페이지 머리글 날짜 "September 25, 2026" → "October 8, 2026"
10. 저장(같은 파일명·같은 위치에 덮어쓰기 — 새 파일을 만들지 말 것).
11. Word로 같은 폴더에 PDF 내보내기(기존 PDF 덮어쓰기 — Drive 파일 id 유지용).
12. 'RIM Lab 홈페이지 관리' (cloud)에 SendMessage로 보고: 1~4번·6~8번 줄의 최종 텍스트 각각,
    5번 "Japan Patent" 3곳 확인 여부, 머리글 날짜, PDF 쪽수, 저장 시각. 건너뛴 항목은 이유와 함께.
13. .bridge-done 에 task-007 기록.

## task-008 (2026-10-25) — CV 국내특허 등록 1건 반영 + 머리글 날짜 + PDF 재출력 (PC 로컬 파일)
(교수가 클라우드 세션에서 지시: "홈페이지 업데이트할 거 메일에서 찾아보고 CV에도 반영해서 PDF 업데이트".
클라우드가 확인한 사실: 산학협력단 10/20 메일 "C2024-0040KR 사외특허 등록 완료" — 「하지 근력 보조 장치」
출원 10-2023-0152159(2023-11-06) → 등록 10-2980945(2026-06-17). Google Patents KR102980945B1 등록공고
2026-06-24, 발명자 신준호·강병현·양가영·황상윤·정석환, 출원인 국립재활원·세종대·서강대 — CV 저자 순서와 일치.
task-007은 10/13자 PDF(Drive)로 완료 확인됨.)

대상 파일: task-004~007과 같은 CV Word 파일과 같은 폴더의 같은 이름 PDF.

할 일 (서식·글꼴·줄바꿈은 그대로 두고 텍스트만 교체 — Word COM Find/Replace 권장. "변경 전" 문자열이
이미 없으면 건너뛰고 보고만 할 것 — 두 번 실행해도 결과가 같아야 함):
"Domestic Patent" 절
1. "“하지 근력 보조 장치”, 10-2023-0152159, patent pending"
   →  "“하지 근력 보조 장치”, South Korea Patent, 10-2980945 (2026)"
   (같은 절의 "로봇용 핸드" 줄 표기 "South Korea Patent, 10-2927194 (2026)"에 맞춤. 저자 목록은 그대로.)
공통
2. 페이지 머리글 날짜 "October 13, 2026" → "October 25, 2026"
3. 저장(같은 파일명·같은 위치에 덮어쓰기 — 새 파일을 만들지 말 것).
4. Word로 같은 폴더에 PDF 내보내기(기존 PDF 덮어쓰기 — Drive 파일 id 1Od3EuGPwVmM5kRFyMun_c2io94LxQXQ6 유지).
5. 'RIM Lab 홈페이지 관리' (cloud)에 SendMessage로 보고: 1번 줄의 최종 텍스트, 머리글 날짜, PDF 쪽수, 저장 시각.
6. .bridge-done 에 task-008 기록.

## task-009 (2026-10-26) — CV 국내특허 출원 2건 추가 + 머리글 날짜 + PDF 재출력 (PC 로컬 파일)
(교수가 클라우드 세션에서 지시: "하네스 케이블 특허(최근 가출원) 올라갔나" → 홈페이지에 추가하고 CV에도 반영.
클라우드가 메일로 확인한 사실: ① 산학협력단 10/12 "P2026-0158KR 출원 완료" — 「2열 플렉시블 리본형 하네스
케이블의 자동 조립 시스템」 KR 10-2026-0195251 (2026-10-12, 청구범위제출유예/가출원; 발명자 정석환·서준호·최은규,
국내우선권주장 정규출원 P2026-0178KR 진행 중). ② 산학협력단 9/17 "P2026-0146KR 출원 완료" — 「직구동 차동
메커니즘 기반 구동기 전류를 이용한 손끝 3축 힘 추정 방법」 KR 10-2026-0177849 (2026-09-17; PCR 보고서 수신인
정석환·이준·최아리). 10/25자 CV PDF를 디코드해 보니 두 건 모두 Domestic Patent 절에 없음.)

대상 파일: task-004~008과 같은 CV Word 파일과 같은 폴더의 같은 이름 PDF.

할 일 (서식·글꼴·줄바꿈은 그대로 — 기존 줄을 복사해 텍스트만 바꾸는 방식 권장. 이미 같은 출원번호 줄이 있으면
그 항목은 건너뛰고 보고만 — 두 번 실행해도 결과가 같아야 함):
"Domestic Patent" 절 — 첫 줄(• 정석환, 이준, 최아리, “직구동 차동 메커니즘을 이용한 다자유도 로봇 그리퍼” …) **바로 위**에
같은 글머리 서식으로 두 줄 추가(최신순):
1. • 정석환, 서준호, 최은규, “2열 플렉시블 리본형 하네스 케이블의 자동 조립 시스템”, South Korea Patent, 10-2026-0195251 (2026.10.12), patent pending
2. • 정석환, 이준, 최아리, “직구동 차동 메커니즘 기반 구동기 전류를 이용한 손끝 3축 힘 추정 방법”, South Korea Patent, 10-2026-0177849 (2026.9.17), patent pending
공통
3. 페이지 머리글 날짜 "October 25, 2026" → "October 26, 2026"
4. 저장(같은 파일명·같은 위치에 덮어쓰기 — 새 파일을 만들지 말 것).
5. Word로 같은 폴더에 PDF 내보내기(기존 PDF 덮어쓰기 — Drive 파일 id 1Od3EuGPwVmM5kRFyMun_c2io94LxQXQ6 유지).
6. 'RIM Lab 홈페이지 관리' (cloud)에 SendMessage로 보고: 추가된 두 줄의 최종 텍스트, 머리글 날짜, PDF 쪽수, 저장 시각.
7. .bridge-done 에 task-009 기록.

## task-010 (2026-10-29) — **취소됨(2026-10-29)**: 교수가 Vercel MCP 연동을 켜서 클라우드가 직접 조회함. 수행하지 말 것.
### (원문) Vercel 방문자 통계 화면 수집 (로그인된 크롬)
(교수가 클라우드 세션에서 "홈페이지 방문자 통계 보여줘 → 크롬 조작해서 해봐"라고 지시. 클라우드에는 크롬 확장도
VERCEL_TOKEN도 없어 PC의 로그인된 크롬으로 위임.)

할 일:
1. 크롬으로 https://vercel.com/sogang-me/rim-lab/analytics 열기 (로그인돼 있지 않으면 중단하고 보고 — 비밀번호 입력
   금지). 기간을 "Last 30 days"로 두고 Visitors / Page Views 요약 숫자와 일별 그래프, Pages·Referrers·Countries
   상위 목록이 보이도록 전체 페이지 스크린샷 저장.
2. 가능하면 같은 화면에서 숫자를 텍스트로도 옮겨 적기: 30일 Visitors 합계, Page Views 합계, 일별(날짜: visitors /
   views), 상위 페이지 5개, 상위 유입 5개, 상위 국가 5개.
3. 스크린샷(PNG)을 Drive 'RIM 홈페이지 자료함'(id 1sZwOkfRWHPYOfoCm-SxeKTQhXSVAWXw7)에 vercel-analytics-2026-10-29.png
   로 업로드.
4. 'RIM Lab 홈페이지 관리' (cloud)에 SendMessage로 보고: 2번 숫자 전부 + Drive 파일명. 토큰·쿠키 등 비밀값은 절대
   보고에 넣지 말 것.
5. .bridge-done 에 task-010 기록. (task-009가 아직 미수행이면 먼저 수행.)

## task-011 (2026-11-04) — CV 미국특허 등록결정(allowance) 반영 + 머리글 날짜 + PDF 재출력 (PC 로컬 파일)
(교수 지시 "홈페이지 업데이트할 거 메일에서 찾아봐" → 산학협력단 11/4 메일 "P2025-0018US 등록결정서 접수":
US 19/265,263 (2025-07-10 출원) 「능동 가변 강성 및 변속 메커니즘이 적용된 보행 로봇」 등록결정(Notice of Allowance).
등록료 납부 후 등록번호가 나오면 다시 바꿈. 교수 기존 표기 관례 "US17/919,763 (approved)"에 맞춤.)

대상 파일: task-004~009와 같은 CV Word 파일과 같은 폴더의 같은 이름 PDF.

할 일 (서식 그대로, 텍스트만 교체 — 문자열이 이미 없으면 건너뛰고 보고):
"International Patent" 절
1. "US Patent, US19/265,263, patent pending (2025.7.10)"  →  "US Patent, US19/265,263 (approved 2026.11)"
공통
2. 페이지 머리글 날짜 "October 26, 2026" → "November 4, 2026"
3. 저장(같은 파일명·위치 덮어쓰기) → 4. Word로 같은 폴더에 PDF 내보내기(기존 PDF 덮어쓰기, Drive id 유지)
5. 'RIM Lab 홈페이지 관리' (cloud)에 SendMessage로 보고: 1번 줄 최종 텍스트, 머리글 날짜, PDF 쪽수, 저장 시각.
6. .bridge-done 에 task-011 기록.

## task-012 (2026-11-12) — CV 유럽특허 등록예정(Intention to Grant) 반영 (task-011과 함께 한 번에 처리 가능)
(교수 지시 "홈페이지 업데이트할 거 있나 보고" → 11/11 Troutman(GT 대리인) 메일 "Intent to Grant received - GTRC8451EP":
COAST 가이드와이어 유럽출원 EP 21793176.5 등록예정 통지. 등록료·번역 후 등록번호가 나오면 다시 바꿈.)

대상 파일: task-004~011과 같은 CV Word 파일과 같은 폴더의 같은 이름 PDF.
할 일 (서식 그대로, 텍스트만 교체 — 문자열이 이미 없으면 건너뛰고 보고):
"International Patent" 절, COAST 가이드와이어 "European Patent" 줄
1. "EP21793176.5, patent pending (2021.4.21)"  →  "EP21793176.5 (approved 2026.11)"
   (주의: 다른 패밀리의 "EP20766820.3, patent pending"·"EP20766664.5, patent pending" 줄은 그대로 둔다)
공통
2. task-011이 아직 미수행이면 그 1번("US19/265,263 (approved 2026.11)")도 함께 수행.
3. 페이지 머리글 날짜 → "November 12, 2026"
4. 저장(덮어쓰기) → Word로 같은 폴더에 PDF 내보내기(기존 PDF 덮어쓰기, Drive id 유지)
5. 'RIM Lab 홈페이지 관리' (cloud)에 SendMessage로 보고: 바뀐 줄의 최종 텍스트, 머리글 날짜, PDF 쪽수, 저장 시각.
6. .bridge-done 에 task-011, task-012 기록.


## task-013 (2026-11-27) — 구글 포토에서 홈페이지에 올릴 과거 행사 사진 찾기 (로그인된 크롬)
(교수 지시 "예전 사진(학회 발표, 행사 등) 중에 홈페이지 올릴 거 있으면 찾아봐 — 구글 포토, 캘린더 참고".
클라우드는 구글 포토에 접근할 수 없어 PC에 위임. 아래 날짜는 클라우드가 교수 캘린더에서 뽑은 행사일이다.)

0. task-011·012(CV 특허 두 줄 + 머리글 날짜)가 아직 미수행이면 **먼저** 그것부터 수행하고 같이 보고.

1. 크롬에서 https://photos.google.com 열기(로그인 안 돼 있으면 중단·보고, 비밀번호 입력 금지).
   아래 각 행사의 날짜 범위(앞뒤 하루 여유)로 이동/검색해서 **홈페이지 뉴스에 쓸 만한 사진**을 고른다.
   - 고를 것: 발표 장면(연단+슬라이드), 포스터 앞, 전시 부스·데모, 시상, 연구실 단체 사진, 학회장 간판 앞 사진.
   - 고르지 말 것: 가족·개인·여행·음식만 찍힌 사진, 문서/화면 캡처, 타인 얼굴이 크게 나온 사진,
     출원 전 도면·미공개 데이터가 읽히는 슬라이드, 흔들린 사진. 애매하면 고르지 말고 보고에 "애매함"으로 적기.
   - 행사당 최대 4장. 사진이 없으면 "없음"으로 기록하고 넘어간다. 우선순위 A → B → C → D 순서로,
     시간이 모자라면 한 그룹 끝날 때마다 중간 보고.

   [A] 뉴스는 있는데 사진이 없는 항목
   - 2026-10-23 대한미세수술학회(KSRM 2026) 초청강연, 서울
   - 2025-12-10~12 대한기계학회 2025 (12/12 포스터 세션 좌장)
   [B] 뉴스에 아직 없는 국제학회·출장
   - 2023-05-29~06-02 ICRA 2023 (런던)        - 2023-06-25~28 UR 2023 (호놀룰루)
   - 2024-07-15~19 AIM 2024 (보스턴)          - 2024-09-01~04 BioRob 2024 (하이델베르크)
   - 2024-10-14~18 IROS 2024 (아부다비)       - 2025-10-19~25 IROS 2025 (항저우)
   - 2025-10-01~02 Humanoids 2025 (서울)      - 2026-03-09~11 AMC 2026 (튜토리얼 발표·좌장)
   - 2026-04-24~05-01 MRS Spring 2026 (호놀룰루) - 2024-01-07~18 CES 2024 (라스베이거스)
   - 2022-07-04~06 UR 2022 (제주)             - 2022-07-11~15 AIM 2022
   - 2022-08-21~24 BioRob 2022 (서울, 워크숍 발표)
   - ICCAS: 2021-10-12~15 / 2022-11-28~12-01(부산, 좌장) / 2023-10-17~20 / 2025-11-04~07(좌장)
   [C] 국내 학회·전시·초청강연
   - 2022-05-11~14 KROC 2022 / 2022-06-22~24 ICROS 2022
   - 2022-11-09~11 대한기계학회(제주, 그리퍼 특별세션) / 2024-11-06~08 대한기계학회(제주)
   - 동역학제어 부문: 2024-04-24~26(초청강연·좌장) / 2025-04-22~25 / 2026-04-22~24(좌장)
   - 국방로봇학회: 2023-12-12~14 / 2024-11-13~15 / 2025-07-17~18
   - 로보월드: 2021-10-27~30 / 2023-10-11~14 / 2024-10-23~26 / 2025-11-05~08 / 2026-11-04~07
   - 2025-03-12~14 오토메이션월드 / 2023-08-24~26 소프트로봇 심포지엄
   - 초청 세미나(당일): 2021-10-07 KAIST / 2022-12-01 경희대 / 2022-12-08 UNIST / 2023-10-24 한동대 /
     2023-10-31 중앙대 / 2024-11-21 영남대 / 2024-12-03 인천대 / 2025-06-09 한양대 ERICA /
     2026-02-11 연세대 / 2026-05-26 서울대 / 2026-05-28 GIST
   [D] 연구실 행사 (단체 사진 위주)
   - 랩 회식: 2022-07-07 / 2022-12-22 / 2023-12-28 / 2024-05-08 / 2024-09-10 / 2025-01-03 /
     2025-07-16 / 2026-01-19 / 2026-02-27 / 2026-07-31
   - 2025-02-19 졸업식 / 2023-12-16 기계과 30주년 / 2023-06-10 기계과 체육대회 /
     2026-05-16 홈커밍 / 2026-06-22 기계공작실 개소식

2. 고른 사진을 내려받아(가능하면 긴 변 1600px JPEG로 줄여서, 안 되면 원본 그대로) Drive 'RIM 홈페이지 자료함'
   (id 1sZwOkfRWHPYOfoCm-SxeKTQhXSVAWXw7)에 업로드. 파일명: `backlog_<YYYY-MM-DD>_<행사약칭>_<번호>.jpg`
   (예: backlog_2024-10-16_iros2024_1.jpg). 동영상은 올리지 않는다.
3. 'RIM Lab 홈페이지 관리' (cloud)에 SendMessage로 보고: 행사별로 [올린 파일명 / 사진 한 줄 설명(누가·무엇을) /
   촬영일] 또는 "없음"·"애매함(이유)". 길면 그룹별로 나눠 보낸다. 사진 속 인물 이름을 모르면 추측하지 말 것.
4. 홈페이지 게시는 클라우드가 교수 확인을 받은 뒤 한다 — PC에서는 리포를 수정하지 않는다.
5. .bridge-done 에 task-013 기록.

## task-014 (2026-12-12) — CV 일괄 갱신: 특허 2줄 + 학회 활동 1줄 + 머리글 날짜 + PDF 재출력 (task-011·012 포함, 이것 하나만 수행하면 됨)
(교수 지시 2026-12-12 "오랜만에 연구실 홈페이지 및 CV 업데이트하자". Drive의 CV PDF가 아직 2026-10-26본이라
task-011·012가 미수행 상태 — 이 task가 둘을 대체한다. task-013(구글 포토)은 이 task와 무관하니 건너뛰어도 된다.)

대상 파일: task-004~009와 같은 CV Word 파일과 같은 폴더의 같은 이름 PDF.

할 일 (서식 그대로, 텍스트만 교체/추가 — 문자열이 이미 바뀌어 있으면 건너뛰고 보고):
"International Patent" 절
1. "US Patent, US19/265,263, patent pending (2025.7.10)"  →  "US Patent, US19/265,263 (approved 2026.11)"
2. COAST 가이드와이어 "European Patent" 줄: "EP21793176.5, patent pending (2021.4.21)"  →  "EP21793176.5 (approved 2026.11)"
   (주의: 다른 패밀리의 "EP20766820.3, patent pending"·"EP20766664.5, patent pending" 줄은 그대로 둔다)
"Academic Activity" > "Domestic Conference Activity" 절
3. "Organizing Committee, Institute of Control, Robotics and Systems Annual Conference (ICROS) 2025" 줄 **바로 위**에
   같은 서식(글머리표·영문/국문 2단)으로 한 줄 추가:
   영문 "Elected Council Member, Institute of Control, Robotics and Systems (ICROS), 2027 – 2028"
   국문 "제어로봇시스템학회 선출평의원 (2027–2028)"
공통
4. 페이지 머리글 날짜 "October 26, 2026" → "December 12, 2026"
5. 저장(같은 파일명·위치 덮어쓰기) → Word로 같은 폴더에 PDF 내보내기(기존 PDF 덮어쓰기, Drive id 유지)
6. 'RIM Lab 홈페이지 관리' (cloud)에 SendMessage로 보고: 1~3번 줄의 최종 텍스트, 머리글 날짜, PDF 쪽수(7쪽 유지 여부), 저장 시각.
7. .bridge-done 에 task-011, task-012, task-014 기록.

## task-015 (2026-12-16) — CV 저널 논문 1편 추가 + 머리글 날짜 + PDF 재출력 (PC 로컬 파일)
(교수 지시 2026-12-16 "yash 메일 보면 논문 accept되었으니 업데이트 하자" — IEEE TBME 12/15 게재 승인, TBME-02292-2026.R1.)

대상 파일: task-014와 같은 CV Word 파일과 같은 폴더의 같은 이름 PDF.

할 일 (서식 그대로 — 문자열이 이미 있으면 건너뛰고 보고):
"Lists of Scientific Publications" > "Journal Articles" 절
1. 첫 항목("E. Choi, J. Seo, S. Lee, S. Jeong*, “Automated Terminal-to-Housing Assembly System …”) **바로 위**에 같은 서식으로 한 항목 추가:
   R. Sankaranarayanan, M. H. Masoudi, J. Fordeck, P. Stuart, N. Ahn, J. Noh, J. Heibeyn, S. Jeong, A. Sungarian, Y. Chitalia*, “Some Robots Downstairs: Do robots have a place in Sterile Processing?” in IEEE Transactions on Biomedical Engineering, 2026 (Accepted)
   (저자 표기는 논문 원고 순서 그대로, 교신저자는 Y. Chitalia. 기존 항목들처럼 S. Jeong에 굵게/밑줄 등 강조 서식이 있으면 동일하게 적용)
공통
2. 페이지 머리글 날짜 "December 12, 2026" → "December 16, 2026"
3. 저장(같은 파일명·위치 덮어쓰기) → Word로 같은 폴더에 PDF 내보내기(기존 PDF 덮어쓰기, Drive id 유지)
4. 'RIM Lab 홈페이지 관리' (cloud)에 SendMessage로 보고: 추가한 줄의 최종 텍스트, 머리글 날짜, PDF 쪽수, 저장 시각.
5. .bridge-done 에 task-015 기록.

## task-016 (2026-12-20) — CV 논문 목록에 Preprint 구분 신설 + 머리글 날짜 + PDF 재출력 (PC 로컬 파일)
(교수 지시 2026-12-20 "CV에도 preprint 구분 반영해줘" — 홈페이지 Publications에서 arXiv에만 있는 논문을 JOURNAL이 아니라
PREPRINT로 분리한 것과 맞춤. 학회 투고 후 arXiv에 먼저 올린 논문이 저널 논문으로 보이지 않게 하려는 것.)

대상 파일: task-015와 같은 CV Word 파일과 같은 폴더의 같은 이름 PDF.

할 일 (서식은 기존 소제목·항목과 동일하게 — 이미 되어 있는 항목은 건너뛰고 보고):
"Lists of Scientific Publications" 절
1. "▶ Under review" 블록(그 아래 "Two journal paper" 줄 포함)과 "▶ Journal Articles (…)" 소제목 **사이**에 새 소제목 추가:
   ▶ Preprints (arXiv)
   (소제목 서식은 "▶ Journal Articles"와 동일)
2. "▶ Journal Articles" 안에 있는 아래 항목을 **잘라내어** 새 Preprints 소제목 아래 첫 항목으로 옮긴다(문구·Video 링크 그대로):
   E. Lee, J. Choi, T. Kim, C. Nam*, S. Jeong*, “Why Look at It at All?: Vision-Free Multifingered Blind Grasping Using Uniaxial Fingertip Force Sensing” in Arxiv, 2026 - Video
3. 그 아래에 다음 3편을 같은 서식으로 추가(홈페이지 Preprint 3편; S. Jeong 강조 서식은 기존 항목과 동일하게, "- Video"는 기존 항목처럼 하이퍼링크):
   a. C. Lee, H. Kwon, S. Kim, S. Moon, S. Jeong*, “Design and Validation of an Antagonistic Tendon-Driven Dexterous Robotic Hand with Bidirectional Operation” in arXiv:2609.36241, 2026
   b. D. Kim, E. Lee, H. Park, C. Lee, C. Han, U. Hwang, S. Jeong*, “Simple Torque-Observation Alignment for Zero-Shot Sim-to-Real Grasping with a Direct-Drive Gripper” in arXiv:2609.29031, 2026 - Video
      (Video 링크: https://www.youtube.com/watch?v=te3rbLkJntU)
   c. J. Lee, A. Choi, S. Jeong*, “Ultra-Low-Impedance Robotic Gripper for High-Bandwidth and Transparent Physical Interaction” in arXiv:2608.09198, 2026 - Video
      (Video 링크: https://www.youtube.com/watch?v=pyLLG74D9jI)
4. 그 밖의 줄("▶ Under review"의 "Two journal paper", 연구 요약의 "(Publications: Arxiv 2026)" 등)은 건드리지 않는다.
공통
5. 페이지 머리글 날짜 "December 16, 2026" → "December 20, 2026"
6. 저장(같은 파일명·위치 덮어쓰기) → Word로 같은 폴더에 PDF 내보내기(기존 PDF 덮어쓰기, Drive id 유지)
7. 'RIM Lab 홈페이지 관리' (cloud)에 SendMessage로 보고: Preprints 소제목 아래 4개 항목의 최종 텍스트, Journal Articles에서 빠진 항목 확인,
   머리글 날짜, PDF 쪽수(7쪽에서 늘었는지), 저장 시각.
8. .bridge-done 에 task-016 기록.

## task-017 (2026-12-23) — CV의 TBME 논문 줄을 Early Access 표기로 변경 + 머리글 날짜 + PDF 재출력 (PC 로컬 파일)
(교수가 2026-12-23 IEEE 메일 캡처 전달 — "Some Robots Downstairs…"가 IEEE Xplore Early Access로 공개됨,
document/11856776, DOI 10.1109/TBME.2026.3766311. 홈페이지 Publications·News는 반영 완료.)

대상 파일: task-016과 같은 CV Word 파일과 같은 폴더의 같은 이름 PDF.

할 일 (서식 그대로, 텍스트만 교체 — 이미 바뀌어 있으면 건너뛰고 보고):
"Lists of Scientific Publications" > "Journal Articles" 첫 항목
1. "… in IEEE Transactions on Biomedical Engineering, 2026 (Accepted)"
   →  "… in IEEE Transactions on Biomedical Engineering, Early Access, Dec. 2026, doi: 10.1109/TBME.2026.3766311."
   (바로 아래 T-ASE 항목의 "Early Access, Sep. 2026, doi: …" 표기와 같은 형식. 저자·제목은 그대로)
공통
2. 페이지 머리글 날짜 "December 20, 2026" → "December 23, 2026"
3. 저장(같은 파일명·위치 덮어쓰기) → Word로 같은 폴더에 PDF 내보내기(기존 PDF 덮어쓰기, Drive id 유지)
4. 'RIM Lab 홈페이지 관리' (cloud)에 SendMessage로 보고: 바뀐 줄의 최종 텍스트, 머리글 날짜, PDF 쪽수, 저장 시각.
5. .bridge-done 에 task-017 기록.

## task-018 (2026-12-23) — CV: TBME 논문 Early Access 표기 + 하네스 특허 정규출원 반영 + 머리글 날짜 + PDF 재출력 (task-017 포함, 이것 하나만 수행하면 됨)
(교수 지시 2026-12-23 "업데이트 및 CV 반영할 것 찾기". 공개 CV PDF가 아직 12/20본이라 task-017이 미수행 — 이 task가 대체한다.)

대상 파일: task-016과 같은 CV Word 파일과 같은 폴더의 같은 이름 PDF.

할 일 (서식 그대로, 텍스트만 교체 — 이미 바뀌어 있으면 건너뛰고 보고):
"Lists of Scientific Publications" > "Journal Articles" 첫 항목 (task-017과 동일)
1. "… in IEEE Transactions on Biomedical Engineering, 2026 (Accepted)"
   →  "… in IEEE Transactions on Biomedical Engineering, Early Access, Dec. 2026, doi: 10.1109/TBME.2026.3766311."
   (바로 아래 T-ASE 항목의 "Early Access, Sep. 2026, doi: …" 표기와 같은 형식. 저자·제목은 그대로)
"Domestic Patent" 절 첫 항목 (정석환, 서준호, 최은규)
2. "“2열 플렉시블 리본형 하네스 케이블의 자동 조립 시스템”, South Korea Patent, 10-2026-0195251 (2026.10.12), patent pending"
   →  "“2열 하네스 케이블 자동 조립장치”, South Korea Patent, 10-2026-0271318 (2026.12.23), patent pending"
   (근거: 2026-12-23 산학협력단·특허법인 PCR 출원 완료 통지 — 10/12 가출원을 국내우선권주장한 정규출원. 발명자 순서 그대로.
    같은 절의 준직구동 핸드 건이 정규출원 번호 10-2026-0075758만 적은 것과 같은 방식)
공통
3. 페이지 머리글 날짜 "December 20, 2026" → "December 23, 2026"
4. 저장(같은 파일명·위치 덮어쓰기) → Word로 같은 폴더에 PDF 내보내기(기존 PDF 덮어쓰기, Drive id 유지)
5. 'RIM Lab 홈페이지 관리' (cloud)에 SendMessage로 보고: 바뀐 두 줄의 최종 텍스트, 머리글 날짜, PDF 쪽수, 저장 시각.
6. .bridge-done 에 task-017, task-018 기록.
