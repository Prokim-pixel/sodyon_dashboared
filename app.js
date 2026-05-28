const currency = new Intl.NumberFormat("ko-KR", {
  style: "currency",
  currency: "KRW",
  maximumFractionDigits: 0,
});

const number = new Intl.NumberFormat("ko-KR");
const REFRESH_INTERVAL_MS = 60 * 1000;

const sampleData = {
  source: "sample",
  updatedAt: "2026-05-28T13:50:00+09:00",
  range: {
    from: "2026-05-01",
    to: "2026-05-28",
  },
  summary: {
    storeRevenue: 186400000,
    adRevenue: 94280000,
    adSpend: 24750000,
    roas: 3.81,
    impressions: 984200,
    clicks: 31940,
    ctr: 3.25,
    conversions: 1628,
    cvr: 5.1,
    averageOrderValue: 57900,
  },
  ownedChannels: [
    {
      name: "소디온 자사몰",
      url: "https://hlbgenexmall.co.kr",
      sessions: 18420,
      adSessions: 12680,
      conversionRate: 4.7,
      revenue: 68400000,
      topSource: "네이버 파워링크",
      tracking: "UTM + GA4 + 서버 이벤트",
    },
    {
      name: "네이버 스마트스토어",
      url: "https://smartstore.naver.com/hlbgenex",
      sessions: 24510,
      adSessions: 19260,
      conversionRate: 5.8,
      revenue: 118000000,
      topSource: "쇼핑검색광고",
      tracking: "네이버 성과 리포트 + 광고 클릭 로그",
    },
  ],
  channels: [
    { name: "쇼핑검색광고", revenue: 41360000, clicks: 11420, conversions: 604, sessions: 12640 },
    { name: "파워링크", revenue: 13980000, clicks: 1980, conversions: 129, sessions: 2360 },
    { name: "브랜드검색", revenue: 18750000, clicks: 2240, conversions: 188, sessions: 2510 },
    { name: "네이버플러스 지면", revenue: 11860000, clicks: 2960, conversions: 156, sessions: 3210 },
    { name: "메타 리타겟팅", revenue: 9120000, clicks: 1780, conversions: 102, sessions: 2140 },
    { name: "자사몰 직접/재방문", revenue: 5120000, clicks: 980, conversions: 74, sessions: 3420 },
  ],
  dailySales: [
    { date: "05-15", revenue: 4960000 },
    { date: "05-16", revenue: 5680000 },
    { date: "05-17", revenue: 4420000 },
    { date: "05-18", revenue: 6120000 },
    { date: "05-19", revenue: 6830000 },
    { date: "05-20", revenue: 7280000 },
    { date: "05-21", revenue: 6950000 },
    { date: "05-22", revenue: 7710000 },
    { date: "05-23", revenue: 8360000 },
    { date: "05-24", revenue: 8040000 },
    { date: "05-25", revenue: 8920000 },
    { date: "05-26", revenue: 9210000 },
    { date: "05-27", revenue: 9780000 },
    { date: "05-28", revenue: 10040000 },
  ],
  placements: [
    {
      name: "쇼핑검색광고",
      status: "good",
      impressions: 612000,
      clicks: 20950,
      ctr: 3.42,
      cvr: 5.8,
      spend: 18480000,
      roas: 4.12,
    },
    {
      name: "파워링크",
      status: "watch",
      impressions: 171000,
      clicks: 5240,
      ctr: 3.06,
      cvr: 3.1,
      spend: 2580000,
      roas: 2.08,
    },
    {
      name: "네이버플러스 지면",
      status: "good",
      impressions: 98400,
      clicks: 3410,
      ctr: 3.47,
      cvr: 4.9,
      spend: 2860000,
      roas: 4.15,
    },
    {
      name: "메타 DA/리타겟팅",
      status: "watch",
      impressions: 102800,
      clicks: 2340,
      ctr: 2.28,
      cvr: 2.7,
      spend: 830000,
      roas: 2.82,
    },
  ],
  keywords: [
    { keyword: "소디온", impressions: 128000, clicks: 5260, spend: 2480000, conversions: 226, revenue: 14830000, intent: "scale" },
    { keyword: "소디온 스마트스토어", impressions: 62500, clicks: 3180, spend: 1320000, conversions: 184, revenue: 11170000, intent: "scale" },
    { keyword: "저염 소스", impressions: 188000, clicks: 4960, spend: 5210000, conversions: 211, revenue: 12690000, intent: "watch" },
    { keyword: "건강한 양념", impressions: 154000, clicks: 3710, spend: 3980000, conversions: 132, revenue: 7640000, intent: "watch" },
    { keyword: "다이어트 소스", impressions: 219000, clicks: 6120, spend: 7420000, conversions: 188, revenue: 10320000, intent: "bad" },
    { keyword: "샐러드 드레싱", impressions: 118000, clicks: 2840, spend: 2290000, conversions: 141, revenue: 8240000, intent: "scale" },
  ],
  bidMonitor: [
    { keyword: "소디온", bid: 820, cpc: 510, powerlinkRank: 1, shoppingRank: 1, plusRank: 2, competition: "낮음", action: "브랜드 방어 유지" },
    { keyword: "저염 소스", bid: 1760, cpc: 1320, powerlinkRank: 3, shoppingRank: 4, plusRank: 5, competition: "높음", action: "쇼핑검색 3위권 테스트" },
    { keyword: "건강한 양념", bid: 1490, cpc: 1080, powerlinkRank: 4, shoppingRank: 3, plusRank: 4, competition: "중간", action: "전환 소재만 증액" },
    { keyword: "다이어트 소스", bid: 2210, cpc: 1840, powerlinkRank: 6, shoppingRank: 7, plusRank: 8, competition: "높음", action: "입찰 축소·문구 교체" },
    { keyword: "샐러드 드레싱", bid: 1280, cpc: 920, powerlinkRank: 2, shoppingRank: 2, plusRank: 3, competition: "중간", action: "노출 확대" },
  ],
  competitors: [
    {
      brand: "뉴트리원",
      metaActive: 18,
      naverActive: 9,
      latest: "관절/이너뷰티 묶음 할인형 DA 소재 집행",
      creativeType: "제품 컷 + 혜택 배지",
      observedAt: "2026-05-28 13:40",
      signal: "혜택 강조",
      metaUrl: "https://www.facebook.com/ads/library/",
      naverUrl: "https://ad.search.naver.com/",
    },
    {
      brand: "그레인온",
      metaActive: 11,
      naverActive: 7,
      latest: "곡물·식사대용 키워드 중심의 짧은 카피 소재",
      creativeType: "원물 이미지 + 리뷰 문구",
      observedAt: "2026-05-28 13:35",
      signal: "원료 신뢰",
      metaUrl: "https://www.facebook.com/ads/library/",
      naverUrl: "https://ad.search.naver.com/",
    },
    {
      brand: "이영애의건강미식",
      metaActive: 14,
      naverActive: 8,
      latest: "모델 신뢰도와 프리미엄 패키지 중심 DA 소재",
      creativeType: "인물/패키지 복합형",
      observedAt: "2026-05-28 13:38",
      signal: "브랜드 신뢰",
      metaUrl: "https://www.facebook.com/ads/library/",
      naverUrl: "https://ad.search.naver.com/",
    },
  ],
  diagnosis: [
    "자사몰은 파워링크 유입 후 재방문 비중이 높아 UTM과 서버 이벤트를 함께 저장해야 실제 기여도를 안정적으로 볼 수 있습니다.",
    "스마트스토어는 쇼핑검색광고 기여도가 가장 높으므로 상품명, 썸네일, 가격 혜택을 키워드 그룹별로 나눠 테스트하는 구성이 적합합니다.",
    "경쟁사 DA는 혜택형, 원료 신뢰형, 모델 신뢰형으로 갈립니다. 소디온은 효능 카피와 구매 혜택을 분리해 소재별 전환을 비교하는 편이 좋습니다.",
    "입찰가는 브랜드 방어 키워드는 유지하고, 고경쟁 일반 키워드는 3위권 진입 비용 대비 전환율이 낮을 때 빠르게 축소하는 운영이 필요합니다.",
  ],
};

let dashboardData = sampleData;
let keywordFilter = "all";
let channelMetric = "revenue";

const statusLabel = {
  good: "효율 유지",
  watch: "조정 필요",
  bad: "개선 우선",
};

const intentLabel = {
  scale: "확장",
  watch: "관찰",
  bad: "점검",
};

function formatCompactWon(value) {
  if (value >= 100000000) return `${(value / 100000000).toFixed(value % 100000000 ? 1 : 0)}억`;
  if (value >= 10000) return `${Math.round(value / 10000).toLocaleString("ko-KR")}만`;
  return currency.format(value);
}

function formatMetric(value, type) {
  if (type === "money") return currency.format(value);
  if (type === "compactMoney") return formatCompactWon(value);
  if (type === "percent") return `${value}%`;
  if (type === "roas") return `${value.toFixed(2)}x`;
  return number.format(value);
}

function getApiEndpoint() {
  return window.SODION_API_ENDPOINT || "/api/sodion-performance";
}

async function loadData() {
  setApiState("loading", "연동 확인 중", "실시간 성과 데이터를 불러오는 중입니다.");

  try {
    const params = new URLSearchParams({
      from: sampleData.range.from,
      to: sampleData.range.to,
      ownedMall: "https://hlbgenexmall.co.kr",
      smartstore: "https://smartstore.naver.com/hlbgenex",
    });
    const response = await fetch(`${getApiEndpoint()}?${params.toString()}`, {
      headers: { Accept: "application/json" },
    });

    if (!response.ok) throw new Error("API response was not ok");
    const payload = await response.json();
    dashboardData = normalizeData(payload);
    if (payload.source === "naver-live") {
      setApiState("live", "네이버 API 실시간 연동", "검색광고 데이터를 60초마다 자동 갱신하고 있습니다.");
    } else if (payload.source === "setup-needed") {
      setApiState("sample", "고객ID 입력 필요", payload.message || "네이버 검색광고 고객ID가 추가되면 실제 데이터 호출이 시작됩니다.");
    } else {
      setApiState("sample", "연동 준비 상태", "API 함수는 응답 중이며, 실제 데이터 소스가 연결되면 자동 반영됩니다.");
    }
  } catch (error) {
    dashboardData = sampleData;
    setApiState("sample", "샘플 데이터 표시", "실제 API가 연결되면 유입, 소재, 입찰가, 순위 데이터가 자동 반영됩니다.");
  }

  render();
}

function normalizeData(payload) {
  return {
    ...sampleData,
    ...payload,
    range: { ...sampleData.range, ...(payload.range || {}) },
    summary: { ...sampleData.summary, ...(payload.summary || {}) },
    ownedChannels: payload.ownedChannels || sampleData.ownedChannels,
    channels: payload.channels || sampleData.channels,
    dailySales: payload.dailySales || sampleData.dailySales,
    placements: payload.placements || sampleData.placements,
    keywords: payload.keywords || sampleData.keywords,
    bidMonitor: payload.bidMonitor || sampleData.bidMonitor,
    competitors: payload.competitors || sampleData.competitors,
    diagnosis: payload.diagnosis || sampleData.diagnosis,
  };
}

function setApiState(mode, title, detail) {
  const dot = document.getElementById("api-dot");
  const syncLabel = document.getElementById("sync-label");
  const syncDetail = document.getElementById("sync-detail");
  const apiTitle = document.getElementById("api-title");
  const apiCopy = document.getElementById("api-copy");

  const color = mode === "live" ? "var(--green-2)" : mode === "loading" ? "var(--amber)" : "var(--blue)";
  dot.style.background = color;
  syncLabel.textContent = title;
  syncDetail.textContent = detail;
  apiTitle.textContent = title;
  apiCopy.textContent = detail;
}

function render() {
  document.getElementById("report-range").textContent = `${dashboardData.range.from} - ${dashboardData.range.to}`;
  renderSummary();
  renderOwnedChannels();
  renderChannels();
  renderSalesChart();
  renderPlacements();
  renderKeywords();
  renderBidMonitor();
  renderCompetitors();
  renderDiagnosis();
}

function renderSummary() {
  const { summary } = dashboardData;
  const summaryCards = [
    ["통합 매출", summary.storeRevenue, "compactMoney", "자사몰 + 스마트스토어"],
    ["광고 기여매출", summary.adRevenue, "compactMoney", "유료 유입 전환 매출"],
    ["소진비용", summary.adSpend, "compactMoney", "네이버·메타 광고비"],
    ["통합 ROAS", summary.roas, "roas", "광고 기여매출 / 소진비용"],
  ];

  document.getElementById("summary-cards").innerHTML = summaryCards
    .map(
      ([label, value, type, note]) => `
        <article class="kpi-card">
          <span>${label}</span>
          <strong>${formatMetric(value, type)}</strong>
          <small>${note}</small>
        </article>
      `,
    )
    .join("");

  const metricCards = [
    ["노출량", summary.impressions, "number", "광고 노출 합계"],
    ["클릭수", summary.clicks, "number", "광고 클릭 합계"],
    ["클릭률", summary.ctr, "percent", "클릭수 / 노출량"],
    ["전환수", summary.conversions, "number", "기여 주문수"],
    ["전환율", summary.cvr, "percent", "전환수 / 클릭수"],
    ["평균 객단가", summary.averageOrderValue, "compactMoney", "결제금액 / 주문수"],
  ];

  document.getElementById("metric-cards").innerHTML = metricCards
    .map(
      ([label, value, type, note]) => `
        <article class="metric-card">
          <span>${label}</span>
          <strong>${formatMetric(value, type)}</strong>
          <small>${note}</small>
        </article>
      `,
    )
    .join("");
}

function renderOwnedChannels() {
  document.getElementById("tracking-pulse").textContent =
    dashboardData.source === "sample" ? "샘플 추적 데이터" : "실시간 추적 중";

  document.getElementById("owned-channel-cards").innerHTML = dashboardData.ownedChannels
    .map(
      (item) => `
        <article class="owned-card">
          <header>
            <div>
              <p class="eyebrow">${item.tracking}</p>
              <h3>${item.name}</h3>
            </div>
            <a href="${item.url}" target="_blank" rel="noreferrer">열기</a>
          </header>
          <div class="owned-metrics">
            <div><span>전체 세션</span><strong>${number.format(item.sessions)}</strong></div>
            <div><span>광고 유입</span><strong>${number.format(item.adSessions)}</strong></div>
            <div><span>전환율</span><strong>${item.conversionRate}%</strong></div>
            <div><span>매출</span><strong>${currency.format(item.revenue)}</strong></div>
          </div>
          <p>최상위 기여 채널: <strong>${item.topSource}</strong></p>
        </article>
      `,
    )
    .join("");
}

function renderChannels() {
  const rows = [...dashboardData.channels].sort((a, b) => b[channelMetric] - a[channelMetric]);
  const max = Math.max(...rows.map((row) => row[channelMetric] || 0), 1);
  const valueType = channelMetric === "revenue" ? "money" : "number";

  document.getElementById("channel-bars").innerHTML = rows
    .map((row) => {
      const width = Math.max(4, ((row[channelMetric] || 0) / max) * 100);
      return `
        <div class="bar-row">
          <strong>${row.name}</strong>
          <span class="track"><i class="bar" style="width:${width}%"></i></span>
          <span class="bar-value">${formatMetric(row[channelMetric] || 0, valueType)}</span>
        </div>
      `;
    })
    .join("");
}

function renderSalesChart() {
  const data = dashboardData.dailySales;
  const width = 520;
  const height = 260;
  const pad = 30;
  const values = data.map((item) => item.revenue);
  const min = Math.min(...values) * 0.88;
  const max = Math.max(...values) * 1.06;
  const xStep = (width - pad * 2) / Math.max(data.length - 1, 1);
  const scaleY = (value) => height - pad - ((value - min) / (max - min || 1)) * (height - pad * 2);
  const points = data.map((item, index) => `${pad + index * xStep},${scaleY(item.revenue)}`).join(" ");
  const area = `${pad},${height - pad} ${points} ${width - pad},${height - pad}`;

  document.getElementById("sales-chart").innerHTML = `
    <defs>
      <linearGradient id="salesFill" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0%" stop-color="#19a978" stop-opacity="0.3" />
        <stop offset="100%" stop-color="#19a978" stop-opacity="0" />
      </linearGradient>
    </defs>
    <polygon points="${area}" fill="url(#salesFill)"></polygon>
    <polyline points="${points}" fill="none" stroke="#0f7d56" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"></polyline>
    ${data
      .map((item, index) => {
        const x = pad + index * xStep;
        const y = scaleY(item.revenue);
        return `
          <circle cx="${x}" cy="${y}" r="4" fill="#ffffff" stroke="#0f7d56" stroke-width="3"></circle>
          ${index % 2 === 0 ? `<text x="${x}" y="${height - 8}" text-anchor="middle" font-size="11" fill="#65756e">${item.date}</text>` : ""}
        `;
      })
      .join("")}
  `;
}

function renderPlacements() {
  document.getElementById("placement-cards").innerHTML = dashboardData.placements
    .map(
      (item) => `
        <article class="placement-card">
          <header>
            <h3>${item.name}</h3>
            <span class="status ${item.status}">${statusLabel[item.status]}</span>
          </header>
          <div class="placement-metrics">
            <div><span>노출량</span><strong>${number.format(item.impressions)}</strong></div>
            <div><span>클릭수</span><strong>${number.format(item.clicks)}</strong></div>
            <div><span>CTR</span><strong>${item.ctr}%</strong></div>
            <div><span>CVR</span><strong>${item.cvr}%</strong></div>
            <div><span>소진비용</span><strong>${currency.format(item.spend)}</strong></div>
            <div><span>ROAS</span><strong>${item.roas.toFixed(2)}x</strong></div>
          </div>
        </article>
      `,
    )
    .join("");
}

function renderKeywords() {
  const rows = dashboardData.keywords.filter((item) => keywordFilter === "all" || item.intent === keywordFilter);

  document.getElementById("keyword-rows").innerHTML = rows
    .map((item) => {
      const roas = item.revenue / Math.max(item.spend, 1);
      return `
        <tr>
          <td>${item.keyword}</td>
          <td>${number.format(item.impressions)}</td>
          <td>${number.format(item.clicks)}</td>
          <td>${currency.format(item.spend)}</td>
          <td>${number.format(item.conversions)}</td>
          <td>${currency.format(item.revenue)}</td>
          <td>${roas.toFixed(2)}x</td>
          <td><span class="tag ${item.intent === "scale" ? "" : item.intent}">${intentLabel[item.intent]}</span></td>
        </tr>
      `;
    })
    .join("");
}

function renderBidMonitor() {
  document.getElementById("bid-updated-at").textContent = `갱신 ${new Date(dashboardData.updatedAt).toLocaleTimeString("ko-KR", {
    hour: "2-digit",
    minute: "2-digit",
  })}`;

  document.getElementById("bid-rows").innerHTML = dashboardData.bidMonitor
    .map(
      (item) => `
        <tr>
          <td>${item.keyword}</td>
          <td>${currency.format(item.bid)}</td>
          <td>${currency.format(item.cpc)}</td>
          <td>${formatRank(item.powerlinkRank)}</td>
          <td>${formatRank(item.shoppingRank)}</td>
          <td>${formatRank(item.plusRank)}</td>
          <td><span class="tag ${item.competition === "높음" ? "bad" : item.competition === "중간" ? "watch" : ""}">${item.competition}</span></td>
          <td>${item.action}</td>
        </tr>
      `,
    )
    .join("");
}

function formatRank(rank) {
  if (!rank) return "-";
  const tone = rank <= 2 ? "rank-good" : rank <= 5 ? "rank-watch" : "rank-bad";
  return `<span class="rank-chip ${tone}">${rank}위</span>`;
}

function renderCompetitors() {
  document.getElementById("competitor-cards").innerHTML = dashboardData.competitors
    .map(
      (item) => `
        <article class="competitor-card">
          <header>
            <div>
              <p class="eyebrow">Meta ${item.metaActive} · Naver ${item.naverActive}</p>
              <h3>${item.brand}</h3>
            </div>
            <span class="status watch">${item.signal}</span>
          </header>
          <div class="creative-preview">
            <span>${item.brand.slice(0, 2)}</span>
            <strong>${item.creativeType}</strong>
          </div>
          <p>${item.latest}</p>
          <div class="creative-links">
            <a href="${item.metaUrl}" target="_blank" rel="noreferrer">Meta 소재 확인</a>
            <a href="${item.naverUrl}" target="_blank" rel="noreferrer">Naver 소재 확인</a>
          </div>
          <small>마지막 관측 ${item.observedAt}</small>
        </article>
      `,
    )
    .join("");
}

function renderDiagnosis() {
  document.getElementById("diagnosis-list").innerHTML = dashboardData.diagnosis
    .map((item) => `<li>${item}</li>`)
    .join("");
}

document.getElementById("channel-metric").addEventListener("change", (event) => {
  channelMetric = event.target.value;
  renderChannels();
});

document.querySelectorAll(".segmented button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".segmented button").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    keywordFilter = button.dataset.filter;
    renderKeywords();
  });
});

document.getElementById("reload-data").addEventListener("click", loadData);

document.querySelectorAll("nav a").forEach((link) => {
  link.addEventListener("click", () => {
    document.querySelectorAll("nav a").forEach((item) => item.classList.remove("active"));
    link.classList.add("active");
  });
});

loadData();
window.setInterval(loadData, REFRESH_INTERVAL_MS);
