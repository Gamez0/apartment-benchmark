# 실행 루프

선택 → 구현 → 검증 → 완료/보류 기록 → 다음 과제. 검증되지 않은 과제는 완료 처리하지 않는다.

## 진행
- [x] 공개 GitHub Pages 배포
- [x] 공식 한국은행 금리 이력 확보
- [x] 공식 한국부동산원 아파트 실거래가격지수 확보 (2006-01~2026-07)
- [x] 실제 시장 화면 기본 제공, 가상 단지 예시 분리
- [x] 거래 CSV만으로 공식 BM과 비교
- [x] 계산 및 데이터 빌드 검증
- [x] 변경 배포와 공개 화면 검증

## 보류
- 과거 웹/CSV 수집 보류는 국토교통부 인증 API 연결로 해소. 해당 실패 경로 재시도 불필요.

## 종료 조건
승인된 범위에서 실행 가능한 과제가 없으면 완료 결과와 외부 입력이 필요한 항목을 보고한다. 무관한 기능을 만들어 루프를 늘리지 않는다.

## 검증 근거
- 공식 BM 1,235개 관측치: 지역/월 중복 없음, 2026-06=100 확인.
- 계산 검사: 중간값, 해제 제외, 거래 부족, 동일 6개월 확장, 월말 경계.
- 앱 통합 검사: 공식 차트, 1/3/5년, 가상 모드 전환, 거래 CSV만으로 공식 BM 비교.
- 공개 UI: 실제 모드 서울 5년 +12.4%, 기준일 2026-07-31 확인; 가상 모드 경고와 별도 거래 확인.
- 배포 중 캐시 혼합 발견 → 정적 자산 버전과 JSON 캐시 정책 수정 → 공개 화면 재검증.
- 위 항목은 초기 실행 기록. 최신 완료/남은 작업은 아래 확장 및 API 연결 기록을 기준으로 함.

## 두 번째 루프 (2026-10-09)
- [x] 서울시 공식 다운로드 대체 경로와 CSV 스키마 확인
- [x] 원본 CSV 직접 가져오기, CP949 지원, 취소·권리·직거래 제외와 단위 변환
- [x] 원천 파일 → 정규화 거래 → Pages 빌드 연결. 실제 파일을 빌드가 빈 거래로 덮어쓰는 문제 해결
- [x] 공식 형식 회귀 검사 및 출처 기록 추가
- [x] 저장소 반영 및 배포 확인 (Actions 37904070303 성공, 공개 CSV 가져오기 안내 확인)
- 보류: 서울시 다운로드 브라우저 작업에서 연결 시간 초과. 공식 원천 거래 파일 미확보. 연결 안정화 또는 공식 CSV 확보 시 재개. 인증키는 유일한 경로가 아님.

## 재개 실행
- 자동 실행 설정: 1시간 간격, 최대 24회. 실행마다 저장소의 최신 과제와 근거를 읽음. 완료 또는 사용자 입력 없이는 진행 불가하면 중지.
- 다음 우선 과제: 서울시 공식 원천 거래 다운로드를 안정적인 세션에서 확보. 다운로드 페이지 렌더러 연결이 계속 시간 초과되어 이번 실행에서 원천 파일 확보는 미완료.

## 확장 목표: 보유 주택을 기준으로 비교 (2026-10-09)
- [x] 내 집 입력: 단지·전용면적·매입일·실제 매입가. 개인 보유 사실과 금액은 공개 저장소에 기록하지 않고 브라우저에서만 처리; 영구 저장은 사용자가 선택.
- [x] 보유기간 성과: 실제 매입가 대비 현재 동일 단지·면적 거래 중간값의 가격 차이, 누적/연평균 상승률, 같은 기간 지역 BM과 금리. 현재 값은 감정가나 확정 매도가가 아님.
- [ ] 과거 대안 비교 (화면·예산 및 현금 잔액 계산 구현, 실제 장기 자료와 재건축 식별 검증 남음): 매입 당시 비슷한 총 매입 예산으로 거래 근거가 있는 단지·면적만 선정. 동일 기준일 현재 가치와 기준 주택 대비 가격 차이를 표시. 10년 비교를 위해 기준 매입 시점 앞 거래창까지 원천 자료 범위를 확장.
- [ ] 대안 비교의 최고·최저는 확보된 표본 안의 결과로만 표시. 당시 살 수 없던 물건, 면적 혼합, 재건축 전후 동일 자산 오인, 취소·희소 거래로 인한 착시 방지. 시세차익 우선; 비용 포함 여부 명시.
- [x] 갈아타기 후보: 현재 추정 매도가에서 남은 대출과 매도 비용을 빼고 추가 자금·대출·매수 비용을 반영한 예산으로 후보 탐색. 사용자 입력 없이 예산이나 대출 가능액을 단정하지 않음.
- [ ] 후보 이유 표시: 예산 적합성, 1/3/5년 상승률과 BM 대비, 거래 건수·최근성, 사용자 생활 조건. 과거 상승률만으로 미래 수익 보장이나 최적 투자처 단정 금지.
- 후순위: 임대 오피스텔. 매매 가격 변화 + 실제 수취 월세 - 공실·보유/운영 비용으로 총수익을 비교. 보증금은 수익에 더하지 않고 대출·보증금 반영 투입자본 수익률은 별도로 구분. 임대 매물 호가와 신고된 계약 월세를 구분하고 동일 면적·보증금 조건으로 비교. 가격 분석과 임대 수익 분석의 자료를 먼저 분리.
- 개인 입력이 없어도 화면·계산·검증을 먼저 만들 수 있음. 특정 보유 주택에 대한 정확한 결과만 입력 확보 후 계산.


## 보유 주택 화면 검증
- 단지·면적 → 매입연도 → 거래 후보 선택 또는 직접 매입가 입력. 거래 귀속은 자동 확정하지 않음.
- 매입시점 대표가격 추정 선택과 실제 입력/선택의 계산 근거를 구분. 거래 부족은 결과를 만들지 않음.
- 과거 대안은 당시 예산 80~100% 범위와 동일 거래창을 사용하고 남은 예산을 현금으로 포함. 미래 추천과 구분.
- 회귀 검사: 10년 보유 계산, 잘못된 날짜/매입가, 거래 부족, 후보 선택과 화면 성과 계산.

## 동네의 1년 상승률 비교
- [x] 법정동 완전 일치 필터: 동 정보가 없는 자료는 동네 추천에 포함하지 않음. 서울 BM과 동네 후보 범위를 구분.
- [x] 단지 상승률과 BM의 막대 비교 및 %p 차이. BM 이상 필터와 초과 상승률 정렬 제공.
- [x] 현재/1년 전 대표가격 직접 입력 비교. 개인 입력을 공개 데이터에 추가하거나 저장하지 않음.
- 현재 공식 BM 기준월 2026-07: 경기 1년 +7.25%, 서울 +14.56%. 7.2%를 전국/서울 BM으로 오인하지 않도록 지역·시작월·종료월 표시.
- 실제 동네 후보 추천은 동일 면적의 과거/현재 거래 확보 후 검증. 현재가격 하나만으로 상승률을 만들지 않음.

## 공개 화면 제품 검토
- [x] 가상 체험 진입과 실제/가상 모드 전환 제거. 공개 빌드에서 demo.json 제외, 가상 JSON 가져오기 거부. 합성 자료는 개발 검증에만 사용.
- [x] 거래 미확보 안내를 실제 데이터 연결 상태로 정리. 기능을 추가할 때 핵심 흐름(동네·1년 상승률·BM 차이·후보)에 도움이 되는지와 불필요한 선택을 함께 검토.
- [x] 최초 화면 기본 기준 단지와 동네·지역·현재가격 제공. 보유 사실이나 매입 정보는 공개하지 않으며 과거 가격은 임의 생성하지 않음.

## 국토교통부 인증 API 연결
- 구현: Actions 비밀값으로 2021-01~BM 기준월 신도림동 거래 수집, 취소/직거래 제외, 페이지 처리, 키 로그 비노출. 부분 실패 시 배포 중단.
- 구현: 동아2차 전용 84.908㎡ 1년 상승률 자동 계산; 직접 입력 요구 제거. 실행 결과 검증 후 완료 처리.
- 검증 완료: Actions 37910125184 성공, 공식 거래 1,714건, 공개 동아2차 84.908㎡ 과거 12.00억/현재 15.25억(동일 6개월 중간값) → +27.1%, 서울 BM +14.6%, +12.5%p. 직접 입력 불필요. 기존 API 인증키 미확보 보류는 해소됨.

## 장기 자료 및 갈아타기 루프
- 수집 시작월을 2015-01로 확대: 2016년 매입의 이전 6개월 창까지 포함. API 성공과 실제 표본 범위는 배포 로그로 검증 후 기록.
- [x] 갈아타기 예산 계산 및 후보 화면 구현: 예상 매도가 - 기존 대출 - 매도비 + 추가자금 + 계획대출 - 매수비. 빈 값과 음수 거부, 비용/대출 가정 명시. 계산 단위 검사 통과.
- 사용자 생활 조건/재건축 자산 연속성 검증 및 임대 오피스텔은 남은 과제. 과거 상승률로 미래 최적 후보를 단정하지 않음.
- 일시적 통신 실패 대응: 2026-07 요청 시간 초과(37910500002). 네트워크 오류만 최대 3회 재시도. 인증 실패 재시도 없음, 비밀값 로그/부분 자료 공개 없음.
- 공개 검증 완료 (Actions 37911100901 성공): 2015-01~2026-07 신도림동 실제 거래 5,850건. 동아2차 84.908㎡ 기본 선택, 2016년 후보 19건 확인. 실제 3년 비교 17개/5년 19개 확인. 가상 자금 시나리오에서 순매도 12.15억·매수 예산 15.85억·후보 24개 확인(사용자 실제 자금 아님).

## 비교 UI 개편 (2026-10-09)
- 구현: 기준 단지와 후보 최대 3개 공통 시작값 100 차트, 동일 축, 거래 부족 구간 단절.
- 구현: 동네 목록 6개씩 더 보기, 전체 목록 필터·정렬, 선택 유지와 제거, 모바일 하단 비교 이동.
- 로컬 검사 통과: 기존 계산/앱 통합 및 새 페이지 확장·선택 상한·필터 유지·누락 구간 회귀 검사.
- 검증 완료: Actions 37916416299 성공. 공개 실제 거래 5,850건 유지, 목록 101개 중 최초 6개 → 더 보기 12개 확인. 실제 후보 추가/제거, 3개 상한, 1/3/5년 전환 및 희소 거래 비교 불가 확인. 공통 축 차트 시각 검토 완료. 모바일 하단 이동 반응형 구현, 실제 모바일 기기 검증은 미수행.

## 결과 가까이 조건 배치 및 면적 범위 (2026-10-09)
- 완료 조건: 그래프 위 1/3/5년 버튼·지역 BM, 목록 위 동네/가격/검색/정렬/면적, 상단 개수 강조 제거. 기본 전용 75~95㎡, 전체 면적 전환, 범위 밖 선택 제거, 갈아타기 후보도 면적 조건 적용.
- 검증 완료: 기존 앱/계산 및 면적 75/95 경계·전체 범위·범위 밖 선택 제거 검사 통과. Actions 37922605380 성공. 공개 화면 기본 범위 33개(상승률 비교 13개), 전체 면적 101개 확인. 3년 버튼 선택과 BM 변경, 59.9㎡ 후보의 범위 전환 시 자동 제거 확인.
- 배포 지연 원인: UI 변경에도 2015-01~2026-07 공식 거래를 매번 다시 수집. 다음 작업에서 수집 캐시 및 UI 배포와 자료 갱신 분리 검토.

## 장기 그래프 설명 및 10년 (2026-10-09)
- 실제 공개 자료에서 동아2차 84.908㎡ 2023-07/2021-07 직전 6개월 각 2건, 현재 6건 확인. 최소 3건 기준으로 3/5년 상승률 비교 불가.
- 10년 기간 추가. 희소 거래의 비교 불가 이유 명시, 기준 단지의 월별 6개월/최소3건 가격 흐름을 별도 억원 축으로 제공. 시작값100 성과 및 BM과 구분.
- 검증 완료: 계산/앱/희소 거래 가격그래프/상대 상승률 검사 통과, Actions 37924002997 성공. 공개 3/5년 각각 2건 부족 안내와 별도 가격 SVG 확인. 10년 동아2차 +185.0%, 서울 BM +135.4% 확인. 1년 카드 우성3의 동아2차 대비 +3.5%p, 기준 단지 동일 상승률 표시 확인.
- 추가: 목록 카드에 동일 선택 기간 동아2차 대비 상승률 차이(%p), 기준 단지/후보 희소 거래 비교 불가 이유 표시.

## 실거래 점·면적당 가격·배포 개선 (2026-10-09)
- 구현: 실제 거래 점, 일별 중간값 연결, 90일 초과 공백 점선, 점 선택 날짜·가격·층. 1/3/5/10년 기준 단지 및 상세 화면. 보조선은 성과 계산에 사용하지 않음.
- 구현: 전용면적 기준 평당가(만원), 공급면적 33평 기준과 구분.
- 구현: 24시간 미만 공식 수집 캐시, BM 및 수집 코드 해시 기반 키, 원천 파일 SHA256/행수/범위/수집시각 검사. 캐시 없거나 손상·만료 시 전체 수집. 수동 강제 갱신 선택. 비밀값 캐시 없음.
- 검사: 기존 계산/앱, 개별 거래·동일 날짜·공백·취소/미래 제외, 합성 캐시 경계 및 손상 검사 통과. 실제 캐시 재사용과 공개 UI 검증 대기.

## 정보 밀도 및 모바일 흐름 (2026-10-09)
- 완료 조건: 상단 안내를 출처 접기로 이동, 기준 단지 3개 핵심 지표, 카드 근거 접기, 보유기간 도구 접기, 업로드 기본 숨김. 시장 BM/금리 좌우 축 통합과 독립 1/3/5년 선택. 현재 기준가격 자동 채움 및 추가 예산 중심 갈아타기.
- 네이버 부동산/호갱노노 화면 조사: 주요 가격과 면적 먼저, 그래프 바로 옆 기간 선택, 실제 거래는 점/표와 더 보기, 세부 도구는 아래 배치. 우리 서비스는 지도보다 기준 주택과 성과 차이에 집중. 공급면적 평당가를 추정하지 않음.
- 구현: 3개 핵심 지표와 기간 연동, 카드 동아2차 차이 유지, 근거 접기, 모바일 단일 열 및 44px 터치 영역. 금리는 별도 오른쪽 축이며 수익률과 동일 척도로 비교하지 않음. 갈아타기에서 기준 단지 제외, 비용/대출 조정은 접기. 실제 모바일 기기 검증은 미수행.
- 이전 실거래 점/캐시 배포 Actions 37925885340 성공. 본 UI 개편 공개 검증 대기.

- 공개 검증: Actions 37926724745 성공. 공식 캐시 검사 통과, 재수집 단계 skipped로 캐시 재사용 확인. 실제 5,850건 유지. 3개 상단 지표/카드 접기/독립 시장 5년 전환/좌우 축 확인. 기본 15.25억 매도 가정·추가 예산 0으로 동아2차 제외 9개 후보 확인(개인 실제 자금 아님).

## 계산 결과와 입력의 일치 (2026-10-09)
- 완료 조건: 기간·지역·동네·면적·관측일을 바꾸면 이전 갈아타기/보유 비교 결과를 지우고 재계산 안내. 매입일/매입가/거래 선택/추정가 또는 예산·대출·비용 수정도 오래된 결과 제거. 더 보기·후보 선택처럼 계산 조건이 같은 동작은 결과 유지.
- 구현 및 합성 회귀 검사: 기간 변경, 추가 예산 수정, 매입가 수정, 면적 변경, 동일 조건 재렌더를 검증. 합성 자금은 실제 사용자 정보가 아님. 공개 배포 검증 대기.
- 남은 자산 연속성: 기본 매매 API는 단지명/지번/건축년도만으로 재건축 전후 권리와 추가 분담금을 확정할 수 없음. 과거 대안의 실제 취득 가능성과 재건축 연속성 검증은 공식 건축물·권리 자료 연결 후 재개. 최고/최저 투자 결론을 자동 확정하지 않음.

- 검증 완료: 계산/앱/비교 회귀 및 API/캐시/서울 CSV 검사 통과. Actions 37929014230 성공, 공식 캐시 검사 및 재수집 skipped. 공개 app.js freshness6 확인, 대표가격 15.25억·1년 +27.1% 유지. 가상 추가 예산 1억원을 화면에서 수정하면 결과 제거·예산 안내 확인. 재계산 후 3년 전환에서도 결과 제거·조건 안내 확인. 실제 원천 거래는 기존 5,850건(2015-01~2026-07), 이번 실행은 재수집이 아닌 검증된 캐시 재사용.

## 갈아타기 후보 판단 근거 (2026-10-09)
- 완료 조건: 각 후보에 현재 대표가격뿐 아니라 입력 예산에서 남는 금액, 가장 최근 공식 계약일, 현재/과거 거래 표본을 함께 표시. 호가·취득 가능성·미래 수익 예측과 구분.
- 구현: 후보 정렬은 기존 BM 초과 상승률 순을 유지하고 가격 셀에 남는 예산, 거래 근거 셀에 최신 계약일을 추가. 남는 예산은 비용 반영 후 매수 예산과 대표가격의 단순 차이임을 명시.
- 합성 회귀 검사에서 15.20억 예산·10억 대표가격의 5.20억 잔액과 2026-07-03 최신 거래일 확인. 공개 실제 자료 검증 대기.
- 공개 검증: Actions 37935885889 성공, app.js candidate7 확인. 기본 15.25억 예산에서 실제 후보 9개, 우성5 대표가격 11.40억·3.85억 남음·최근 거래 2026-07-29 표시 확인. 공식 거래 캐시 검사 통과 및 재수집 생략.

## 과거 대안 결과 요약 (2026-10-09)
- 완료 조건: 확보된 표본 안의 최고·최저 결과를 먼저 표시하고 전체 대안은 펼쳐보기로 제공. 비교 표본 수와 재건축 분담금·권리 변동 미반영을 명시해 미래 추천과 구분.
- 구현: 현재 집 대비 환산가치 차이를 기준으로 정렬된 첫/마지막 대안을 강조하고 전체 표를 접음. 모바일에서는 두 요약을 한 열로 배치.
- 합성 회귀 검사: 최고/최저 레이블, 전체 대안 펼쳐보기, 재건축 한계 안내 확인.
- 공개 검증: Actions 37942955134 성공. 공개 신고 거래 `2016-01-21 · 5.50억 · 21층`을 검증 시나리오로 선택했을 때 동아2차 누적 +177.3%, 같은 기간 지역 BM +145.7%를 확인. 비교 가능한 공식 표본 7개 중 최고 동아3 84.99㎡(+0.58억), 최저 우성3 84.75㎡(-1.65억)가 먼저 표시되고 전체 표가 접힌 상태임을 확인. 이는 사용자 실제 매입정보가 아닌 공개 표본 검증이며 재건축 분담금·권리 변동은 미반영.

## 갈아타기 후보의 현재 집 대비 성과 (2026-10-10)
- 완료 조건: 각 후보에 선택 기간 상승률과 같은 기간 동아2차 대비 차이, 지역 BM 대비 차이를 함께 표시. 동아2차 거래가 부족한 기간에는 차이를 만들지 않고 자료 부족을 표시.
- 구현: 후보별 `상승률`과 `동아2차 / BM 대비`를 분리해 현재 집과의 차이를 바로 읽을 수 있게 함. 후보 정렬은 기존 BM 초과 상승률 순을 유지.
- 합성 회귀 검사: 기준 주택 표본이 없으면 `동아2차 거래 부족`으로 표시하고 임의 수치를 만들지 않음을 확인.
- 공개 검증: Actions 37951756993 성공, `app.js?v=homegap9` 확인. 기본 15.25억 예산·1년 조건의 실제 후보 9개에서 우성5 +15.4%p, 우성3 +3.5%p, 대림2 -11.2%p로 같은 기간 동아2차 대비 차이 표시 확인. 지역 BM 대비 값과 거래 표본·최근 계약일도 함께 유지됨.

## 갈아타기 핵심 요약 지표 (2026-10-10)
- 완료 조건: 단순 후보 개수 대신 예산 안에서 같은 기간 동아2차보다 더 오른 후보 수를 첫 요약에 표시. 기준 주택의 상승률을 계산할 수 없으면 개수를 만들지 않고 비교 불가 표시.
- 구현: 후보 표의 전체 표본과 근거는 유지하면서 상단 세 번째 지표를 `동아2차보다 더 오른 후보`로 교체.
- 합성 회귀 검사: 동아2차 +20%, 후보 +50%/+10%인 표본에서 초과 후보 1개 확인. 기준 주택이 없는 표본은 `동아2차 비교 불가` 확인.
- 공개 검증: Actions 37958821577 성공, `app.js?v=insight10` 확인. 기본 15.25억 예산·1년 조건에서 후보 9개 중 동아2차보다 더 오른 후보 3개로 표시되며 우성5·우성3·대림3의 양수 차이와 일치함을 확인.

## 과거 대안의 남은 현금·환산가치 (2026-10-10)
- 완료 조건: 당시 대안 매수가와 남은 현금, 현재 대안 가격과 `현재 가격 + 남은 현금`인 환산가치를 분리해 표시. 현재 집 대비 차이의 계산 근거를 표에서 직접 확인 가능해야 함.
- 구현: 접힌 전체 대안 표를 `당시 매수 · 남은 현금`, `현재 가격 · 환산 가치`, `현재 집 대비`로 재구성. 비용·세금·현금 수익률을 추가로 가정하지 않음.
- 합성 회귀 검사: 동일 예산 대안에서 `0.00억 현금 유지`와 환산가치 레이블 확인.
- 공개 검증: Actions 37965489843 성공, `app.js?v=wealth11` 확인. 공개 신고 거래 `2016-01-21 · 5.50억 · 21층` 시나리오에서 동아3 당시 5.47억·현금 0.03억·현재 15.80억·환산가치 15.83억·동아2차 대비 +0.58억을 확인. 우성3은 4.50억·현금 1.00억·현재 12.60억·환산가치 13.60억·동아2차 대비 -1.65억. 사용자 실제 매입정보가 아닌 공식 표본 검증임.

## 데이터 우선 검토 카드 (2026-10-10)
- 완료 조건: 조건 내 BM 초과 상승·양쪽 5건 이상·기준일 직전 90일 내 계약 후보의 상위 3개에만 강조. 동아2차도 동일 기준 평가하고 별도 비교 기준 배지. 미래 수익 추천과 구분.
- 구현: 파란 테두리·배지·짧은 근거, 목록 위 첫 후보 요약과 접힌 선정 기준. 기간/필터 변경 시 재평가. 임의 종합 점수 없음. 5건/90일은 검증된 통계 확률이 아닌 운영 휴리스틱.
- 참고: Airbnb Guest favorites의 적격 조건과 근거 있는 배지(https://www.airbnb.com/help/article/3495), NN/g progressive disclosure(https://www.nngroup.com/articles/progressive-disclosure/).
- 검사: 부족/오래된/미래/취소 거래·BM 누락·상위3 상한 회귀, 기존 계산·앱·비교 검사 통과. 공개 배포 검증 진행.
- 공개 검증 완료: Actions 37971034851 성공, 공식 캐시 재사용(재수집 생략). 1년 기본 조건 우성5(+42.5%, 동아2차 대비 +15.4%p)·우성3(+30.6%, +3.5%p)·동아2차(+27.1%)만 강조 확인. 대림3 4/3건은 배지 제외. 3년 전환 첫 후보 대림2, 1년 복귀 우성5 확인. 동아2차의 3년 비교 불가 유지. 공개 자료 관측일 2026-07-31, 실제 5,850건 범위 유지. 새 적격성 검사를 배포 워크플로에 추가.

## 필수 목표 종료 검토 (2026-10-10)
- 완료 조건: 공식 원천 거래·1/3/5년 지역 BM·금리 문맥·모바일 반응형 공개 서비스, 보유기간 일반 계산·과거 표본 대안·갈아타기 예산 탐색·추천 근거가 저장소와 공개 배포에서 검증됨. 최신 main e17e5ec의 Actions 37971548930 성공(추천 적격성 CI 포함), 공개 priority12 UI 확인.
- 기존 확장 체크리스트의 미완료 표시는 전체 확장의 잔여 검증을 뜻함. 갈아타기 예산/가격/상승률/BM/표본/최근성은 완료, 생활 조건 반영은 미완료. 과거 대안의 장기 자료·예산/현금·최고/최저 표본 표시 완료, 권리/재건축 연속성은 미완료. 이를 완성된 투자 적합성 판단으로 표시하지 않음.
- 실제 자료: 기존 공식 거래 5,850건, 2015-01~2026-07, 관측일 2026-07-31. 취소/직거래/토지임대부 제외. 이번 검토는 재수집이 아니라 배포·화면 확인. 비교 기간 거래 부족은 임의 보간 성과로 대체하지 않음.
- 보류/재개: 생활 조건은 통근 목적지·허용 시간·선호 조건의 사용자 입력 후 재개. 개인 정확한 성과는 실제 매입일/가격/면적을 브라우저에서 입력 후 계산(공개 저장소에 보유 사실 기록 금지). 재건축 연속성은 공식 건축물/권리 이력과 분담금 근거를 연결할 때 재개; 현재 기본 매매 API만으로 권리 연속성 확정 불가. 임대 오피스텔은 공식 임대 계약 자료와 순수익 계산에 필요한 공실·비용 입력이 확보될 때 후순위 재개.
- 실제 모바일 기기 QA는 미수행이며 반응형 구현과 화면 검증을 기기 검증으로 혼동하지 않음. 최신 BM·금리 원천 갱신은 별도 수동 과제이며 자동 갱신 중이라고 표시하지 않음.
- 필수 목표 완료에 따라 반복 개발 종료. 새 기능으로 루프를 연장하지 않음. 공개 링크 https://gamez0.github.io/apartment-benchmark/

## 시장 → 기준 아파트 → 동네 1위 요약 (2026-10-10)
- 완료 조건: 최상단 하나의 공간에 선택 지역 시장 상승률, 동아2차 상승률 및 시장 대비 %p, 선택 동네·면적에서 비교 가능한 상승률 1위 표시. 기간 선택을 같은 공간으로 이동. 모바일 한 열, 거래 부족 시 수치 생성 금지.
- 구현: 3개 역할별 색상/숫자 요약, 기준가격·표본은 근거 접기, 동네1위 거래상세 연결, 목록/비교그래프 유지. 1위는 양쪽 최소3건 상승률 표본 전체 중 선정하며 검색/가격 필터·추천 배지의 5건/90일 기준과 구분. 동률은 공동1위 표시.
- 검사: 기존 계산/앱/비교/추천 적격성 통과. 동네 미선택, 1위 표시, 목록 검색에 독립적인 1위 회귀 확인. 공개 배포 검증 진행. 실제 원천 자료 갱신 없음.
- 공개 검증: Actions 38020108841 공식 API 재수집 및 배포 성공. 공개 1년 서울 +14.6%, 동아2차 +27.1%/시장 +12.5%p, 신도림 우성5 +42.5%/시장 +27.9%p 확인. 3년 동아2차 거래 부족·동아3 1위 +52.7%, 10년 동아2차 +185.0%·시장 +49.6%p·우성2 1위 +190.5% 확인. 최소3건 전체 순위와 기존 우선검토 배지 기준이 달라 3년 첫 단지가 다를 수 있음을 구분. 마지막 시각 검토에서 세 숫자의 세로 위치를 맞춤. 모바일 실제 기기 검증은 미수행.

## 시장 기준 결측 그래프 보완 (2026-10-10)
- 완료 조건: 3/5년 기간 상승률이 계산 불가여도 월별 관측 표시. 직전 관측과 BM의 지수점 차이를 결측 월에서 유지하고 추정 구간은 점선, 관측은 점으로 구분. 시작 이전 관측이 없으면 미래 관측으로 과거를 채우지 않음.
- 구현: 6개월·최소3건 관측 계열을 기간 상승률 계산에서 분리. 시작가격도 부족하면 시작 이전 관측과 해당 월 BM을 통해 기준값 추정. 원천 거래·상승률·순위·예산 계산은 변경 없음. 지수점 차이 유지이며 가격 또는 비율 차이 유지와 구분.
- 검사: 고정 격차 유지, 관측 복귀, 시작 이전 앵커, 미래에서 과거 보완 금지 및 기존 계산·앱·비교·추천 검사 통과. 공개 배포 확인 대기.
- 공개 검증: Actions 38021041194 성공(19초), marketcarry15 반영. 실제 자료에서 3년 차트 총 72구간 중 추정 연결 15구간, 5년 총120구간 중36구간 확인(BM 포함 전체 SVG 집계). 양 기간 동아2차 관측점 및 점선 유지. 상단 확정 상승률·순위는 거래 부족 정책 유지. 원천 자료 추가 수집 없이 기존 공식 자료 사용.
- 시각 검토에서 기존 밀도 축소 CSS가 새 안내문을 숨기는 문제를 발견. 점선 추정 안내를 항상 표시하고 상세 기준은 접기로 분리.

## 구매 예산 중심 흐름 (2026-10-13)
- 완료 조건: 준비 자금·동반 자금·예상 대출과 비용·월 상환 가정으로 신도림 구매 표본 탐색. 개인 기본값 저장 금지. 동아2차는 비교 기준으로 표시하며 추천 강조 제외. 기존 성과·과거 대안은 유지, 매도 예산은 접기로 이동.
- 구현: 가격별 필요 대출이 입력 대출·LTV·가격별 6/4/2억 상한 및 월 원리금균등 상한을 모두 만족하는 표본만 표시. 현재 최소3건, 우선 강조는 BM 초과·현재/과거5건·관측일90일 계약. 수익 예측이나 대출 승인 아님. DSR·보유 자격은 은행 확인 입력에 의존하며 자동 판정하지 않음.
- 금리4%·30년·LTV40%는 화면에 명시한 계산 가정, 준비 자금/대출은 사용자 입력. 비용·월한도 0 기본값은 미반영·제한 없음이라고 명시, 상세에서 수정 가능. 실제 매물 호가·공실·생활조건은 미반영.
- 검사: LTV 경계·가격별 상한·비용 차감·무이자·월 부담·입력 수정 결과 제거·기준 단지 추천 배지 제외 회귀 검증. 공개 배포 확인 대기.
- 공개 검증: Actions 38386075616 성공(3분35초), 공식 API 재수집·5,850건/관측일2026-07-31 확인. 검증용 현금3억·대출6억·LTV70% 가정에서 전용75~95㎡ 적격0개, 전체면적2개. 미성37.91㎡ 6.78억·필요대출3.78억·월180만원·1년+41.4%/서울+26.9%p를 우선 강조, 미성52.45㎡는4/4건으로 강조 제외. 사용자 실제 자금이 아닌 가정 검증. 동아2차 카드 추천 강조 제외 및 비교 기준만 유지 확인. 구매 결과 바로 위 기간·면적 선택 추가, 선택 연동 회귀 통과. 모바일 반응형 구현, 실제 모바일 기기 검증은 미수행.

## 모바일 중심·서울 전체 확장 (2026-10-20)
- 완료 조건: 서울25개구 공식2015-01~BM관측월 수집, 취소/직거래/토지임대부 제외. 구별 요약·단지별 거래 분리. 구/동·기준 단지 선택, 모바일 입력16px·비교바 조건부·읽을 수 있는 그래프와 터치 관측 확인. 공식 수집·UI·배포 검증 후 완료 처리.
- 1단계 구현: 시군구/월 체크포인트·SHA256·최대6동시·최대9500요청·3회 네트워크 재시도. 모든25개구 완료 이전 배포 금지. 초기 전기간 수집 후 최근6개월 재조회, 이전월 체크포인트 재사용(과거 취소 정정은 전체재수집 선택 시 반영). 개인정보·키는 캐시에 포함하지 않음.
- 계산: 서버 빌드에서 브라우저와 동일 engine.js로1/3/5/10년 요약 생성. 구별요약·단지면적별 거래파일로 분할. 실제 수집 검증 대기.
- 2단계 구현: 서울/구/동 범위·기준단지 검색(선택목록100개 제한)·요약 기반 구매 후보·원천 거래 지연 로딩·관측시점 슬라이더·거래 목록 선택. 입력16px, 모바일 좌표 그래프, 선택 후보가 있을 때만 하단 비교바. 지역 수집 실패 시 부분 후보 계산 금지 및 요청 경합/오래된 결과 제거.
- 합성 검사 통과:25구 분할 산출물·브라우저/빌드 계산 동일성·체크포인트 SHA와 재조회 정책·지역식별·구 변경 격리·원천 이력 미리 로딩하지 않음·기준단지 변경·부분 로딩 실패 거부. 실제 수집/공개 모바일 검증 대기.
- 공식 수집 성공: Actions39428442516에서25구825,820건,2015-01~2026-07, 관측일2026-07-31. 최초3,525회 요청. 모든구 완료·취소/직거래/토지임대부 제외·월별 SHA체크포인트 저장 확인. 이전 첫실행39427942930은 결과코드/지역코드 변수 충돌을 검사가 차단했고, 변수분리 후 재실행 성공. 아직 UI/모바일 배포 검증 전.
- 공개 UI 검증: Actions39430529508 성공. 추가 API0회로 월 체크포인트 재사용. 초기 원천 거래149건/117,359bytes,25구 요약21,691,409bytes(비압축). 노원구 월계동 한진한화그랑빌84.97㎡로 기준 변경 시1년+25.3%/서울+10.7%p, 개별 이력 지연 로딩 확인. 서울 전체 가정 현금3억·LTV70%·월200만원에서1,085후보·3→6개 더 보기 확인(사용자 실제 자금 아님).
- 모바일 브라우저 검증:320/360/390/430px iframe에서 document scrollWidth=clientWidth, 입력16px/46px높이, 미선택 비교바0px→선택후80px, 그래프 시점 슬라이더와 실거래 선택(2025-08-11/13억/10층) 확인. 실기기iOS/Android 검증과 구분. 그래프와 기간 상승률의 거래창 불일치를 발견해 같은3/6개월창으로 수정하고 합성 회귀 추가. 입력LTV와 가격대별 상한을 반영한 매수 상한 표시로 수정(현금3억/LTV40%가정이면5억). 최종 배포 확인 대기.
- 최종 계산 배포 검증: Actions39431810073 성공(56초). seoul20에서 현금3억·기본LTV40% 가정의 매수 상한5억 표시 확인. 모바일 검증 도구도 최신앱 쿼리를 지정해 iframe 문서 캐시로 이전 버전을 검사하지 않도록 정리. 실기기 검증은 미수행이며 브라우저 검증과 구분.

## 지역 전환 중 결과 일치·연결 복구 (2026-10-22)
- 완료 조건: 구 변경 중 이전 요약·그래프·범례·비교바·계산 결과를 남기지 않음. 지역 연결 실패 시 부분 자료 계산 금지와 현재 지역 재시도 제공. 복구 뒤 결과·버튼 정상화.
- 구현: 로딩/실패 안내로 기존 지역 결과 교체, 보유·매도·구매 계산 차단, 실패 시 재시도 버튼. 이전 단지 이력 요청의 오류가 새 조건의 그래프를 덮지 않도록 요청 문맥 확인. 빈 목록에서 CSV 연결을 요구하던 문구를 조건 조정 안내로 수정.
- 합성 회귀: 로딩 중 이전 그래프/범례 제거·기준 선택/계산 차단, 실패 시 재시도 제공, 연결된 구로 복구 확인. 기존 9개 검사 묶음 통과. 실제 자료 재수집 성공이나 실기기 QA를 뜻하지 않음. 공개 배포 검증 대기.
- 공개 검증 완료: main cec45e9, Actions39759725302 성공. scope22 앱에서 모바일390px 노원구 전환 직후 `노원구 자료를 불러오는 중`·SVG0개·구매 버튼 비활성 확인. 완료 후 노원구 목록·버튼 활성·재시도 숨김 복구 확인. 320/390px의 document scrollWidth=clientWidth(305/375), 가로 넘침 없음. 연결 실패/재시도는 합성 회귀로 검증했으며 공개 서버 장애를 강제로 만들지는 않음.
- 이번 공식 최근6개월 재조회 후 총825,811건·33,581단지면적 표본,2015-01~2026-07·관측일2026-07-31. 이전825,820건과의 순9건 차이는 재조회 결과이며 개별 변경 원인은 대조하지 않아 단정하지 않음. 출처·제외 정책 유지. 실기기iOS/Android QA 및 최신 BM 원천 갱신은 미수행.
- 모바일 시각 검토 추가:390px 화면에서10년 기간 버튼이 줄바꿈되는 문제를 발견. 최소48px·좌우6px·줄바꿈 방지로 조정, 터치 최소44px 유지. 공개 검증 완료:83abca7/Actions39760634990 성공, scope22b.320px에서1/3/5/10년 버튼 모두48×44px·nowrap 및 scrollWidth=clientWidth305 확인.

## 동네 선택·실제 브라우저 회귀 검사 (2026-10-22)
- 원인: 동 선택이 datalist 입력창이라 현재 입력된 신도림동으로 자동완성 목록이 좁혀짐. 글자를 먼저 지워야 다른 동을 찾을 수 있어 선택창처럼 사용할 수 없었음. 모의 DOM 검사로 이 사용성을 검증하지 못함.
- 완료 조건: 구별 공식 거래에 있는 법정동을 native select로 모두 노출, 전체 동네 선택, 구 변경 시 동 초기화·로딩 중 비활성. 동 변경 시 목록/예산/기준 단지 선택 범위 갱신과 이전 후보/상세 제거.
- 구현: 실제 동 선택 목록과 change 이벤트, 현재 동네로 기준 단지 검색 제한(기존 비교 기준은 유지). Playwright1.64.1 고정·lockfile. Chromium 데스크톱/320px 터치·WebKit390px 터치 3환경. 실제 생성된 공식 데이터로 구로 모든동·서울25구·기간·면적·구매 예산·더 보기/비교/상세·실패재시도·지연 응답 경합을 검사. 오류 trace/스크린샷/HTML리포트14일 보관, 실패 시 Pages 배포 중단.
- 데이터 수집과 별개 UI 회귀이며 실패/경합만 요청을 제어함. 브라우저 모바일 에뮬레이션은 실제iOS/Android 하드웨어 검증과 구분. 배포 및 브라우저 검사 결과 확인 대기.
- 첫 공개 검증 완료:b3a5ae6,Actions39768851489 성공(2분32초). 세 환경21개 모두 통과. 공개dong22의 신도림동→구로동 변경과6개 카드 모두 구로동 표시, 구로10동+전체동네 옵션 확인. 모바일390px scrollWidth=clientWidth375.
- 검사 범위 보강: 구매 결과가 없는 경우뿐 아니라 실제 표본이 나오는 가정 예산의3→6개 더 보기, 비교3개 상한, 기준단지 변경 후 거래 이력/상대성과 갱신 및 동 변경 시 비교 기준 유지 추가. 총24개 브라우저 검사로 재검증. 자금은 사용자 실제 정보가 아닌 UI 검증용 가정.

## 독립 계산·복합 조건·접근성 검증 (2026-10-22)
- 완료 조건: 모든 공개 단지·면적의 수집 원장/거래 이력/SHA/3·6개월 중간값/1·3·5·10년 누적·연평균을 별도 Python 구현으로 전수 대조. 화면 가격·상승률·BM 차이·추천 적격성과 복합 필터를 독립 기대값으로 검사. 자동 접근성·입력 비전송·키보드·가로 화면 검사 추가.
- 독립 Decimal 대출 검사41가정/480가격 경계에서 결함 발견:1년 미만 기간 허용, 극소 양수 금리에서 상환액 수치 오차. 기간1년 하한 적용, log1p/expm1 안정식으로 수정 후 독립 검사 통과. LTV/가격별 상한은 기존 가정 유지, 실제 대출 자격 심사와 구분.
- Python 원장 전수 감사와 별도 기대값 파일을 빌드에 연결. Playwright39개로 확대(기존24+독립 UI수치/복합필터/개인입력/axe접근성/키보드·가로화면15). 자동 접근성은 WCAG2.1 A/AA의 기계 검사 범위이며 완전한 접근성 인증이나 실기기 검증 아님. 원장 감사는 수집된 정규화 스냅샷을 대조하며 미수집 정정까지 검증하지 않음.
- 기존검사+독립경계·금융 총11묶음 로컬 통과. 전수 실제자료/브라우저/배포 결과 확인 대기.
- 첫 실제 감사 실행:7ad3b61/Actions39788432879에서 원장 전수 대조 통과. 브라우저36/39 통과, 실패3건은 세 환경의 동일 글자 대비 문제. 작은 회색 글자(#68758b/#7385a3)가 흰색·옅은 배경에서4.5:1 미달. 기준 완화 없이 글자색을#536179로 변경해 재검증. 기존 계산·독립 화면 수치·추천 적격성·복합 필터·개인입력·키보드/가로화면은 통과.
- 배포 혼합 방지 추가: 같은 기준일의 이전 bootstrap과 새 manifest가 섞일 수 있어 구별 요약·bootstrap을 내용 SHA 기반 파일명으로 고정. manifest의 revision과 다르면 해당 버전 bootstrap을 다시 받아 연결. 불일치/실패 시 계산·이전 그래프 차단과 재시도. 초기1개구·개별이력0회·JSON2MiB미만, 이전 bootstrap 복구/잘못된 revision 거부 검사를 추가해 총48개로 검증.
- CI 환경 보완: 재검증이 Ubuntu 의존성/폰트114MB 다운로드에서 장시간 정체됨. API/제품 실패와 구분. npm과 동일1.64.1 Microsoft 공식 Playwright이미지로 브라우저 실행 고정, 레지스트리HEAD200 및 digest확인 후 digest로 pin. 호스트 수집/캐시 단계는 유지. loopback Node 테스트 서버 사용, 브라우저 단계15분 상한. 설치 검사를 생략하는 것이 아니라 브라우저·의존성이 포함된 공식 환경을 재사용함.
- 대비 수정 검증 완료:d0569bc/Actions39789157477 성공,39/39 통과. 동일 공식 원장33,581단지면적·825,811거래·134,324기간 대조도 재통과.
- 자산 캐시 재발 방지: JS/CSS 변경 시 수동 버전 갱신을 놓칠 수 있어 빌드가 파일SHA로자산쿼리와모바일QA문서쿼리를 생성하도록 자동화. 공식 브라우저 이미지/내용고정자료/초기로딩48개 검사는 최종 실행으로 확인.
- 최종48개 검증 완료:2ff72b2/Actions39792166188 성공,48/48 통과(1분42초). 전수33,581단지·면적/825,811거래/134,324기간 대조 통과. 초기1개구·개별이력0회·JSON2MiB미만, 이전/잘못된bootstrap 복구·거부, 접근성/복합조건/개인입력 모두 통과. 공개audit22-verified 확인 중 로딩 완료 후 comparisonMessage 안내가 남는 결함 발견. 지역/동 전환 완료 시 안내 제거 및 모든 브라우저 초기화/구 전환의 빈 상태 검사 추가.
- 마지막 공개 확인 완료:8499025/Actions39793307194 실제 로그48 passed(1분36초) 및 Pages Reported success 확인. 공개app.js?v=c5a087fcca062d1210d6가 소스SHA와 일치. 신도림동/구로동 전환 후comparisonMessage빈값·SVG1개 확인.390px 모바일scrollWidth=clientWidth375,가독성 화면 확인.
- 완료:독립 원장 전수 감사,11개 로컬 검사 묶음,16시나리오×3브라우저환경48회 통과 및 공개 배포. 상환기간/극소금리수치오차/회색글자대비/배포파일혼합·자산버전/완료안내잔류 수정. 신규검사 실패 시 배포 중단. 증거는위Actions의browser-test-report에14일 보관.
- 한계:공식 관측일2026-07-31유지. 수집되지 않은 정정·재건축 권리 연속성·실제 대출 자격은 감사 대상이 아님. 자동 접근성 검사는 초기/확장예산·기준선택 상태를 검사했으며 실기기iOS/Android·스크린리더수동평가·실제회선체감은 미수행. 검사 수를 완전한 무결성 보장으로 해석하지 않음.

## 결과 우선·점진적 공개 개편 (2026-10-24)
- 완료 조건: 첫 화면에서 예산 입력 없이 시장/기준 단지/상대 성과/동네 선두를 이해. 두 행동(예산 찾기/주변 비교)으로 필요한 도구만 열기. 그래프·필터·근거·심화 분석은 선택 시 공개. 접기 전후 입력/결과 보존과 키보드 초점·모바일 가독성·기존 계산을 검증.
- 구현: 시장 요약을 최상단으로, 시장/기준 상승률 두 칸과 상대 차이 강조, 동네 선두 압축. 지역/기준 변경은 접기. 예산/목록 도구는 행동 버튼으로 열고 닫아도 값을 유지. LTV/금리/기간 가정은 숨기지 않고 한 줄 표시+상세 조정. 목록 수·추천 설명·추가 필터·차트·보유기간/매도 분석을 필요 단계로 분리. 비교 선택 시 그래프 자동 펼침.
- 검사: 기존11묶음 로컬 통과. 기존48회 회귀는 도구를 실제 펼친 뒤 검증하도록 보완. 최초 입력0개/핵심 요약 노출/자동 접근성, 예산 펼침·가정 조정·값 보존, 목록·차트·지역 전환의 실제 흐름9회 추가하여 총57회 브라우저 검사 예정. 공식 원천/계산 정책 변경 없음.
- 첫 개편 배포 검증:f1bf74c/Actions40104039511 성공,57/57 통과. 실제 자료33,582단지면적·825,804거래·134,328기간 독립 대조 통과. 관측일2026-07-31 유지, 최근6개월 재조회에 따른 증감 원인을 개별 대조 없이 단정하지 않음.
- 시각 검토 보완:숨김 label을 전역display:block이 다시 노출하는 문제 확인→hidden 의미를 CSS로 보장하고 최초 보이는input/select0개 검사. 상세 근거를 차트 안으로 이동, 중복 제목을 시각적으로 줄이고 동네 선두를 압축,320px에서도 두 주행동 버튼이 첫 화면 안에 보이는지 검사. 거래 부족 기간은 짧은 이유와 그래프 바로가기 제공.

### 2026-10-25 · accumulated mobile feedback
- Merge region, date and heading into one hero: dynamic neighborhood question and embedded region changer; remove redundant brand/header.
- One combined prepared-cash field; retain loan assumptions behind disclosure.
- Rename card action to graph comparison, scroll immediately to graph, provide return-to-list action preserving selection; surface selection-limit feedback in the graph.
- Replace ambiguous date-control label with date-by-date values and direct instruction. Keep evidence and priority explanation folded.
- Completion: 11 local calculation/import/UI suites pass; browser regression now checks viewport transition and preserved selection. GitHub CI and deployed UI must be checked before delivery.

## 서비스 전체 결과 우선 UX / 2026-10-25
- Goal: parents can understand the selected apartment's relative return before choosing tools. No private ownership/financing defaults published.
- Hero: apartment-specific question, compact native period selector next to answer, relative gap first, two supporting returns second. Neighborhood leader and region controls belong to nearby exploration.
- Nearby / chart / purchase: local synchronized period controls; region in nearby and budget link to shared selector; six-card list retained. Date readout, leader, financing details, secondary market/rate graphs and historical transaction lookup appear on request. Price detail has a return action preserving source.
- Completion: unchanged official calculations and 11 local suites; 60 browser cases on generated official records (desktop, 320px Chromium, 390px WebKit), viewport/period synchronization/disclosure/back navigation/accessibility; public mobile screenshots inspected before reporting deployment.
- Scope failure also reveals the shared region selector and clears the relocated leader; avoid hiding recovery behind a closed intent panel. Official as-of/source/exclusion policy unchanged.

- Additional feedback: move the observation date from the first-question row into the hero calculation disclosure with price evidence. Period choices use 1/3/5/10 years without implying current-day recency. Disclosure presence/visibility is covered in the browser flow.

- Representative peer preview: period is a small secondary selector beside apartment settings. Up to two distinct qualified peers expose Seoul excess-return immediately and open the comparison graph while retaining the baseline. Same scope, within ±10% baseline exclusive area, positive market excess, ≥5 trades in both windows and latest contract within90days; strongest excess plus the largest minimum-window sample from eligible candidates. Omit when unavailable rather than inventing representatives. Browser tests verify baseline preservation and immediate graph navigation.

- Mobile visual inspection: consolidate separate list count/audit and highlight explanations into one disclosure after the list; reduce the filter container so the first actual candidate arrives sooner. Core cards/list pagination retained.

- Budget visual inspection: eliminate the second closed loan-settings entry beneath the visible assumptions/change button. Opening assumptions still exposes a native summary for closing; expanded accessibility test uses the actual visible change button.

- Peer-preview CI:62/63 passed; mobile WebKit composite-filter test failed while tapping the native checkbox. Downloaded failure screenshot/trace; actual checkbox had inherited44px input height against18px width. Normalize native checkbox20×20 inside44px label target and rerun the unchanged interaction/oracle assertions (no forced click or weakened expectation).

- Follow-up eec9c92:62/63 again; geometry alone did not resolve WebKit toggle failure. Defer expensive result/representative DOM replacement until after native checkbox change dispatch. Keep all checkbox/oracle assertions unchanged; treat the cause as under investigation until replay passes.

### Verified completion — 2026-10-25
- Code bf0d2d0; Actions40108402593 job120914804481:63/63 browser checks passed (1.8m), all local/calculation suites and independent33582unit/825804trade/134328period audit passed; Pages Reported success. Official snapshot2026-07-31 unchanged, zero new API requests in final run (validated daily checkpoints reused).
- Public desktop and390px mobile verified at index.html?app=whole-final25 / mobile-check.html?app=whole-final25. Apartment-specific question and relative gap first; peers show 우성5(+27.9%p vsSeoul), 우성3(+16.0%p, larger minimum-window sample), compact period below, observation date in closed evidence. Peer click retained baseline, revealed graph and return button in viewport(y47–95), returning preserved selection and showed results at y16. List evidence closed below cards. Budget/nearby screens visually inspected; secondary detail charts and readout stay optional.
- WebKit checkbox issue resolved in final replay after deferring full redraw until native change dispatch completes; geometry-only attempt was insufficient. No forced interaction, retries or oracle expectation relaxation. Real-device iOS/Android evaluation remains separate from browser emulation.

## 2026-10-25 · first-answer desktop cleanup
- Remove repeated Seoul subject from the hero answer while keeping percentage-point units. Remove the explanatory year/difference subtitle; selected period remains visible. Supporting Seoul/apartment returns, reference selector and observation/calculation evidence move under one settings/evidence entry. Peer previews keep only name and explicit Seoul-relative gap.
- Desktop centering defect: hidden period input left an empty flex child, so space-between positioned the visible selector mid-row. Move hidden fields out of the visible row and use a two-column layout with period aligned right.
- Completion: unchanged calculation suites,63 real-build browser cases including hidden/revealed supporting values, desktop/mobile public visual inspection and successful Pages deployment.

- Verified e75a419 / Actions40109902606 (job120919251968):63/63 passed (2.1m), Pages Reported success. Public concise25 desktop/mobile shows only `12.5%p 더 올랐어요` as hero answer; supporting14.6%/27.1% reappear when settings/evidence opens. Period aligns at the right edge; source figures, reference change and observation date share one disclosure. Desktop and390px mobile screenshots inspected; data/calculation policy unchanged.

## 2026-10-25 · intent-based redesign of remaining sections
- Scope and decisions: UX_REVIEW.md defines users/prior knowledge, each section question, required inputs, first/optional content, consolidation and next action. Hero remains unchanged.
- Implemented: relative-first nearby cards and one contextual heading; result edit/empty-state recovery and region-to-budget return; confirmed comparison answer; local detail period and source return focus; optional detail/holding statistics; sale-budget candidate preview before evidence table; compact market period. Loading/error for holding archive remains visible.
- Completion: existing11 local suites plus72 browser checks (63 retained,9 new) on official generated records, independent audit, public desktop/mobile visual verification. No new private defaults or source/calculation policy changes.

- First real-build replay Actions40114166597:69/72 passed. All9 new flow checks passed. Three legacy reference-change assertions expected the repeated apartment name inside each card; replace them with contextual-title and independently computed signed difference assertions from published unit statistics. No product expectation relaxed.

- Second replay Actions40114565582:71/72 passed. One desktop ordering check sampled two viewport coordinates in separate evaluations during smooth scrolling. Read both rectangles atomically from the same card/frame; retain the ordering assertion. Existing reference-context checks and all numeric/financial checks passed.

- Public visual pass after72/72: align nearby local controls to the same inner gutters as cards; reveal purchase/holding/sale results on desktop as well as mobile; add edit-return actions for holding/sale and real-trade links for sale preview candidates. Move purchase observation date into financing evidence. Extend existing72 flow assertions to viewport/edit/source-return checks, preserving the suite size.

### Verified remaining-section UX completion · 2026-10-25
- Product d11caa9 / Actions40115529752 job120935904250:72/72 passed (2.0m), Pages Reported success. Prior36f62d9 had72/72 before the visual refinements. Existing11 suites and independent published-data audit remain in CI; source/as-of/exclusions unchanged.
- Public sections-final25 desktop/390px mobile verified: hero unchanged; nearby question and15.4%p relative-first card with aligned controls; comparison answer and graph; hypothetical budget20/loan0 reveals result at y16 on desktop, edit returns to inputs; hypothetical holding2016-07-01/5 and sale-extra5 yield relative answer and three candidate previews, with optional statistics/table. These are QA scenarios, not user financial facts. Browser tests cover source-return focus/selection/results, market5years and sale candidate evidence.
- Final mobile proof saved as apartment-sections-final-nearby25.jpg outside repository. Real-device iOS/Android evaluation remains distinct from browser emulation.

## 2026-10-25 · consistent desktop section widths
- Cause: hero/actions had their own780px maximum inside980px page container. Replace with full available content width; consolidate page maximum into one CSS variable. Preserve mobile gutters and section internals.
- Verify existing first-visit browser test checks matching left edges/widths for hero/actions/trend/advanced across all three environments. Existing72-case CI and public desktop/mobile visual check remain the deployment gate.

- Width completion:8f42691 / Actions40116727104 succeeded;72/72 passed. Public desktop overview/actions/trend/advanced all x219.5,width924;390px frame all x16,width343. Width proof apartment-width-unified25.jpg.

## 2026-10-25 · Seoul market-relative high/low exploration
- User's next question after own-home performance: which apartments across Seoul most outperformed/underperformed the Seoul index? New primary action opens high/low exploration; nearby/budget remain secondary. Default75~95㎡, shared1/3/5/10year periods, optional all areas.
- Official published district summaries load only on explicit intent, four concurrent at a time; existing local district/dong and baseline stay unchanged. Require all25 before showing rankings; retry retains valid cached districts but never displays a partial-city ranking. Initial entry stays bounded to its original district and no extra transaction histories.
- Symmetric eligibility: ≥5 trades in current/past equal windows, positive representative prices, valid latest contract within90days of observation; compare signed confirmed cumulative return minus Seoul BM. High and low use the same rules, zero gaps omitted; stable key ties. Estimated chart values excluded. Source/exclusion/observation policy unchanged.
- Six-card list and more; price evidence, real-trade detail, graph with Seoul-relative answer and return to same side/selection. No personal facts or future-return recommendations.
- Validation target: original72 browser executions +9 citywide oracle/return/failure-retry executions =81, all local suites and explicit synthetic engine boundaries; expanded citywide axe scan. Public mobile/desktop inspection before completion.

- Keep benchmark context through the detail route: entering from citywide ranking uses Seoul for the detail headline; entering from neighborhood/budget keeps the selected reference apartment. Assert this explicitly along with source return.

### Verified citywide exploration completion · 2026-10-25
- Product d72148852 / Actions40118423865 job120944601779:81 browser checks passed (2.8m), Pages Reported success. All existing local suites, independent published-data audit and new symmetric eligibility boundaries passed.
- Public seoul-ranks25 desktop and390px mobile: all25 district summaries loaded; high/low switches change actual candidates; default1year75–95㎡ high first 신동아84.81㎡ +46.7%p, low first 래미안원베일리84.98㎡ -20.9%p, against Seoul +14.6%, observation2026-07-31. These are eligible historical samples, not forecasts.
- Public detail headline preserves Seoul benchmark; graph opens with Seoul-relative question; returning preserves low side. PC uses three columns, mobile one, with common section width. Mobile proof apartment-seoul-rank-high25.jpg saved outside repository. Browser emulation remains distinct from physical-device evaluation.

## 2026-10-25 · uninterrupted answer-to-exploration
- Move settings/calculation evidence out of hero to page bottom, closed by default; retain controls and source access. Shorten primary next action to “다른 아파트는? →”; high/low choice belongs after entry. Completion: no evidence between hero answer and next action; browser regression and public PC/mobile check.

- Citywide candidate identity now leads with district/dong in the card heading; apartment name and exclusive area remain together below. Location supports recognition across Seoul; numerical gap remains the answer.

- Verified5af2126 / Actions40189492928:81 browser checks passed(2.8m) and deployment published. Public desktop/390px mobile confirms no evidence in hero, short next action, location-first headings with apartment/area below. Existing11 local suites passed; source policy unchanged. Proof apartment-location-first25.jpg outside repository.

## 2026-10-25 · explicit outperformance CTA
- Replace primary CTA “다른 아파트는? →” with “더 오른 곳은? →” as explicitly requested. Existing entry defaults to high outperformance. Update the existing exact-copy browser assertion. Deployment verification pending; no claim that low/decline categories were implemented by this copy change.

- Mobile landing groups answer and next actions into one natural-flow screen(minimum small viewport height). Flexible blank space before CTA; no fixed overlay, short/zoomed content can grow. Desktop layout unchanged. Existing width/first-viewport tests retain the new wrapper selectors. Public verification pending.

- Verified eeca74e / Actions40191743685 job121164098238:81 browser checks passed(2.9m), Pages Reported success. Public390px mobile first screen shows answer, flexible blank space, compact secondary row and bottom primary “더 오른 곳은? →”; click opens high side. Public PC CTA label confirmed. Screenshot apartment-bottom-cta25.jpg outside repository. Decline-vs-underperformance category separation remains a separate pending request.

## 2026-10-25 · one next action per answer
- Landing contains only the own-home answer, period control and single bottom CTA. Move representative peer links into neighborhood results; move neighborhood CTA to citywide results and budget CTA to neighborhood results. All original control IDs, focus-return paths and source data remain intact.
- Intended path: own-home → Seoul outperformance → neighborhood comparison → budget. Existing browser helper/intent tests now enter through that public path; first-screen check requires exactly one visible button and hidden later-stage CTAs. Public verification pending.

- First route replay Actions40192408644:72/81 passed. Update purchase assertion to retain the preceding neighborhood answer. Preserve cold-network failure/race coverage by failing the first citywide preload batch in those two test setups before testing still-uncached target districts; no application-state mutation or weaker error assertions.


### Verified single-action entry · 2026-10-25
- Product d2b8203 / Actions40194198355 job121171425925:81 browser checks passed(3.1m), deployment success.
- Replay40192994319:80/81; WebKit helper navigated during citywide loading. Replay40193616258:80/81; a section geometry sample became zero during a cross-step redraw. Product now disables the neighborhood next CTA until citywide loading settles. Existing assertions retained.
- Public PC and390px mobile: landing contains exactly one button (“더 오른 곳은? →”), no representative peer links; mobile bottom placement and blank space confirmed. CTA → citywide ready → neighborhood question → budget inputs verified using visible UI. Proof apartment-single-next25.jpg outside repository.
- PRODUCT_FLOW.md contains the target decision journey and route/state design; page routing, budget-before-shortlisting and final viewing shortlist are planned, not implemented by this delivery. Current temporary section sequence remains explicitly distinguished.

## 2026-10-25 · calm first-step illustration and CTA refinement
- Add a small decorative native SVG apartment scene in the flexible landing space, without numbers, trends or extra actions. Mark decorative/untabbable; no external asset request or synthetic price implication.
- Center the existing primary CTA label, separate arrow affordance, rounded18px corners,60px touch height, restrained hover/pressed/loading states and reduced-motion support. Keep first-screen one-action contract and responsive content growth. Existing regression plus public PC/mobile visual verification is the completion gate.

- Verified40fccb5 / Actions40198260048 job121183711420:81 browser checks passed(3.3m), Pages success. Public PC and390px mobile: decorative illustration, centered CTA, one landing button, next-step opening confirmed. Proof apartment-calm-city25.jpg outside repository. Actual apartment photo not obtained or displayed.
- Actual photo follow-up: user suggests a shallow image between apartment heading and relative result. Resume when a verified source photo with suitable reuse permission or a directly provided photo is available; generic illustration is not identified as the actual complex. No Naver automated image collection performed.


## 2026-10-25 · real URL-backed flow screens
- Scoped completion: CTA changes URL and active screen; home/market/candidates/budget/comparison/detail/advanced/evidence each isolate prior content and tab order. Native Back/Forward and in-app return restore in-memory selection, inputs, focus and scroll. No financial values in URLs/history/storage; reload clears funds.
- Add lightweight hash router, preserve existing calculation engine and lazy official data pipeline, content-version router.js during build. Guard unknown/unselected detail routes and load direct market links after official initialization.
- Adapt original81 browser scenarios to screen-specific controls while preserving numeric, source/race, financial and accessibility assertions. Add15 route/history/deep-link/privacy/keyboard executions. Existing11 local suites passed; public verification remains pending.
- User authorizes50min research/improvement then10min finish window. Prioritize completing/validating routing, then integrate sale-and-move into the budget decision using existing net-sale calculation; no unverified future recommendation.

- First routed replay40204048871:87/96 passed. Correct hash-only invalid/detail entry handling, normalize public hash navigation history, and distinguish new region-edit navigation from return. Disable automatic browser scroll restoration so route-specific memory restores the source position consistently.
- Add sale-and-move as its own #/move budget path. Existing engine deducts existing debt/sale costs, adds extra funds/planned loan, subtracts purchase costs; current-home exclusion and historical comparison remain. Region edit returns to the originating purchase/move screen without losing amounts. Market primary next action now leads to budget before neighborhood exploration. Add9 real-build movement/finance/privacy executions and include moving page in axe audit.

- Routed/moving delivery e5d43ca / Actions40204723257 job121203128516:105 browser executions passed(2.2m), official-data audit and all suites passed, Pages success. Public UI verification follows.
- Complete the decision path with an in-memory shortlist(max3). Purchase/move cards can be selected, reviewed with location, area, representative price, current calculated budget headroom and historical Seoul gap, opened for real-trade evidence and removed. Changing financial assumptions invalidates budget confirmation; reload clears all selections and private amounts. No prediction, persistence or external transmission. Add6 browser executions including detail return and stale-budget handling; deployment/public checks pending.

- Address remaining explicit category feedback: separate positive market outperformance, nonnegative market underperformance, and negative actual returns. Decliners can outperform a declining index; keep signed BM gap and actual return distinct. All three use identical trade/recency requirements; extend independent browser oracle across1/3/5/10years and synthetic zero/negative-market boundaries. Give purchase/move calculation a consistent primary action style. Public verification pending.

- Visual follow-up: show actual negative return as the primary answer in the decline category and signed Seoul gap as supporting text. Moving route exposes period/area only on demand and names the currently selected destination. Preserve shortlist-source keyboard focus and focus a remaining item after removal. Existing move freshness check now includes period changes.

- Add purchase-path review/accessibility/width/source-focus checks, keeping both purchase and sale-and-move journeys covered. Target114 browser executions across PC Chromium,320px Chromium and390px WebKit; all11 local calculation/import/oracle/finance suites passed.

- Review uncovered an existing budget edit-handler loss when appending the ‘more candidates’ control through innerHTML. Bind the edit action after final markup assembly; purchase review scenario now verifies this real user action before selecting candidates.

- Expanded114-case replay40205858602:111 passed,3 market-category scenarios failed. Real320px issue: the third category overlapped the period select; move the period to its own mobile row. Desktop/WebKit all-area oracle still expected the previous low side after the newly extended decline loop; explicitly choose low before that independent check. Retain all category/period/oracle assertions.

- ab26ac3 / Actions40206534627 job121208908593:114/114 browser checks passed(3.3m), all suites and independent134,328-comparison audit passed; Pages success. Source refresh now825,801 actual trades/33,582 unit-area groups, observation2026-07-31 and2015-01~2026-07 unchanged.
- Public visual follow-up before final delivery:320px category/period overlap resolved. Remove an overlong category definition from the prominent benchmark line(meaning retained in the category/basis), avoid repeating the same negative return twice, and suppress the noninteractive title's automatic focus ring while keeping control keyboard indicators. These small visual fixes require a final deployment replay.

- Final public route replay found the browser/page title could remain ‘loading’ after asynchronous real-trade data had already rendered. Refresh routed titles on detail completion/error and assert title equality with the completed detail. This is a verification defect fix; no new feature scope.

- Last visual correction inside the50-minute work window: Seoul-wide moving previews also lead with district/dong, with apartment/area below, matching the earlier location-recognition requirement. Keep the same candidate identities/calculations; assert location-first heading in the existing move regression. No additional feature work after this change.

### Time-box wrap-up · 2026-10-26 Korea
- Publicly verified delivery remains ab26ac388 / Actions40206534627:114/114 passed and Pages success. Actual PC and320px/390px browser screens confirm URL-backed navigation, separated decline category, purchase/move paths, Seoul-wide destination selection, budget results, selected shortlist and transaction-detail return. Private amounts were synthetic QA inputs, not personal records.
- Final polish code230c64747:location-first moving previews, quieter titles/shorter benchmark line, and async detail-title completion. Actions40207720491:113/114 passed; the sole390px WebKit nearby-to-comparison scenario timed out without an assertion mismatch. This run did not deploy. Requested one failed-job rerun, with unchanged assertions. At wrap-up its result/public deployment is not yet verified; do not describe these final polish changes as published.
- Resume by reading latest attempt of40207720491. If successful, inspect public location-first moving previews and completed detail title, then append deployment proof. If timeout repeats, inspect the saved browser trace/error context before changing code or timeouts. No user input is needed for this verification.
- Scoped research and flow rationale are in UX_FLOW_REVIEW.md / PRODUCT_FLOW.md. Existing source/eligibility policies remain; source scope2015-01~2026-07, observation2026-07-31. Browser emulation is not physical-device QA.
- Mobile public proof apartment-flow-summary26.jpg saved outside repository; no private facts or screenshots committed. Remaining source-photo/rights, reconstruction continuity, lifestyle suitability and net-rental-income work remains bounded in prior tasks. No new features were added to prolong the time box.

## 2026-10-27 · finish replay and simplify destination editing
- Previous pending replay40207720491 latest job121213689412 completed successfully, including all browser tests and Pages deploy. Prior public replay confirmed location-first moving candidates, completed detail title and shortlist return. This closes the old time-box pending status without claiming the original timeout never occurred.
- Scope: dedicated #/location screen for purchase/move region editing, reusing one official district/dong picker and returning to the same inputs/scroll/focus. Basic screen contains question, two region controls and one confirmation. Neighborhood browsing retains its own inline picker; no duplicate controls or data collection.
- Confirmation stays disabled while loading or on data failure. Retry remains on the location screen; no partial candidate results shown there. Preserve browser Back/Forward, direct links and reload recovery.
- Fix monetary summary using a percent formatter: display price difference in0.01억원 and plain higher/lower wording, separate from percentage-point performance. No source/calculation eligibility or privacy policy change.
- Completion gate:11 local suites,120 browser executions including direct location entry, region failure/retry, source return/history/funds and exact money gap; full official-data audit, Pages success and public PC/320px/390px interaction/visual verification. Still pending for this new change.

- Cold-start boundary: keep location confirmation disabled while the Seoul manifest itself is still pending, including the intermediate bootstrap render. The direct-entry test deterministically holds that real manifest response, checks disabled state, then releases the unchanged official response. Ready metadata stays secondary; loading/errors remain visible.

- Clarify navigation oracle: confirming a location returns with history.back(), so browser Forward reopens the edit screen and browser Back returns to the preserved budget. The history regression follows that actual contract rather than creating a duplicate budget entry.

- Extend the same recovery rule to an initial manifest failure: keep #/location and its visible retry action rather than sending the user to the unrelated apartment list. Add3 browser executions; final target123 including both initial and selected-district failure paths. No timeout increase or assertion removal.

- f8cc88d / Actions40514259269 job122224183777:123/123 browser checks passed(3.5m), Pages success and independent134,332-comparison audit passed. Official source now825,817 trades/33,583 unit-area groups, observation2026-07-31 unchanged.
- Public functional replay:purchase region change to구로동 retained synthetic input and source-button focus;390px moving route enters the dedicated question with no apartment list. Visual inspection found legacy selector specificity kept two picker columns on mobile despite the intended stack. Override specifically inside the location screen and remove redundant inner divider. Final CSS replay/public verification pending.

### Verified destination-edit delivery · 2026-10-27
- Final product e6876b52e / Actions40515743097 job122229114515:123/123 browser executions passed(2.6m); all11 local calculation/import/oracle/finance suites and134,332 published comparisons passed. Deployment log reports success for e6876b52e, and public assets/screens were inspected afterward.
- Real source audit:825,817 trades /33,583 unit-area groups,2015-01~2026-07, observation2026-07-31. Exclusions and comparison eligibility unchanged. Network-failure fixtures only delay/reject official requests; published trades remain real.
- Public PC:dedicated location question with two selectors and one action, no apartment list; selecting구로동 returned to purchase with synthetic funds and the originating button focus intact. Moving route likewise retained synthetic additional funds. Real-trade detail returned to the same shortlist selection and completed title.
- Public visual QA:320px selectors stack at250px width;390px stack at320px;PC selectors remain two431px columns. Legacy mobile specificity and redundant inner divider resolved. Ready-source counters stay out of this question, loading/error/retry remain available. This is browser-emulated responsive QA, not physical-device validation.
- Monetary summary confirms0.01억원 price difference in natural higher/lower language, distinct from the percent-point performance comparison. No personal ownership facts or input amounts persisted/transmitted.
- Proof apartment-location-mobile27.jpg saved outside repository. PRODUCT_FLOW.md / UX_FLOW_REVIEW.md / SOURCES.md carry the current flow and source evidence. This closes the old pending replay and the scoped region-edit improvement; future property-rights, actual photo reuse, lifestyle and rental-income work remains separately bounded.

## 2026-10-28 · 기획·디자인 연결과 점진적 서울 순위
- Notion 기획실 https://app.notion.com/p/406007a4506e817fbcb4ef4a0fd35397 과 Figma https://www.figma.com/design/GmAVpUJZWWOQ1nSk9FulVG 에 사용자 흐름·완료 조건을 연결. Figma는 기존 모바일 구조 초안만 있으며 이번 편집은 Starter MCP 호출 한도로 보류. 재개 조건은 해당 도구 한도 회복. 새 디자인 동기화 완료로 표시하지 않는다.
- 서울 순위는 같은 계산 결과의 상위3개 위치·단지/면적·시장 차이를 먼저 전달하고, 전체 순위·더 보기·그래프 비교는 닫힌 상세에서 확인. 실제 하락과 상대 부진은 기존 분류 유지. 요약→거래 상세→복귀 경로 추가.
- 로딩·실패·성공에 요약 슬롯을 유지하고 재시도는 그 안에 배치. 첫 답·통계/차트·지역 안내의 최소 높이도 확보. 모든 비동기 상태의 무이동을 보장하는 것으로 일반화하지 않는다.
- 완료 조건: 독립 oracle의 모든 기간/분류에서 요약 식별자 검증, 실제 공식 요청을 지연·실패/복구시켜 버튼 위치 차이4px 이내, 모바일320/390·PC 렌더/접근성·상세 복귀 검사, 기존 전체 검증 및 Pages 공개 확인. 현재 로컬4개 Node suites 통과; 나머지 CI/배포 검증 대기.
- 원천·제외 정책·수익률 계산·개인정보 처리 변경 없음. 가상 거래를 화면에 추가하지 않음.

### 최종 공개 검증 · 2026-10-28
- 789cd551349b736c579193d8f90349f45d4e31b8 / Actions40531854989 job122286529947:126/126 브라우저 검사(2.4m), 기존11 suites 및134,332 공식 비교 감사 통과. Pages 로그Reported success 확인. 서울825,817거래·33,583단지/면적·2015-01~2026-07·관측일2026-07-31, 제외 정책 유지.
- 첫 실행990ef46은120/126 통과: 조회 후 조건 설명으로 CTA4.59~34.59px 이동 및 새 전체목록 펼침을 누락한 기존 경로 검사 실패. 조건을 조회 전에 표시하고 테스트 경로를 수정, 위치 기준4px/타임아웃을 완화하지 않음. 21c7259와 후속141369d도126 검사 통과.
- 실화면320px에서 제목/면적 단위 줄바꿈,390px WebKit에서 native select 단위 잘림 발견. 짧은 제목·면적 단위 묶음·104px 선택창 적용 후 최종 이미지에서1년 표시 확인. 성공 화면 스크린샷은 CI 보고서에 저장.
- 공개PC #/market에서 새 제목·상위3곳·접힌전체순위·예산CTA 확인. 요약→실제거래→원래카드 초점 복원, 전체목록 펼치기/상대부진 분류,5년 실제하락 표시도 직접 검토. 320/390px은 브라우저 에뮬레이션이며 물리기기 검사가 아님.
- Notion 요구사항UX-03은 검증 완료. UX-02는 서울순위의 지연/실패/복구 위치만 정량 검증했으며 다른 비동기 경로·큰 글자/극단적 긴이름은 후속 범위. UX-01 전체Figma고해상도시안은Starter MCP 호출 한도로 보류. 이번 새 구현을 Figma와 동기화 완료라고 표시하지 않음.

## 2026-11-02 · 구매 후보의 판단 정보 우선
- Figma 페이지목록 읽기 성공 후 추가 파일 읽기에서Starter MCP 한도 거절. 시안 편집/동기화는 보류하고 NotionUX-01에 재개 조건 기록. 한도 회피/계정 변경은 하지 않음.
- 구매 후보의 구·동을 먼저 표시하고 단지/전용면적을 보조로 정리. 실거래 대표가격과 계산 예산의 차이를 직접 전달하고, 서울 대비 차이는 기본에 유지. 절대 성과·거래 수·대출 가정은 닫힌 근거로 통합. 의미 없는 표본 수 강조를 제거. 순위/자격/금융 엔진 및 개인 정보 처리 변경 없음.
- 완료 조건:독립 금액 대조, 근거의 기본 접힘, 선택·거래 상세 복귀·조건 수정 무효화, PC/320/390 가독성·넘침·Axe 검사와 공개 배포. 로컬4Node suites 통과; CI/실화면 확인 대기.
- 새 브라우저 검사는 합성 QA 자금으로만 실행하고 후보 거래는 공식 자료를 그대로 사용한다. 개인의 보유/구매 자금을 수집/저장하지 않음.

- 41396a1/Actions41429558253:126/129 통과. 실패는 제거한 표본수 문구를 찾던 기존3검사. 독립 후보계산을 유지하면서 실제 표시 카드수/빈 결과 복구를 확인하게 변경. 원래 계산·자격 기준/타임아웃은 완화하지 않음.
- 이미지 검토로 동네 하나에 같은 지역명을 크게 반복하는 문제를 발견: 단일동은 단지명, 여러동은 구·동 우선으로 문맥에 맞게 조정. 근거공개에＋/− 추가. 6627e519/Actions41430578523:129 브라우저/공식134,336기간 감사/Pages 통과.
- 320px 면적 선택 잘림·입력 제목 orphan 발견. fd02e0fe에서 좁은 화면의 기간/면적을 세로 배치하고 제목을 간결화. 최종 fd02e0fe/Actions41431563976:129/129 브라우저(3.7m), 기존 suites·134,336 공식비교 감사·Pages 성공. 320/390px 최종 이미지에서 제목·면적값 정상 표시 확인. 공개 #/budget 재조회로 짧은 제목·예산 차이·접힌 근거 확인.

## 2026-11-02 · 페이지/퍼블리싱 일관성 후속
- 저장된 Figma 초안 연결 기록, Notion 화면기획, 실제 해시 라우터 대조. 공개 home→market→budget에서 URL 변경과 이전 화면 숨김 확인. Figma 도구 한도는 재시도하지 않음.
- 구매 화면에서 개선한 단일동 단지명 우선/복수동 위치 우선과 표시금액 차액을 move·shortlist에도 적용. 기존 후보정리 검사에 원래 카드명/잔액 일치 조건 추가. 로컬 app 검사·JS 문법 통과. 코드17bf717f, Actions41436290940 검증 중.
- candidates가 현재 동네 전체 탐색이며 예산 결과가 budget/move에 함께 있는 실제 경로를 PRODUCT_FLOW.md에 명시. Figma PC/상세 픽셀 동기화 확인은 미완료로 보존.
- 첫검사17bf717f:126/129 통과. move3환경 실패는 기존 큰제목의 지역명 기대값으로, 지역은 보조설명에 유지하고 제목은 단지명으로 바뀐 계약에 맞춰 테스트 수정. 계산·선택·복귀·개인정보 검사는 통과. 후속5d250eb7/Actions41437024542 검증 중.
- 최종5d250eb7/Actions41437024542 job125249260592:129/129브라우저(2.6m)·기존단위검사·134,336공식비교감사·Pages 성공. 공식825,815거래/33,584단지·면적/관측일2026-07-31 유지.
- 공개 #/home→#/market→#/budget 전환, 합성QA자금에서 구매 후보→#/shortlist→#/detail→복귀 직접 확인. 단지명·8.60억 표시차액 유지와 거래버튼 초점복원 확인. 화면 캡처는 저장소 밖 검증용으로 보존. 실제 가족 자금/매입 사실 저장 없음. PC·320/390브라우저 에뮬레이션 검증이며 물리기기 검증 아님.

## 2026-11-02 · 첫 질문과 단지 시각자료
- 사용자 요청: 첫 화면 질문→단지 이미지→서울 대비 답 순서. 기존 자체SVG를 질문과 답 사이로 이동, 모바일140/160px 높이와 하단CTA 여백 유지. PC/320/390의 실제 위치순서 검사·화면이미지 추가.
- Figma 한도 회복 후 PC 디자인: 모바일 구조를 단순 확대하지 않고 넓은 화면의 정보위계·폭·여백·주CTA·다음단계 전환 및 상세복귀 시안 제작. 현재 모바일초안/기존PC코드와 구분. 한도 회복 시 파일을 읽고 기존 시안을 보존하며 진행. 주1회 한도회복 확인 및 PC 디자인 재개 자동화 설정 완료(2026-11-02). 완료 후 중지한다.
- 네이버 단지 첫사진은 재게시 허용조건 미확보. 공식 접근정책 https://policy.naver.com/policy/disclaimer.html 확인(2026-11-02), 허용API/사전승낙/허용탐색 예외 밖 자동수집 제한. 사진 권한 확인 없이 다운로드·핫링크하지 않음. 재개:직접 촬영/권리자 사용허락/재사용 허용된 공식 사진 확보. 자체SVG는 실제단지 사진이 아님.
- 검증 완료8b986f29/Actions41438637484:129/129브라우저(3.7m),134,336공식비교감사·Pages 성공. PC/320/390의 질문→이미지→답 실제배치 검사 통과. 최종320/390이미지 시각검토와 공개home 재조회 확인. 공식825,815거래/33,584단지·면적/관측일2026-07-31 및 제외정책 유지.

## 동아2차 네이버 단지사진 직접 확인 · 2026-11-02
- 공개 UI 검색→신도림동아2차(네이버단지3209)→단지정보→첫 전경→갤러리까지 정상 열림. 사진이 없거나 파싱이 실패한 상황이 아님.
- 확인 URL https://land.naver.com/info/complexGallery.naver?rletNo=3209&newComplex=Y&imageId=63334@20170531141510907375 . 갤러리에서 단지전경·35개 항목 확인. 개별 촬영자/외부 재사용 허용표시는 확인하지 못함.
- 단지정보/사진 화면 하단은 콘텐츠제공업체 자료이며 게시정보의 무단 복제·배포·전송(반복적이거나 특정 목적을 위한 체계적인 것 포함)을 이용할 수 없다고 명시. 일반접근정책 추정과 구분되는 해당화면 직접관찰임. robots.txt는 검색도구에서 접근불가였으며 허용/차단을 확정하지 않음. 로그인/보안차단/우회 없음.
- 따라서 외부사진을 다운로드/핫링크하거나 배포하지 않고 기존 자체일러스트 유지. 재개조건:해당사진 재사용허락 또는 재사용 허용된 단지사진 확보. 이번은 조사·기록 변경만으로 앱배포/이미지연결 완료로 표시하지 않음.

## 단지 사진 연결 · 2026-11-02
- 사용자 재사용 가능 확인 및 적용 지시에 따라 신도림동아2차 첫전경 사진을 로컬 asset으로 연결. 이전 보류 기록은 당시 상태이며 이번 확인을 법률 검토/네이버의 직접 허락 검증으로 표현하지 않는다.
- 원본 확인: https://land.naver.com/info/complexGallery.naver?rletNo=3209&newComplex=Y&imageId=63334@20170531141510907375 . 표시중인 JPEG1024×682(170,319bytes)를 정상 다운로드, site/assets/apartments/donga-2.jpg에 저장. 사진출처 링크 제공. 외부사이트 실행시 수집/핫링크·차단우회 없음.
- 첫질문과 상대성과 사이의 고정영역에 사진표시. 미로딩/404는 기존 자체SVG 유지, 다른 기준단지 선택 시 동아2차사진 제거. 사진/출처 공간을 먼저 확보해 로딩완료 때 답·CTA가 밀리지 않도록 함. 원천거래·추천계산·개인정보 처리 변경 없음.
- 완료조건:정상사진·지연·404·기준단지변경의 표시/복구,PC/320/390실화면·위치안정 및 전체검사·공개배포 검증. 검증결과는 후속기록을 따른다.

- 배포검증 완료:fbfd78e1 / Actions41443075032(job125269464895):135/135브라우저(3.7m),134,336공식비교감사,Pages 성공. 공식825,815거래/33,584단지·면적/관측일2026-07-31 및 제외정책 유지. PC/320/390의 정상사진·지연(답/CTA이동1px이내)·404복구·다른기준단지의 사진제거 검사 통과. 최종320/390 이미지 시각검토·공개home의 사진/출처/상대성과 확인. 물리모바일기기검증 아님.

## 2026-11-02 · 전 페이지 시각 검토
- 공개PC11페이지를 순회하고 기능과 별개로 질문/답/입력/다음행동, 정렬·간격·정보밀도를 검토. 페이지별 정의와 기본/상세/통합/다음행동은 VISUAL_REVIEW.md에 기록.
- visual.css에 공통폭·제목·입력·카드·접기행의 규칙을 분리하고 자산해시에 포함. 첫화면 내부최소높이 축소, 사진출처를 보조표기로, 기간을 답 바로 위로 이동. 구매/이사 탭축약, 입력우선배치, 후보별금액/행동정리, 상세의 중복패널 축소.
- 7df2f782/Actions41457397687:138검사 통과 후45캡처 검토. 줄바꿈/단위/배지없는카드 높이/예산요약공간 문제를 수정. 46ec8619/Actions41458807317도138검사 통과했지만 예산요약의 기존display:flex!important 충돌을 공개computed style에서 발견. 강제규칙을 제거하고 실제grid와 행중심2px 이내 검증을 추가.
- 최종945789a6/Actions41460134555 job125326761122:138/138브라우저(3.0m),134,336공식비교감사·Pages 성공. PC/320/390의15상태씩+440첫화면=46캡처 검토, 마지막 요약은3크기 원본이미지로 재확인. 공개 구매→정리→상세→복귀의 선택/초점과 첫화면 표시 확인. QA금액은 합성이며 실제개인자산 기록 아님.
- 공식825,815거래/33,584단지·면적/관측일2026-07-31,제외/순위/계산/개인정보 처리 유지. 브라우저 에뮬레이션이며 물리기기 검증은 별도. Figma 동기화완료/전체제품과제완료로 표시하지 않음.


## 사용자 시나리오 흐름 검증 · 2026-11-02
- JOURNEY_REVIEW.md에 세 사용자 시나리오와 직접 관찰/가설을 분리. 구매/정리→상세의 서울 비교 대상 유지, 구매/이사 선택 경로 분리 및 담기 직후 다음 행동 알림 구현. 신규3시나리오×3환경 검사 추가. CI/배포 대기.
- Figma TODO: 첫 화면의 과도한 빈 공간과 구도 재설계. 콘텐츠 추가로 해결하지 않고 사진/질문/조건/답/CTA 비율, 배경/카드/타이포와 화면높이를 검토. Notion UX-01에 기록. 한도 회복 후 PC 디자인 재개와 함께 수행. 디자인 승인/동기화 완료 아님.

- 사용자 모바일 캡처 지적 반영: 더 오른 곳 CTA의 도착 답이 설정 아래 밀리는 결함 수정. 약속과 같은 제목→짧은 비교조건→상위3곳 순, 분류/전체목록/설정은 답 뒤로. 시장 수치/근거는 아래 통합. 첫 후보280px이내/화면상반부, 후보가 설정보다 먼저 위치하는 실제 렌더 검사와 3환경캡처 추가. 03ccc0b1은144/147통과·미배포. 초점복귀3실패는 상세 전환 전 원본DOM 재생성 원인 수정 후 재검증. 타임아웃/기준 완화 없음.

- 후속eb45e5a6/Actions41465452898:150/150브라우저·공식비교감사·Pages 성공. 모바일390WebKit이미지의기간글자잘림을발견해57f3dfa3에서104px선택폭과실제너비검사추가. 최종확인은후속기록을따름. 공개구매→정리→상세에서서울27.9%p수치일치·원버튼초점복귀,분류변경후첫CTA가항상더오른곳을여는동작확인.

- 최종 확정:57f3dfa3 / Actions41466846136(job125349875167),150/150브라우저(4.1m)·134,336공식기간비교감사·Pages 성공. 최종 PC/320/390 원본이미지를 직접 재검토,390WebKit의1년 정상표시 확인. 공개 서울순위·분류변경/첫CTA재진입과 구매→정리→실거래→복귀의 수치/초점 확인. 공식825,815거래·33,584단지/면적·관측일2026-07-31/제외정책 유지. 실제 사용자 연구나 물리기기 QA,첫홈 Figma재설계 완료로 일반화하지 않음.


## 2026-11-04 시간제한 UI/UX 루프
- 서울22시마감계획과평가기준은WORK_LOOP.md. 거래상세실패시단지이름유지/로컬재시도/늦은실패경합가드 구현. 2시나리오×3환경 신규검사,전체CI/캡처/공개검증대기.
- Figma목록읽기후Starter호출한도재거절. 편집없음,홈/PC디자인TODO보존. 독립적인흐름개선계속.

- 1차cc40e796/Actions41817510069:156검사·134,336공식감사·Pages성공. 공식825,820거래/33,584단지·면적/2026-07-31관측. 2차는발견한단지의동네를예산으로이어가기/초기자료실패재시도구현,검증대기.

- 2차aafe3d61/Actions41818608687:162검사·공식감사·Pages성공. 3차는모바일선택후다음행동하단노출/알림으로인한카드밀림제거/자금변경후재계산우선. 캡처/검증대기.

- 9526c219는166/168통과로배포중단. 모바일구매의CTA선택자수정(검사완화없음)과초기manifest실패의원래페이지재시도추가. 다음171검사와캡처/공개검증대기.


## 2026-11-13 · 작업 재개
- be455caca의168/171통과·미배포 상태를 확인. 278d2e0d에서 불일치 bootstrap의 복구 검사를 사용자에게 보이는 bootError/bootRetry 경로로 교정. home 유지/버전 불일치/계산 차단/빈 그래프/복구 검사는 그대로 유지. 배포 검증 중.
- 이사 예산: 갚을 기존 대출을 기본 입력으로 노출하고 ‘순매도 자금’을 ‘팔고 남는 돈’, ‘추가 예산’을 ‘추가로 보탤 현금’으로 변경. 비용·신규 대출은 선택 설정. 기존 계산 엔진/자격/실제 거래 정책은 변경하지 않음. 3환경 신규 검사·캡처·공개 검증 예정.
- Figma: 페이지·레이어·라이브러리 읽기 후 Starter MCP 호출 한도 재도달. 시안 편집 없음. 홈 구도/PC 시안/코드 동기화 TODO 유지, 동일 차단 반복하지 않음.


## 2026-11-24 · 대출 입력 개선 공개 확인
- PR1 main38fe3f67 반영. Actions45389717163 첫실행은177검사·원천감사통과후 Pages산출물조회실패. 산출물존재독립확인후 정상도구1회재실행,attempt2/job138463535275:177passed(3.1m)·134332비교감사·Pages성공. 공식825816거래/33583단지면적/관측2026-07-31. 수집증감원인은행별대조없이단정하지않음.
- 별도검증자가 공개#/move에서 대출기본노출·비용접힘·합성10/2/1→8/9,대출3변경시이전결과무효화·재계산7/8을직접조작/AX로확인. 재계산후스크린샷은재그리기지연으로AX와차이가있어 결과이미지시각검수통과로일반화하지않음. 물리모바일검증아님.
- Figma49:352 모바일예산없음시안 추가. 독립검토가CTA하단매몰(y1056)을검출,수정1회후패널467→142px,CTA y382~438/전체390×819로재렌더독립통과. 실제프로토타입초점·320반응형·시안서비스동기화는미완료.
- 다음담당:디자인/개발이 미반영복구CTA초점동작과시안대조,검증자는공개모바일이미지재확인. 전체제품완료아님. PR사전검사/공식회귀는배포권한·운영캐시저장과분리해유지.


## 2026-11-25 · 0원 이사 예산 복구 공개 검증
- PR2 https://github.com/Gamez0/apartment-benchmark/pull/2 → main9e848ad1a4d4c2bfca6853c3c8d04fa16b8f5b2c. 정확히 0원인 유효 예산은 오류 대신 '남는 예산이 없어요'와 단일 '금액 수정하기'로 복구. 입력 보존/매도가 초점 복귀. 음수 오류·양수 후보·계산엔진 유지.
- Pages https://github.com/Gamez0/apartment-benchmark/actions/runs/45420788492 job138539395064 success, 180 passed(3.1m). 공식825816거래/33583단지면적/134332비교/관측2026-07-31. 합성 자금과 공식 거래 구분.
- 별도 검증자가 공개 https://gamez0.github.io/apartment-benchmark/#/move 에서 합성10/10/0→0원 안내/수정CTA를 PC 실제 이미지·AX로 확인. 수정→매도가 초점과 값 유지(AX), 대출9→예산1.00억 및 후보없음 조건조정 안내(실제 이미지·AX) 확인. 이번 공개 모바일 직접 조작은 미검증; CI PC/320Chromium/390WebKit 검사는 통과. 물리기기 검증 아님.
- Figma58:370/58:388의 왕복·BACK 연결과 두390px 렌더를 별도 검토. 동적 계산/플레이어 클릭/키보드 초점 검증 아님. 정적 예시 표시 누락은 후속 수정·검증 대상으로 확인.
- 다음 담당: 디자인은 합성 정적예시 표시와 입력/결과 시안 일치, 검증자는 공개 모바일 직접 여정과 남은 PC/상세 복귀 디자인을 확인. 전체 제품 완료로 표시하지 않음.

- Figma 후속 완료: 기존 안내에는 이미 '합성 QA · 실제 거래/자산 아님'이 있었음(표시 누락이라는 초기 검토는 정정). 58:371/58:389를 '합성 금액 · 정적 흐름 예시'로 명확화. 별도 작성자 수정 후 root가58:370(390×819)/58:388(390×717) 원본 렌더를 직접 재검토, 잘림·겹침 없이 표시됨. 실제 계산/플레이어 조작/초점 검증과 구분.


## 2026-11-25 · 기본값 여정 감사와 가정 구분 시안
- 최신 main83c4c218, 활성PR없음/Issue3 확인. 직전 Pages45420788492 success 유지; 이번은 서비스 코드 변경/신규 배포 없음.
- 별도 읽기 검토자가 home/market 기본 기준·기간·범위를 확인. move는 대표가격 자동입력과 나머지0 기본값이 이미 있음. 새 구매 buyOwn/buyLoan 빈값이 필수검사에서 진행을 막음. 개인자금3억 등 임의 삽입은 하지 않음.
- Issue3의 다음 구현 범위: 실제 개인 준비자금과 별개인 '기준가격으로 둘러보기' 탐색 경로를 설계. 대표가격·대출미반영을 명시하고 사용자 수정값 덮어쓰기/대출중복합산 금지. 전체 CTA-only 완료로 표시하지 않음.
- 실제 디자인 산출물 https://www.figma.com/design/GmAVpUJZWWOQ1nSk9FulVG?node-id=65-406 . 원본38:316 보존 복제. 실거래 참고값 자리와0원 미입력 가정을 기존 필드설명으로 구분; 합성QA 표시/단일CTA 유지. 작성자와 root 독립 렌더390×743 검토에서 잘림·겹침 없음. 실제 서비스 문구/320반응형/동적상태 동기화는 미완료; 반복 안내의 실제 사용자 인지부하 검증도 남음.
- 완료 조건/다음 담당: 디자인·개발이 탐색예산과 실제자금 분리 후 작은 PR, 검증자는 첫방문 무입력→공식후보/명확한 빈결과, 사용자수정/복귀 보존, 거래부족시 임의값없음, PC/320/390 실렌더/상세초점 확인. 후보자동선정이나 미래최적추천과 구분.

- 별도 공개PC 키보드 검증: Tab/Enter 계산→금액수정→매도가 초점, 합성10/10/0보존. 대출9변경시이전결과무효화, 재계산1.00억·후보0/조건조정 안내를AX·실제이미지로확인. CUA viewport/device API미지원으로 공개320/390직접검증은미검증 유지(기존CI에뮬레이션과 구분). 환경제약을CSS주입/실행우회로회피하지않음.


## 2026-11-25 · Issue3 탐색가격 경로 시안
- main93a54324/활성PR없음/Issue3/최신Pages45420788492 success 및 Notion 확인. 코드/원천/배포 변경없음.
- 개인 준비자금에 대표가격을 넣는 대신 별도 탐색가격 상태로 분리하는 설계를 독립 검토. current.price<=탐색가격과 기존 면적·지역·거래근거 조건만 적용하고 LTV/개인자금엔진에 넣지 않음. 구매가능/미래최적추천 표현금지.
- 실제 Figma 산출물 https://www.figma.com/design/GmAVpUJZWWOQ1nSk9FulVG?node-id=67-424 . 기존budget19:496 보존,390×524 새시안. 합성정적예시/가격상한/단일'이 가격 안에서 보기'/개인자금설정 보조링크. 작성자 렌더후 root 독립 원본렌더로 한글·잘림·겹침과 주CTA 위계 확인. 동적구현/프로토타입/PC·320반응형은 미검증.
- 다음 개발 완료조건: 공식 대표가격 기본값, 거래부족시 임의값 금지, 사용자수정 보존, 탐색값의own자동이전 금지, 공식후보 필터 독립대조, CTA→결과·상세복귀/PC320390 검증. 이번 시안은 합성예시이며 실제 서비스 동기화/Issue3완료 아님.


## 2026-11-25 · 가격 탐색 구현 PR4
- https://github.com/Gamez0/apartment-benchmark/pull/4 draft head691a22f4aac50c7bfd99baba5eb147fe44bb02a3. market→explore 별도 가격상한 탐색/공식대표가격 default/사용자수정보존/후보담기·정리·상세복귀. 개인own/loan·Engine불변, 합성QA는tests전용. 기존개인구매화면 유지.
- 작성자 로컬 탐색VM+engine/priorities/comparison4suites·JS문법 통과. 별도검증자 탐색VM/comparison·문법 및 필터/자금분리/복귀/기존검사변경 검토에서 차단결함 미발견. 부분복원 data.json없어 app통합검사는로컬미실행. 브라우저/공식전체회귀/새화면실제렌더/공개배포는미검증, draft유지.
- PR사전검사에 탐색VM/합성browser spec추가(배포권한없음). CI결과·캡처 검증 후에만 병합판단. 기존Pages45420788492 성공서비스는유지.
- Figma PC https://www.figma.com/design/GmAVpUJZWWOQ1nSk9FulVG?node-id=68-432 신규1440×840, 기존모바일보존. 좌입력/단일CTA·우다음결과예고. 합성정적예시명시, 작성자렌더후root독립렌더잘림·겹침없음확인. 코드픽셀동기화완료아님.
- 변경전 공개PC 별도검증: marketCTA→budget 빈자금으로입력안내/조회차단 AX·실이미지확인. 모바일직접미검증. 후속UX:explore조건(동네/면적/기간)을결과전에도명확히, 조건수정진입점 검토.
- 다음담당 검증자:PR4 CI/6합성browser 및 공식전체결과·PC320390캡처확인, 실패최대2회수정후재검증. 통과뒤병합/Pages/공개여정확인. Issue3/전체제품미완료.


## 2026-11-25 · PR4 합성자료 격리 수정1
- 초기 PR검사45455960032/job138665330780:9passed/3failed. 공식45455960019/job138665329769:180passed/6failed. 공식수집·빌드·원천감사통과. 실패는신규합성탐색검사이며제품실패로단정하지않음.
- 작성자·별도검증자 모두 원인확인: **/data.json이data.json?v=official2를놓쳐 실제초기자료와합성지역자료혼합. 기대10/빈값이실행환경별빈값/15.25로달라짐. 원천공개에합성자료추가한상황아님.
- 수정1 커밋6c681fc6526db6171a52a98baca43ad642d541a6(PR4 draft):테스트1파일만변경. pathname매칭/알려진합성JSON만응답/미지JSONabort/routehit·실제source·전체거래ID대조. 기대가격/거래부족/자금분리검사를완화하지않음. 문법·VM통과,브라우저는CI재검증중45465982980/45465982967.
- Figma68:432정상읽기확인,디자인변경없음. PC2열구도와코드실렌더일치미검증. 공개서비스는이전성공버전유지,새기능미배포.
- 다음담당검증자:수정후CI로그/캡처독립확인,실패하면남은1회수정뒤재검증. 브라우저/공식전체/실렌더통과전병합금지. 동일원인예방:새합성fixture는버전쿼리요청포착과실제수신source/ID검증필수.


## 2026-11-25 · PR4 독립 사전검증·병합
- 수정6c681fc의 합성45465982980/job138700882871:12passed8.7s, 공식45465982967/job138700882338:186passed4.2m. 원천825816거래/33583단지면적/134332비교. 별도검증자가로그·최신diff·fixture격리·기대값유지확인.
- artifact14953724024의 PC/320/390 SYNTHETIC-explore 이미지3장별도직접검토:상한9.5/후보9.00/개인구매력과구분/가로잘림없음. 물리기기/공개실데이터검증아님. 모바일숨김계산버튼자리약130px공백·PC카드버튼과대후속개선필요.
- Figma68:432정상읽기와branchCSS별도대조:시안PC좌입력/우예고2열은코드미반영,보조링크순서도차이. 기능릴리스차단아니나디자인동기화미완료.
- 별도검증자의좁은릴리스수용판단후draft해제→mergeable:true확인→expectedhead병합. main090c8adaee0c9503bce46b6b3736de8723e69b4a. 공개배포/실데이터explore조작은아직미검증.
- 다음담당:배포검증자가main Actions통과/공개home→market→explore→후보담기·상세복귀·개인입력분리확인. 디자인/개발은공백제거·PC2열대조후작은후속PR. Issue3전체완료아님.


## 2026-11-25 · 가격 탐색 공개 릴리스와 모바일 공백 후속
- 별도검증자 main배포45476568473/job138738246869 성공·186passed4.1m 확인. 원천825816거래/33583단지면적/134332비교 유지.
- 공개PC home→market→explore 기본공식대표15.25→조회→후보담기→shortlist→실거래상세→닫기/뒤로의가격·선택·초점보존을AX·실제이미지로검증. 탐색상한과대표가격차이표시, 개인budget own/loan빈값유지 확인. 개인자금입력없음. 공개모바일직접은CUA viewport미지원으로미검증(기존CI320/390과구분).
- https://gamez0.github.io/apartment-benchmark/#/explore 새가격탐색기능공개확인완료. 전체Issue3/전체제품완료아님.
- 실제후속산출물 https://github.com/Gamez0/apartment-benchmark/pull/5 draft8fa5bf8:모바일explore+dock일때숨긴계산버튼슬롯제거(display:none),선택해제복원. 기존budget/move·PC불변. 2파일수정/3환경새회귀추가. 별도코드검토차단점없음·문법/범위검사통과,브라우저CI/실렌더/배포대기.
- Figma68:432정상읽기유지,기존시안보존. PC2열미반영은계속후속. 다음담당검증자는PR5 CI/전후이미지·모바일슬롯감소/해제복원/CTA확인뒤병합판단,작성자는실패시최대2회수정.


## 2026-11-25 · 모바일 탐색 공백 PR5 병합
- 독립검증 head8fa5bf8:official45487132357/job138775401602 189passed3.6m,checks45487132322/job138775401260 15passed9.6s. PC320390 슬롯제거/복원회귀통과.
- 정상artifact14963439144의spacing3이미지직접독립검토:모바일불필요계산버튼공백제거,PC버튼유지,후보/하단CTA가로잘림없음. 320fullpage고정dock가카드위겹쳐보이는특성있음;선택직후체감/끝스크롤접근/물리모바일직접미검증. 스냅샷으로일반화하지않음.
- 검토수용후ready전환 mergeable:true와expectedhead확인병합, main36d54ce9666fc3e55377fa175cc69070d6da005d. 신규Pages진행중,공개반영확인전배포완료아님.
- Figma67:424정상읽기/기존시안보존. 다음가치작은과제는explore초기PC만68:432좌입력/우예고2열반영. index/visual.css/browser검사범위,계산·라우팅·원천불변. PC열배치/일관폭/단일CTA,320390세로유지/넘침/선택복귀검증필요.
- 다음담당:배포검증자가이번Pages로그+공개확인,디자인/개발이PC탐색한화면수정. 전체제품/Issue3완료아님.


## 2026-11-25 · 모바일공백 공개확인·PC2열 PR6
- 별도검증자 main배포45496983626/job138809963312 success,189passed3.2m확인. 공개PC15.25가격조회→후보담기/해제/재담기→정리→뒤로의가격/선택/조회결과/CTA초점보존 실제AX·이미지확인. PC계산버튼유지. 공개모바일직접은미검증,모바일공백증거는기존CI320390산출물.
- 실제새산출물 https://github.com/Gamez0/apartment-benchmark/pull/6 draft5ec2d4d63f8b7d4048da4c3ef20bdb727d3cf7e6. Figma68:432정상읽기후초기PC탐색2열반영. 901이상좌입력/우다음행동안내gap48,900이하한열/aside숨김,결과전체폭/개인예산보조링크CTA위. index/visual.css/browser3파일만.
- 작성자문법/ID중복/범위검사·별도검증자route/section호환/AX/PR5보존/회귀검사정적검토통과. app/router/engine변경없음. 실제렌더/브라우저CI/공개반영은미검증. 시안동기화완료로표시하지않음.
- 다음담당검증자:PR6 CI및1280/1440·320390초기/결과이미지를Figma와직접대조,단일CTA/여백/가독성/선택해제복원확인후병합판단. 실패최대2회수정. 개인자금/원천정책불변,Issue3전체완료아님.


## 2026-11-25 · PR6 레이아웃 검사 수정1
- 공식45506722128/job138843725583:190pass2fail,합성45506722032/job138843725279:16pass2fail. 신규레이아웃검사만실패. 작성자·별도검증자로그/코드대조원인일치.
- PC같은hash재진입은이전조회결과보존하므로두번째1440초기검사에버튼5개잔존. WebKit은smoothscroll중별도시점boundingBox로좌표비교. 제품결함으로단정하지않음.
- 수정1 73f305be63ae24750eea15877efc92792ce12cf7(PR6 draft):test1파일. 각viewport명시reload+초기result빈값확인,layout/result를동일evaluate동기측정. CTA1/gap32/폭±2/결과하단기준불변. 문법통과,새CI45514962718/45514962599진행중.
- 정상artifact14973955449의PC1280/mobile390초기이미지별도실제검토:2열/1열·단일CTA·가로잘림없음. 최종수정후CI/1440·320포함최종캡처재검증전병합보류. Figma68:432정상읽기/기존시안보존. 공개서비스변경없음.
- 반복결함예방:같은라우트의뷰포트루프는초기조건을명시검증하고스크롤중상대geometry는동일시점측정. 다음담당검증자는수정CI/최종캡처확인,실패시남은1회수정뒤재검증. 완료/배포주장금지.


## 2026-11-26 · RE-20261126-01 DAY1 계획·기준선
- 지속상태 CYCLE_STATE.json/계획v1.0, baselinef607930f4c50111c8820567d5765e5de5280b70a. 첫적용DAY1,제품변경/병합없음. 다음DAY2. 누락/저장실패시마지막확인상태복원.
- 별도검증자 PR6 head73f305be:합성45514962718/job138871909376 18passed12.4s,공식45514962599/job138871909350 192passed3.7m. artifact14976704881 PC1280/1440·320/390초기4이미지실제검토:2열/1열·단일CTA·가로잘림정상. 미결PR그대로인계.
- 공개PC별도실조작/캡처:home→market→explore15.25→후보담기→shortlist→5건실거래상세→초점복귀→가격수정경로선택보존→개인budget빈값→move기본값확인. budget/move계산·공개모바일직접미검증. 모바일은CI조작/캡처증거와분리.
- 새발견P1:market의'이 가격대로'는가격을제시하지않고explore에서기준단지가격/동네로전환해약속대상불명확. P2:결과카드가격이시장초과성과보다강조됨. P3:shortlist후실매물/대출확인연결약함. 이번cycle새기능으로확대하지않고다음DAY1우선후보. 발생원인은화면별로만최적화하며화면간scope/CTA약속검수가빠진것;공통전환체크에출발값·도착범위일치추가.
- DAY2범위:PR6최종head/승인gate/mergeability/expectedhead확인→통과시병합·배포. 새기능0,수정잔여1회. DAY3:공개전체여정/합성자금분리/오류·빈결과·수정보존·초점,1/3/5동일거래창BM oracle·%/%p·추정제외·부족자료정확성,최종PC모바일이미지/Pages/취소·직거래·토지임대부제외정책. 항목별pass/fail/unverified,거래건수변동자체는실패아님. 실패미결인계.
- 별도계획검수자가위조건으로실행가능판정. DAY2개발/릴리스1과제,DAY3별도검증자최종판단. 실제사용자연구/물리모바일검증완료로표시하지않음.
- 참고조사: https://tossads.toss.im/insights/cta 읽음,행동·얻게될답명확성채택/광고긴박감·보상카피미차용. https://rt.molit.go.kr/ 홈읽음,공식거래출처·유형분리참고/밀집메뉴미차용. hogangnono.com·myzipplan.com/realprice403,FRED단위변환문서접근불가→미검증/우회없음. 추가금융시각화조사는다음계획후보,본서비스계산은기존공식oracle기준.


## 2026-11-27 · RE-20261126-01 DAY2 완료/인계
- 계획v1.0대로PR6릴리스1과제수행,새제품기능추가없음. 독립검증자exacthead73f305be/CI18·192성공유지/규칙목록·AGENTS확인. branchprotection403은없음으로단정안함. ready후mergeable:true→expectedhead병합 main dd3a566091b92a9fb83ff7d5d13a2f2596ff60d3.
- Pages https://github.com/Gamez0/apartment-benchmark/actions/runs/45908259422 진행상태,공개확인/전체최종품질은DAY3. Figma68:432정상읽기/기존시안보존. 실제변경은기존PC2열PR,개인자금·엔진·거래정책불변.
- 사용자3지적누락없이backlog:저속네트워크,전체쉬운문구,조립화면중복내비. 범위큰구현다음DAY1로보류. 기존테스트는단일catalog gate→503/retry와시장CTA위치≤4px등부분검증,전체Fast3G/Slow3G/offline미측정. 다음DAY1대역폭/지연을명시해최초표시/조작/요청/이동/복구·입력보존실측후계획. 측정불가는미검증으로유지.
- 문구:high=양수상승+BM초과,low=보합포함상승+BM미만,decline=실제음수. '많이/조금'단순치환은시장하락경계왜곡가능;비교기준·기간과함께문맥별전후안검토.
- 코드근거detail flowBack/close는둘다FlowRouter.back()동일history한단계복귀. 목적지가다른척설명하지않고다음계획에서통합/원포커스·스크롤·depth0home복귀검증. 점안내중복/기간위치/여백도조립화면대조포함.
- 다음DAY3는저장계획대로최종공개여정·1/3/5BM oracle·공식제외정책·PC모바일최종캡처/회고. 오늘새3항목실네트워크측정/문구수정/내비통합은미수행,다음cycle우선후보. 상태CYCLE_STATE.json DAY2_COMPLETE→DAY3.


## 2026-11-28 · RE-20261126-01 DAY3 검증·회고
- 배포45908259422/job140210157767 success192passed3.2m. artifact15158702517의PC1280/1440·320390초기4이미지독립실검토:2열/1열·CTA1·잘림없음. Figma68:432구조일치,배경/카드/타이포픽셀일치미완료. DAY1기준선단일입력영역→DAY3PC입력/다음안내2열공개반영완료.
- 별도공개PC 실AX/이미지:home→market→explore15.25→선택→shortlist→5건detail→닫기원초점→explore가격/선택유지. 개인budget own/loan빈값분리/빈입력복구·합성10/0→10억후보없음안내. move합성10/2/1→순8/예산9,edit초점/값유지,대출11→0안내/12→음수오류/2→9복구. 실제개인자금아님.
- 독립Python(생산코드import없음) Pagesartifact15159266714의33584단지면적/825812거래,1·3·5총100752기간비교 재계산→catalog·CIreference전값일치. BM1=14.555259%,3=29.946724%,5=12.428443%. 동아2 84.908 1년15.25/12.00(6개월현재6/과거7건)27.083333%,서울+12.528074%p. 3/5과거2건은rate/excess null유지,추정값을성과로만들지않음.
- 원천XML제외행재대조미검증. collector취소/직거래/토지임대부필터코드+별도합성5경우실행통과. 원천감사134336비교;DAY1거래825816/단지33583/비교134332와건수변동원인은행대조없이추정하지않음.
- 미검증:공개모바일직접/물리기기,저속Fast3G·Slow3G/offline실측,새요청문구·중복내비개선. 모바일CI상호작용/캡처증거와구분. 전체제품완료아님.
- 회고:기능검사와시각/도착약속검수가분리되지않아PC시안불일치와scope전환예고부족이누적. 같은hash상태보존·비동기스크롤좌표를새검사가놓침. 공통회귀는초기조건명시/동일프레임geometry/CTA출발값·도착범위대조를유지. 통과검사수만으로UX품질완료판정금지.
- 다음DAY1우선순위:저속네트워크조건/시간/복구실측→문구의절대/상대의미·market탐색scope약속→detail동일back통합. 3사용자지적모두미결유지,점안내/기간위치/카드위계포함. 상태DAY3_COMPLETE,nextDAY1/다음cycle RE-20261129-02,기존기준선/증거보존. 새자동화없음.


## 2026-11-29 · RE-20261129-02 DAY1
- baseline0c277b1a397dc61ce3a639168b84192f9cf768dd,계획v1.0 독립검수통과,제품변경없음,nextDAY2. 열린PR없음,기존공식배포성공유지,Figma68:432정상읽기.
- 공개PC실조작/캡처:market가격없는'이 가격대로'→explore기준동아2 15.25/신도림1년전환예고부족. detail상단뒤로/내부돌아가기동일explore결과·가격·원버튼초점복귀. 처음으로별도존재/점안내상하중복실제확인. detail서울대비→기준집대비전환은명시는있으나재해석부담후보.
- 저속코드조사:checkedJSON/bootstrap직접fetch모두timeout없음. 기존단일cataloggate/503retry/CTA4px검사는실대역폭검증아님. 정상PC는정성조작만,PC/mobile정상·Fast3G·Slow3G·offline시간/대역폭측정전부미검증. 지원API에device/network설정없음,EPERM재시도/주입우회없음. 프로필계획Fast1.6/.75Mbps150ms,Slow.4/.4Mbps400ms;실측값아님.
- DAY2검증계획3작은과제: N1 bootstrap본문포함공통요청20초잠정상한/자동retry0/기존수동복구/finally·stale·map정리·입력보존(현재load가수정매도가초기화가능성회귀). W1 marketCTA기준실거래대표가격/도착지역·기간·면적예고. B1 detail동일복귀통합,history/출발5route초점스크롤/depth0/AX탭유지. 계산·분류·원천정책불변.
- 독립검수조건:20초는측정SLO아님,Slow3G정상수신을끊는지미확인하므로지연회귀/실측대기표시. timeout과본문stall수동복구·늦은응답·자금수정보존검사필수. 전체많이/조금치환은분류의보합/하락의미왜곡방지위해이번범위제외.
- DAY3는동일조건전후/PC모바일최종캡처·전체여정·oracle/제외정책·Pages독립검증,도구제약미측정은통과금지. 3지적전부상태유지. 구조원인:화면단위검사만으로조립화면공통nav중복/전환scope약속/본문무응답누락;공통품질gate에반영.
- 참고 https://tossads.toss.im/insights/cta 행동+답명확성채택/광고긴박감미차용, https://www.w3.org/WAI/WCAG22/Understanding/consistent-navigation.html 일관내비참고조회(도구응답의전문검토미완료). 기존부동산/FRED접근제한기록유지,미확인레퍼런스화면차용안함.


## 2026-11-30 · RE-20261129-02 DAY2
- N1실제초안 https://github.com/Gamez0/apartment-benchmark/pull/7 head8ae2ec07479a1a300a5b73957721e86581db4fc9. 초기/JSON본문포함각요청20초잠정상한·자동retry0·기존수동복구·timer/map정리·늦은응답/manifest세대가드·수정매도가/탐색가격보존. 전체25구/전체여정20초보장아님.
- 제품+VM6파일,PR검사workflow에request.test추가 총7파일. 작성자신규VM+기존6suites,독립검토자신규VM+기존5suites·문법·최종diff검토통과. 기존VM4변경은Abort/timer shim,기대값완화없음. browser무응답/본문지연/수동복구·초점선택실화면미검증,실Fast/Slow/offline미측정,CI대기draft유지/미배포.
- W1 Figma81:458모바일/81:488PC 실제생성,원본보존·합성정적표시·대표가격예시12억+도착범위·CTA명확화. B1 81:572는상세전체아닌navspecimen(공통back1/home). 별도3이미지렌더잘림없음독립확인. W1큰보조전체목록버튼경쟁한계남음,최종단일CTA완료아님.
- W1/B1코드미구현DAY3인계. N1경합/입력유지안전검증우선으로범위집중,계산/원천정책변경없음. DAY3는PR7 CI/브라우저경계회귀를먼저완성하고독립최종판정. W1/B1작은승인계획은남은작업으로가능범위진행,미반영은완료금지.
- Figma https://www.figma.com/design/GmAVpUJZWWOQ1nSk9FulVG?node-id=81-458 및81-488/81-572. cycle DAY2_COMPLETE→DAY3,오늘실제새공개배포없음.


## 2026-12-03 · RE-20261129-02 DAY3 재개·미완료
- 날짜단계전환하지않고DAY2_COMPLETE에서재개. PR7head8ae2ec의합성46321153528/job141529412306 18passed10.3s/requestVM통과. 공식46321153532/job141529334494는수집step18 API response code unknown,원천감사/전체browser skipped. 독립로그확인,원인을인증/쿼터/일시중하나로추정하지않음. collector/캐시/제외기준완화없음.
- 실제새산출물 PR7commitc3d50f49cd7a637451cff69d17b32a96eeb5f6a5: localhost127.0.0.1동적포트stream을이용한header미수신/본문'{'미완료2case×PC320390=6검사,20,001ms fakeclock/자동retry0/명시retry/입력·route/source/ID보존검사. finally연결·서버종료. PRchecks대상추가. 제품코드추가변경없음.
- 작성자·독립검토자문법/정적검토통과,실browser/최종캡처CI대기. abort무시late응답방어는기존VM근거이지새browsercase로보장하지않음. catalog/detail지연·모든선택초점·실Fast/Slow/offline미검증.
- Figma81:458정상읽기,원본유지. W1/B1코드미반영. 아직병합/공개배포없고cycle완료아님. 상태DAY3_IN_PROGRESS,nextDAY3로저장.
- 다음담당검증자:새CI/6경계이미지독립확인→수집정상·전체감사·회귀대조후병합판단. 실패최대2회수정,외부수집같은오류반복시진단분리/공개오류코드안전기록계획,비밀키로그금지. 남은W1/B1별도승인범위작업·최종전체회고전다음cycle전환금지.


## 2026-12-04 · DAY3 N1 병합·W1 초안
- PR7headc3d50f49독립검증:official46991717736/job143860189128 198passed4.7m,checks46991717723/job143860189115 24passed12.3s/requestVM. artifact15664698092 header/body×PC320390 timeout/recovered12PNG직접확인,안내/수동retry/수정9.5·13.75유지/잘림없음. perrequest20초합성시계,실대역폭성능/전체요청경로/실기검증아님.
- 최신gate/ready mergeabletrue/expectedhead로PR7병합 mainaff3b13f501413136b88dba65304be76b8aab227. 배포47224060745/job144673553069 success198passed3.0m/PagesReported success별도로그확인. 공개재시도실조작은미검증. 관측2026-07-31 거래825898/단지33591/비교134364로이전보다+86/+7/+28,행별대조없이원인추정안함.
- 실제새W1 https://github.com/Gamez0/apartment-benchmark/pull/8 draft2488df32e22909dd3fa7f14336b23a9af9da4698,N1merge기준4파일. market기준실거래대표가격/도착scope동적예고,explore같은조건,수정가격·빈값보존/CTA분기. 합성예시값공개없음. VM/문법통과,독립diff/브라우저/CI/실렌더대기,미배포.
- Figma81:572정상읽기와기존W1 81:458/488설계근거,시안보존. B1미구현/실Fast3GSlow3Goffline미측정. 같은collectorunknown원인은이번수집정상화로해소됐다고단정하지않고재발조건별기록.
- 다음담당:PR8독립검증·CI·PC모바일상태/가격scope예고/수정값회귀확인→승인gate후병합. N1공개조작·B1상세복귀통합·최종회고미완료이므로cycle DAY3_IN_PROGRESS유지. 자동화종료/다음cycle전환없음.


## 2026-12-05 · DAY3 PR8 수정1·공개N1 정상확인
- PR8head2488df32:checks47225479060/job144678528499 24passed,official47225479104/job144678528851 197pass1fail(WebKit390 disclosure). 독립로그확인,trace15783828646 CTA누를때market20/25→렌더뒤에도market유지. 신규W1 textContent동문구재대입의텍스트노드교체가원인후보,단정않음.
- 실제수정1 51efb46deb26e0f25525aedef9b914beae9b1da6 PR8 3파일:동문구DOM쓰기no-op가드+VM0쓰기계약,신규browser1시나리오×3환경 동적실가격/출발도착기간면적동일/edited9.5·빈값보존/부족자료임의값없음/개인자금분리/pointerdown렌더중노드동일·일반click도착검사. 시간확대/force/기대완화없음. 작성자·독립검토자diff/VM/문법통과,CI대기/미병합·미배포.
- 신규스크린샷은마지막sparse상태뿐이므로일반market긴CTA/예고추가의위치안정·가독성전체검증대체못함. 다음검증자는최종CI/정상market·edited·sparsePC320390이미지와Figma81:458대조.
- 별도공개PC N1정상여정home→market→explore15.25→개인budget빈값→합성10/0→10억빈후보→뒤로explore값/원링크초점→budget입력/결과유지 실제이미지·AX확인. 공개CTA는구문구로W1미반영구분. 20초실발화/실대역폭/모바일직접은미검증.
- Figma81:458정상읽기/시안보존. B1미구현·실저속측정미결. DAY3_IN_PROGRESS유지,수정1회사용/동일실패잔여1회. 원인과증거없는완료판정/다음cycle이행금지.


## 2026-12-06 · DAY3 W1 검증·병합
- PR8정확head51efb46deb26e0f25525aedef9b914beae9b1da6:checks47443831494/job145428093797 27passed20.8s,official47443831368/job145428093522 201passed3.8m. 새가격/scope/edited/sparse/pointerdownrender계약3환경통과,선행WebKit실패재발없음.
- 별도검증자artifact15899312119 일반marketPC3203903이미지직접확인:실대표15.25+구동/1년/75~95가CTA직전,의미일치/가로잘림없음. 320CTA단어중간줄바꿈('찾아보'/'기')후속가독성미결. 최종디자인품질완료아님.
- ready최신mergeabletrue/expectedhead확인PR8병합 main132d34146e8fc35d03bca9529eb62389a3c42003. 배포 https://github.com/Gamez0/apartment-benchmark/actions/runs/47580372266 진행중,공개반영/직접조작미검증. Figma81:458정상읽기/시안보존.
- B1독립실행계획축소:제품은indexclose hidden+scoped hiddenCSS보호,onclick/DOMid/history보존으로app수정안함. 기존browser14파일20closeclick을공통flowBack으로이동해기대초점/선택/스크롤검사유지,move원버튼초점보강. 새5source+depth0home/AX·tab중복없음matrix. 이번B1제품작성없음,다음실행우선.
- 상태DAY3_IN_PROGRESS유지. 미결B1/공개W1/320가독성/실저속측정은완료처리않음. 수집·계산·개인정보원칙변경없음. 같은조건최종회고전다음cycle전환없음.
