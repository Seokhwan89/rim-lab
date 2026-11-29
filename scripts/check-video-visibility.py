#!/usr/bin/env python3
"""Check whether YouTube videos are public or unlisted before putting them on the site.

The lab keeps some videos UNLISTED on purpose; those must not appear on the homepage
(professor's instruction 2026-11-29). Unlisted videos must not go on the site at all,
and their ids must not be written into this public repository.
Only videos the professor explicitly cleared go in `unlistedAllowedIds` (content/videos.ts).

Usage:
    python3 scripts/check-video-visibility.py <videoId> [<videoId> ...]
    python3 scripts/check-video-visibility.py --all      # every id referenced in content/*.ts

Reads the public watch page only (no API key). YouTube rate-limits datacenter IPs, so ids
are fetched slowly and a result of "unknown" means "blocked — try again later", NOT "public".
"""
from __future__ import annotations

import glob
import os
import re
import sys
import time
import urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def content_ids() -> list[str]:
    ids: list[str] = []
    for path in sorted(glob.glob(os.path.join(ROOT, "content", "*.ts"))):
        text = open(path, encoding="utf-8").read()
        for m in re.finditer(r"(?:id|video)\s*:\s*'([A-Za-z0-9_-]{11})'", text):
            if m.group(1) not in ids:
                ids.append(m.group(1))
        for m in re.finditer(r"(?:youtu\.be/|watch\?v=|embed/)([A-Za-z0-9_-]{11})", text):
            if m.group(1) not in ids:
                ids.append(m.group(1))
    return ids


def visibility(video_id: str) -> tuple[str, str]:
    req = urllib.request.Request(
        f"https://www.youtube.com/watch?v={video_id}",
        headers={"User-Agent": "Mozilla/5.0", "Accept-Language": "en"},
    )
    try:
        html = urllib.request.urlopen(req, timeout=25).read().decode("utf-8", "ignore")
    except Exception as e:  # noqa: BLE001
        return "unknown", f"{type(e).__name__}"
    flag = re.search(r'"isUnlisted":(true|false)', html)
    owner = re.search(r'"ownerChannelName":"([^"]*)"', html)
    if not flag:
        return "unknown", "blocked or unavailable"
    return ("UNLISTED" if flag.group(1) == "true" else "public"), (owner.group(1) if owner else "")


def main() -> None:
    args = sys.argv[1:]
    if not args:
        sys.exit(__doc__)
    ids = content_ids() if args == ["--all"] else args
    bad = 0
    for n, vid in enumerate(ids):
        state, info = visibility(vid)
        print(f"{vid}  {state:8}  {info}")
        bad += state == "UNLISTED"
        if n + 1 < len(ids):
            time.sleep(20)
    if bad:
        sys.exit(f"\n{bad} unlisted video(s): do not post (and do not write the id into the repo).")


if __name__ == "__main__":
    main()
