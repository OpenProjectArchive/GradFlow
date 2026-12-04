// GradFlow — 입시 일정 데이터
// 각 대학원 공식 모집요강/홈페이지를 직접 조사해 작성·갱신
// 직접 추가 가능: 아래 배열에 항목 추가하면 자동 반영
//
// confirmed: false 인 항목은 2027 전형 일정이 아직 확인되지 않아
// 날짜를 비워두고 "일정 미확인" 뱃지로 표시돼요. 공식 모집요강이 나오면 날짜를 채워주세요.
// domain: "ai" | "brain" — 필터링에 사용

const ADMISSIONS = [
  // ══════════════════════ AI 대학원·학과 ══════════════════════════════════
  // ── KAIST ─────────────────────────────────────────────────────────────
  {
    id: "kaist-ai-spring1",
    uni: "KAIST", dept: "김재철AI대학원", type: "봄학기 1차", domain: "ai",
    apply_start: "2026-06-29", apply_end: "2026-07-08",
    interview: "2026-08-08", result: "2026-09-17",
    next: { label: "봄학기 2차", apply_start: "2026-11-01", apply_end: "2026-11-11", result: "2027-01-07" },
    links: [
      { label: "입시 일정 공지", url: "https://gsai.kaist.ac.kr/admission" },
      { label: "입학본부", url: "https://admission.kaist.ac.kr" },
    ],
    note: "석박통합·박사는 지원 전 지도교수 컨택 필수. 지도의향확인서는 원서 마감 후 개별 안내.",
    color: "#4f46e5",
  },
  {
    id: "kaist-dept-spring1",
    uni: "KAIST", dept: "일반학과 (전산학부·전기전자 등)", type: "봄학기 1차", domain: "ai",
    apply_start: "2026-06-29", apply_end: "2026-07-08",
    interview: "2026-08-08", result: "2026-09-17",
    next: null,
    links: [
      { label: "김재철AI대학원 공지", url: "https://gsai.kaist.ac.kr/admission" },
      { label: "입학본부", url: "https://admission.kaist.ac.kr" },
    ],
    note: "2단계 면접은 8/8~8/18 중 하루, 학과가 지원자에게 개별 통보.",
    color: "#4f46e5",
  },

  // ── POSTECH ───────────────────────────────────────────────────────────
  {
    id: "postech-ai-2nd",
    uni: "POSTECH", dept: "인공지능대학원", type: "일반전형 2차", domain: "ai",
    apply_start: "2026-07-06", apply_end: "2026-09-11",
    interview: "2026-10-15", result: "2026-11-19",
    next: null,
    links: [
      { label: "인공지능대학원 입학정보", url: "https://ai.postech.ac.kr/admission" },
      { label: "모집요강 PDF", url: "https://admission.postech.ac.kr" },
      { label: "1단계 합격자 발표 공고", url: "https://admission.postech.ac.kr" },
    ],
    note: "원서 9/11 18:00 마감, 1단계 발표 10/8 19:00, 비대면 면접 10/15·구술시험 10/16 11:00. 지도교수 선정 10/21~11/4, 최종 발표 11/19 14:00.",
    color: "#0891b2",
  },
  {
    id: "postech-dept-2nd",
    uni: "POSTECH", dept: "일반학과 (컴공·전자전기 등)", type: "일반전형 2차", domain: "ai",
    apply_start: "2026-07-06", apply_end: "2026-09-11",
    interview: "2026-10-13", result: "2026-11-19",
    next: null,
    links: [
      { label: "모집요강", url: "https://admission.postech.ac.kr" },
      { label: "1단계 합격자 발표 및 면접 일정", url: "https://admission.postech.ac.kr" },
    ],
    note: "컴공 10/16, 전자전기 10/13~10/23, 산업경영·수학 10/23, 기계공학 10/30. 최종 11/19 14:00 공통.",
    color: "#0891b2",
  },

  // ── 서울대 ────────────────────────────────────────────────────────────
  {
    id: "snu-ai-spring",
    uni: "서울대", dept: "AI대학원 (AI학과)", type: "전기모집", domain: "ai",
    apply_start: "2026-09-28", apply_end: "2026-10-02",
    interview: "2026-10-30", result: "2026-11-19",
    quota: { master: 46, integrated: 68, phd: 19 },
    next: { label: "후기모집", apply_start: "2027-04-01", apply_end: "2027-04-07", result: "2027-06-11" },
    links: [
      { label: "AI대학원 전기 모집 안내", url: "https://gsai.snu.ac.kr" },
      { label: "1단계 합격자 발표 공고", url: "https://gsai.snu.ac.kr" },
      { label: "서울대 대학원 전기 모집요강", url: "https://graduate.snu.ac.kr" },
      { label: "입학본부", url: "https://admission.snu.ac.kr" },
    ],
    note: "기존 인공지능 협동과정·데이터사이언스학과·지능정보융합학과를 AI학과로 통합 모집. 접수 마감 17:00, 서류 10/6 17:00(우편). 충원 합격자 발표 2027-02-12.",
    color: "#dc2626",
  },
  {
    id: "snu-dept-spring",
    uni: "서울대", dept: "일반학과 (기계·전기·정보·산업 등)", type: "전기모집", domain: "ai",
    apply_start: "2026-09-28", apply_end: "2026-10-02",
    interview: "2026-10-16", result: "2026-11-19",
    next: null,
    links: [
      { label: "서울대 대학원 전기 모집안내", url: "https://graduate.snu.ac.kr" },
      { label: "입학본부", url: "https://admission.snu.ac.kr" },
    ],
    note: "원서 9/28 10:00~10/2 17:00, 서류는 10/6 17:00까지 행정실 도착분. 면접은 학과별(기계·전기정보·산업공학 10/16). 최종 11/19.",
    color: "#dc2626",
  },

  // ── 고려대 ────────────────────────────────────────────────────────────
  {
    id: "korea-ai-spring",
    uni: "고려대", dept: "인공지능학과", type: "전기 내국인전형", domain: "ai",
    apply_start: "2026-09-29", apply_end: "2026-10-07",
    interview: "2026-11-14", result: "2026-12-10",
    next: null,
    links: [
      { label: "2027학년도 전기 내국인전형 신입학 안내", url: "https://graduate.korea.ac.kr" },
      { label: "정보대학 입학시험 안내", url: "https://info.korea.ac.kr" },
      { label: "구술시험 일정·장소", url: "https://info.korea.ac.kr" },
      { label: "입학본부", url: "https://graduate.korea.ac.kr" },
    ],
    note: "원서 10/7 17:00 마감, 서류 10/8 17:00. 구술 11/14(정보대학 08:40까지 입실). 합격 발표 12/10 10:00, 대학원 홈페이지 '합격자 조회'.",
    color: "#059669",
  },
  {
    id: "korea-dept-spring",
    uni: "고려대", dept: "일반학과 (컴공·전기전자·산업경영 등)", type: "전기 내국인전형", domain: "ai",
    apply_start: "2026-09-29", apply_end: "2026-10-07",
    interview: "2026-11-14", result: "2026-12-10",
    next: null,
    links: [
      { label: "2027학년도 전기 내국인전형 신입학 안내", url: "https://graduate.korea.ac.kr" },
      { label: "구술시험 안내", url: "https://info.korea.ac.kr" },
      { label: "입학본부", url: "https://graduate.korea.ac.kr" },
    ],
    note: "원서 10/7 17:00 마감, 서류 10/8 17:00. 구술시험 11/14(시작시각·장소 학과별). 합격 발표 12/10 10:00. 정보보호대학원 동일 일정.",
    color: "#059669",
  },

  // ── 성균관대 ──────────────────────────────────────────────────────────
  {
    id: "skku-ai-spring",
    uni: "성균관대", dept: "인공지능대학원", type: "전기 일반전형", domain: "ai",
    apply_start: "2026-09-23", apply_end: "2026-10-13",
    interview: "2026-10-24", result: "2026-11-12",
    next: { label: "전기 수시전형", apply_start: "2026-11-24", apply_end: "2026-12-02", result: "2027-01-05" },
    links: [
      { label: "2027학년도 전기 일반전형 모집 안내", url: "https://graduate.skku.edu" },
      { label: "인공지능학과 입학안내", url: "https://ai.skku.edu" },
      { label: "전기 수시전형 모집 안내", url: "https://graduate.skku.edu" },
      { label: "입학본부", url: "https://graduate.skku.edu" },
    ],
    note: "접수 마감 10/13 20:00(18:00에서 연장), 서류 우편·방문 10/14까지. 서류합격 10/21 17:00, 면접 10/24, 최종 11/12 17:00. 전기 수시전형은 별도 진행.",
    color: "#7c3aed",
  },

  // ── 한양대(서울) ──────────────────────────────────────────────────────
  {
    id: "hanyang-ai-spring",
    uni: "한양대", dept: "인공지능대학원", type: "전기 특별전형", domain: "ai",
    apply_start: "2026-10-12", apply_end: "2026-10-15",
    interview: "2026-11-07", result: "2026-11-20",
    next: null,
    links: [
      { label: "2027학년도 일반대학원 전기 특별전형 모집요강", url: "https://graduate.hanyang.ac.kr" },
      { label: "입학본부", url: "https://graduate.hanyang.ac.kr" },
    ],
    note: "접수 10/15 17:00 마감, 서류 10/21 소인분까지 등기우편만. 면접 11/7 학과별, 합격 발표 11/20 14:00.",
    color: "#ea580c",
  },

  // ── 중앙대 ────────────────────────────────────────────────────────────
  {
    id: "cau-ai-spring",
    uni: "중앙대", dept: "AI대학원", type: "전반기 일반전형", domain: "ai",
    apply_start: "2026-10-16", apply_end: "2026-10-26",
    interview: "2026-11-21", result: "2026-12-10",
    next: null,
    links: [
      { label: "2027학년도 전반기 대학원 일반전형 모집요강", url: "https://graduate.cau.ac.kr" },
      { label: "모집요강 PDF", url: "https://graduate.cau.ac.kr" },
      { label: "입학본부", url: "https://graduate.cau.ac.kr" },
    ],
    note: "접수 10/26 23:59 마감, 서류 10/27 17:00(우편 소인 인정). 면접 11/21 ZOOM 온라인(공학계열). 합격 발표 12/10 16:00, 개별 통지 없음.",
    color: "#b45309",
  },

  // ── 연세대 ────────────────────────────────────────────────────────────
  {
    id: "yonsei-ai-spring",
    uni: "연세대", dept: "인공지능학과 (일반대학원)", type: "전기 일반전형", domain: "ai",
    apply_start: "2026-10-07", apply_end: "2026-10-14",
    interview: "2026-11-14", result: "2026-12-04",
    next: { label: "후기 일반전형", apply_start: "2027-04-06", apply_end: "2027-04-13", result: "2027-06-04" },
    links: [
      { label: "2027학년도 전기 일반전형 입시일정", url: "https://graduate.yonsei.ac.kr/graduate/admission/general_schedule.do" },
      { label: "전기 대학원 일반전형 요강 PDF", url: "https://graduate.yonsei.ac.kr/_res/graduate/etc/s_guide_2027-1.pdf" },
      { label: "입학본부", url: "https://graduate.yonsei.ac.kr" },
      { label: "대학원 입시 안내", url: "https://cais.yonsei.ac.kr/csai/educate/entracneInfo.do" },
    ],
    note: "서울캠퍼스 일반전형. 접수 10/14 17:00 마감. 최종 합격자 발표 12/4(금) 17:00.",
    color: "#1d4ed8",
  },
  {
    id: "yonsei-dept-spring",
    uni: "연세대", dept: "일반대학원 (전기전자·산업공학·컴공 등)", type: "전기 일반전형", domain: "ai",
    apply_start: "2026-10-07", apply_end: "2026-10-14",
    interview: "2026-11-14", result: "2026-12-04",
    next: { label: "후기 일반전형", apply_start: "2027-04-06", apply_end: "2027-04-13", result: "2027-06-04" },
    links: [
      { label: "2027학년도 전기 일반전형 입시일정", url: "https://graduate.yonsei.ac.kr/graduate/admission/general_schedule.do" },
      { label: "전기 대학원 일반전형 요강 PDF", url: "https://graduate.yonsei.ac.kr/_res/graduate/etc/s_guide_2027-1.pdf" },
      { label: "입학본부", url: "https://graduate.yonsei.ac.kr" },
    ],
    note: "접수 10/7 10:00~10/14 17:00. 구술 대상자 발표 11/6, 최종 발표 12/4 17:00. 구술시험은 학과별(대부분 11/14). 시스템반도체공학과는 계약학과 별도 전형.",
    color: "#1d4ed8",
  },

  // ── GIST ──────────────────────────────────────────────────────────────
  {
    id: "gist-ai-spring2",
    uni: "GIST", dept: "AI학과", type: "봄학기 2차", domain: "ai",
    apply_start: "2026-10-12", apply_end: "2026-10-21",
    interview: "2026-11-18", result: "2026-12-04",
    next: { label: "가을학기", apply_start: "2027-04-12", apply_end: "2027-04-21", result: "2027-06-04" },
    links: [
      { label: "2027학년도 봄학기 2차 전형일정", url: "https://www.gist.ac.kr/kr/html/sub05/050201.html" },
      { label: "봄학기(1·2차) 모집요강 PDF", url: "https://www.gist.ac.kr" },
      { label: "입학본부", url: "https://www.gist.ac.kr" },
    ],
    note: "접수 10/12 09:00~10/21 23:59, 증빙서류 10/22 18:00. 서류 발표 11/11 17:00, 최종 발표 12/4 17:00.",
    color: "#0d9488",
  },

  // ── UNIST ─────────────────────────────────────────────────────────────
  {
    id: "unist-ai-spring2",
    uni: "UNIST", dept: "인공지능대학원", type: "전기 2차", domain: "ai",
    apply_start: "2026-10-06", apply_end: "2026-10-15",
    interview: "2026-11-27", result: "2026-12-22",
    next: null,
    links: [
      { label: "2027학년도 전기2차 주요 일정", url: "https://www.unist.ac.kr/admission" },
      { label: "전기2차 모집요강", url: "https://www.unist.ac.kr/admission" },
      { label: "입학본부", url: "https://www.unist.ac.kr/admission" },
    ],
    note: "접수 마감 10/15 18:00, 서류 제출 10/16 18:00. 면접 11/27~12/8 중 학과별, 1단계 합격자에게 개별 통지. 최종 12/22 14:00.",
    color: "#7c3aed",
  },

  // ── 경희대 (AI융합혁신대학원, 2022 과기정통부 선정) ──────────────────
  {
    id: "khu-ai-unconfirmed",
    uni: "경희대", dept: "일반대학원 인공지능학과", type: "모집요강 미확인", domain: "ai",
    confirmed: false,
    apply_start: null, apply_end: null, interview: null, result: null,
    next: null,
    links: [
      { label: "일반대학원 홈페이지", url: "https://gskh.khu.ac.kr" },
      { label: "인공지능학과(컴퓨터공학부)", url: "https://ce.khu.ac.kr" },
    ],
    note: "2022년 과기정통부 AI융합혁신대학원 사업 선정. 2027학년도 전형 일정은 아직 확인 못했어요 — 대학원 홈페이지에서 최신 모집요강을 확인하세요.",
    color: "#15803d",
  },

  // ── 이화여대 (AI융합혁신대학원, 2022 선정) ───────────────────────────
  {
    id: "ewha-ai-unconfirmed",
    uni: "이화여대", dept: "AI융합혁신대학원", type: "모집요강 미확인", domain: "ai",
    confirmed: false,
    apply_start: null, apply_end: null, interview: null, result: null,
    next: null,
    links: [
      { label: "대학원 입학 안내", url: "https://admission.ewha.ac.kr" },
    ],
    note: "2022년 과기정통부 AI융합혁신대학원 사업 선정. 2027학년도 전형 일정은 아직 확인 못했어요.",
    color: "#be185d",
  },

  // ── 인하대 (AI융합혁신대학원, 2022 선정) ─────────────────────────────
  {
    id: "inha-ai-unconfirmed",
    uni: "인하대", dept: "인공지능융합연구센터·융합대학원", type: "모집요강 미확인", domain: "ai",
    confirmed: false,
    apply_start: null, apply_end: null, interview: null, result: null,
    next: null,
    links: [
      { label: "AI융합연구센터·융합대학원", url: "https://aix.inha.ac.kr" },
    ],
    note: "2022년 과기정통부 AI융합혁신대학원 사업 선정(제조·물류·로봇 특화). 2027학년도 전형 일정은 아직 확인 못했어요.",
    color: "#0369a1",
  },

  // ── 충남대 (AI융합혁신대학원, 2022 선정) ─────────────────────────────
  {
    id: "cnu-ai-unconfirmed",
    uni: "충남대", dept: "AI융합혁신대학원", type: "모집요강 미확인", domain: "ai",
    confirmed: false,
    apply_start: null, apply_end: null, interview: null, result: null,
    next: null,
    links: [
      { label: "대학원 홈페이지", url: "https://graduate.cnu.ac.kr" },
    ],
    note: "2022년 과기정통부 AI융합혁신대학원 사업 선정. 2027학년도 전형 일정은 아직 확인 못했어요.",
    color: "#854d0e",
  },

  // ── 한양대 ERICA (AI융합혁신대학원, 2022 선정) ───────────────────────
  {
    id: "hanyang-erica-ai-unconfirmed",
    uni: "한양대 ERICA", dept: "인공지능학과", type: "모집요강 미확인", domain: "ai",
    confirmed: false,
    apply_start: null, apply_end: null, interview: null, result: null,
    next: null,
    links: [
      { label: "ERICA 대학원 홈페이지", url: "https://graduate.hanyang.ac.kr" },
    ],
    note: "2022년 과기정통부 AI융합혁신대학원 사업 선정. 서울캠퍼스 인공지능대학원과는 별개 전형. 2027학년도 일정 미확인.",
    color: "#c2410c",
  },

  // ── 광운대 (일반대학원 인공지능융합학과) ─────────────────────────────
  {
    id: "kw-ai-unconfirmed",
    uni: "광운대", dept: "인공지능융합학과", type: "모집요강 미확인", domain: "ai",
    confirmed: false,
    apply_start: null, apply_end: null, interview: null, result: null,
    next: null,
    links: [
      { label: "일반대학원 홈페이지", url: "https://grad.kw.ac.kr" },
    ],
    note: "2027학년도 전형 일정은 아직 확인 못했어요 — 대학원 홈페이지에서 최신 모집요강을 확인하세요.",
    color: "#9333ea",
  },

  // ── 세종대 (인공지능데이터사이언스학과·지능정보융합학과) ──────────────
  {
    id: "sejong-ai-unconfirmed",
    uni: "세종대", dept: "인공지능데이터사이언스학과·지능정보융합학과", type: "모집요강 미확인", domain: "ai",
    confirmed: false,
    apply_start: null, apply_end: null, interview: null, result: null,
    next: null,
    links: [
      { label: "지능정보융합학과", url: "https://air.sejong.ac.kr" },
      { label: "대학원 홈페이지", url: "https://www.sejong.ac.kr" },
    ],
    note: "학부는 인공지능및로봇학과·인공지능데이터사이언스학과로 분리 운영. 대학원 전형명은 학교 대학원 학과 목록에서 확인 필요. 2027학년도 일정 미확인.",
    color: "#e11d48",
  },

  // ── 숭실대 (정보과학대학원 인공지능학과, 야간) ───────────────────────
  {
    id: "ssu-ai-unconfirmed",
    uni: "숭실대", dept: "정보과학대학원 인공지능학과", type: "모집요강 미확인", domain: "ai",
    confirmed: false,
    apply_start: null, apply_end: null, interview: null, result: null,
    next: null,
    links: [
      { label: "대학원 홈페이지", url: "https://graduate.ssu.ac.kr" },
    ],
    note: "정보과학대학원 소속 공학 석사(야간) 과정. 2027학년도 전형 일정은 아직 확인 못했어요.",
    color: "#6d28d9",
  },

  // ── 국민대 (AI·SW대학원) ──────────────────────────────────────────────
  {
    id: "kookmin-ai-unconfirmed",
    uni: "국민대", dept: "AI·SW대학원", type: "모집요강 미확인", domain: "ai",
    confirmed: false,
    apply_start: null, apply_end: null, interview: null, result: null,
    next: null,
    links: [
      { label: "AI·SW대학원 홈페이지", url: "https://gsai.kookmin.ac.kr/about" },
    ],
    note: "기존 일반대학원 컴퓨터공학전공·인공지능융합전공을 AI·SW대학원으로 통합. 2027학년도 전형 일정은 아직 확인 못했어요.",
    color: "#0e7490",
  },

  // ── 가톨릭대 (일반대학원 인공지능학과) ───────────────────────────────
  {
    id: "cuk-ai-unconfirmed",
    uni: "가톨릭대", dept: "인공지능학과", type: "모집요강 미확인", domain: "ai",
    confirmed: false,
    apply_start: null, apply_end: null, interview: null, result: null,
    next: null,
    links: [
      { label: "인공지능학과 홈페이지", url: "https://ai.catholic.ac.kr" },
    ],
    note: "일반대학원 소속. 2025년 AI화학공학전공 신설. 2027학년도 전형 일정은 아직 확인 못했어요.",
    color: "#4338ca",
  },

  // ── 아주대 (일반대학원 인공지능학과) ─────────────────────────────────
  {
    id: "ajou-ai-unconfirmed",
    uni: "아주대", dept: "인공지능학과", type: "모집요강 미확인", domain: "ai",
    confirmed: false,
    apply_start: null, apply_end: null, interview: null, result: null,
    next: null,
    links: [
      { label: "대학원 학과 목록", url: "https://ajou.ac.kr/gs/admission/department.do" },
      { label: "대학원 홈페이지", url: "https://www.ajou.ac.kr/gs/intro/greeting.do" },
    ],
    note: "일반대학원 소속. 2027학년도 전형 일정은 아직 확인 못했어요.",
    color: "#f0e6c5",
  },

  // ── 건국대 (일반대학원 인공지능학과) ─────────────────────────────
  {
    id: "konkuk-ai-unconfirmed",
    uni: "건국대", dept: "일반대학원 인공지능학과", type: "모집요강 미확인", domain: "ai",
    confirmed: false,
    apply_start: null, apply_end: null, interview: null, result: null,
    next: null,
    links: [
      { label: "대학원 홈페이지", url: "https://graduate.konkuk.ac.kr" },
    ],
    note: "일반대학원 소속. 2027학년도 전형 일정은 아직 확인 못했어요 — 대학원 홈페이지에서 최신 모집요강을 확인하세요.",
    color: "#dcc5f5",
  },

  // ── 경북대 (일반대학원 인공지능학과) ─────────────────────────────
  {
    id: "knu-ai-unconfirmed",
    uni: "경북대", dept: "일반대학원 인공지능학과", type: "모집요강 미확인", domain: "ai",
    confirmed: false,
    apply_start: null, apply_end: null, interview: null, result: null,
    next: null,
    links: [
      { label: "대학원 홈페이지", url: "https://graduate.knu.ac.kr" },
    ],
    note: "일반대학원 소속. 2027학년도 전형 일정은 아직 확인 못했어요 — 대학원 홈페이지에서 최신 모집요강을 확인하세요.",
    color: "#c5e6e0",
  },

  // ── 서울시립대 (일반대학원 인공지능학과) ───────────────────────────
  {
    id: "uos-ai-unconfirmed",
    uni: "서울시립대", dept: "일반대학원 인공지능학과", type: "모집요강 미확인", domain: "ai",
    confirmed: false,
    apply_start: null, apply_end: null, interview: null, result: null,
    next: null,
    links: [
      { label: "인공지능학과 홈페이지", url: "https://www.uos.ac.kr/engineering/depart/ai/introduct.do" },
      { label: "대학원 홈페이지", url: "https://graduate.uos.ac.kr" },
    ],
    note: "일반대학원 소속 (2021년 4월 신설). 2027학년도 전형 일정은 아직 확인 못했어요.",
    color: "#c5f0f5",
  },

  // ── 한국항공대 (일반대학원 인공지능학과) ───────────────────────────
  {
    id: "kau-ai-unconfirmed",
    uni: "한국항공대", dept: "일반대학원 인공지능학과", type: "모집요강 미확인", domain: "ai",
    confirmed: false,
    apply_start: null, apply_end: null, interview: null, result: null,
    next: null,
    links: [
      { label: "대학원 홈페이지", url: "https://graduate.kau.ac.kr" },
    ],
    note: "일반대학원 소속. 2027학년도 전형 일정은 아직 확인 못했어요 — 대학원 홈페이지에서 최신 모집요강을 확인하세요.",
    color: "#dcc5f8",
  },

  // ── 단국대 (일반대학원 인공지능융합학과) ───────────────────────────
  {
    id: "dankook-ai-unconfirmed",
    uni: "단국대", dept: "일반대학원 인공지능융합학과", type: "모집요강 미확인", domain: "ai",
    confirmed: false,
    apply_start: null, apply_end: null, interview: null, result: null,
    next: null,
    links: [
      { label: "대학원 홈페이지", url: "https://grad.dankook.ac.kr" },
      { label: "인공지능융합학과 운영내규", url: "https://cms.dankook.ac.kr/documents/11157" },
    ],
    note: "일반대학원 소속. 2026년 2월 개정된 운영내규 있음. 2027학년도 전형 일정은 아직 확인 못했어요.",
    color: "#e6d4f5",
  },

  // ── 명지대 (대학원 인공지능융합 계열) ───────────────────────────────
  {
    id: "myongji-ai-unconfirmed",
    uni: "명지대", dept: "일반대학원 인공지능융합", type: "모집요강 미확인", domain: "ai",
    confirmed: false,
    apply_start: null, apply_end: null, interview: null, result: null,
    next: null,
    links: [
      { label: "대학원 홈페이지", url: "https://graduate.mju.ac.kr" },
    ],
    note: "일반대학원 소속. 2027학년도 전형 일정은 아직 확인 못했어요.",
    color: "#f5d4e6",
  },

  // ── 한림대 (일반대학원 AI 계열) ───────────────────────────────────────
  {
    id: "hallym-ai-unconfirmed",
    uni: "한림대", dept: "일반대학원 인공지능관련", type: "모집요강 미확인", domain: "ai",
    confirmed: false,
    apply_start: null, apply_end: null, interview: null, result: null,
    next: null,
    links: [
      { label: "대학원 홈페이지", url: "https://graduate.hallym.ac.kr" },
    ],
    note: "일반대학원 소속. 2027학년도 전형 일정은 아직 확인 못했어요.",
    color: "#c5e6f0",
  },

  // ── 서강대 (일반대학원 인공지능학과) ───────────────────────────────
  {
    id: "sogang-ai-unconfirmed",
    uni: "서강대", dept: "일반대학원 인공지능학과", type: "모집요강 미확인", domain: "ai",
    confirmed: false,
    apply_start: null, apply_end: null, interview: null, result: null,
    next: null,
    links: [
      { label: "대학원 홈페이지", url: "https://graduate.sogang.ac.kr" },
    ],
    note: "일반대학원 소속 (입학정원 59명). 2027학년도 전형 일정은 아직 확인 못했어요.",
    color: "#f8d8c5",
  },

  // ── 조선대 (일반대학원 인공지능공학과) ───────────────────────────────
  {
    id: "chosun-ai-unconfirmed",
    uni: "조선대", dept: "일반대학원 인공지능공학과", type: "모집요강 미확인", domain: "ai",
    confirmed: false,
    apply_start: null, apply_end: null, interview: null, result: null,
    next: null,
    links: [
      { label: "대학원 홈페이지", url: "https://graduate.chosun.ac.kr" },
    ],
    note: "일반대학원 소속 (입학정원 9명). 2027학년도 전형 일정은 아직 확인 못했어요.",
    color: "#e6c5c5",
  },

  // ── 충북대 (일반대학원 산업인공지능학과) ───────────────────────────
  {
    id: "chungbuk-ai-unconfirmed",
    uni: "충북대", dept: "일반대학원 산업인공지능학과", type: "모집요강 미확인", domain: "ai",
    confirmed: false,
    apply_start: null, apply_end: null, interview: null, result: null,
    next: null,
    links: [
      { label: "대학원 홈페이지", url: "https://graduate.chungbuk.ac.kr" },
    ],
    note: "일반대학원 소속. 2027학년도 전형 일정은 아직 확인 못했어요.",
    color: "#dce6c5",
  },

  // ── 부산대 (일반대학원 정보융합공학과 AI전공) ────────────────────────
  {
    id: "pusan-ai-unconfirmed",
    uni: "부산대", dept: "일반대학원 정보융합공학과·AI전공", type: "모집요강 미확인", domain: "ai",
    confirmed: false,
    apply_start: null, apply_end: null, interview: null, result: null,
    next: null,
    links: [
      { label: "대학원 홈페이지", url: "https://graduate.pusan.ac.kr" },
    ],
    note: "일반대학원 정보융합공학과 내 AI 전공. 2027학년도 전형 일정은 아직 확인 못했어요.",
    color: "#f5c5d4",
  },

  // ── 서울과학기술대 (일반대학원 인공지능응용학과) ──────────────────────
  {
    id: "seoultech-ai-unconfirmed",
    uni: "서울과학기술대", dept: "일반대학원 인공지능응용학과", type: "모집요강 미확인", domain: "ai",
    confirmed: false,
    apply_start: null, apply_end: null, interview: null, result: null,
    next: null,
    links: [
      { label: "인공지능응용학과 홈페이지", url: "https://aai.seoultech.ac.kr" },
      { label: "대학원 홈페이지", url: "https://graduate.seoultech.ac.kr" },
    ],
    note: "일반대학원 소속 (입학정원 28명). 2027학년도 전형 일정은 아직 확인 못했어요.",
    color: "#c5d8e6",
  },

  // ══════════════════════ 뇌과학·뇌공학·인지과학 ═══════════════════════
  // ── 서울대 뇌인지과학과 ───────────────────────────────────────────────
  {
    id: "snu-brain-unconfirmed",
    uni: "서울대", dept: "뇌인지과학과 (협동과정)", type: "모집요강 미확인", domain: "brain",
    confirmed: false,
    apply_start: null, apply_end: null, interview: null, result: null,
    next: null,
    links: [
      { label: "뇌인지과학과 홈페이지", url: "https://bcs.snu.ac.kr" },
      { label: "서울대 대학원 전기 모집요강", url: "https://graduate.snu.ac.kr" },
    ],
    note: "일반대학원 협동과정. 전형 세부 일정은 서울대 일반학과 전기모집 일정(원서 9/28~10/2)을 따르는 경우가 많으나 공식 확정 전이라 별도 확인 필요.",
    color: "#dc2626",
  },

  // ── KAIST 뇌인지과학과 / 바이오및뇌공학과 ─────────────────────────────
  {
    id: "kaist-brain-spring1",
    uni: "KAIST", dept: "뇌인지과학과·바이오및뇌공학과", type: "봄학기 1차", domain: "brain",
    apply_start: "2026-06-29", apply_end: "2026-07-08",
    interview: "2026-08-08", result: "2026-09-17",
    next: null,
    links: [
      { label: "뇌인지과학과", url: "https://bcs.kaist.ac.kr" },
      { label: "바이오및뇌공학과", url: "https://bioeng.kaist.ac.kr" },
      { label: "입학본부", url: "https://admission.kaist.ac.kr" },
    ],
    note: "원서접수·최종발표는 KAIST 공통 일정. 2단계 면접은 8/8~8/18 중 학과가 개별 통보.",
    color: "#4f46e5",
  },

  // ── 고려대 뇌공학과 ───────────────────────────────────────────────────
  {
    id: "korea-brain-spring",
    uni: "고려대", dept: "뇌공학과", type: "전기 내국인전형", domain: "brain",
    apply_start: "2026-09-29", apply_end: "2026-10-07",
    interview: "2026-11-14", result: "2026-12-10",
    next: null,
    links: [
      { label: "뇌공학과 홈페이지", url: "https://bce.korea.ac.kr" },
      { label: "구술시험 일정·장소 (컴퓨터학과·뇌공학과·인공지능학과)", url: "https://info.korea.ac.kr" },
      { label: "입학본부", url: "https://graduate.korea.ac.kr" },
    ],
    note: "컴퓨터학과·인공지능학과와 함께 구술시험 공동 공지됨. 원서 10/7 17:00 마감, 구술 11/14, 합격 발표 12/10 10:00.",
    color: "#059669",
  },

  // ── 연세대 인지과학협동과정 ───────────────────────────────────────────
  {
    id: "yonsei-cogsci-spring",
    uni: "연세대", dept: "인지과학협동과정", type: "전기 일반전형", domain: "brain",
    apply_start: "2026-10-07", apply_end: "2026-10-14",
    interview: "2026-11-14", result: "2026-12-04",
    next: null,
    links: [
      { label: "인지과학협동과정", url: "https://cogsci.yonsei.ac.kr" },
      { label: "전기 일반전형 입시일정", url: "https://graduate.yonsei.ac.kr/graduate/admission/general_schedule.do" },
    ],
    note: "일반대학원 협동과정, 전기 일반전형 공통 일정 적용. 원서 10/7~10/14, 최종 발표 12/4.",
    color: "#1d4ed8",
  },

  // ── 이화여대 뇌·인지과학과 ────────────────────────────────────────────
  {
    id: "ewha-brain-unconfirmed",
    uni: "이화여대", dept: "뇌·인지과학과", type: "모집요강 미확인", domain: "brain",
    confirmed: false,
    apply_start: null, apply_end: null, interview: null, result: null,
    next: null,
    links: [
      { label: "뇌·인지과학부 (스크랜튼학부)", url: "https://ged.ewha.ac.kr/escranton/bcs/about-bcs.do" },
      { label: "대학원 입학 안내", url: "https://admission.ewha.ac.kr" },
    ],
    note: "2027학년도 전형 일정은 아직 확인 못했어요 — 대학원 홈페이지에서 최신 모집요강을 확인하세요.",
    color: "#be185d",
  },

  // ── DGIST 뇌과학과 ────────────────────────────────────────────────────
  {
    id: "dgist-brain-unconfirmed",
    uni: "DGIST", dept: "뇌과학과", type: "모집요강 미확인", domain: "brain",
    confirmed: false,
    apply_start: null, apply_end: null, interview: null, result: null,
    next: null,
    links: [
      { label: "뇌과학과 홈페이지", url: "https://www.dgist.ac.kr/kor/sub03_02_05.do" },
      { label: "대학원 입학 안내", url: "https://admission.dgist.ac.kr" },
    ],
    note: "국내 최대 규모 뇌과학과(일반대학원). 2027학년도 전형 일정은 아직 확인 못했어요.",
    color: "#7c2d12",
  },

  // ── 가천대 뇌과학과 ───────────────────────────────────────────────────
  {
    id: "gachon-brain-unconfirmed",
    uni: "가천대", dept: "뇌과학과", type: "모집요강 미확인", domain: "brain",
    confirmed: false,
    apply_start: null, apply_end: null, interview: null, result: null,
    next: null,
    links: [
      { label: "대학원 홈페이지", url: "https://graduate.gachon.ac.kr" },
    ],
    note: "2027학년도 전형 일정은 아직 확인 못했어요 — 대학원 홈페이지에서 최신 모집요강을 확인하세요.",
    color: "#065f46",
  },
  // 공식 대학원 안내를 확인한 추가 과정 (입시 날짜는 별도 검증)
  {
    "id": "pknu-ai-unconfirmed",
    "uni": "부경대",
    "dept": "일반대학원 인공지능융합학과",
    "type": "일정 확인 필요",
    "domain": "ai",
    "confirmed": false,
    "apply_start": null,
    "apply_end": null,
    "interview": null,
    "result": null,
    "next": null,
    "links": [
      {
        "label": "공식 과정·모집 안내",
        "url": "https://ai_conv.pknu.ac.kr/"
      }
    ],
    "note": "부산 · 일반대학원 인공지능융합학과. 2027학년도 입시 날짜는 이 사이트에 아직 검증·등록되지 않았습니다.",
    "color": "#d5c9ed",
    "source_checked_at": "2026-12-04"
  },
  {
    "id": "gnu-ai-unconfirmed",
    "uni": "경상국립대",
    "dept": "일반대학원 AI융합공학과",
    "type": "일정 확인 필요",
    "domain": "ai",
    "confirmed": false,
    "apply_start": null,
    "apply_end": null,
    "interview": null,
    "result": null,
    "next": null,
    "links": [
      {
        "label": "공식 과정·모집 안내",
        "url": "https://www.gnu.ac.kr/graduate/cm/cntnts/cntntsView.do?cntntsId=1770&mi=2305"
      }
    ],
    "note": "경남 진주 · 석사·박사·석박통합 과정. 2027학년도 입시 날짜는 이 사이트에 아직 검증·등록되지 않았습니다.",
    "color": "#cde6df",
    "source_checked_at": "2026-12-04"
  },
  {
    "id": "jnu-ds-unconfirmed",
    "uni": "전남대",
    "dept": "데이터사이언스대학원",
    "type": "일정 확인 필요",
    "domain": "ai",
    "confirmed": false,
    "apply_start": null,
    "apply_end": null,
    "interview": null,
    "result": null,
    "next": null,
    "links": [
      {
        "label": "공식 과정·모집 안내",
        "url": "https://ds.jnu.ac.kr/ds/24004/subview.do"
      }
    ],
    "note": "광주 · 공식 사이트에 2027학년도 전기 및 전기 추가 모집 안내가 있습니다. 추가 모집요강은 (안)으로 게시되어 있어 확정 여부와 세부 일정을 공식 안내에서 확인하세요. 2027학년도 입시 날짜는 이 사이트에 아직 검증·등록되지 않았습니다.",
    "color": "#e9cddd",
    "source_checked_at": "2026-12-04"
  },
  {
    "id": "jbnu-physical-ai-unconfirmed",
    "uni": "전북대",
    "dept": "AI융합대학원 피지컬-AI융합공학과",
    "type": "일정 확인 필요",
    "domain": "ai",
    "confirmed": false,
    "apply_start": null,
    "apply_end": null,
    "interview": null,
    "result": null,
    "next": null,
    "links": [
      {
        "label": "공식 과정·모집 안내",
        "url": "https://graduate.jbnu.ac.kr/web/page.php?pcode=KB"
      }
    ],
    "note": "전북 전주 · 석사·박사 과정. 로봇·스마트팩토리·물리 시스템과 AI를 융합합니다. 2027학년도 입시 날짜는 이 사이트에 아직 검증·등록되지 않았습니다.",
    "color": "#ddd1ed",
    "source_checked_at": "2026-12-04"
  },
  {
    "id": "jbnu-agri-ai-unconfirmed",
    "uni": "전북대",
    "dept": "AI융합대학원 스마트농업AI융합학과",
    "type": "일정 확인 필요",
    "domain": "ai",
    "confirmed": false,
    "apply_start": null,
    "apply_end": null,
    "interview": null,
    "result": null,
    "next": null,
    "links": [
      {
        "label": "공식 과정·모집 안내",
        "url": "https://graduate.jbnu.ac.kr/web/page.php?pcode=KB"
      }
    ],
    "note": "전북 전주 · 석사·박사 과정. 농업 데이터·농업로봇·AI 의사결정 등을 다룹니다. 2027학년도 입시 날짜는 이 사이트에 아직 검증·등록되지 않았습니다.",
    "color": "#ddd1ed",
    "source_checked_at": "2026-12-04"
  },
  {
    "id": "jbnu-defense-ai-unconfirmed",
    "uni": "전북대",
    "dept": "AI융합대학원 첨단AI방위산업융합학과",
    "type": "일정 확인 필요",
    "domain": "ai",
    "confirmed": false,
    "apply_start": null,
    "apply_end": null,
    "interview": null,
    "result": null,
    "next": null,
    "links": [
      {
        "label": "공식 과정·모집 안내",
        "url": "https://graduate.jbnu.ac.kr/web/page.php?pcode=KB"
      }
    ],
    "note": "전북 전주 · 석사 과정. 국방·방위산업과 AI·데이터 기술을 융합합니다. 2027학년도 입시 날짜는 이 사이트에 아직 검증·등록되지 않았습니다.",
    "color": "#ddd1ed",
    "source_checked_at": "2026-12-04"
  },
  {
    "id": "kangwon-ds-unconfirmed",
    "uni": "강원대",
    "dept": "일반대학원 데이터사이언스학과",
    "type": "일정 확인 필요",
    "domain": "ai",
    "confirmed": false,
    "apply_start": null,
    "apply_end": null,
    "interview": null,
    "result": null,
    "next": null,
    "links": [
      {
        "label": "공식 과정·모집 안내",
        "url": "https://graduate.kangwon.ac.kr/graduate/department/chuncheon/data-science.do"
      }
    ],
    "note": "강원 춘천 · 일반대학원 데이터사이언스학과. 전일제·재직자 등 모집 유형별 지원 조건을 확인하세요. 2027학년도 입시 날짜는 이 사이트에 아직 검증·등록되지 않았습니다.",
    "color": "#cde2dd",
    "source_checked_at": "2026-12-04"
  },
  {
    "id": "snu-ds-unconfirmed",
    "uni": "서울대",
    "dept": "데이터사이언스대학원",
    "type": "일정 확인 필요",
    "domain": "ai",
    "confirmed": false,
    "apply_start": null,
    "apply_end": null,
    "interview": null,
    "result": null,
    "next": null,
    "links": [
      {
        "label": "공식 과정·모집 안내",
        "url": "https://gsds.snu.ac.kr/academics/acadmic-admission/"
      }
    ],
    "note": "전문석사·석박통합·박사 과정. 모집 차수별 선발 과정과 인원은 입학 공지에서 확인하세요. 2027학년도 입시 날짜는 이 사이트에 아직 검증·등록되지 않았습니다.",
    "color": "#f8c5c5",
    "source_checked_at": "2026-12-04"
  },
  {
    "id": "skku-brain-unconfirmed",
    "uni": "성균관대",
    "dept": "일반대학원 뇌과학·뇌공학과",
    "type": "일정 확인 필요",
    "domain": "brain",
    "confirmed": false,
    "apply_start": null,
    "apply_end": null,
    "interview": null,
    "result": null,
    "next": null,
    "links": [
      {
        "label": "공식 과정·모집 안내",
        "url": "https://skb.skku.edu/ics/grad_bse_intro.do"
      }
    ],
    "note": "경기 수원 · 인지계산 신경과학·시스템 신경과학·신경공학을 다루는 대학원 과정. 2027학년도 입시 날짜는 이 사이트에 아직 검증·등록되지 않았습니다.",
    "color": "#e6c5f8",
    "source_checked_at": "2026-12-04"
  },
  {
    "id": "koreatech-cs-unconfirmed",
    "uni": "한국기술교육대",
    "dept": "일반대학원 컴퓨터공학과",
    "type": "일정 확인 필요",
    "domain": "ai",
    "confirmed": false,
    "apply_start": null,
    "apply_end": null,
    "interview": null,
    "result": null,
    "next": null,
    "links": [
      {
        "label": "공식 과정·모집 안내",
        "url": "https://www.koreatech.ac.kr/menu.es?mid=b10801000000"
      }
    ],
    "note": "충남 천안 · 석사·박사 과정. 인공지능·데이터베이스·컴퓨터비전 등 연구 분야를 포함합니다. 2027학년도 입시 날짜는 이 사이트에 아직 검증·등록되지 않았습니다.",
    "color": "#d5d5ed",
    "source_checked_at": "2026-12-04"
  },
  {
    "id": "cbnu-bigdata-unconfirmed",
    "uni": "충북대",
    "dept": "일반대학원 빅데이터 학과 간 협동과정",
    "type": "일정 확인 필요",
    "domain": "ai",
    "confirmed": false,
    "apply_start": null,
    "apply_end": null,
    "interview": null,
    "result": null,
    "next": null,
    "links": [
      {
        "label": "공식 과정·모집 안내",
        "url": "https://graduate.cbnu.ac.kr/home/sub.php?menukey=10927"
      }
    ],
    "note": "충북 청주 · 학과 간 협동과정으로 빅데이터 융복합 교육을 운영합니다. 2027학년도 입시 날짜는 이 사이트에 아직 검증·등록되지 않았습니다.",
    "color": "#dce6c5",
    "source_checked_at": "2026-12-04"
  },
];

// 색상 팔레트 (대학별) — 파스텔톤
const UNI_COLORS = {
  "한국기술교육대": "#d5d5ed",
  "강원대": "#cde2dd",
  "전북대": "#ddd1ed",
  "전남대": "#e9cddd",
  "경상국립대": "#cde6df",
  "부경대": "#d5c9ed",
  "KAIST":        "#d8c5f8",
  "POSTECH":      "#c5f0f5",
  "서울대":        "#f8c5c5",
  "고려대":        "#c5f8d8",
  "성균관대":      "#e6c5f8",
  "한양대":        "#f8d8c5",
  "중앙대":        "#f0dcc5",
  "연세대":        "#c5d8f8",
  "GIST":         "#c5f0eb",
  "UNIST":        "#e6c5f8",
  "경희대":        "#d8f8d8",
  "이화여대":      "#f8c5e6",
  "인하대":        "#c5e6f8",
  "충남대":        "#e6c5c5",
  "한양대 ERICA": "#f8d4c5",
  "DGIST":        "#e8c5c5",
  "가천대":        "#c5e6d8",
  "광운대":        "#e6c5f8",
  "세종대":        "#f8c5d8",
  "숭실대":        "#d8d8f8",
  "국민대":        "#c5dce6",
  "가톨릭대":      "#d8c5f8",
  "아주대":        "#f0e6c5",
  "건국대":        "#dcc5f5",
  "경북대":        "#c5e6e0",
  "서울시립대":    "#c5f0f5",
  "한국항공대":    "#dcc5f8",
  "단국대":        "#e6d4f5",
  "명지대":        "#f5d4e6",
  "한림대":        "#c5e6f0",
  "서강대":        "#f8d8c5",
  "조선대":        "#e6c5c5",
  "충북대":        "#dce6c5",
  "부산대":        "#f5c5d4",
  "서울과학기술대": "#c5d8e6",
};

const UNIS = [...new Set(ADMISSIONS.map(a => a.uni))].sort((a, b) => a.localeCompare(b, 'ko'));

const DOMAINS = [
  { id: "ai",    label: "AI·컴퓨터과학·데이터사이언스" },
  { id: "brain", label: "뇌과학·뇌공학·인지과학" },
  { id: "bio",   label: "바이오메디컬·의공학" },
];

// 준비 항목별 구체적인 실행 가이드
const PREPARATION_STEPS = {
  "성적표": {
    steps: [
      { action: "대학 학사관리시스템 접속", details: "포탈 로그인 후 '성적 증명서' 메뉴 찾기" },
      { action: "영문 성적표 발급 신청", details: "일반 성적표가 아닌 '영문 증명서' 선택" },
      { action: "발급료 결제", details: "보통 1,500~2,500원. 카드/계좌이체 가능" },
      { action: "증명서 수령", details: "원본(우편) 또는 PDF 다운로드" },
    ],
    tips: "3-4주 소요되므로 여유있게 신청하세요. 대학원마다 영문 필수.",
    timeNeeded: "2-3시간"
  },
  "추천서": {
    steps: [
      { action: "추천 가능한 교수님 2-3명 선정", details: "지도교수/논문 담당 교수/연구실 선배 등" },
      { action: "교수님께 메일/대면으로 부탁", details: "\"대학원 입시 추천서 부탁드립니다\" 명확하게 요청" },
      { action: "필요 서류 전달", details: "대학원 양식, 마감일, 제출 방법(온라인/우편) 안내" },
      { action: "최종 제출 확인", details: "입학처 포탈에서 '제출됨' 확인 (D-5일 필수)" },
    ],
    tips: "최소 3-4개월 전에 요청하세요. 교수님이 바쁘실 수 있습니다.",
    timeNeeded: "1-2시간 (교수님은 2-3주)"
  },
  "자기소개서": {
    steps: [
      { action: "자신의 AI/뇌과학 경험 정리", details: "프로젝트, 논문, 인턴십, 학습 경험 등" },
      { action: "지원 동기 작성 (1단계)", details: "\"왜 이 분야를 선택했는가?\" 이유 명확히" },
      { action: "자신의 강점과 차별점 정리", details: "다른 지원자와의 차이점, 특별한 경험" },
      { action: "1차 초안 작성", details: "400-800자, 대학원 양식 확인 필수" },
      { action: "지도교수/선배 피드백 받기", details: "2-3명에게 의견 수집" },
      { action: "2-3차 수정 완성", details: "오타 체크, 톤앤매너 통일" },
    ],
    tips: "각 대학마다 양식이 다릅니다. 대학별로 1-2개씩 버전을 만드세요.",
    timeNeeded: "10-15시간"
  },
  "연구계획서": {
    steps: [
      { action: "연구 주제 결정", details: "AI 또는 뇌과학 분야에서 관심있는 주제" },
      { action: "배경 조사 & 선행 논문 읽기", details: "최소 10-20편의 관련 논문 읽기" },
      { action: "연구 목표 & 방법 정리", details: "\"무엇을 → 어떻게 → 왜\" 명확하게" },
      { action: "1차 초안 작성", details: "2-3페이지, 그래프/그림 포함하면 좋음" },
      { action: "지도 예정 교수님께 자문 (가능하면)", details: "\"이런 주제로 연구하고 싶습니다\" 의견 청취" },
      { action: "최종 완성", details: "논문처럼 정교하게 작성" },
    ],
    tips: "대학원에서 가장 중요하게 본다는 평가도 있습니다. 충분히 준비하세요.",
    timeNeeded: "15-20시간"
  },
  "TOEFL/TEPS": {
    steps: [
      { action: "응시 필수 대학 확인", details: "KAIST/POSTECH은 필수, 나머지는 선택" },
      { action: "시험 일정 확인 & 접수", details: "TOEFL은 월 2-3회, TEPS는 주 1회" },
      { action: "2-3개월 집중 준비", details: "매일 1-2시간 공부, 모의고사 풀기" },
      { action: "본시험 응시", details: "목표: TOEFL 90이상, TEPS 630이상" },
      { action: "성적표 다운로드 & 제출", details: "온라인 제출 또는 우편 발송" },
    ],
    tips: "준비 기간은 사람마다 다릅니다. 현재 수준에 따라 2-6개월 필요.",
    timeNeeded: "60-120시간 (전체)"
  }
};

// 각 대학의 필수 서류 및 요구사항
const REQUIREMENTS = {
  "KAIST": {
    documents: [
      { name: "성적표", timing: "D-30", note: "영문 필수, 학부 전 과목" },
      { name: "추천서", count: 2, timing: "D-14", note: "교수님 직접 제출, 봉인" },
      { name: "자기소개서", timing: "D-7", note: "500-1000자, 연구 경험 중심" },
      { name: "연구계획서", timing: "D-7", note: "구체적인 목표, 방법, 의의" },
      { name: "TOEFL/TEPS", timing: "D-14", note: "선택, 100점 이상 권장" },
    ],
    tips: "지도교수 컨택 필수. 지도의향확인서는 원서 마감 후 개별 안내.",
  },
  "서울대": {
    documents: [
      { name: "성적표", timing: "D-30", note: "영문 필수, GPA 환산" },
      { name: "추천서", count: 3, timing: "D-14", note: "교수님 직접 제출" },
      { name: "지원서", timing: "D-7", note: "온라인 작성" },
      { name: "자기소개서", timing: "D-7", note: "AI 대학원 특화 양식" },
      { name: "연구계획서", timing: "D-7", note: "2-3페이지, 구체적 근거" },
      { name: "TOEFL/TEPS", timing: "D-14", note: "선택" },
    ],
    tips: "대학원별로 추천서 개수 및 형식이 다를 수 있습니다. 공식 모집요강 확인 필수.",
  },
  "고려대": {
    documents: [
      { name: "성적표", timing: "D-30", note: "영문 필수" },
      { name: "추천서", count: 2, timing: "D-14", note: "2-3장 (학과 확인)" },
      { name: "지원서", timing: "D-7", note: "온라인 필수" },
      { name: "자기소개서", timing: "D-7", note: "자유 형식" },
      { name: "TOEFL/TEPS", timing: "D-14", note: "선택 (학과마다 다름)" },
    ],
    tips: "인공지능학과와 AI대학원의 요구사항이 다릅니다.",
  },
  "POSTECH": {
    documents: [
      { name: "성적표", timing: "D-30", note: "영문 필수" },
      { name: "추천서", count: 2, timing: "D-14", note: "교수님 직접 제출" },
      { name: "자기소개서", timing: "D-7", note: "지원 동기 및 연구 관심사" },
      { name: "연구계획서", timing: "D-7", note: "구체적 선행 연구 포함" },
      { name: "TOEFL/TEPS", timing: "D-14", note: "100/650 이상 권장" },
    ],
    tips: "1단계 서류 → 2단계 면접. 면접에서 연구계획 깊이 평가.",
  },
  "성균관대": {
    documents: [
      { name: "성적표", timing: "D-30", note: "영문 필수" },
      { name: "추천서", count: 2, timing: "D-14", note: "교수님 직접 제출" },
      { name: "지원서", timing: "D-7", note: "온라인" },
      { name: "자기소개서", timing: "D-7", note: "지원 동기" },
      { name: "TOEFL/TEPS", timing: "D-14", note: "선택" },
    ],
    tips: "학부 성적이 중요합니다. GPA 3.0 이상 권장.",
  },
  "한양대": {
    documents: [
      { name: "성적표", timing: "D-30", note: "영문 필수" },
      { name: "추천서", count: 2, timing: "D-14", note: "2-3장" },
      { name: "지원서", timing: "D-7", note: "온라인" },
      { name: "자기소개서", timing: "D-7", note: "자유 형식" },
      { name: "TOEFL/TEPS", timing: "D-14", note: "선택" },
    ],
    tips: "서울캠퍼스/ERICA 캠퍼스 구분 확인.",
  },
};
