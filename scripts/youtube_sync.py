#!/usr/bin/env python3
"""유튜브 채널 최신 영상을 src/data/videos.json 으로 동기화한다.

- youtube-config.json 기준:
    channelId -> 채널 ID (@핸들이 아닌 UC로 시작하는 ID)
    count     -> 가져올 영상 수 (RSS는 최신 15개까지만 제공)
- 설명: 영상 description 에서 태그 제거 후 앞부분 추출 (카드 요약 문구용)
- 변경 없으면 커밋하지 않도록 "no change" 를 출력한다.
"""
import datetime
import html
import json
import os
import re
import sys
import urllib.request
import xml.etree.ElementTree as ET

NS = {
    "a": "http://www.w3.org/2005/Atom",
    "yt": "http://www.youtube.com/xml/schemas/2015",
    "media": "http://search.yahoo.com/mrss/",
}
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def fetch(url):
    req = urllib.request.Request(url, headers={"User-Agent": "hanuiwon-site-youtube-sync/1.0"})
    with urllib.request.urlopen(req, timeout=30) as r:
        return r.read()


def clean(s, n=90):
    s = re.sub(r"<[^>]+>", " ", s or "")
    s = html.unescape(s)
    s = re.sub(r"\s+", " ", s).strip()
    return s[:n]


def shape(e):
    vid = e.findtext("yt:videoId", namespaces=NS)
    title = e.findtext("a:title", namespaces=NS)
    pub = (e.findtext("a:published", namespaces=NS) or "")[:10]
    link = e.find("a:link", NS).get("href")
    desc = clean(e.findtext("media:group/media:description", namespaces=NS))
    return {
        "id": vid,
        "title": title,
        "date": pub,
        "thumbnail": f"https://i.ytimg.com/vi/{vid}/hqdefault.jpg",
        "url": link,
        "description": desc,
    }


def main():
    cfg_path = os.path.join(ROOT, "youtube-config.json")
    with open(cfg_path, encoding="utf-8") as f:
        cfg = json.load(f)

    channel = cfg.get("channelId", "")
    if not channel or channel == "CHANGE_ME":
        print("[error] youtube-config.json 의 channelId 를 채워야 합니다.", file=sys.stderr)
        return 1

    count = int(cfg.get("count", 6))
    url = f"https://www.youtube.com/feeds/videos.xml?channel_id={channel}"
    root = ET.fromstring(fetch(url))
    out = [shape(e) for e in root.findall("a:entry", NS)[:count]]

    data = {
        "updatedAt": datetime.datetime.now(datetime.timezone.utc).isoformat(timespec="seconds"),
        "videos": out,
    }
    new = json.dumps(data, ensure_ascii=False, indent=2) + "\n"

    out_path = os.path.join(ROOT, "src", "data", "videos.json")
    old = None
    if os.path.exists(out_path):
        with open(out_path, encoding="utf-8") as f:
            old = f.read()
    if old == new:
        print("no change")
        return 0

    with open(out_path, "w", encoding="utf-8") as f:
        f.write(new)
    print(f"updated src/data/videos.json ({len(out)} videos)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
