import unittest
from market_digest import digest


class DigestTests(unittest.TestCase):
    def test_identity_dates_and_urls(self):
        now = "2026-12-21T01:00:00Z"
        one = dict(event_id="a", publisher="A", title="銀行", url="https://example.org/news",
                   published_at=now, topics=["banking"], summary="discard")
        rows = [one, dict(one, publisher="B", title="上方修正"), dict(one, event_id="bad", url="javascript:x"),
                dict(one, event_id="future", published_at="2026-12-21T01:00:01Z"),
                dict(one, event_id="old", published_at="2026-11-28T01:00:01Z"), {}]
        d = digest(rows, now, ["feed"])
        self.assertEqual(d["counts"], {"banking": 1})
        self.assertEqual(d["failures"], 1)
        self.assertEqual(d["items"][0]["publishers"], 2)
        self.assertTrue(d["items"][0]["revision"])
        self.assertNotIn("summary", d["items"][0])

    def test_empty(self):
        self.assertEqual(digest([], "2026-12-21T01:00:00Z", [])["total"], 0)


if __name__ == "__main__":
    unittest.main()
