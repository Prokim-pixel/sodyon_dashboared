const crypto = require("crypto");

const NAVER_BASE_URL = "https://api.searchad.naver.com";

const sampleData = {
  source: "sample",
  updatedAt: new Date().toISOString(),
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
  bidMonitor: [
    { keyword: "소디온", bid: 820, cpc: 510, powerlinkRank: 1, shoppingRank: 1, plusRank: 2, competition: "낮음", action: "브랜드 방어 유지" },
    { keyword: "저염 소스", bid: 1760, cpc: 1320, powerlinkRank: 3, shoppingRank: 4, plusRank: 5, competition: "높음", action: "쇼핑검색 3위권 테스트" },
    { keyword: "다이어트 소스", bid: 2210, cpc: 1840, powerlinkRank: 6, shoppingRank: 7, plusRank: 8, competition: "높음", action: "입찰 축소·문구 교체" },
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
};

exports.handler = async (event) => {
  const headers = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "Content-Type",
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
  };

  if (event.httpMethod === "OPTIONS") {
    return { statusCode: 204, headers };
  }

  try {
    if (process.env.SODION_DATA_URL) {
      const data = await fetchNormalizedData(event.queryStringParameters || {});
      return json(headers, { source: "api", updatedAt: new Date().toISOString(), ...data });
    }

    const credentials = getNaverCredentials();
    if (!credentials.accessLicense || !credentials.secretKey) {
      return json(headers, {
        ...sampleData,
        source: "setup-needed",
        message: "네이버 검색광고 엑세스라이선스와 비밀키를 서버 환경변수에 설정해야 합니다.",
      });
    }

    if (!credentials.customerId) {
      return json(headers, {
        ...sampleData,
        source: "setup-needed",
        message: "엑세스라이선스와 비밀키는 준비되었습니다. 네이버 검색광고 고객ID를 추가로 입력하면 실제 호출이 시작됩니다.",
        missing: ["NAVER_CUSTOMER_ID"],
      });
    }

    const since = event.queryStringParameters?.from || sampleData.range.from;
    const until = event.queryStringParameters?.to || sampleData.range.to;
    const liveData = await fetchNaverSearchAdData(credentials, since, until);

    return json(headers, {
      ...sampleData,
      ...liveData,
      source: "naver-live",
      updatedAt: new Date().toISOString(),
      range: { from: since, to: until },
    });
  } catch (error) {
    return json(headers, {
      ...sampleData,
      source: "setup-needed",
      message: `네이버 API 호출을 완료하지 못했습니다. ${error.message}`,
    });
  }
};

function json(headers, body) {
  return {
    statusCode: 200,
    headers,
    body: JSON.stringify(body),
  };
}

function getNaverCredentials() {
  return {
    accessLicense: process.env.NAVER_ACCESS_LICENSE || process.env.NAVER_API_KEY,
    secretKey: process.env.NAVER_SECRET_KEY,
    customerId: process.env.NAVER_CUSTOMER_ID,
  };
}

async function fetchNaverSearchAdData(credentials, since, until) {
  const campaigns = await naverGet(credentials, "/ncc/campaigns");
  const campaignIds = campaigns.map((campaign) => campaign.nccCampaignId).filter(Boolean).slice(0, 100);

  if (!campaignIds.length) {
    return {
      summary: { ...sampleData.summary, impressions: 0, clicks: 0, adSpend: 0, adRevenue: 0, conversions: 0, roas: 0 },
      channels: [],
      placements: [],
      diagnosis: ["네이버 검색광고 계정에서 조회 가능한 캠페인이 없습니다."],
    };
  }

  const stats = await naverGet(credentials, "/stats", {
    ids: JSON.stringify(campaignIds),
    fields: JSON.stringify(["impCnt", "clkCnt", "salesAmt", "ctr", "cpc", "avgRnk", "ccnt", "convAmt", "ror"]),
    timeRange: JSON.stringify({ since, until }),
  });

  const rows = Array.isArray(stats) ? stats : stats.data || [];
  const campaignMap = new Map(campaigns.map((campaign) => [campaign.nccCampaignId, campaign.name || campaign.campaignName || campaign.nccCampaignId]));
  const totals = rows.reduce(
    (acc, row) => {
      acc.impressions += Number(row.impCnt || 0);
      acc.clicks += Number(row.clkCnt || 0);
      acc.adSpend += Number(row.salesAmt || 0);
      acc.conversions += Number(row.ccnt || 0);
      acc.adRevenue += Number(row.convAmt || 0);
      return acc;
    },
    { impressions: 0, clicks: 0, adSpend: 0, conversions: 0, adRevenue: 0 },
  );

  const ctr = totals.impressions ? Number(((totals.clicks / totals.impressions) * 100).toFixed(2)) : 0;
  const cvr = totals.clicks ? Number(((totals.conversions / totals.clicks) * 100).toFixed(2)) : 0;
  const roas = totals.adSpend ? Number((totals.adRevenue / totals.adSpend).toFixed(2)) : 0;

  const channels = rows.slice(0, 8).map((row) => {
    const id = row.id || row.nccCampaignId || row.campaignId;
    return {
      name: campaignMap.get(id) || "네이버 검색광고",
      revenue: Number(row.convAmt || 0),
      clicks: Number(row.clkCnt || 0),
      conversions: Number(row.ccnt || 0),
      sessions: Number(row.clkCnt || 0),
    };
  });

  const placements = buildPlacementsFromTotals(totals, ctr, cvr, roas);

  return {
    summary: {
      ...sampleData.summary,
      adRevenue: totals.adRevenue,
      adSpend: totals.adSpend,
      impressions: totals.impressions,
      clicks: totals.clicks,
      ctr,
      conversions: totals.conversions,
      cvr,
      roas,
    },
    channels,
    placements,
    diagnosis: [
      "네이버 검색광고 API에서 캠페인과 통계 데이터를 실시간으로 가져왔습니다.",
      "스마트스토어 주문/유입 데이터는 별도 스마트스토어 또는 정규화 백엔드가 연결되면 통합 매출에 합산됩니다.",
    ],
  };
}

function buildPlacementsFromTotals(totals, ctr, cvr, roas) {
  return [
    {
      name: "네이버 검색광고 전체",
      status: roas >= 3 ? "good" : roas >= 1.5 ? "watch" : "bad",
      impressions: totals.impressions,
      clicks: totals.clicks,
      ctr,
      cvr,
      spend: totals.adSpend,
      roas,
    },
  ];
}

async function naverGet(credentials, path, query = {}) {
  const url = new URL(`${NAVER_BASE_URL}${path}`);
  Object.entries(query).forEach(([key, value]) => url.searchParams.set(key, value));

  const response = await fetch(url, {
    method: "GET",
    headers: createNaverHeaders(credentials, "GET", path),
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`네이버 API ${response.status}: ${text.slice(0, 180)}`);
  }

  return response.json();
}

async function fetchNormalizedData(query) {
  const url = new URL(process.env.SODION_DATA_URL);
  Object.entries(query).forEach(([key, value]) => {
    if (value) url.searchParams.set(key, value);
  });

  const response = await fetch(url, {
    headers: {
      Accept: "application/json",
      Authorization: process.env.SODION_DATA_TOKEN ? `Bearer ${process.env.SODION_DATA_TOKEN}` : "",
    },
  });

  if (!response.ok) {
    throw new Error(`SODION_DATA_URL responded with ${response.status}`);
  }

  return response.json();
}

function createNaverHeaders(credentials, method, path) {
  const timestamp = Date.now().toString();
  const message = `${timestamp}.${method}.${path}`;
  const signature = crypto.createHmac("sha256", credentials.secretKey).update(message).digest("base64");

  return {
    "Content-Type": "application/json; charset=UTF-8",
    "X-Timestamp": timestamp,
    "X-API-KEY": credentials.accessLicense,
    "X-Customer": credentials.customerId,
    "X-Signature": signature,
  };
}
