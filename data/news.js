/* 오늘의 뉴스 정리본. 새 날짜로 바꿀 때 이 파일만 고치면 됩니다.
   - date: 정리한 거래일 (종목별 종가·등락률은 data/stocks.js 에서 이 날짜로 자동으로 가져옴)
   - flow: 코스피 투자자별 순매수, 단위 억원 (+는 산 쪽, -는 판 쪽)
   - src: 반드시 직접 읽은 기사 링크만 넣기 */
window.NEWS_TODAY = {
  date: "2026-12-21",
  headline: "기관이 1조원 넘게 사들이며 코스피 5,290선 회복",
  index: [
    { name: "코스피", value: 5290.34, change: 2.72 },
    { name: "코스닥", value: 759.19, change: 1.64 }
  ],
  flow: [
    { who: "기관", amount: 12962 },
    { who: "외국인", amount: -4210 },
    { who: "개인", amount: -9076 }
  ],
  summary: [
    "외국인과 개인이 팔았지만 기관이 그 물량을 받아내며 지수가 올랐어요.",
    "자동차 등 반도체 밖의 업종이 앞장섰고, 반도체 대형주도 장 후반에 반등했어요.",
    "외국인은 12거래일 연속 순매도 중이에요. 미국의 AI 반도체 수출통제 법안도 불확실한 요인으로 꼽혔어요."
  ],
  src: [
    ["뉴스핌", "https://newspim.com/news/view/20261221000944"],
    ["강원도민일보", "https://www.kado.net/news/articleView.html?idxno=2092857"]
  ],
  stocks: [
    { name: "현대차", tag: "로봇 기대감", why: "휴머노이드 로봇 사업 확대와 사업구조 개편에 대한 기대, 1월 CES 2027을 앞둔 로봇·자율주행주 매수세가 이유로 꼽혔어요.", src: ["블록미디어", "https://www.blockmedia.co.kr/archives/1181833"] },
    { name: "한화에어로스페이스", tag: "국방비 확대 기대", why: "한미 정상회담에서 국방비를 늘리겠다는 뜻이 나오면서 방산주에 매수세가 몰렸다는 해석이에요(장중 기사). 회사가 따로 발표한 소식은 아니에요.", src: ["서울경제", "https://m.sedaily.com/article/20129219"] },
    { name: "기아", tag: "로봇 기대감", why: "1월 CES 2027에서 휴머노이드 로봇 아틀라스를 물류에 쓰는 전략을 공개한다고 밝힌 점이 매수세의 배경으로 꼽혔어요.", src: ["한국경제", "https://www.hankyung.com/article/202612213118i"] },
    { name: "LG전자", tag: "CES 신제품", why: "1월 CES 2027에서 990g 노트북 신제품을 공개한다는 소식이 전해졌어요. 아침 한때(장중) 10% 넘게 올랐다가 상승폭이 줄었어요.", src: ["뉴스웍스", "https://www.newsworks.co.kr/news/articleView.html?idxno=907455"] },
    { name: "삼성전자", tag: "수출 지표", why: "12월 1~20일 반도체 수출이 1년 전보다 237.3% 늘었다는 발표가 투자심리에 도움이 됐다는 해석이에요.", src: ["강원도민일보", "https://www.kado.net/news/articleView.html?idxno=2092857"] },
    { name: "NAVER", tag: "뚜렷한 소식 없음", why: "특별한 공시나 뉴스 없이 올랐다는 보도예요. 시장 전체가 오른 날이라 분위기의 영향도 생각해 볼 수 있어요.", src: ["재경일보", "https://news.jkn.co.kr/post/1183281"] },
    { name: "카카오", tag: "뚜렷한 소식 없음", why: "오후 2시 무렵(장중) 기사에서는 오른 이유를 따로 밝히지 않았어요. 이유가 분명하지 않은 상승은 더 조심하세요.", src: ["잡포스트", "https://www.job-post.co.kr/news/articleView.html?idxno=246761"] },
    { name: "아모레퍼시픽", tag: "뚜렷한 소식 없음", why: "마감 기사에서 내린 이유를 따로 밝히지 않았어요.", src: ["아시아뉴스통신", "https://www.anewsa.com/detail.php?number=3230689"] },
    { name: "삼양식품", tag: "뚜렷한 소식 없음", why: "장 초반 기사에서 내림세라고만 전했고, 이유는 밝히지 않았어요.", src: ["아시아뉴스통신", "https://www.anewsa.com/detail.php?number=3230454"] },
    { name: "크래프톤", tag: "뚜렷한 소식 없음", why: "마감 기사에서 내린 이유를 따로 밝히지 않았어요.", src: ["아시아뉴스통신", "https://www.anewsa.com/detail.php?number=3230649"] },
    { name: "KB금융", tag: "뚜렷한 소식 없음", why: "오른 이유로 확인된 소식은 없다는 보도예요. 최근 자사주 소각 관련 공시가 있었지만, 이날 상승과 이어지는지는 분명하지 않아요.", src: ["재경일보", "https://news.jkn.co.kr/post/1183197"] },
    { name: "셀트리온", tag: "뚜렷한 소식 없음", why: "마감 기사에서 내린 이유를 따로 밝히지 않았어요.", src: ["아시아뉴스통신", "https://www.anewsa.com/detail.php?number=3230690"] },
    { name: "SK하이닉스", tag: "수출 지표", why: "장중 1.88%까지 내렸다가 반도체 수출 호조 속에 올라서 끝났어요. 외국인은 712억원어치를 순매도했어요.", src: ["강원도민일보", "https://www.kado.net/news/articleView.html?idxno=2092857"] },
    { name: "대한항공", tag: "뚜렷한 소식 없음", why: "오후(장중) 기사에서는 거의 움직이지 않았다고 전했어요. 17일 아시아나항공과 통합한 회사로 새로 출범했어요.", src: ["잡포스트", "https://www.job-post.co.kr/news/articleView.html?idxno=246797"] },
    { name: "하이브", tag: "뚜렷한 소식 없음", why: "마감 기사에서 움직인 이유를 따로 밝히지 않았어요.", src: ["아시아뉴스통신", "https://www.anewsa.com/detail.php?number=3230653"] },
    { name: "LG에너지솔루션", tag: "뚜렷한 소식 없음", why: "주가를 직접 움직인 소식은 확인되지 않았다는 보도예요.", src: ["재경일보", "https://news.jkn.co.kr/post/1183189"] }
  ]
};
/* sync-test */
