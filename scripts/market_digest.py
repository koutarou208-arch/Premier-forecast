"""Prepare a compact, data-only view of already classified news for SK10."""
import json
import re
from collections import Counter
from datetime import datetime, timedelta, timezone
from pathlib import Path
from urllib.parse import urlsplit

DATA = Path(__file__).resolve().parents[1] / "data"
REVISION = re.compile(r"上方修正|下方修正|業績予想.{0,6}修正|利益予想.{0,6}修正")
TOPICS = set("funding_liquidity banking corporate_credit private_credit ai_data_center energy_shock europe_sovereign inflation_rates systemic_crisis geopolitical_hybrid".split())


def stamp(value):
    dt = datetime.fromisoformat(value.replace("Z", "+00:00"))
    if dt.tzinfo is None:
        raise ValueError("Timezone required")
    return dt.astimezone(timezone.utc)


def digest(rows, timestamp, failures):
    now = stamp(timestamp)
    events = {}
    for row in rows:
        try:
            published = stamp(row["published_at"])
            url = row["url"]
            link = urlsplit(url)
            if (link.scheme != "https" or not link.hostname or link.username or len(url) > 2048
                    or not now - timedelta(days=7) <= published <= now):
                continue
            title = " ".join(row["title"].split())
            publisher = " ".join(row["publisher"].split())
            if not title or not publisher:
                continue
            key = row.get("event_id") or row["doc_id"]
            topic = next((t for t in row.get("topics", []) if t in TOPICS), "other")
            revision = bool(REVISION.search(title))
            priority = (revision, row.get("language") == "ja", float(row.get("trust", 0)), published)
            item = {"title": title[:150], "publisher": publisher[:50], "url": url,
                    "time": published.isoformat(), "topic": topic, "revision": revision}
            if key not in events:
                events[key] = (priority, item, set())
            _, prev, sources = events[key]
            sources.add(publisher)
            if priority > events[key][0]:
                events[key] = (priority, item, sources)
        except (ValueError, TypeError, KeyError, AttributeError):
            continue

    all_items = sorted(({**item, "publishers": len(sources)} for _, item, sources in events.values()),
                       key=lambda x: x["time"], reverse=True)
    # Preserve source diversity. Send neither article bodies nor model vectors.
    counts = Counter(x["topic"] for x in all_items)
    chosen = {}
    for x in all_items:
        if x["revision"] and len(chosen) < 8:
            chosen[x["url"]] = x
    seen = Counter()
    for item in all_items:
        if len(chosen) >= 36:
            break
        if seen[item["topic"]] >= 6 or item["url"] in chosen:
            continue
        seen[item["topic"]] += 1
        chosen[item["url"]] = item
    return {"version": 1, "updatedAt": timestamp, "failures": len(failures),
            "counts": dict(counts), "total": len(all_items),
            "items": sorted(chosen.values(), key=lambda x: x["time"], reverse=True)}


def main():
    status = json.loads((DATA / "news_intelligence_status.json").read_text())
    with (DATA / "news_corpus.jsonl").open() as source:
        data = digest((json.loads(s) for s in source if s.strip()), status["updated_at"], status["failures"])
    if not data["items"] or not status.get("incoming_entries"):
        print("No recent news. Keep the previous dated digest.")
        return
    encoded = json.dumps(data, ensure_ascii=False, allow_nan=False, separators=(",", ":"))
    (DATA / "market-digest.json").write_text(encoded + "\n", encoding="utf-8")
    print("SK10 digest", data["updatedAt"], len(data["items"]), data["total"])


if __name__ == "__main__":
    main()
