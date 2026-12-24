/* 오늘의 뉴스 정리본. 새 날짜로 바꿀 때 이 파일만 고치면 됩니다.
   - date: 정리한 거래일 (종목별 종가·등락률은 data/stocks.js 에서 이 날짜로 자동으로 가져옴)
   - flow: 코스피 투자자별 순매수, 단위 억원 (+는 산 쪽, -는 판 쪽)
   - src: 반드시 직접 읽은 기사 링크만 넣기 */
window.NEWS_TODAY = {
  date: "2026-12-24",
  headline: "기관 1.5조 순매수에 코스피 5,246으로 소폭 상승",
  index: [
    { name: "코스피", value: 5246.43, change: 0.44 },
    { name: "코스닥", value: 737.23, change: -0.45 }
  ],
  flow: [
    { who: "기관", amount: 15442 },
    { who: "외국인", amount: -4067 },
    { who: "개인", amount: -11824 }
  ],
  summary: [
    "미·중 무역 휴전 연장과 미국 반도체주 반등 소식에 코스피가 장 초반 1% 넘게 올랐지만, 상승폭이 줄어 0.44% 오른 5,246.43에 마감했어요.",
    "기관이 1조 5천억원 넘게 사들였고, 외국인은 4천억원 남짓, 개인은 1조 1천억원 넘게 팔았어요.",
    "현대차와 LG전자처럼 로봇 기대를 받은 종목은 올랐고, LG에너지솔루션 같은 2차전지주는 내렸어요. 코스닥은 0.45% 내렸어요."
  ],
  src: [
    ["한국경제", "https://www.hankyung.com/article/2026122410406"],
    ["뉴스핌", "https://www.newspim.com/news/view/20261224000883"],
    ["서울경제", "https://m.sedaily.com/article/20130827"],
    ["초이스경제", "https://www.choicenews.co.kr/news/articleView.html?idxno=174329"]
  ],
  stocks: [
    { name: "LG전자", tag: "로봇 공개 기대", why: "마감 기사는 로봇과 AI 데이터센터 냉각 사업에 대한 기대감을 이유로 들었어요. 내년 1월 CES를 앞두고 두 발 로봇을 소개하는 행사 초대장을 공개했다는 보도도 있었어요.", src: ["초이스경제", "https://www.choicenews.co.kr/news/articleView.html?idxno=174329"] },
    { name: "삼양식품", tag: "뚜렷한 소식 없음", why: "마감 기사가 4.75% 내렸다고만 전했고, 내린 이유는 밝히지 않았어요.", src: ["초이스경제", "https://www.choicenews.co.kr/news/articleView.html?idxno=174329"] },
    { name: "현대차", tag: "로봇·자율주행 기대", why: "내년 1월 CES 2027을 앞두고 아틀라스 로봇과 무인 로보택시 영상을 공개해 로봇·자율주행 관련주에 매수세가 몰렸다는 해석이에요.", src: ["서울경제", "https://m.sedaily.com/article/20130827"] },
    { name: "LG에너지솔루션", tag: "뚜렷한 소식 없음", why: "2차전지주가 함께 약했다고만 전해졌고, 내린 이유는 기사에 나오지 않았어요.", src: ["초이스경제", "https://www.choicenews.co.kr/news/articleView.html?idxno=174329"] },
    { name: "아모레퍼시픽", tag: "뚜렷한 소식 없음", why: "오늘 이 종목을 다룬 기사를 찾지 못했어요.", src: null },
    { name: "크래프톤", tag: "뚜렷한 소식 없음", why: "오늘 이 종목을 다룬 기사를 찾지 못했어요.", src: null },
    { name: "셀트리온", tag: "뚜렷한 소식 없음", why: "제약·바이오주가 함께 내렸다고만 전해졌고, 이유는 따로 밝히지 않았어요.", src: ["초이스경제", "https://www.choicenews.co.kr/news/articleView.html?idxno=174329"] },
    { name: "삼성전자", tag: "미국 반도체 반등", why: "미국 반도체주가 반등하고 미·중 무역 휴전이 연장됐다는 소식이 힘이 됐다는 해석이에요. 간밤 미국 엔비디아가 크게 올랐다는 보도도 있었어요.", src: ["뉴스핌", "https://www.newspim.com/news/view/20261224000883"] },
    { name: "기아", tag: "뚜렷한 소식 없음", why: "1.46% 올랐다고만 전해졌고, 오른 이유는 기사에 나오지 않았어요.", src: ["초이스경제", "https://www.choicenews.co.kr/news/articleView.html?idxno=174329"] },
    { name: "NAVER", tag: "뚜렷한 소식 없음", why: "1.08% 올랐다고만 전해졌고, 오른 이유는 기사에 나오지 않았어요.", src: ["초이스경제", "https://www.choicenews.co.kr/news/articleView.html?idxno=174329"] },
    { name: "대한항공", tag: "뚜렷한 소식 없음", why: "오늘 이 종목을 다룬 기사를 찾지 못했어요.", src: null },
    { name: "한화에어로스페이스", tag: "뚜렷한 소식 없음", why: "오늘 이 종목을 다룬 기사를 찾지 못했어요.", src: null },
    { name: "카카오", tag: "뚜렷한 소식 없음", why: "오늘 이 종목을 다룬 기사를 찾지 못했어요.", src: null },
    { name: "KB금융", tag: "뚜렷한 소식 없음", why: "오늘 이 종목을 다룬 기사를 찾지 못했어요.", src: null },
    { name: "하이브", tag: "뚜렷한 소식 없음", why: "오늘 이 종목을 다룬 기사를 찾지 못했어요.", src: null },
    { name: "SK하이닉스", tag: "뚜렷한 소식 없음", why: "장 초반 1%대 올랐지만 상승분을 대부분 반납해 거의 제자리에서 마감했다고 전해졌어요.", src: ["뉴스핌", "https://www.newspim.com/news/view/20261224000883"] }
  ]
};
