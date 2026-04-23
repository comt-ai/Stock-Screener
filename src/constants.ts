/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface StockData {
  name: string;
  market: string;
  code: string;
  price: number;
  drop: number;
  marketCap: number;
  per: number;
  trend: '상승' | '하락';
  bbUp: number;
  bbDn: number;
}

export const ALL_STOCKS: StockData[] = [
  { name: "삼성전자", market: "유가", code: "005930", price: 220500, drop: -4.08, marketCap: 14106079.58, per: 33.39, trend: "상승", bbUp: 229006.76, bbDn: 166388.69 },
  { name: "SK하이닉스", market: "유가", code: "000660", price: 1203000, drop: -5.32, marketCap: 8573808.67, per: 19.92, trend: "상승", bbUp: 1268286.4, bbDn: 753808.84 },
  { name: "현대자동차", market: "유가", code: "005380", price: 531500, drop: -29.26, marketCap: 1238955.75, per: 14.66, trend: "상승", bbUp: 550435.31, bbDn: 441382.88 },
  { name: "LG에너지솔루션", market: "유가", code: "373220", price: 467000, drop: -12.85, marketCap: 1092780, per: 0, trend: "상승", bbUp: 463053.36, bbDn: 363660.92 },
  { name: "SK스퀘어", market: "유가", code: "402340", price: 724000, drop: -5.94, marketCap: 954058.51, per: 10.8, trend: "상승", bbUp: 757145.84, bbDn: 411997.01 },
  { name: "삼성바이오로직스", market: "유가", code: "207940", price: 1526000, drop: -30.21, marketCap: 706168.44, per: 41.17, trend: "상승", bbUp: 1630570.55, bbDn: 1516429.45 },
  { name: "두산에너빌리티", market: "유가", code: "034020", price: 120200, drop: -3.08, marketCap: 769954.44, per: 908.99, trend: "상승", bbUp: 115261.26, bbDn: 87884.19 },
  { name: "한화에어로스페이스", market: "유가", code: "012450", price: 1406000, drop: -17.71, marketCap: 724981.4, per: 49.32, trend: "상승", bbUp: 1586260.58, bbDn: 1264466.69 },
  { name: "기아", market: "유가", code: "000270", price: 158000, drop: -34.49, marketCap: 617242.95, per: 8.15, trend: "상승", bbUp: 162742.46, bbDn: 144784.82 },
  { name: "KB금융", market: "유가", code: "105560", price: 155600, drop: -10.86, marketCap: 579782.37, per: 10.2, trend: "상승", bbUp: 165738.82, bbDn: 140327.85 },
  { name: "삼성전기", market: "유가", code: "009150", price: 762500, drop: -4.39, marketCap: 579693.17, per: 81.61, trend: "상승", bbUp: 773957.14, bbDn: 298588.32 },
  { name: "HD현대중공업", market: "유가", code: "329180", price: 638000, drop: -2.19, marketCap: 669127.65, per: 47.23, trend: "상승", bbUp: 583827.32, bbDn: 406945.41 },
  { name: "삼성생명", market: "유가", code: "032830", price: 253000, drop: -3.75, marketCap: 506000, per: 19.73, trend: "상승", bbUp: 264747.35, bbDn: 204109.79 },
  { name: "삼성SDI", market: "유가", code: "006400", price: 627000, drop: -6.7, marketCap: 510099.55, per: 0, trend: "상승", bbUp: 609804.72, bbDn: 329513.46 },
  { name: "삼성물산", market: "유가", code: "028260", price: 315000, drop: -15.56, marketCap: 513779.18, per: 21.13, trend: "상승", bbUp: 321656.37, bbDn: 250298.18 },
  { name: "신한지주", market: "유가", code: "055550", price: 98300, drop: -9.05, marketCap: 466585.18, per: 10.02, trend: "상승", bbUp: 103047.85, bbDn: 87324.87 },
  { name: "셀트리온", market: "유가", code: "068270", price: 203500, drop: -23.34, marketCap: 452753.93, per: 43.78, trend: "상승", bbUp: 209813.34, bbDn: 192623.03 },
  { name: "미래에셋증권", market: "유가", code: "006800", price: 66600, drop: -15.22, marketCap: 402916.21, per: 25, trend: "상승", bbUp: 73296.26, bbDn: 59265.65 },
  { name: "현대모비스", market: "유가", code: "012330", price: 452000, drop: -17.48, marketCap: 410111.22, per: 11.06, trend: "상승", bbUp: 445224.82, bbDn: 367684.27 },
  { name: "한화오션", market: "유가", code: "042660", price: 132100, drop: -17.18, marketCap: 404772.1, per: 39.32, trend: "상승", bbUp: 134250.74, bbDn: 116168.31 },
  { name: "HD현대일렉트릭", market: "유가", code: "267260", price: 1119000, drop: -2.68, marketCap: 403367.38, per: 54.98, trend: "상승", bbUp: 1145908.26, bbDn: 808091.74 },
  { name: "고려아연", market: "유가", code: "010130", price: 1647000, drop: -32.85, marketCap: 343777.82, per: 38.69, trend: "상승", bbUp: 1748451.87, bbDn: 1393093.58 },
  { name: "하나금융지주", market: "유가", code: "086790", price: 119500, drop: -11.88, marketCap: 332599.33, per: 8.56, trend: "상승", bbUp: 127218.73, bbDn: 102917.64 },
  { name: "NAVER", market: "유가", code: "035420", price: 215000, drop: -37.21, marketCap: 337233.09, per: 16.63, trend: "하락", bbUp: 221991.79, bbDn: 191690.03 },
  { name: "POSCO홀딩스", market: "유가", code: "005490", price: 406500, drop: -5.17, marketCap: 322116.74, per: 46.68, trend: "상승", bbUp: 409694.38, bbDn: 312532.89 },
  { name: "한국전력공사", market: "유가", code: "015760", price: 46150, drop: -50.6, marketCap: 296587.41, per: 3.47, trend: "하락", bbUp: 48249.03, bbDn: 39396.43 },
  { name: "HD한국조선해양", market: "유가", code: "009540", price: 454000, drop: -8.92, marketCap: 321663.83, per: 14.79, trend: "상승", bbUp: 443236.43, bbDn: 332672.66 },
  { name: "LG화학", market: "유가", code: "051910", price: 392500, drop: -9.17, marketCap: 291370.02, per: 0, trend: "상승", bbUp: 390810.04, bbDn: 281553.6 },
  { name: "효성중공업", market: "유가", code: "298040", price: 3225000, drop: -4, marketCap: 300716.61, per: 57.76, trend: "상승", bbUp: 3249599.14, bbDn: 2404496.1 },
  { name: "SK", market: "유가", code: "034730", price: 389500, drop: -8.86, marketCap: 283949.82, per: 191.18, trend: "상승", bbUp: 394624.58, bbDn: 292284.51 },
  { name: "한미반도체", market: "유가", code: "042700", price: 288750, drop: -16.19, marketCap: 275452.26, per: 127.87, trend: "상승", bbUp: 309922.49, bbDn: 246304.78 },
  { name: "우리금융지주", market: "유가", code: "316140", price: 34400, drop: -20.64, marketCap: 252522.21, per: 8.51, trend: "상승", bbUp: 36548.23, bbDn: 30804.15 },
  { name: "삼성중공업", market: "유가", code: "010140", price: 33700, drop: -4.9, marketCap: 295680, per: 52.68, trend: "상승", bbUp: 31003.03, bbDn: 24330.3 },
  { name: "두산", market: "유가", code: "000150", price: 1444000, drop: -4.57, marketCap: 261479.25, per: 344.1, trend: "상승", bbUp: 1504280.71, bbDn: 955814.52 },
  { name: "한화시스템", market: "유가", code: "272210", price: 129350, drop: -42.25, marketCap: 244461.7, per: 104.18, trend: "상승", bbUp: 140372.53, bbDn: 119636.56 },
  { name: "현대로템", market: "유가", code: "064350", price: 234000, drop: -17.09, marketCap: 255392.98, per: 33.17, trend: "상승", bbUp: 236512.73, bbDn: 171753.94 },
  { name: "SK이노베이션", market: "유가", code: "096770", price: 130500, drop: -8.28, marketCap: 221536.41, per: 0, trend: "상승", bbUp: 134971.26, bbDn: 105565.1 },
  { name: "삼성화재해상보험", market: "유가", code: "000810", price: 457000, drop: -41.36, marketCap: 214976.78, per: 9.63, trend: "하락", bbUp: 499640.31, bbDn: 430550.17 },
  { name: "에코프로", market: "코스닥", code: "086520", price: 156800, drop: -21.17, marketCap: 212761.15, per: 0, trend: "상승", bbUp: 161648.39, bbDn: 135732.56 },
  { name: "SK텔레콤", market: "유가", code: "017670", price: 97700, drop: -5.02, marketCap: 209849.83, per: 53.59, trend: "상승", bbUp: 105794.35, bbDn: 69786.6 },
  { name: "카카오", market: "유가", code: "035720", price: 48025, drop: -49.09, marketCap: 212751.23, per: 42.32, trend: "하락", bbUp: 50934.73, bbDn: 44701.63 },
  { name: "LG전자", market: "유가", code: "066570", price: 128200, drop: -18.49, marketCap: 218252.81, per: 23.81, trend: "상승", bbUp: 131433.47, bbDn: 101499.86 },
];
