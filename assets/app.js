// ─── GradFlow App ───
// Sort display names without changing the university keys saved in the planner.
UNIS.sort((a, b) => tr(a).localeCompare(tr(b), LOCALE));

// Theme
let dark = localStorage.getItem("gf_dark") === "1";
function applyTheme() { document.documentElement.setAttribute("data-theme", dark ? "dark" : "light"); }
function toggleTheme() { dark = !dark; localStorage.setItem("gf_dark", dark ? "1" : "0"); applyTheme(); }

// Planner state
let labs = {}; // { uni: [ { prof, lab, url } ] }
let plannerData = JSON.parse(localStorage.getItem("gf_planner") || "{}");
// { deadline: "YYYY-MM-DD", targetUni: "KAIST", tasks: { "120": true, "90": true, ... }, docsDone: {...} }

async function loadLabs() {
  try {
    const response = await fetch("assets/labs.json");
    labs = await response.json();
  } catch (e) {
    console.error(tr("연구실 정보 로드 실패:"), e);
    labs = {};
  }
}

function savePlannerData() {
  localStorage.setItem("gf_planner", JSON.stringify(plannerData));
}

function daysUntilDeadline(dateStr) {
  const today = new Date(); today.setHours(0,0,0,0);
  const target = new Date(dateStr + "T00:00:00");
  return Math.ceil((target - today) / 86400000);
}

function updatePlanner() {
  const input = document.getElementById("plannerDate");
  const uniSelect = document.getElementById("targetUni");

  if (input.value) plannerData.deadline = input.value;
  if (uniSelect.value) plannerData.targetUni = uniSelect.value;

  savePlannerData();
  renderPlannerTimeline();
  renderRequirementsGuide();
  renderDashboard();
}

function togglePlannerTask(daysBack) {
  if (!plannerData.deadline) return;
  if (!plannerData.tasks) plannerData.tasks = {};

  const key = String(daysBack);
  plannerData.tasks[key] = !plannerData.tasks[key];
  savePlannerData();
  renderPlannerTimeline();
}

function initPlannerUI() {
  const uniSelect = document.getElementById("targetUni");
  if (!uniSelect) return;

  uniSelect.innerHTML = tr("<option value=\"\">-- 대학 선택 --</option>") +
    UNIS.map(uni => `<option value="${uni}" ${plannerData.targetUni === uni ? "selected" : ""}>${tr(uni)}</option>`).join("");
}

function renderRequirementsGuide() {
  const container = document.getElementById("requirementsGuide");
  if (!plannerData.targetUni || typeof REQUIREMENTS === "undefined") {
    container.classList.add("hidden");
    return;
  }

  const req = REQUIREMENTS[plannerData.targetUni];
  if (!req) {
    container.classList.add("hidden");
    return;
  }

  container.classList.remove("hidden");
  const list = document.getElementById("requirementsList");

  if (!plannerData.docsDone) plannerData.docsDone = {};

  list.innerHTML = `
    <div class="req-tips">💡 ${tr(req.tips)}</div>
    <div class="req-docs">
      ${req.documents.map((doc, idx) => {
        const docKey = `${plannerData.targetUni}_${idx}`;
        const done = plannerData.docsDone[docKey];
        const hasGuide = PREPARATION_STEPS[doc.name];
        return `
          <div class="req-doc ${done ? "done" : ""} ${hasGuide ? "clickable" : ""}" ${hasGuide ? `onclick="showPrepGuide('${doc.name}')"` : ""}>
            <input type="checkbox" ${done ? "checked" : ""} onclick="event.stopPropagation()" onchange="plannerData.docsDone['${docKey}'] = this.checked; savePlannerData(); renderRequirementsGuide(); renderDashboard();" />
            <div class="req-doc-info">
              <strong>${tr(doc.name)}${doc.count ? ` (${doc.count}${tr("장)")}` : ""}</strong>
              <span class="req-timing">${tr(doc.timing)}</span>
              <div class="req-note">${tr(doc.note)}</div>
              ${hasGuide ? `<div class="req-guide-hint">${tr("📋 클릭해서 준비 가이드 보기")}</div>` : ""}
            </div>
          </div>
        `;
      }).join("")}
    </div>
  `;
}

function showPrepGuide(itemName) {
  const guide = PREPARATION_STEPS[itemName];
  if (!guide) return;

  const modal = document.getElementById("modal");
  const content = document.getElementById("modalContent");

  content.innerHTML = `
    <div class="prep-guide">
      <h2>📋 ${tr(itemName)} ${tr("준비 가이드")}</h2>

      <div class="guide-time">${tr("⏱️ 소요 시간:")} ${tr(guide.timeNeeded)}</div>

      <div class="guide-steps">
        <h3>${tr("준비 단계")}</h3>
        ${guide.steps.map((s, i) => `
          <div class="guide-step">
            <div class="step-number">Step ${i + 1}</div>
            <div class="step-content">
              <strong>${tr(s.action)}</strong>
              <div class="step-details">${tr(s.details)}</div>
            </div>
            <input type="checkbox" class="step-check" />
          </div>
        `).join("")}
      </div>

      <div class="guide-tips">
        <h3>${tr("💡 팁")}</h3>
        <p>${tr(guide.tips)}</p>
      </div>
    </div>
  `;

  modal.classList.remove("hidden");
}

function renderDashboard() {
  const container = document.getElementById("dashboard");
  if (!plannerData.targetUni || !plannerData.deadline || typeof REQUIREMENTS === "undefined") {
    container.classList.add("hidden");
    return;
  }

  const req = REQUIREMENTS[plannerData.targetUni];
  if (!req) {
    container.classList.add("hidden");
    return;
  }

  container.classList.remove("hidden");

  if (!plannerData.docsDone) plannerData.docsDone = {};
  if (!plannerData.tasks) plannerData.tasks = {};

  const totalDocs = req.documents.length;
  const doneDocs = req.documents.filter((_, i) => plannerData.docsDone[`${plannerData.targetUni}_${i}`]).length;

  const milestones = [120, 90, 60, 30, 14];
  const totalTasks = milestones.reduce((sum, m) => {
    const tasks = [
      { days: 120, tasks: 5 },
      { days: 90, tasks: 5 },
      { days: 60, tasks: 5 },
      { days: 30, tasks: 6 },
      { days: 14, tasks: 7 },
    ].find(x => x.days === m);
    return sum + (tasks ? tasks.tasks : 0);
  }, 0);

  const taskCounts = { 120: 5, 90: 5, 60: 5, 30: 6, 14: 7 };
  const doneTasks = milestones.reduce((sum, m) =>
    sum + Array.from({ length: taskCounts[m] }, (_, i) => plannerData.tasks[`${m}_${i}`]).filter(Boolean).length, 0);

  const overallProgress = Math.round((doneDocs + doneTasks) / (totalDocs + totalTasks) * 100);

  document.getElementById("overallProgress").textContent = `${overallProgress}%`;
  document.getElementById("overallProgressBar").style.width = `${overallProgress}%`;
  document.getElementById("docCount").textContent = totalDocs;
  document.getElementById("docDone").textContent = doneDocs;
}

function renderPlannerTimeline() {
  const container = document.getElementById("plannerTimeline");
  const input = document.getElementById("plannerDate");
  const daysRemainingEl = document.getElementById("daysRemaining");

  if (!plannerData.deadline) {
    container.innerHTML = `<div class="planner-empty">${tr("👆 위에서 입시 마감일을 선택하세요.")}</div>`;
    input.value = "";
    daysRemainingEl.textContent = "";
    return;
  }

  input.value = plannerData.deadline;
  const daysLeft = daysUntilDeadline(plannerData.deadline);
  daysRemainingEl.textContent = daysLeft > 0 ? `D-${daysLeft}` : tr("마감됨");

  if (!plannerData.tasks) plannerData.tasks = {};

  const milestones = [
    {
      days: 120,
      title: tr("목표 대학·연구실 선택"),
      desc: tr("지원할 학교 및 연구실을 정하고 교수님을 사전에 알아보는 단계입니다."),
      tips: tr("phdkim.net이나 각 대학원 홈페이지에서 연구실 정보를 꼼꼼히 확인하세요."),
      tasks: [tr("5-10개 목표 대학 리스트업 (AI·뇌과학·의공학)"), tr("각 대학 모집요강 PDF 다운로드"), tr("연구실 홈페이지 방문, 교수님 CV/논문 확인"), tr("관심 있는 연구실 2-3곳 선정"), tr("교수님 연락 가능성 사전 검토")]
    },
    {
      days: 90,
      title: tr("서류 준비 시작"),
      desc: tr("성적표, 추천서 등 기초 서류를 준비하는 시간입니다."),
      tips: tr("성적표는 발급에 3-4주가 소요되므로 미리 신청하세요. 추천서는 충분한 준비 기간을 주세요."),
      tasks: [tr("대학교 등록금납입증명서/학적부 확인"), tr("성적표 발급 신청 (온라인/오프라인)"), tr("추천교수 1-2분 선정 및 사전 의향 확인"), tr("TOEFL/TEPS 응시 계획 (선택 대학만)"), tr("자기소개서/연구계획서 주제 구상")]
    },
    {
      days: 60,
      title: tr("자기소개서·연구계획서 작성"),
      desc: tr("입시에서 가장 중요한 단계입니다. 차별화된 스토리를 담으세요."),
      tips: tr("학교마다 형식이 다릅니다. 각 모집요강을 꼼꼼히 읽고 작성하세요. 1차 초안 → 피드백 → 수정의 사이클이 필요합니다."),
      tasks: [tr("자기소개서 1차 초안 작성 (500-800자 기준)"), tr("연구계획서 1차 초안 작성 (목표·방법·의의)"), tr("지도교수님/선배에게 피드백 받기"), tr("논문/프로젝트 경험 정리 (구체적 사례)"), tr("최종 초안 완성, 오탈자 점검")]
    },
    {
      days: 30,
      title: tr("최종 서류 정리 & 추천서 최종 확인"),
      desc: tr("모든 서류가 완벽한 상태인지 최종 점검하는 단계입니다."),
      tips: tr("서류 제출 직전에 한 번 더 모두 확인하세요. 추천서 제출 현황도 꼭 추적하세요."),
      tasks: [tr("성적표 발급 완료 (필요시 영문)"), tr("추천서 2-3장 최종 확인 (제출 여부)"), tr("TOEFL/TEPS 성적표 준비 (필수 대학만)"), tr("신분증/여권 사본 준비"), tr("지원서 작성 연습 (각 학교별 형식 확인)"), tr("입시료/계좌이체 정보 미리 확인")]
    },
    {
      days: 14,
      title: tr("원서 접수 & 최종 제출"),
      desc: tr("입시의 마지막 단계입니다. 차근차근 진행하세요."),
      tips: tr("원서는 마감 1-2일 전에 제출하세요. 마지막 순간의 오류를 대비합니다."),
      tasks: [tr("대학원 입시 포털 계정 생성"), tr("온라인 지원서 작성 (기본정보·학력)"), tr("자기소개서/연구계획서 제출 (각 학교 형식)"), tr("추천서 업로드 or 교수님 직접 제출"), tr("입시료 납부 (카드/계좌이체)"), tr("제출 완료 확인 (영수증 저장)"), tr("합격/불합격 발표일 캘린더 표시")]
    }
  ];

  container.innerHTML = milestones.map(m => {
    const done = plannerData.tasks[m.days];
    const progress = m.tasks.filter((_, i) => plannerData.tasks[`${m.days}_${i}`]).length;
    const daysFromNow = daysUntilDeadline(plannerData.deadline) - m.days;
    const daysDate = new Date(plannerData.deadline);
    daysDate.setDate(daysDate.getDate() - m.days);
    const dateStr = daysDate.toLocaleDateString(LOCALE, { month: 'short', day: 'numeric' });

    return `
      <div class="planner-card ${done ? "completed" : ""} ${daysFromNow < 0 ? "overdue" : ""}">
        <div class="planner-header">
          <input type="checkbox" class="planner-checkbox" ${done ? "checked" : ""} onchange="togglePlannerTask(${m.days})" />
          <div class="planner-milestone-info">
            <span class="planner-milestone">D-${m.days}</span>
            <span class="planner-date">${dateStr}</span>
          </div>
          <strong>${m.title}</strong>
          <span class="planner-progress">${progress}/${m.tasks.length}</span>
        </div>

        <div class="planner-desc">${m.desc}</div>
        <div class="planner-tips">💡 ${m.tips}</div>

        <div class="planner-tasks">
          ${m.tasks.map((task, i) => `
            <label class="planner-task">
              <input type="checkbox" ${plannerData.tasks[`${m.days}_${i}`] ? "checked" : ""} onchange="plannerData.tasks['${m.days}_${i}'] = this.checked; savePlannerData(); renderPlannerTimeline(); renderDashboard();" />
              <span>${task}</span>
            </label>
          `).join("")}
        </div>
      </div>
    `;
  }).join("");
}

// Tracker state
let tracked = JSON.parse(localStorage.getItem("gf_tracked") || "{}");
// { [id]: { status: "planning|applied|interview|done", checks: { sop, rec, score, etc } } }

function saveTracked() {
  localStorage.setItem("gf_tracked", JSON.stringify(tracked));
  updateTrackerBadge();
}
function updateTrackerBadge() {
  const count = Object.keys(tracked).length;
  const badge = document.getElementById("trackerBadge");
  badge.textContent = count;
  badge.style.display = count > 0 ? "inline-flex" : "none";
}

function toggleTrack(id) {
  if (tracked[id]) {
    delete tracked[id];
  } else {
    tracked[id] = { status: "planning", checks: {} };
  }
  saveTracked();
  renderAll();
}

// Filter state
let activeUnis = new Set(UNIS);
let activeDomains = new Set(DOMAINS.map(d => d.id));

function selectAll() { activeUnis = new Set(UNIS); renderAll(); }
function clearAll() { activeUnis.clear(); renderAll(); }
function toggleUni(uni) {
  if (activeUnis.has(uni)) activeUnis.delete(uni);
  else activeUnis.add(uni);
  renderAll();
}
function toggleDomain(domain) {
  if (activeDomains.has(domain)) activeDomains.delete(domain);
  else activeDomains.add(domain);
  renderAll();
}

function filtered() {
  return ADMISSIONS.filter(a => activeUnis.has(a.uni) && activeDomains.has(a.domain));
}
function confirmedOnly(list) { return list.filter(a => a.confirmed !== false); }
function unconfirmedOnly(list) { return list.filter(a => a.confirmed === false); }

// ── D-day strip ─────────────────────────────────────────────────────────────
function daysUntil(dateStr) {
  const today = new Date(); today.setHours(0,0,0,0);
  const target = new Date(dateStr + "T00:00:00");
  return Math.ceil((target - today) / 86400000);
}

function renderDday() {
  const strip = document.getElementById("ddayStrip");
  // 앞으로 60일 이내의 마감일만 (일정 확정된 항목만)
  const upcoming = confirmedOnly(ADMISSIONS)
    .flatMap(a => [
      { uni: a.uni, dept: a.dept, label: tr("원서마감"), date: a.apply_end, color: UNI_COLORS[a.uni] || "#6b7280" },
      a.interview ? { uni: a.uni, dept: a.dept, label: tr("면접"), date: a.interview, color: UNI_COLORS[a.uni] || "#6b7280" } : null,
      { uni: a.uni, dept: a.dept, label: tr("최종발표"), date: a.result, color: UNI_COLORS[a.uni] || "#6b7280" },
    ])
    .filter(Boolean)
    .filter(d => { const days = daysUntil(d.date); return days >= -1 && days <= 90; })
    .sort((a,b) => a.date.localeCompare(b.date))
    .slice(0, 8);

  if (upcoming.length === 0) {
    strip.innerHTML = `<div class="dday-empty">${tr("다가오는 90일 내 일정이 없어요.")}</div>`;
    return;
  }

  strip.innerHTML = upcoming.map(item => {
    const d = daysUntil(item.date);
    const label = d < 0 ? tr("마감") : d === 0 ? "D-DAY" : `D-${d}`;
    const urgent = d >= 0 && d <= 7;
    return `
      <div class="dday-card ${urgent ? "urgent" : ""}" style="--uni-color:${item.color}">
        <div class="dday-num ${d < 0 ? "passed" : ""}">${label}</div>
        <div class="dday-uni">${tr(item.uni)}</div>
        <div class="dday-dept">${tr(item.dept)}</div>
        <div class="dday-event">${tr(item.label)}</div>
        <div class="dday-date">${item.date.slice(5).replace("-", "/")}</div>
      </div>
    `;
  }).join("");
}

// ── Filter chips ─────────────────────────────────────────────────────────────
function renderFilterChips() {
  const container = document.getElementById("filterChips");
  container.innerHTML = UNIS.map(uni => `
    <button class="chip ${activeUnis.has(uni) ? "active" : ""}"
      style="--chip-color:${UNI_COLORS[uni] || "#6b7280"}"
      onclick="toggleUni('${uni}'); this.classList.toggle('active')">
      ${tr(uni)}
    </button>
  `).join("");

  const domainContainer = document.getElementById("domainChips");
  if (domainContainer) {
    const domainColors = { ai: "#d8c5f8", brain: "#c5f8d8", bio: "#f8d8c5" };
    domainContainer.innerHTML = DOMAINS.map(d => `
      <button class="chip domain-chip ${activeDomains.has(d.id) ? "active" : ""}"
        style="--chip-color:${domainColors[d.id] || "#e6c5c5"}"
        onclick="toggleDomain('${d.id}'); this.classList.toggle('active')">
        ${tr(d.label)}
      </button>
    `).join("");
  }
}

// ── Gantt timeline ───────────────────────────────────────────────────────────
function renderGantt() {
  const data = confirmedOnly(filtered());
  if (data.length === 0) {
    document.getElementById("ganttAxis").innerHTML = "";
    document.getElementById("ganttRows").innerHTML = `<div class="empty-state" style="padding:40px"><p>${tr("일정이 확정된 항목이 없어요. 필터를 조정해보세요.")}</p></div>`;
    return;
  }

  // date range: earliest apply_start ~ latest result
  const allDates = data.flatMap(a => [a.apply_start, a.apply_end, a.result].filter(Boolean));
  const minDate = new Date(allDates.reduce((a,b) => a < b ? a : b));
  const maxDate = new Date(allDates.reduce((a,b) => a > b ? a : b));
  minDate.setDate(1); // 월 초로
  maxDate.setMonth(maxDate.getMonth() + 1, 1); // 다음 달 초로

  const totalDays = (maxDate - minDate) / 86400000;
  const pct = (dateStr) => ((new Date(dateStr) - minDate) / 86400000 / totalDays * 100).toFixed(2);

  // axis: months
  const months = [];
  let cur = new Date(minDate);
  while (cur < maxDate) {
    months.push({ label: cur.toLocaleDateString(LOCALE, { month: 'short' }), left: pct(cur.toISOString().slice(0,10)) });
    cur.setMonth(cur.getMonth()+1);
  }

  const todayPct = Number(pct(new Date().toISOString().slice(0,10)));
  const todayLine = todayPct >= 0 && todayPct <= 100
    ? `<div class="gantt-today-line" style="left:${todayPct}%" title="${tr("오늘")}"></div>`
    : "";
  document.getElementById("ganttAxis").innerHTML = months.map(m =>
    `<div class="gantt-month" style="left:${m.left}%">${m.label}</div>`
  ).join("") + todayLine;

  document.getElementById("ganttRows").innerHTML = data.map(a => {
    const color = UNI_COLORS[a.uni] || "#6b7280";
    const applyLeft = pct(a.apply_start);
    const applyWidth = ((new Date(a.apply_end) - new Date(a.apply_start)) / 86400000 / totalDays * 100).toFixed(2);
    const interviewLeft = a.interview ? pct(a.interview) : null;
    const resultLeft = pct(a.result);

    return `
      <div class="gantt-row" onclick="openModal('${a.id}')">
        <div class="gantt-label" title="${tr(a.dept)}">
          <span class="gantt-uni" style="color:${color}">${tr(a.uni)}</span>
          <span class="gantt-dept">${tr(a.dept)}</span>
        </div>
        <div class="gantt-bar-area">
          ${todayLine}
          <!-- 접수 기간 바 -->
          <div class="gantt-bar apply-bar" style="left:${applyLeft}%; width:${Math.max(parseFloat(applyWidth), 0.5)}%; background:${color}44; border:1.5px solid ${color}"
            title="${tr("원서접수")}: ${a.apply_start} ~ ${a.apply_end}"></div>
          <!-- 면접 점 -->
          ${interviewLeft ? `<div class="gantt-dot interview-dot" style="left:${interviewLeft}%; background:${color}" title="${tr("면접")}: ${a.interview}"></div>` : ""}
          <!-- 발표 점 -->
          <div class="gantt-dot result-dot" style="left:${resultLeft}%; background:#ef4444; border:2px solid #fff" title="${tr("최종발표")}: ${a.result}"></div>
        </div>
      </div>
    `;
  }).join("");
}

// ── Cards ─────────────────────────────────────────────────────────────────────
const DOCS = [
  { key: "sop", label: tr("연구계획서") },
  { key: "rec", label: tr("추천서") },
  { key: "eng", label: tr("영어성적") },
  { key: "transcript", label: tr("성적증명서") },
  { key: "contact", label: tr("컨택 완료") },
  { key: "applied", label: tr("원서 제출") },
];

const STATUS_LABELS = { planning: tr("지원 예정"), applied: tr("원서 제출"), interview: tr("면접 대기"), done: tr("완료") };
const STATUS_COLORS = { planning: "#6b7280", applied: "#4f46e5", interview: "#ea580c", done: "#059669" };

function unconfirmedCard(a) {
  const color = UNI_COLORS[a.uni] || "#6b7280";
  const isTracked = !!tracked[a.id];
  return `
    <div class="adm-card unconfirmed" onclick="openModal('${a.id}')">
      <div class="adm-card-top" style="border-top: 3px dashed ${color}">
        <div class="adm-uni-row">
          <span class="adm-uni" style="color:${color}">${tr(a.uni)}</span>
          <span class="adm-type">${tr(a.type)}</span>
        </div>
        <button class="track-btn ${isTracked ? "tracked" : ""}" onclick="event.stopPropagation(); toggleTrack('${a.id}')"
          title="${isTracked ? tr("내 목록에서 제거") : tr("내 목록에 추가")}">
          ${isTracked ? "★" : "☆"}
        </button>
      </div>
      <h3 class="adm-dept">${tr(a.dept)}</h3>
      <div class="unconfirmed-badge">${tr("⏳ 2027학년도 일정 미확인")}</div>
      ${a.note ? `<p class="adm-note-preview">${tr(a.note)}</p>` : ""}
      <div class="adm-card-footer">
        <span class="links-hint">📎 ${a.links.length}${tr("개 공식 링크 · 클릭해서 보기")}</span>
      </div>
    </div>
  `;
}

function renderCards() {
  const data = filtered();
  const confirmed = confirmedOnly(data);
  const unconfirmed = unconfirmedOnly(data);
  const sort = document.getElementById("sortSelect").value;
  const sorted = [...confirmed].sort((a,b) => {
    if (sort === "uni") return tr(a.uni).localeCompare(tr(b.uni), LOCALE);
    return (a[sort] || "").localeCompare(b[sort] || "");
  });

  const grid = document.getElementById("cardGrid");
  const unconfirmedSection = document.getElementById("unconfirmedSection");
  const unconfirmedGrid = document.getElementById("unconfirmedGrid");

  if (sorted.length === 0 && unconfirmed.length === 0) {
    grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1"><p>${tr("선택된 대학이 없어요.")}</p></div>`;
  } else if (sorted.length === 0) {
    grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1"><p>${tr("일정이 확정된 항목이 없어요. 아래 '일정 미확인' 목록을 확인하세요.")}</p></div>`;
  }

  if (unconfirmedSection && unconfirmedGrid) {
    if (unconfirmed.length === 0) {
      unconfirmedSection.classList.add("hidden");
    } else {
      unconfirmedSection.classList.remove("hidden");
      unconfirmedGrid.innerHTML = unconfirmed
        .sort((a,b) => a.uni.localeCompare(b.uni))
        .map(unconfirmedCard).join("");
    }
  }

  if (sorted.length === 0) return;

  grid.innerHTML = sorted.map(a => {
    const color = UNI_COLORS[a.uni] || "#6b7280";
    const isTracked = !!tracked[a.id];
    const dEnd = daysUntil(a.apply_end);
    const dResult = daysUntil(a.result);
    const endLabel = dEnd < 0 ? tr("마감됨") : dEnd === 0 ? tr("오늘 마감!") : `D-${dEnd}`;
    const urgent = dEnd >= 0 && dEnd <= 7;

    return `
      <div class="adm-card" onclick="openModal('${a.id}')">
        <div class="adm-card-top" style="border-top: 3px solid ${color}">
          <div class="adm-uni-row">
            <span class="adm-uni" style="color:${color}">${tr(a.uni)}</span>
            <span class="adm-type">${tr(a.type)}</span>
          </div>
          <button class="track-btn ${isTracked ? "tracked" : ""}" onclick="event.stopPropagation(); toggleTrack('${a.id}')"
            title="${isTracked ? tr("내 목록에서 제거") : tr("내 목록에 추가")}">
            ${isTracked ? "★" : "☆"}
          </button>
        </div>
        <h3 class="adm-dept">${tr(a.dept)}</h3>
        <div class="adm-dates">
          <div class="adm-date-row">
            <span class="adm-date-label">${tr("원서접수")}</span>
            <span class="adm-date-val">${a.apply_start.slice(5).replace("-","/")} ~ ${a.apply_end.slice(5).replace("-","/")}</span>
            <span class="dday-tag ${urgent ? "urgent" : dEnd < 0 ? "passed" : ""}">${endLabel}</span>
          </div>
          ${a.interview ? `
          <div class="adm-date-row">
            <span class="adm-date-label">${tr("면접")}</span>
            <span class="adm-date-val">${a.interview.slice(5).replace("-","/")}</span>
          </div>` : ""}
          <div class="adm-date-row">
            <span class="adm-date-label">${tr("최종발표")}</span>
            <span class="adm-date-val">${a.result.slice(5).replace("-","/")}</span>
            <span class="dday-tag ${dResult < 0 ? "passed" : ""}">${dResult < 0 ? tr("발표완료") : `D-${dResult}`}</span>
          </div>
        </div>
        ${a.next ? `
        <div class="adm-next">
          <span class="next-label">${tr("다음 모집")}</span>
          <span>${tr(a.next.label)} · ${a.next.apply_start ? a.next.apply_start.slice(5).replace("-","/") + " ~ " + a.next.apply_end.slice(5).replace("-","/") : ""}</span>
        </div>` : ""}
        <div class="adm-card-footer">
          <span class="links-hint">📎 ${a.links.length}${tr("개 공식 링크 · 클릭해서 보기")}</span>
        </div>
      </div>
    `;
  }).join("");
}

// ── Modal ─────────────────────────────────────────────────────────────────────
function openModal(id) {
  const a = ADMISSIONS.find(x => x.id === id);
  if (!a) return;
  const color = UNI_COLORS[a.uni] || "#6b7280";
  const isTracked = !!tracked[a.id];
  const isConfirmed = a.confirmed !== false;

  document.getElementById("modalContent").innerHTML = `
    <div class="modal-top" style="border-top: 4px solid ${color}">
      <div>
        <span class="adm-uni" style="color:${color};font-size:1rem">${tr(a.uni)}</span>
        <span class="adm-type" style="margin-left:8px">${tr(a.type)}</span>
      </div>
      <button class="track-btn ${isTracked ? "tracked" : ""} large" onclick="toggleTrack('${a.id}'); renderAll(); document.querySelector('.modal-box .track-btn').classList.toggle('tracked')">${isTracked ? tr("★ 내 목록") : tr("☆ 내 목록 추가")}</button>
    </div>
    <h2 class="modal-dept">${tr(a.dept)}</h2>

    ${!isConfirmed ? `<div class="unconfirmed-badge large">${tr("⏳ 2027학년도 전형 일정이 아직 확인되지 않았어요")}</div>` : `
    <div class="modal-dates-grid">
      <div class="modal-date-block">
        <div class="mdb-label">${tr("원서접수")}</div>
        <div class="mdb-val">${a.apply_start} ~ ${a.apply_end}</div>
        <div class="mdb-dday ${daysUntil(a.apply_end) < 0 ? "passed" : daysUntil(a.apply_end) <= 7 ? "urgent" : ""}">
          ${daysUntil(a.apply_end) < 0 ? tr("마감됨") : "D-" + daysUntil(a.apply_end)}
        </div>
      </div>
      ${a.interview ? `
      <div class="modal-date-block">
        <div class="mdb-label">${tr("면접")}</div>
        <div class="mdb-val">${a.interview}</div>
        <div class="mdb-dday">${daysUntil(a.interview) < 0 ? tr("완료") : "D-" + daysUntil(a.interview)}</div>
      </div>` : ""}
      <div class="modal-date-block">
        <div class="mdb-label">${tr("최종발표")}</div>
        <div class="mdb-val">${a.result}</div>
        <div class="mdb-dday">${daysUntil(a.result) < 0 ? tr("발표완료") : "D-" + daysUntil(a.result)}</div>
      </div>
    </div>`}

    ${a.quota ? `
    <div class="modal-quota">
      <span class="quota-label">${tr("모집인원")}</span>
      ${a.quota.master ? `<span class="quota-item">${tr("석사")} <strong>${a.quota.master}</strong>${tr("명")}</span>` : ""}
      ${a.quota.integrated ? `<span class="quota-item">${tr("석박통합")} <strong>${a.quota.integrated}</strong>${tr("명")}</span>` : ""}
      ${a.quota.phd ? `<span class="quota-item">${tr("박사")} <strong>${a.quota.phd}</strong>${tr("명")}</span>` : ""}
    </div>` : ""}

    ${a.note ? `<div class="modal-note"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>${tr(a.note)}</div>` : ""}

    ${a.next ? `
    <div class="modal-next">
      <strong>${tr("다음 모집:")} ${tr(a.next.label)}</strong>
      <span>${a.next.apply_start ? a.next.apply_start + " ~ " + a.next.apply_end : tr("(날짜 미확인)")}</span>
      ${a.next.result ? `<span>${tr("최종발표")} ${a.next.result}</span>` : ""}
    </div>` : ""}

    <div class="modal-links">
      <div class="modal-links-label">${tr("📎 공식 링크")}</div>
      ${a.links.map(l => `<a class="modal-link" href="${l.url}" target="_blank" rel="noopener">${tr(l.label)} →</a>`).join("")}
    </div>
  `;
  document.getElementById("modal").classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function closeModal(e) {
  if (e && e.target !== document.getElementById("modal") && !e.target.classList.contains("modal-close")) return;
  document.getElementById("modal").classList.add("hidden");
  document.body.style.overflow = "";
}
document.addEventListener("keydown", e => { if (e.key === "Escape") document.getElementById("modal").classList.add("hidden"); document.body.style.overflow = ""; });

// ── Tracker ───────────────────────────────────────────────────────────────────
function renderTracker() {
  const ids = Object.keys(tracked);
  const list = document.getElementById("trackerList");
  const empty = document.getElementById("trackerEmpty");

  if (ids.length === 0) {
    empty.style.display = "flex";
    list.innerHTML = "";
    return;
  }
  empty.style.display = "none";

  list.innerHTML = ids.map(id => {
    const a = ADMISSIONS.find(x => x.id === id);
    if (!a) return "";
    const t = tracked[id];
    const color = UNI_COLORS[a.uni] || "#6b7280";
    const isConfirmed = a.confirmed !== false;
    const dEnd = isConfirmed ? daysUntil(a.apply_end) : null;

    const checkedCount = DOCS.filter(d => t.checks[d.key]).length;

    return `
      <div class="tracker-item" style="--uni-color:${color}">
        <div class="tracker-header">
          <div>
            <span class="adm-uni" style="color:${color}">${tr(a.uni)}</span>
            <span class="adm-type" style="margin-left:6px">${tr(a.type)}</span>
            <h3 class="tracker-dept">${tr(a.dept)}</h3>
          </div>
          <div class="tracker-right">
            <select class="status-select" style="border-color:${STATUS_COLORS[t.status] || "#6b7280"};color:${STATUS_COLORS[t.status] || "#6b7280"}"
              onchange="setStatus('${id}', this.value)">
              ${Object.entries(STATUS_LABELS).map(([k,v]) =>
                `<option value="${k}" ${t.status === k ? "selected" : ""}>${tr(v)}</option>`
              ).join("")}
            </select>
            <button class="track-btn tracked" onclick="toggleTrack('${id}')" title="${tr("제거")}">★</button>
          </div>
        </div>

        <div class="tracker-dates">
          ${isConfirmed ? `
          <span>${tr("원서")} ${a.apply_end.slice(5).replace("-","/")} ${dEnd >= 0 ? `(D-${dEnd})` : tr("(마감)")}</span>
          ${a.interview ? `<span>${tr("면접")} ${a.interview.slice(5).replace("-","/")}</span>` : ""}
          <span>${tr("발표")} ${a.result.slice(5).replace("-","/")}</span>
          ` : `<span class="unconfirmed-badge">${tr("⏳ 일정 미확인")}</span>`}
        </div>

        <div class="tracker-checks">
          ${DOCS.map(d => `
            <label class="check-item ${t.checks[d.key] ? "done" : ""}">
              <input type="checkbox" ${t.checks[d.key] ? "checked" : ""} onchange="setCheck('${id}','${d.key}',this.checked)">
              ${tr(d.label)}
            </label>
          `).join("")}
        </div>
        <div class="tracker-progress">
          <div class="progress-bar">
            <div class="progress-fill" style="width:${Math.round(checkedCount/DOCS.length*100)}%; background:${color}"></div>
          </div>
          <span class="progress-label">${checkedCount}/${DOCS.length} ${tr("완료")}</span>
        </div>
      </div>
    `;
  }).join("");
}

function setStatus(id, status) { if (tracked[id]) { tracked[id].status = status; saveTracked(); } }
function setCheck(id, key, val) { if (tracked[id]) { tracked[id].checks[key] = val; saveTracked(); renderTracker(); } }
function clearTracker() { if (confirm(tr("트래커를 초기화할까요?"))) { tracked = {}; saveTracked(); renderAll(); } }

function scrollTo(hash) { document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" }); }

// ── Render all ────────────────────────────────────────────────────────────────
function renderAll() {
  renderFilterChips();
  renderDday();
  renderGantt();
  renderCards();
  renderTracker();
  renderPlannerTimeline();
  renderRequirementsGuide();
  renderDashboard();
  updateTrackerBadge();
}

applyTheme();
initPlannerUI();
loadLabs().then(() => renderAll());
renderAll();
