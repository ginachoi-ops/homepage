/* =========================================================
   올림픽파크포레온 아파트 매매 실거래가
   출처: 국토교통부 실거래가 공개시스템 (rt.molit.go.kr)
   조회일: 2026년 11월 27일
   한 줄 = 계약일, 전용면적(㎡), 거래금액(만 원), 층, 해제 여부(1=해제), 직거래 여부(1=직거래)
   새 자료로 바꾸려면 아래 RAW 내용과 PRICE_UPDATED 날짜만 바꾸면 돼요.
   ========================================================= */
const PRICE_UPDATED = "2026년 11월 27일";

const RAW = `
2026-11-20,109.98,348000,4,0,0;2026-11-18,39.95,182000,14,0,0;2026-11-14,29.97,122500,32,0,0;2026-11-13,84.99,295000,16,0,0;2026-11-11,84.99,280000,18,0,0;2026-11-03,84.99,280000,30,0,0;2026-11-02,59.96,248000,21,0,0;2026-11-01,84.99,319000,10,0,0;2026-10-30,84.99,279000,11,0,0;2026-10-29,84.99,277000,23,0,0;2026-10-24,84.98,299000,34,0,0;2026-10-24,95.97,310000,24,0,0;2026-10-21,134.97,390000,11,0,0;2026-10-05,59.99,256000,26,0,0;2026-10-05,59.99,256000,26,1,0;2026-09-28,84.99,279000,13,0,0;2026-09-23,84.99,300000,11,0,0;2026-09-22,84.99,289000,28,0,0;2026-09-12,84.99,230000,19,0,1;2026-08-29,84.98,300000,22,0,0;2026-08-22,84.99,305000,25,0,0;2026-08-17,59.98,263000,25,0,0;2026-08-12,84.99,299000,20,0,0;2026-08-11,84.99,319500,30,0,0;2026-08-07,59.99,180000,30,0,0;2026-08-07,84.99,300000,15,0,0;2026-07-29,84.99,300000,14,0,0;2026-07-25,95.97,250000,15,0,1;2026-07-15,39.95,180000,17,0,0;2026-07-03,95.97,319000,25,0,0;2026-06-25,84.99,313000,19,0,0;2026-06-19,84.99,320000,30,0,0;2026-06-15,84.99,310000,7,0,0;2026-06-12,39.95,176000,16,0,0;2026-06-06,39.95,179000,9,0,0;2026-06-03,59.99,250000,28,0,0;2026-06-01,109.98,336000,6,0,0;2026-05-30,84.99,284000,8,0,0;2026-05-28,84.99,282500,34,0,0;2026-05-28,84.99,281000,15,0,0;2026-05-27,84.98,277000,22,0,0;2026-05-26,84.99,276500,15,0,0;2026-05-26,84.99,275000,22,0,0;2026-05-26,84.99,276000,5,0,0;2026-05-23,39.98,181000,13,0,0;2026-05-23,39.98,177000,23,0,0;2026-05-22,29.97,115000,30,0,0;2026-05-22,95.97,302000,7,0,0;2026-05-22,134.97,370000,18,0,0;2026-05-21,84.99,285000,23,0,0;2026-05-20,109.98,313000,18,0,0;2026-05-18,109.99,357500,29,0,0;2026-05-11,84.99,287000,27,0,0;2026-05-11,84.99,270000,25,0,0;2026-05-09,84.99,274000,22,0,0;2026-05-09,39.98,170000,14,0,0;2026-05-09,84.99,284500,26,0,0;2026-05-08,84.99,290000,30,0,0;2026-05-08,29.97,118000,26,0,0;2026-05-08,84.99,278000,8,1,0;2026-05-08,84.99,280000,24,0,0;2026-05-08,84.99,225000,35,0,0;2026-05-08,84.99,289000,24,0,0;2026-05-08,39.95,170000,17,0,0;2026-05-08,84.99,278000,8,0,0;2026-05-08,39.95,180000,14,0,0;2026-05-07,39.95,158000,13,0,0;2026-05-07,29.97,115000,28,0,0;2026-05-07,84.99,288000,9,0,0;2026-05-07,29.97,118000,26,0,0;2026-05-07,59.99,249000,25,0,0;2026-05-07,39.95,158000,13,0,0;2026-05-07,109.98,310000,14,0,0;2026-05-07,84.99,289000,12,0,0;2026-05-06,95.97,305000,16,0,0;2026-05-06,39.98,170000,22,0,0;2026-05-06,84.99,275000,25,0,0;2026-05-06,84.99,289000,10,0,0;2026-05-06,84.99,274500,8,0,0;2026-05-06,39.95,161000,11,0,0;2026-05-06,84.99,280000,9,0,0;2026-05-06,39.95,167000,25,0,0;2026-05-05,109.98,306000,10,0,0;2026-05-04,29.97,121500,32,0,0;2026-05-04,29.97,95000,20,0,0;2026-05-04,39.95,168000,14,0,0;2026-05-03,39.95,167000,19,0,0;2026-05-03,29.97,120000,33,0,0;2026-05-03,39.95,165800,17,0,0;2026-05-02,84.98,310000,34,0,0;2026-05-02,84.99,270000,23,0,0;2026-05-02,84.99,275000,26,0,0;2026-05-02,84.98,310000,34,1,0;2026-05-01,39.95,164000,13,0,0;2026-05-01,39.95,170000,8,0,0;2026-05-01,39.95,170000,16,0,0;2026-05-01,39.95,170000,8,0,0;2026-04-30,39.95,168000,25,0,0;2026-04-30,39.95,162000,16,0,0;2026-04-29,39.95,112000,11,0,0;2026-04-29,39.95,168500,22,0,0;2026-04-29,39.95,173000,9,0,0;2026-04-29,39.95,160000,27,0,0;2026-04-28,39.95,180000,20,0,0;2026-04-27,84.99,275000,10,0,0;2026-04-26,39.95,167000,11,0,0;2026-04-25,39.98,174500,9,0,0;2026-04-24,39.95,165000,7,0,0;2026-04-24,84.99,277000,12,0,0;2026-04-24,39.98,170000,11,0,0;2026-04-24,39.95,168000,23,0,0;2026-04-23,39.98,173000,21,0,0;2026-04-23,39.95,165000,20,0,0;2026-04-23,39.95,165000,20,0,0;2026-04-23,49.95,197000,31,0,0;2026-04-23,59.98,245000,27,0,0;2026-04-22,84.99,275000,12,0,0;2026-04-22,109.98,334000,29,0,0;2026-04-22,84.99,275500,19,0,0;2026-04-22,39.95,158000,28,0,0;2026-04-21,84.99,292000,22,0,0;2026-04-21,39.95,170000,22,0,0;2026-04-20,84.99,287000,23,0,0;2026-04-20,39.95,165000,10,0,0;2026-04-18,39.98,170000,19,0,0;2026-04-18,39.98,170000,15,0,0;2026-04-17,29.97,116000,31,0,0;2026-04-17,84.99,287000,29,0,0;2026-04-17,29.97,116000,31,0,0;2026-04-16,39.95,166000,16,0,0;2026-04-15,95.97,301000,6,0,0;2026-04-13,84.99,265000,10,0,0;2026-04-13,84.99,272000,27,0,0;2026-04-04,39.98,169000,14,0,0;2026-04-04,39.95,169000,15,0,0;2026-04-02,39.95,178000,12,0,0;2026-03-27,39.95,180000,11,0,0
`;

/* ---------- 자료 정리 ---------- */
const TRADES = RAW.trim().split(";").map((row) => {
  const [date, area, price, floor, cancelled, direct] = row.split(",");
  return {
    date, area: +area, size: Math.floor(+area), price: +price, floor: +floor,
    cancelled: cancelled === "1", direct: direct === "1",
  };
}).filter((t) => !t.cancelled); // 해제된 계약은 빼요


function fmtPrice(man) {
  const eok = Math.floor(man / 10000);
  const rest = man % 10000;
  if (!eok) return `${rest.toLocaleString()}만`;
  return rest ? `${eok}억 ${rest.toLocaleString()}만` : `${eok}억`;
}
const fmtDate = (d) => d.replace(/^(\d{4})-(\d{2})-(\d{2})$/, "$1.$2.$3");

/* ---------- 화면 그리기 ---------- */
const rp = {
  chips: document.getElementById("rpSizes"),
  stats: document.getElementById("rpStats"),
  chart: document.getElementById("rpChart"),
  tip: document.getElementById("rpTip"),
  rows: document.getElementById("rpRows"),
  caption: document.getElementById("rpCaption"),
  updated: document.getElementById("rpUpdated"),
};
let rpSize = 84;

const sizes = [...new Set(TRADES.map((t) => t.size))].sort((a, b) => a - b);
rp.chips.innerHTML = sizes.map((s) => {
  const n = TRADES.filter((t) => t.size === s).length;
  return `<button class="chip${s === rpSize ? " is-on" : ""}" data-size="${s}" aria-pressed="${s === rpSize}">
    ${s}㎡ <small>${n}건</small></button>`;
}).join("");
rp.chips.addEventListener("click", (e) => {
  const b = e.target.closest("[data-size]");
  if (!b) return;
  rpSize = +b.dataset.size;
  rp.chips.querySelectorAll("[data-size]").forEach((c) => {
    const on = +c.dataset.size === rpSize;
    c.classList.toggle("is-on", on);
    c.setAttribute("aria-pressed", String(on));
  });
  renderRealPrice();
});
rp.updated.textContent = PRICE_UPDATED;
// 휴대폰에서 버튼 줄이 옆으로 넘칠 때, 선택된 평형이 보이도록 옮겨 두기
const rpActive = rp.chips.querySelector(".is-on");
if (rpActive) rp.chips.scrollLeft = rpActive.offsetLeft - rp.chips.offsetLeft - 16;

function median(arr) {
  const s = [...arr].sort((a, b) => a - b);
  const m = s.length >> 1;
  return s.length % 2 ? s[m] : Math.round((s[m - 1] + s[m]) / 2);
}

function renderRealPrice() {
  const list = TRADES.filter((t) => t.size === rpSize).sort((a, b) => b.date.localeCompare(a.date));
  const prices = list.map((t) => t.price);
  const latest = list[0];
  const max = list.reduce((a, b) => (b.price > a.price ? b : a));
  const min = list.reduce((a, b) => (b.price < a.price ? b : a));

  rp.stats.innerHTML = `
    <div><dt>최근 거래</dt><dd>${fmtPrice(latest.price)}</dd><span>${fmtDate(latest.date)}, ${latest.floor}층</span></div>
    <div><dt>올해 가장 높은 값</dt><dd>${fmtPrice(max.price)}</dd><span>${fmtDate(max.date)}, ${max.floor}층</span></div>
    <div><dt>올해 가장 낮은 값</dt><dd>${fmtPrice(min.price)}</dd><span>${fmtDate(min.date)}, ${min.floor}층${min.direct ? ", 직거래" : ""}</span></div>
    <div><dt>올해 중간값</dt><dd>${fmtPrice(median(prices))}</dd><span>거래 ${list.length}건 기준</span></div>`;

  rp.caption.textContent = `전용 ${rpSize}㎡ 매매 거래 ${list.length}건, 최근 거래 순`;
  rp.rows.innerHTML = list.map((t) => `
    <tr>
      <td>${fmtDate(t.date)}</td>
      <td>${t.area}㎡</td>
      <td>${t.floor}층</td>
      <td class="rp-num">${fmtPrice(t.price)}</td>
      <td>${t.direct ? "직거래" : ""}</td>
    </tr>`).join("");

  drawChart(list);
}

/* ---------- 그래프 (계약일별 점 + 월별 중간값 선) ---------- */
function drawChart(list) {
  const W = Math.max(rp.chart.clientWidth, 300);
  const H = W < 560 ? 240 : 300;
  const pad = { t: 16, r: 16, b: 34, l: W < 560 ? 52 : 64 };
  const start = new Date("2026-03-01").getTime();
  const end = new Date("2026-12-01").getTime();
  const x = (d) => pad.l + ((new Date(d).getTime() - start) / (end - start)) * (W - pad.l - pad.r);

  // 세로축: 1억 단위로 보기 좋게
  const lo = Math.min(...list.map((t) => t.price));
  const hi = Math.max(...list.map((t) => t.price));
  const span = Math.max(hi - lo, 20000);
  const step = span > 80000 ? 20000 : span > 40000 ? 10000 : 5000;
  const yMin = Math.floor((lo - step * 0.3) / step) * step;
  const yMax = Math.ceil((hi + step * 0.3) / step) * step;
  const y = (v) => pad.t + (1 - (v - yMin) / (yMax - yMin)) * (H - pad.t - pad.b);

  let g = "";
  for (let v = yMin; v <= yMax; v += step) {
    g += `<line x1="${pad.l}" x2="${W - pad.r}" y1="${y(v)}" y2="${y(v)}" class="rp-grid"/>
          <text x="${pad.l - 8}" y="${y(v) + 4}" text-anchor="end" class="rp-axis">${fmtPrice(v).replace(" ", " ")}</text>`;
  }
  for (let m = 3; m <= 11; m++) {
    const d = `2026-${String(m).padStart(2, "0")}-01`;
    if (W < 560 && m % 2 === 0) continue;
    g += `<text x="${x(d)}" y="${H - 10}" text-anchor="start" class="rp-axis">${m}월</text>
          <line x1="${x(d)}" x2="${x(d)}" y1="${H - pad.b}" y2="${H - pad.b + 5}" class="rp-tick"/>`;
  }
  g += `<line x1="${pad.l}" x2="${W - pad.r}" y1="${H - pad.b}" y2="${H - pad.b}" class="rp-base"/>`;

  // 월별 중간값 선 (월 중순에 찍음)
  const byMonth = {};
  list.forEach((t) => { (byMonth[t.date.slice(0, 7)] ||= []).push(t.price); });
  const pts = Object.keys(byMonth).sort().map((k) => [x(`${k}-15`), y(median(byMonth[k]))]);
  if (pts.length > 1) g += `<polyline points="${pts.map((p) => p.join(",")).join(" ")}" class="rp-line"/>`;
  pts.forEach(([px, py]) => { g += `<circle cx="${px}" cy="${py}" r="3" class="rp-line-dot"/>`; });

  // 거래 점
  list.forEach((t, i) => {
    g += `<circle cx="${x(t.date)}" cy="${y(t.price)}" r="4.5" class="rp-dot${t.direct ? " is-direct" : ""}"/>
          <circle cx="${x(t.date)}" cy="${y(t.price)}" r="11" class="rp-hit" data-i="${i}"/>`;
  });

  rp.chart.innerHTML = `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img"
    aria-label="전용 ${rpSize}㎡ 실거래가 그래프. 자세한 숫자는 아래 표에 있어요.">${g}</svg>`;

  // 마우스를 올리면 거래 정보 보여주기
  const svg = rp.chart.querySelector("svg");
  svg.addEventListener("pointermove", (e) => {
    const hit = e.target.closest(".rp-hit");
    if (!hit) { rp.tip.hidden = true; return; }
    const t = list[+hit.dataset.i];
    rp.tip.innerHTML = `<strong>${fmtPrice(t.price)}</strong><br>${fmtDate(t.date)} 계약<br>${t.area}㎡, ${t.floor}층${t.direct ? "<br>직거래" : ""}`;
    rp.tip.hidden = false;
    const box = rp.chart.getBoundingClientRect();
    const cx = +hit.getAttribute("cx"), cy = +hit.getAttribute("cy");
    rp.tip.style.left = `${Math.min(cx + 14, box.width - rp.tip.offsetWidth - 4)}px`;
    rp.tip.style.top = `${Math.max(cy - rp.tip.offsetHeight - 10, 0)}px`;
  });
  svg.addEventListener("pointerleave", () => { rp.tip.hidden = true; });
}

let rpResize;
window.addEventListener("resize", () => {
  clearTimeout(rpResize);
  rpResize = setTimeout(renderRealPrice, 150);
});

renderRealPrice();
