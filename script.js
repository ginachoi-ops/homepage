/* =========================================================
   매물 목록: 이 배열만 고치면 유리창 전단이 바뀝니다.
   deal: 매매 / 전세 / 월세
   type: 아파트 / 빌라 / 오피스텔 / 상가 / 토지  (평면도 모양이 정해져요)
   ========================================================= */
const LISTINGS = [
  {
    id: 1, deal: "매매", type: "아파트", price: "8억 5,000",
    title: "○○래미안 34평, 남향 12층",
    place: "○○동", area: "전용 84.9㎡", floor: "12층 / 25층",
    rooms: "방 3, 욕실 2", built: "2015년", move: "날짜 협의",
    desc: "초등학교까지 걸어서 5분, 지하철역 7분. 지난해 전체 수리했고 거실 확장형이에요.",
  },
  {
    id: 2, deal: "전세", type: "아파트", price: "4억 2,000",
    title: "○○힐스테이트 25평, 역 앞",
    place: "○○동", area: "전용 59.9㎡", floor: "7층 / 20층",
    rooms: "방 3, 욕실 2", built: "2018년", move: "2027년 1월",
    desc: "역까지 걸어서 3분. 융자가 없어 전세보증보험 가입이 가능한 집이에요.",
  },
  {
    id: 3, deal: "월세", type: "오피스텔", price: "1,000 / 75",
    title: "○○역 신축 원룸 오피스텔",
    place: "○○동", area: "전용 23.1㎡", floor: "9층 / 15층",
    rooms: "원룸, 욕실 1", built: "2024년", move: "바로 입주",
    desc: "세탁기, 냉장고, 에어컨, 인덕션이 있어요. 관리비 8만 원(인터넷 포함), 주차 1대.",
  },
  {
    id: 4, deal: "전세", type: "빌라", price: "2억 3,000",
    title: "조용한 골목 투룸 빌라",
    place: "○○동", area: "전용 46.2㎡", floor: "3층 / 4층",
    rooms: "방 2, 욕실 1", built: "2019년", move: "2026년 12월",
    desc: "남동향이라 오전 볕이 잘 들어요. 엘리베이터 있음. 등기부등본상 근저당 없어요.",
  },
  {
    id: 5, deal: "월세", type: "상가", price: "3,000 / 220",
    title: "버스정류장 앞 1층 코너 상가",
    place: "○○동", area: "전용 52.8㎡ (16평)", floor: "1층 / 5층",
    rooms: "내부 화장실", built: "2012년", move: "바로 가능",
    desc: "정류장 바로 앞 코너 자리라 지나는 사람이 많아요. 카페, 베이커리, 학원에 잘 맞아요. 권리금 협의.",
  },
  {
    id: 6, deal: "매매", type: "토지", price: "6억 2,000",
    title: "4m 도로에 붙은 대지 300평",
    place: "○○군 ○○면", area: "992㎡ (300평)", floor: "해당 없음",
    rooms: "지목 대, 계획관리지역", built: "해당 없음", move: "바로 이전 가능",
    desc: "전원주택이나 창고 부지로 알맞아요. 토지이용계획확인원을 보여드릴 수 있어요.",
  },
];

// 광고에 꼭 들어가야 하는 사무소 정보(공인중개사법). 실제 정보로 바꿔 주세요.
const OFFICE = {
  name: "우리동네 공인중개사사무소",
  ceo: "홍길동",
  regNo: "00000-0000-00000",
  address: "서울특별시 ○○구 ○○로 123, 1층",
  tel: "02-000-0000",
};

const UNIT = { "매매": "만 원", "전세": "만 원", "월세": "만 원 (보증금 / 월세)" };

/* ---------- 평면도 (종류별 간단한 도면) ---------- */
function planSVG(type) {
  const wall = 'fill="none" stroke="#1d2a26" stroke-width="3" stroke-linecap="square"';
  const thin = 'fill="none" stroke="#1d2a26" stroke-width="1.5"';
  const label = (x, y, t) =>
    `<text x="${x}" y="${y}" text-anchor="middle" font-size="12" fill="#55625d" font-family="IBM Plex Sans KR, sans-serif">${t}</text>`;
  const door = (x, y, r, rot) =>
    `<path d="M${x} ${y} h${r} A${r} ${r} 0 0 0 ${x} ${y - r}" ${thin} transform="rotate(${rot} ${x} ${y})" opacity=".6"/>`;

  const plans = {
    "아파트": `
      <rect x="10" y="10" width="280" height="135" ${wall}/>
      <path d="M100 10V145 M10 82H100 M210 10V145 M210 78H290 M100 104H150V145" ${wall}/>
      <path d="M10 152H290" ${thin} stroke-dasharray="4 4"/>
      ${door(100, 70, 16, 0)}${door(210, 64, 14, 90)}
      ${label(55, 50, "안방")}${label(55, 118, "방")}${label(155, 62, "거실")}
      ${label(125, 130, "욕실")}${label(250, 48, "주방")}${label(250, 116, "방")}`,
    "빌라": `
      <rect x="20" y="12" width="260" height="133" ${wall}/>
      <path d="M120 12V145 M20 80H120 M210 12V80H280 M210 80V100" ${wall}/>
      ${door(120, 70, 16, 0)}
      ${label(70, 50, "방")}${label(70, 117, "방")}${label(185, 115, "거실·주방")}${label(245, 50, "욕실")}`,
    "오피스텔": `
      <rect x="60" y="12" width="180" height="133" ${wall}/>
      <path d="M60 50H120V12 M60 80H90" ${wall}/>
      <rect x="150" y="16" width="86" height="16" ${thin}/>
      <path d="M60 145v-24" stroke="#fff" stroke-width="5"/>
      ${door(60, 145, 22, -90)}
      ${label(90, 36, "욕실")}${label(193, 48, "주방")}${label(165, 100, "원룸")}${label(100, 138, "현관")}`,
    "상가": `
      <rect x="20" y="12" width="260" height="118" ${wall}/>
      <path d="M220 12V52H280" ${wall}/>
      <path d="M20 130H280" stroke="#fff" stroke-width="5"/>
      <path d="M20 130H280" ${thin} stroke-dasharray="10 5"/>
      ${label(250, 37, "화장실")}${label(130, 78, "매장")}${label(150, 152, "앞쪽 통유리 / 인도")}`,
    "토지": `
      <path d="M30 22L248 12L276 116L42 128Z" ${wall} stroke-dasharray="1 0"/>
      <rect x="0" y="134" width="300" height="20" fill="#cfdad5"/>
      <path d="M0 144H300" stroke="#fff" stroke-width="2" stroke-dasharray="12 8"/>
      ${label(150, 76, "대지 300평")}${label(150, 148, "4m 도로")}`,
  };
  return `<svg viewBox="0 0 300 160" role="img" aria-label="${type} 평면도 예시">${plans[type] || plans["아파트"]}</svg>`;
}

/* ---------- 유리창 전단 ---------- */
const sheetsEl = document.getElementById("sheets");
const emptyEl = document.getElementById("sheetsEmpty");
const filter = { deal: "all", type: "all" };
const TILTS = [-1.3, 0.9, -0.6, 1.2, -1, 0.7];

const esc = (s) => String(s).replace(/[&<>"']/g, (c) =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function renderSheets(animate) {
  const items = LISTINGS.filter((l) =>
    (filter.deal === "all" || l.deal === filter.deal) &&
    (filter.type === "all" || l.type === filter.type));

  sheetsEl.innerHTML = items.map((l, i) => `
    <li class="sheet${animate ? " is-new" : ""}" style="--tilt:${TILTS[i % TILTS.length]}deg; --i:${i}">
      <button class="sheet-btn" type="button" data-id="${l.id}" aria-label="${esc(l.deal)} ${esc(l.price)}만 원, ${esc(l.title)} 자세히 보기">
        <span class="sheet-deal deal-${esc(l.deal)}">${esc(l.deal)}</span>
        <p class="sheet-price price-${esc(l.deal)}">${esc(l.price)}<small>만</small></p>
        <p class="sheet-title">${esc(l.title)}</p>
        <dl class="sheet-spec">
          <dt>위치</dt><dd>${esc(l.place)}</dd>
          <dt>면적</dt><dd>${esc(l.area)}</dd>
          <dt>층</dt><dd>${esc(l.floor)}</dd>
        </dl>
        <div class="sheet-plan" aria-hidden="true">${planSVG(l.type)}</div>
        <p class="sheet-foot">문의 ${OFFICE.tel}</p>
      </button>
    </li>`).join("");

  emptyEl.hidden = items.length > 0;
}

/* 거래 종류 버튼 */
const chips = document.querySelectorAll("#dealChips .chip");
chips.forEach((chip) => chip.addEventListener("click", () => {
  filter.deal = chip.dataset.deal;
  chips.forEach((c) => {
    const on = c === chip;
    c.classList.toggle("is-on", on);
    c.setAttribute("aria-pressed", String(on));
  });
  renderSheets(false);
}));

/* 매물 종류 */
document.getElementById("typeSelect").addEventListener("change", (e) => {
  filter.type = e.target.value;
  renderSheets(false);
});

/* ---------- 매물 상세 ---------- */
const detail = document.getElementById("detail");
const detailBody = document.getElementById("detailBody");

function openDetail(l) {
  const rows = [
    ["가격", `${l.price}${UNIT[l.deal]}`], ["위치", l.place], ["면적", l.area], ["층", l.floor],
    ["구조", l.rooms], ["준공", l.built], ["입주", l.move],
  ];
  detailBody.innerHTML = `
    <div class="detail-top">
      <span class="sheet-deal deal-${esc(l.deal)}">${esc(l.deal)} ${esc(l.type)}</span>
      <p class="sheet-price price-${esc(l.deal)}">${esc(l.price)}<small>만</small></p>
      <h3 id="detailTitle">${esc(l.title)}</h3>
    </div>
    <figure class="detail-plan">
      ${planSVG(l.type)}
      <figcaption>이해를 돕기 위한 간단한 도면이에요. 실제 구조는 방문해서 확인해 주세요.</figcaption>
    </figure>
    <dl class="detail-spec">
      ${rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("")}
    </dl>
    <p class="detail-desc">${esc(l.desc)}</p>
    <a class="detail-call" href="tel:${OFFICE.tel}">이 매물 전화로 묻기</a>
    <p class="detail-legal">
      중개사무소 ${esc(OFFICE.name)}, 대표 ${esc(OFFICE.ceo)}, 등록번호 ${esc(OFFICE.regNo)}<br />
      ${esc(OFFICE.address)}, 전화 ${esc(OFFICE.tel)}
    </p>`;
  detail.showModal();
}

sheetsEl.addEventListener("click", (e) => {
  const btn = e.target.closest(".sheet-btn");
  if (!btn) return;
  const l = LISTINGS.find((x) => x.id === Number(btn.dataset.id));
  if (l) openDetail(l);
});
document.getElementById("detailClose").addEventListener("click", () => detail.close());
// 바깥 어두운 영역을 누르면 닫기
detail.addEventListener("click", (e) => { if (e.target === detail) detail.close(); });

/* ---------- 모바일 메뉴 ---------- */
const nav = document.getElementById("nav");
const navToggle = document.getElementById("navToggle");
function setNav(open) {
  nav.classList.toggle("is-open", open);
  navToggle.setAttribute("aria-expanded", String(open));
  navToggle.setAttribute("aria-label", open ? "메뉴 닫기" : "메뉴 열기");
}
navToggle.addEventListener("click", () => setNav(!nav.classList.contains("is-open")));
nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setNav(false)));

/* ---------- 상담 신청 ---------- */
const form = document.getElementById("requestForm");
const msg = document.getElementById("requestMsg");
const f = form.elements;

// "집 구해요 / 집 내놓아요"에 따라 칸 이름 바꾸기
form.querySelectorAll('input[name="mode"]').forEach((r) => r.addEventListener("change", () => {
  const sell = f["mode"].value === "sell";
  document.getElementById("budgetLabel").textContent = sell ? "희망 가격" : "예산";
  f["budget"].placeholder = sell ? "예: 매매 5억" : "예: 전세 3억 이하";
  document.getElementById("memoLabel").textContent = sell ? "집 정보" : "원하는 조건";
  f["memo"].placeholder = sell ? "주소, 면적, 비워 줄 수 있는 날짜 등" : "동네, 방 개수, 입주 시기 등";
}));

function markField(input, wrong) {
  input.closest(".field").classList.toggle("is-wrong", wrong);
  input.setAttribute("aria-invalid", String(wrong));
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = f["name"].value.trim();
  const phone = f["phone"].value.trim();
  const nameBad = !name;
  const phoneBad = !/^0\d{1,2}-?\d{3,4}-?\d{4}$/.test(phone);
  markField(f["name"], nameBad);
  markField(f["phone"], phoneBad);

  if (nameBad || phoneBad) {
    msg.className = "request-msg is-error";
    msg.textContent = nameBad
      ? "성함을 적어 주세요."
      : "연락처를 010-1234-5678처럼 숫자로 적어 주세요.";
    (nameBad ? f["name"] : f["phone"]).focus();
    return;
  }
  if (!f["agree"].checked) {
    msg.className = "request-msg is-error";
    msg.textContent = "연락드리려면 개인정보 동의에 체크해 주세요.";
    f["agree"].focus();
    return;
  }

  // TODO: 실제로 받으려면 Formspree, EmailJS 같은 메일 전송 서비스에 연결하세요.
  msg.className = "request-msg is-ok";
  msg.textContent = `${name} 님, 상담 신청을 받았어요. 영업일 하루 안에 전화드릴게요.`;
  form.reset();
  f["mode"][0].dispatchEvent(new Event("change"));
});

renderSheets(true);
