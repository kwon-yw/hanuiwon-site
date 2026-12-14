#!/usr/bin/env python3
"""티스토리 특정/최신 글을 data/posts.json 으로 동기화한다.

- tistory-config.json 기준:
    posts.ids    -> 특정 글 ID 목록만 (빈 배열이면 무시)
    posts.latest -> ids 가 비면 최신 N 개
- 출력: src/data/posts.json (React SPA 빌드 타임 import 용)
- 섬네일: API thumbnail 필드 우선, 없으면 content 의 첫 <img>
- 변경 없으면 커밋하지 않도록 "no change" 를 출력한다.
"""
import datetime
import json
import os
import re
import sys
import urllib.parse
import urllib.request

API = "https://api.tistory.com/v2"
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def api_get(path, params=None):
    url = f"{API}{path}"
    if params:
        url += "?" + "&".join(f"{k}={urllib.parse.quote(str(v))}" for k, v in params.items())
    req = urllib.request.Request(url, headers={"User-Agent": "hanuiwon-site-tistory-sync/1.0"})
    with urllib.request.urlopen(req, timeout=30) as r:
        return json.load(r)


def first_img(html):
    if not html:
        return ""
    m = re.search(r'<img[^>]+src=["\']([^"\']+)', html, re.I)
    return m.group(1) if m else ""


def shape(p):
    return {
        "id": p.get("id"),
        "title": p.get("title"),
        "date": (p.get("date") or "")[:10],
        "thumbnail": p.get("thumbnail") or first_img(p.get("content")),
        "url": p.get("url") or "",
    }


def main():
    cfg_path = os.path.join(ROOT, "tistory-config.json")
    with open(cfg_path, encoding="utf-8") as f:
        cfg = json.load(f)

    blog = cfg.get("blogName", "")
    if not blog or blog == "CHANGE_ME":
        print("[error] tistory-config.json 의 blogName 을 채워야 합니다.", file=sys.stderr)
        return 1

    posts_cfg = cfg.get("posts") or {}
    out = []
    if posts_cfg.get("ids"):
        for pid in posts_cfg["ids"]:
            try:
                p = api_get(f"/posts/{pid}", {"blogName": blog})
                out.append(shape(p))
            except Exception as e:  # noqa: BLE001
                print(f"[warn] post {pid} 실패: {e}", file=sys.stderr)
    else:
        limit = int(posts_cfg.get("latest", 6))
        items = api_get("/posts", {"blogName": blog, "limit": limit})
        out = [shape(p) for p in items]

    data = {
        "updatedAt": datetime.datetime.now(datetime.timezone.utc).isoformat(timespec="seconds"),
        "posts": out,
    }
    new = json.dumps(data, ensure_ascii=False, indent=2) + "\n"

    out_path = os.path.join(ROOT, "src", "data", "posts.json")
    old = None
    if os.path.exists(out_path):
        with open(out_path, encoding="utf-8") as f:
            old = f.read()
    if old == new:
        print("no change")
        return 0

    with open(out_path, "w", encoding="utf-8") as f:
        f.write(new)
    print(f"updated src/data/posts.json ({len(out)} posts)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
