"""국내 주요 종목의 최근 6개월 일봉을 받아 data/stocks.json 으로 저장합니다.

사용법:  pip install yfinance  →  python fetch_stocks.py

같은 내용을 data/stocks.js 로도 저장합니다. index.html 을 더블클릭해서 열면
브라우저가 JSON 읽기(fetch)를 막기 때문에, 사이트는 이 .js 파일을 읽습니다.
"""
import json
from datetime import datetime, timedelta, timezone
from pathlib import Path

import yfinance as yf

STOCKS = {
    "005930.KS": "삼성전자",
    "000660.KS": "SK하이닉스",
    "035720.KS": "카카오",
    "005380.KS": "현대차",
    "035420.KS": "NAVER",
    "000270.KS": "기아",
    "373220.KS": "LG에너지솔루션",
    "066570.KS": "LG전자",
    "012450.KS": "한화에어로스페이스",
    "068270.KS": "셀트리온",
    "105560.KS": "KB금융",
    "003490.KS": "대한항공",
    "259960.KS": "크래프톤",
    "352820.KS": "하이브",
    "090430.KS": "아모레퍼시픽",
    "003230.KS": "삼양식품",
}
KST = timezone(timedelta(hours=9))
OUT = Path(__file__).resolve().parent / "data"


def fetch(ticker, now):
    # auto_adjust=False: 배당 수정 없는 실제 거래 가격
    df = yf.Ticker(ticker).history(period="6mo", interval="1d", auto_adjust=False)
    df = df.dropna(subset=["Open", "High", "Low", "Close"])
    df = df[df["Volume"] > 0]  # 휴장일에 채워진 가짜 행 제거
    rows = []
    for ts, r in df.iterrows():
        # 장이 끝나기 전(15:40 이전)의 오늘 데이터는 확정 종가가 아니므로 제외
        if ts.date() == now.date() and (now.hour, now.minute) < (15, 40):
            continue
        rows.append({
            "date": ts.strftime("%Y-%m-%d"),
            "open": round(r["Open"]),
            "high": round(r["High"]),
            "low": round(r["Low"]),
            "close": round(r["Close"]),
            "volume": int(r["Volume"]),
        })
    if not rows:
        raise RuntimeError(f"{ticker}: 받은 데이터가 없습니다")
    for prev, cur in zip([None] + rows[:-1], rows):
        cur["change"] = round((cur["close"] / prev["close"] - 1) * 100, 2) if prev else None
    return rows


def main():
    now = datetime.now(KST)
    stocks = []
    for ticker, name in STOCKS.items():
        rows = fetch(ticker, now)
        stocks.append({"code": ticker.split(".")[0], "ticker": ticker, "name": name, "prices": rows})
        print(f"\n{name} {rows[0]['date']} ~ {rows[-1]['date']} ({len(rows)}일)  등락이 컸던 날:")
        for d in sorted(rows[1:], key=lambda d: -abs(d["change"]))[:5]:
            print(f"  {d['date']}  {d['change']:+.2f}%  종가 {d['close']:,}")

    data = {
        "asOf": max(s["prices"][-1]["date"] for s in stocks),
        "fetchedAt": now.isoformat(timespec="seconds"),
        "source": "Yahoo Finance (yfinance)",
        "stocks": stocks,
    }
    # 모든 종목을 받은 뒤에만 저장하므로, 중간에 실패해도 기존 파일은 그대로 남습니다.
    OUT.mkdir(exist_ok=True)
    text = json.dumps(data, ensure_ascii=False, indent=1)
    (OUT / "stocks.json").write_text(text, encoding="utf-8")
    (OUT / "stocks.js").write_text(f"window.STOCK_DATA = {json.dumps(data, ensure_ascii=False, separators=(',', ':'))};\n", encoding="utf-8")
    print(f"\n저장 완료: {OUT / 'stocks.json'} ({data['asOf']} 기준)")


if __name__ == "__main__":
    main()
