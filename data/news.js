/* 오늘의 뉴스 정리본. 새 날짜로 바꿀 때 이 파일만 고치면 됩니다.
   - date: 정리한 거래일 (종목별 종가·등락률은 data/stocks.js 에서 이 날짜로 자동으로 가져옴)
   - flow: 코스피 투자자별 순매수, 단위 억원 (+는 산 쪽, -는 판 쪽)
   - src: 반드시 직접 읽은 기사 링크만 넣기 */
window.NEWS_TODAY = {
  date: "2026-12-28",
  headline: "미 반도체 규제 우려에 코스피 2% 내린 5,139 마감",
  index: [
    { name: "코스피", value: 5139.09, change: -2.05 },
    { name: "코스닥", value: 737.7, change: 0.06 }
  ],
  flow: [
    { who: "기관", amount: 17003 },
    { who: "외국인", amount: 5692 },
    { who: "개인", amount: -21699 }
  ],
  summary: [
    "미국이 중국에 대한 반도체 수출통제를 강화할 수 있다는 우려에 삼성전자와 SK하이닉스가 내리면서 코스피가 2.05% 내린 5,139.09에 마감했어요.",
    "개인이 2조 1천억원 넘게 팔았고, 기관은 1조 7천억원, 외국인은 5천억원 남짓 사들였어요.",
    "현대차는 최근 급등 뒤 차익실현 매물이 나오며 4.75% 내렸고, 반도체가 약한 사이 셀트리온 같은 바이오주는 올랐어요. 코스닥은 0.06% 올랐어요."
  ],
  src: [
    ["시사저널e", "https://www.sisajournal-e.com/news/articleView.html?idxno=426056"],
    ["스페셜타임스", "https://www.specialtimes.co.kr/news/articleView.html?idxno=503148"],
    ["뉴스핌", "https://www.newspim.com/news/view/20261228000911"],
    ["마이데일리", "https://www.mydaily.co.kr/page/view/2026122816041993719"]
  ],
  stocks: [
    { name: "현대차", tag: "차익실현·실적 우려", why: "최근 5거래일 동안 23% 넘게 오른 뒤 차익을 챙기려는 매도가 나왔다는 해석이에요. 4분기 영업이익이 시장 기대에 못 미칠 것이라는 증권사 전망도 소개됐어요.", src: ["시사저널e", "https://www.sisajournal-e.com/news/articleView.html?idxno=426056"] },
    { name: "셀트리온", tag: "바이오주 강세", why: "반도체가 약한 사이 제약·바이오주가 강했다고 전해졌어요. 내년 1월 JP모건 헬스케어 콘퍼런스에 대한 기대가 거론됐지만 따로 나온 공시는 없다고 해요.", src: ["시사저널e", "https://www.sisajournal-e.com/news/articleView.html?idxno=426056"] },
    { name: "LG전자", tag: "뚜렷한 소식 없음", why: "오늘 이 종목을 다룬 기사를 찾지 못했어요.", src: null },
    { name: "SK하이닉스", tag: "미 반도체 규제 우려", why: "미국이 중국에 대한 반도체 수출통제를 강화하는 법이 발효될 수 있다는 우려로 약세를 보였다는 해석이에요.", src: ["시사저널e", "https://www.sisajournal-e.com/news/articleView.html?idxno=426056"] },
    { name: "삼성전자", tag: "미 반도체 규제 우려", why: "SK하이닉스와 함께 미국의 대중국 반도체 수출통제 우려에 내렸다는 해석이에요. 12월 29일 배당락에 따른 수급 변화도 부담으로 거론됐어요.", src: ["시사저널e", "https://www.sisajournal-e.com/news/articleView.html?idxno=426056"] },
    { name: "NAVER", tag: "뚜렷한 소식 없음", why: "오늘 이 종목을 다룬 기사를 찾지 못했어요.", src: null },
    { name: "기아", tag: "현대차그룹주 약세", why: "현대차그룹주가 함께 약해진 영향이라는 설명이에요. 단기간에 오른 폭이 일부 되돌려지고 있다는 평가가 있었어요.", src: ["시사저널e", "https://www.sisajournal-e.com/news/articleView.html?idxno=426056"] },
    { name: "하이브", tag: "뚜렷한 소식 없음", why: "오늘 이 종목을 다룬 기사를 찾지 못했어요.", src: null },
    { name: "아모레퍼시픽", tag: "뚜렷한 소식 없음", why: "오늘 이 종목을 다룬 기사를 찾지 못했어요.", src: null },
    { name: "삼양식품", tag: "뚜렷한 소식 없음", why: "오늘 이 종목을 다룬 기사를 찾지 못했어요.", src: null },
    { name: "크래프톤", tag: "뚜렷한 소식 없음", why: "오늘 이 종목을 다룬 기사를 찾지 못했어요.", src: null },
    { name: "LG에너지솔루션", tag: "뚜렷한 소식 없음", why: "1.03% 올랐다고만 전해졌고, 오른 이유는 기사에 나오지 않았어요.", src: ["뉴스핌", "https://www.newspim.com/news/view/20261228000911"] },
    { name: "카카오", tag: "뚜렷한 소식 없음", why: "오늘 이 종목을 다룬 기사를 찾지 못했어요.", src: null },
    { name: "한화에어로스페이스", tag: "뚜렷한 소식 없음", why: "오늘 이 종목을 다룬 기사를 찾지 못했어요.", src: null },
    { name: "대한항공", tag: "뚜렷한 소식 없음", why: "오늘 이 종목을 다룬 기사를 찾지 못했어요.", src: null },
    { name: "KB금융", tag: "뚜렷한 소식 없음", why: "오늘 이 종목을 다룬 기사를 찾지 못했어요.", src: null }
  ]
};
