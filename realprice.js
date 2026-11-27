/* =========================================================
   올림픽파크포레온 실거래가 화면
   자료(RAW, PRICE_UPDATED, PRICE_FROM, PRICE_TO)는 realprice-data.js에 있어요.
   GitHub이 매일 국토교통부 자료로 그 파일을 새로 만들어요.
   ========================================================= */

/* ---------- 자료 정리 ---------- */
const TRADES = RAW.trim().split(";").filter(Boolean).map((row) => {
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
  if (!TRADES.length) {
    document.querySelector(".rp-figure").hidden = true;
    rp.stats.innerHTML = "<div><dt>거래 없음</dt><dd>-</dd><span>최근 1년 동안 신고된 매매 거래가 없어요.</span></div>";
    return;
  }
  const list = TRADES.filter((t) => t.size === rpSize).sort((a, b) => b.date.localeCompare(a.date));
  const prices = list.map((t) => t.price);
  const latest = list[0];
  const max = list.reduce((a, b) => (b.price > a.price ? b : a));
  const min = list.reduce((a, b) => (b.price < a.price ? b : a));

  rp.stats.innerHTML = `
    <div><dt>최근 거래</dt><dd>${fmtPrice(latest.price)}</dd><span>${fmtDate(latest.date)}, ${latest.floor}층</span></div>
    <div><dt>1년 최고가</dt><dd>${fmtPrice(max.price)}</dd><span>${fmtDate(max.date)}, ${max.floor}층</span></div>
    <div><dt>1년 최저가</dt><dd>${fmtPrice(min.price)}</dd><span>${fmtDate(min.date)}, ${min.floor}층${min.direct ? ", 직거래" : ""}</span></div>
    <div><dt>1년 중간값</dt><dd>${fmtPrice(median(prices))}</dd><span>거래 ${list.length}건 기준</span></div>`;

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
  // 가로축: 첫 거래가 있는 달(또는 자료 시작 달)부터 자료 마지막 달 끝까지
  const firstMonth = TRADES.reduce((a, t) => (t.date < a ? t.date : a), "9999").slice(0, 7);
  const fromMonth = firstMonth > PRICE_FROM ? firstMonth : PRICE_FROM;
  const months = [];
  for (let [yy, mm] = fromMonth.split("-").map(Number); `${yy}-${String(mm).padStart(2, "0")}` <= PRICE_TO; mm === 12 ? (yy++, mm = 1) : mm++) {
    months.push(`${yy}-${String(mm).padStart(2, "0")}`);
  }
  const [ty, tm] = PRICE_TO.split("-").map(Number);
  const start = new Date(`${months[0]}-01`).getTime();
  const end = new Date(tm === 12 ? `${ty + 1}-01-01` : `${ty}-${String(tm + 1).padStart(2, "0")}-01`).getTime();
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
  months.forEach((ym, i) => {
    const d = `${ym}-01`;
    const [yy, m] = ym.split("-").map(Number);
    if (W < 560 && i % 2 === 1) return;
    const label = m === 1 || i === 0 ? `${String(yy).slice(2)}년 ${m}월` : `${m}월`;
    g += `<text x="${x(d)}" y="${H - 10}" text-anchor="start" class="rp-axis">${label}</text>
          <line x1="${x(d)}" x2="${x(d)}" y1="${H - pad.b}" y2="${H - pad.b + 5}" class="rp-tick"/>`;
  });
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
