"""
올림픽파크포레온 아파트 매매 실거래가를 국토교통부 공공데이터 API로 받아
홈페이지의 realprice-data.js 파일을 새로 만듭니다.

- 인증키는 환경변수 MOLIT_API_KEY 에서 읽어요. (GitHub에서는 비밀 보관함 Secrets에 넣어 둬요.)
- 최근 12개월(이번 달 포함) 자료를 받아요.
- 추가 설치 없이 파이썬 기본 기능만 써요.

실행: MOLIT_API_KEY=인증키 python scripts/update_realprice.py
"""
import os
import sys
import time
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime, timedelta, timezone
from pathlib import Path

API_URL = "https://apis.data.go.kr/1613000/RTMSDataSvcAptTradeDev/getRTMSDataSvcAptTradeDev"
LAWD_CD = "11740"            # 서울 강동구
APT_NAME = "올림픽파크포레온"
DONG = "둔촌동"
MONTHS = 12
OUT = Path(__file__).resolve().parent.parent / "realprice-data.js"

KST = timezone(timedelta(hours=9))


def month_list(today, count):
    """이번 달부터 거꾸로 count개월을 'YYYYMM' 목록으로 (오래된 달이 먼저)."""
    y, m = today.year, today.month
    out = []
    for _ in range(count):
        out.append(f"{y}{m:02d}")
        y, m = (y - 1, 12) if m == 1 else (y, m - 1)
    return out[::-1]


def fetch_month(key, ymd):
    """한 달치 강동구 아파트 매매 자료(XML)를 받아 item 목록으로 돌려줘요."""
    items, page = [], 1
    # 공공데이터포털은 '인코딩된 키'와 '디코딩된 키'를 함께 줘요. 어느 쪽을 넣어도 되게 처리해요.
    key_param = key if "%" in key else urllib.parse.quote(key, safe="")
    while True:
        query = urllib.parse.urlencode({
            "LAWD_CD": LAWD_CD, "DEAL_YMD": ymd, "pageNo": page, "numOfRows": 1000,
        })
        url = f"{API_URL}?serviceKey={key_param}&{query}"
        for attempt in range(3):
            try:
                with urllib.request.urlopen(url, timeout=30) as res:
                    body = res.read()
                break
            except Exception as e:  # 일시적인 네트워크 오류면 다시 시도
                if attempt == 2:
                    raise RuntimeError(f"{ymd} 자료를 받지 못했어요: {e}") from e
                time.sleep(3)

        root = ET.fromstring(body)
        code = (root.findtext(".//resultCode") or "").strip()
        if code not in ("00", "000"):
            msg = (root.findtext(".//resultMsg") or root.findtext(".//returnAuthMsg") or "").strip()
            raise RuntimeError(f"{ymd} 자료 요청이 거절됐어요 (코드 {code or '없음'}: {msg or body[:200]!r})")

        page_items = root.findall(".//item")
        items.extend(page_items)
        total = int(root.findtext(".//totalCount") or 0)
        if page * 1000 >= total or not page_items:
            return items
        page += 1


def text(item, tag):
    return (item.findtext(tag) or "").strip()


def to_row(item):
    """API 한 건을 홈페이지 형식 '계약일,면적,금액,층,해제,직거래'로 바꿔요."""
    y, m, d = int(text(item, "dealYear")), int(text(item, "dealMonth")), int(text(item, "dealDay"))
    area = float(text(item, "excluUseAr"))
    price = int(text(item, "dealAmount").replace(",", ""))
    floor = int(text(item, "floor") or 0)
    cancelled = 1 if text(item, "cdealType") else 0        # 해제된 거래는 'O'가 들어와요
    direct = 1 if text(item, "dealingGbn") == "직거래" else 0
    return f"{y:04d}-{m:02d}-{d:02d},{area:g},{price},{floor},{cancelled},{direct}"


def main():
    key = os.environ.get("MOLIT_API_KEY", "").strip()
    if not key:
        sys.exit("MOLIT_API_KEY 인증키가 없어요. GitHub 저장소의 Secrets에 넣어 주세요.")

    today = datetime.now(KST)
    months = month_list(today, MONTHS)
    rows = []
    for ymd in months:
        for item in fetch_month(key, ymd):
            if text(item, "aptNm").replace(" ", "") == APT_NAME and DONG in text(item, "umdNm"):
                rows.append(to_row(item))
        time.sleep(0.3)

    rows.sort(reverse=True)  # 최근 계약일이 먼저

    # 자료가 하나도 안 왔다면 기존 파일을 지우지 않고 멈춰요 (일시 장애 대비)
    if not rows and OUT.exists():
        sys.exit("받은 거래가 0건이라 기존 자료를 그대로 둘게요.")

    new_raw = "const RAW = `\n" + ";".join(rows) + "\n`;\n"
    if OUT.exists() and new_raw in OUT.read_text(encoding="utf-8"):
        print(f"새 거래가 없어요 ({len(rows)}건 그대로). 파일을 바꾸지 않아요.")
        return

    content = (
        "// 이 파일은 자동으로 만들어져요 (scripts/update_realprice.py). 직접 고치지 마세요.\n"
        "// 출처: 국토교통부 아파트 매매 실거래가 자료\n"
        "// 한 건 = 계약일,전용면적(㎡),거래금액(만 원),층,해제 여부(1=해제),직거래 여부(1=직거래)\n"
        f'const PRICE_UPDATED = "{today.year}년 {today.month}월 {today.day}일";\n'
        f'const PRICE_FROM = "{months[0][:4]}-{months[0][4:]}";\n'
        f'const PRICE_TO = "{months[-1][:4]}-{months[-1][4:]}";\n'
        + new_raw
    )
    OUT.write_text(content, encoding="utf-8", newline="\n")
    print(f"{APT_NAME} 매매 {len(rows)}건 ({months[0]}~{months[-1]}) 저장 완료")


if __name__ == "__main__":
    main()
