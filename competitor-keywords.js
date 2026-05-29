const currency = new Intl.NumberFormat("ko-KR", {
  style: "currency",
  currency: "KRW",
  maximumFractionDigits: 0,
});

const number = new Intl.NumberFormat("ko-KR");

const competitorKeywordData = {
  source: "monitoring-template",
  summary: {
    brands: 3,
    keywords: 12,
    highCompetition: 5,
    sodionOpportunities: 4,
  },
  rows: [
    { brand: "뉴트리원", keyword: "저염 소스", type: "일반", surface: "쇼핑검색", pcRank: 2, mobileRank: 3, bid: 1900, competition: "높음", action: "모바일 3위권 방어, 혜택형 썸네일 테스트" },
    { brand: "뉴트리원", keyword: "건강식 소스", type: "확장", surface: "파워링크", pcRank: 3, mobileRank: 4, bid: 1640, competition: "중간", action: "자사몰 콘텐츠 랜딩으로 진입" },
    { brand: "뉴트리원", keyword: "식단관리 양념", type: "확장", surface: "네이버플러스", pcRank: 5, mobileRank: 5, bid: 1320, competition: "중간", action: "저비용 확장 테스트" },
    { brand: "뉴트리원", keyword: "건강 소스 추천", type: "일반", surface: "쇼핑검색", pcRank: 4, mobileRank: 4, bid: 1710, competition: "높음", action: "리뷰형 소재로 클릭률 비교" },
    { brand: "그레인온", keyword: "식단관리 소스", type: "일반", surface: "네이버플러스", pcRank: 5, mobileRank: 4, bid: 1420, competition: "중간", action: "네이버플러스 MO 우선 테스트" },
    { brand: "그레인온", keyword: "건강한 식단", type: "확장", surface: "파워링크", pcRank: 4, mobileRank: 6, bid: 1280, competition: "낮음", action: "낮은 CPC 구간에서 유입 확보" },
    { brand: "그레인온", keyword: "곡물 건강식", type: "브랜드 연관", surface: "쇼핑검색", pcRank: 3, mobileRank: 3, bid: 1510, competition: "중간", action: "소디온 직접 경쟁 낮음, 관찰" },
    { brand: "그레인온", keyword: "간편 건강식", type: "확장", surface: "파워링크", pcRank: 6, mobileRank: 5, bid: 1180, competition: "낮음", action: "자사몰 블로그형 랜딩 후보" },
    { brand: "이영애의건강미식", keyword: "건강한 양념", type: "일반", surface: "쇼핑검색", pcRank: 2, mobileRank: 2, bid: 2120, competition: "높음", action: "원료 신뢰 카피로 차별화" },
    { brand: "이영애의건강미식", keyword: "프리미엄 소스", type: "확장", surface: "파워링크", pcRank: 3, mobileRank: 5, bid: 1780, competition: "높음", action: "고가 입찰보다 쇼핑검색 소재 테스트" },
    { brand: "이영애의건강미식", keyword: "저당 양념", type: "확장", surface: "쇼핑검색", pcRank: 4, mobileRank: 3, bid: 1690, competition: "중간", action: "소디온 저염/저당 묶음 키워드 확장" },
    { brand: "이영애의건강미식", keyword: "건강 반찬 소스", type: "확장", surface: "네이버플러스", pcRank: 5, mobileRank: 4, bid: 1460, competition: "중간", action: "모바일 네이버플러스 4위권 진입" },
  ],
  opportunities: [
    { title: "저염 소스", rule: "쇼핑검색 모바일 3위권부터 테스트", impact: "경쟁 입찰가가 높아 PC보다 모바일 효율 확인 우선" },
    { title: "식단관리 소스", rule: "네이버플러스와 파워링크 동시 소액 집행", impact: "그레인온 대비 직접 경쟁이 낮은 확장 구간" },
    { title: "건강한 양념", rule: "원료 신뢰형 카피와 후기형 썸네일 분리", impact: "이영애의건강미식의 프리미엄 포지션 대응" },
    { title: "저당 양념", rule: "쇼핑검색 MO 3~5위권 목표", impact: "건강 관심 키워드에서 소디온 차별화 가능" },
  ],
};

let activeBrand = "all";

function render() {
  renderSummary();
  renderRows();
  renderBrandCards();
  renderOpportunities();
  setStatus();
}

function renderSummary() {
  const items = [
    ["관측 브랜드", competitorKeywordData.summary.brands, "개"],
    ["세팅 키워드", competitorKeywordData.summary.keywords, "개"],
    ["고경쟁 키워드", competitorKeywordData.summary.highCompetition, "개"],
    ["진입 후보", competitorKeywordData.summary.sodionOpportunities, "개"],
  ];

  document.getElementById("competitor-summary").innerHTML = items
    .map(
      ([label, value, unit]) => `
        <article class="kpi-card">
          <span>${label}</span>
          <strong>${number.format(value)}${unit}</strong>
          <small>경쟁 키워드 모니터링 기준</small>
        </article>
      `,
    )
    .join("");
}

function renderRows() {
  const rows = competitorKeywordData.rows.filter((row) => activeBrand === "all" || row.brand === activeBrand);
  document.getElementById("competitor-matrix-rows").innerHTML = rows
    .map(
      (row) => `
        <tr>
          <td>${row.brand}</td>
          <td>${row.keyword}</td>
          <td>${row.type}</td>
          <td>${row.surface}</td>
          <td>${formatRank(row.pcRank)}</td>
          <td>${formatRank(row.mobileRank)}</td>
          <td>${currency.format(row.bid)}</td>
          <td><span class="tag ${row.competition === "높음" ? "bad" : row.competition === "중간" ? "watch" : ""}">${row.competition}</span></td>
          <td>${row.action}</td>
        </tr>
      `,
    )
    .join("");
}

function renderBrandCards() {
  const brands = [...new Set(competitorKeywordData.rows.map((row) => row.brand))];
  document.getElementById("brand-keyword-cards").innerHTML = brands
    .map((brand) => {
      const rows = competitorKeywordData.rows.filter((row) => row.brand === brand);
      return `
        <article class="competitor-keyword-card">
          <p class="eyebrow">${rows.length} tracked keywords</p>
          <h3>${brand}</h3>
          <div class="mini-table">
            ${rows
              .map(
                (row) => `
                  <div>
                    <strong>${row.keyword}</strong>
                    <span>${row.type}</span>
                    <span>${row.surface}</span>
                    <span>PC ${row.pcRank}위 · MO ${row.mobileRank}위</span>
                    <span>${currency.format(row.bid)}</span>
                  </div>
                `,
              )
              .join("")}
          </div>
        </article>
      `;
    })
    .join("");
}

function renderOpportunities() {
  document.getElementById("opportunity-cards").innerHTML = competitorKeywordData.opportunities
    .map(
      (item) => `
        <article class="strategy-card">
          <h3>${item.title}</h3>
          <p>${item.rule}</p>
          <small>${item.impact}</small>
        </article>
      `,
    )
    .join("");
}

function formatRank(rank) {
  const tone = rank <= 2 ? "rank-good" : rank <= 5 ? "rank-watch" : "rank-bad";
  return `<span class="rank-chip ${tone}">${rank}위</span>`;
}

function setStatus() {
  document.getElementById("competitor-sync-label").textContent = "모니터링 구조 준비";
  document.getElementById("competitor-sync-detail").textContent = "실제 경쟁 입찰 데이터 API 연결 전까지는 구조 확인용 데이터가 표시됩니다.";
  document.getElementById("competitor-api-title").textContent = "실데이터 API 연결 필요";
}

document.getElementById("competitor-brand-filter").addEventListener("change", (event) => {
  activeBrand = event.target.value;
  renderRows();
});

render();
