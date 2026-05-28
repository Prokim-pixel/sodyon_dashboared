# 소디온 광고 유입·입찰·경쟁 소재 관제 대시보드

소디온 자사몰과 네이버 스마트스토어의 광고 성과를 통합해서 보는 운영형 페이지입니다.

- 소디온 자사몰: https://hlbgenexmall.co.kr
- 소디온 네이버 스토어: https://smartstore.naver.com/hlbgenex

## 포함된 화면

- 핵심 KPI: 통합 매출, 광고 기여매출, 소진비용, ROAS
- 판매채널별 추적: 자사몰과 스마트스토어의 세션, 광고 유입, 전환율, 매출
- 유입 채널별 기여도: 쇼핑검색광고, 파워링크, 브랜드검색, 네이버플러스, 메타 등
- 광고 영역별 성과: 지면별 노출, 클릭, CTR, CVR, 소진비용, ROAS
- 키워드 성과: 키워드별 광고 성과와 운영 판단
- 입찰·순위 모니터: 키워드별 권장 입찰가, 평균 CPC, 파워링크/쇼핑검색/네이버플러스 순위
- 경쟁 DA 소재: 뉴트리원, 그레인온, 이영애의건강미식의 메타/네이버 DA 소재 모니터링

## 네이버 API 연동

화면은 `/api/sodion-performance`를 60초마다 호출합니다. Netlify 배포 시 `netlify/functions/sodion-performance.js`가 이 API 역할을 합니다.

브라우저 화면에 네이버 비밀키를 직접 넣으면 안 됩니다. 반드시 Netlify 환경변수 또는 별도 서버 환경변수로 넣어야 합니다.

### 필요한 환경변수

- `NAVER_ACCESS_LICENSE`: 네이버 검색광고 엑세스라이선스
- `NAVER_SECRET_KEY`: 네이버 검색광고 비밀키
- `NAVER_CUSTOMER_ID`: 네이버 검색광고 고객ID

엑세스라이선스와 비밀키만으로는 네이버 검색광고 API 호출이 완료되지 않습니다. 고객ID가 추가되어야 실시간 호출이 시작됩니다.

## 로컬 미리보기

`.env.example`을 참고해 `.env.local`을 만든 뒤 아래 파일을 실행하면 로컬에서도 `/api/sodion-performance`가 Netlify 함수처럼 동작합니다.

```bash
node local-preview.mjs
```

미리보기 주소는 `http://127.0.0.1:4288`입니다.

### 선택 환경변수

- `SODION_DATA_URL`: 스마트스토어, 자사몰, 경쟁소재까지 정규화해서 내려주는 백엔드 주소
- `SODION_DATA_TOKEN`: 선택 사항, Bearer 토큰

`SODION_DATA_URL`을 쓰면 네이버 검색광고 직접 호출보다 우선 적용됩니다.

## 실시간 트래킹에 필요한 데이터 소스

- 자사몰: GA4, UTM, 서버 이벤트, 주문 DB
- 스마트스토어: 네이버 스마트스토어 판매/유입 리포트, 광고 성과 리포트
- 네이버 광고: 검색광고 API, 캠페인/광고그룹/키워드 보고서
- 키워드 순위: 파워링크, 쇼핑검색, 네이버플러스 지면의 순위 수집 백엔드
- 경쟁 DA 소재: Meta Ad Library API, 네이버 DA 소재 모니터링 백엔드

## 확장 응답 스키마

```json
{
  "range": { "from": "2026-05-01", "to": "2026-05-28" },
  "summary": {},
  "ownedChannels": [],
  "channels": [],
  "dailySales": [],
  "placements": [],
  "keywords": [],
  "bidMonitor": [],
  "competitors": [],
  "diagnosis": []
}
```
