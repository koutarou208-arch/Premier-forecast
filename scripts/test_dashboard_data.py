"""Offline regression tests for the dashboard market-data jobs."""
import os
import tempfile
import unittest
from datetime import date, datetime, timezone
from pathlib import Path
from unittest.mock import patch

import backtest
import fred_data as fred
import update_data as market


class DashboardDataTests(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.root = Path(temp.name)
        env = patch.dict(os.environ, RUNNER_TEMP=temp.name, GITHUB_RUN_ID="456", GITHUB_RUN_ATTEMPT="1")
        env.start()
        self.addCleanup(env.stop)
        self.today = datetime.now(timezone.utc).date().isoformat()
        self.csv = (f"observation_date,DGS10\n2001-01-01,5\n2001-01-02,.\n"
                    f"2019-01-01,2.1\n{self.today},4.5\n").encode()

    def test_retry_and_same_run_cutoffs(self):
        with patch.object(fred, "download", side_effect=[TimeoutError(), self.csv]) as get:
            self.assertEqual(fred.fetch_series("DGS10")[0], ("2019-01-01", 2.1))
            history = fred.fetch_series("DGS10", "1990-01-01")
            self.assertEqual(history[0], ("2001-01-01", 5.0))
            self.assertEqual(len(history), 3)
            self.assertEqual(get.call_count, 2)
            self.assertTrue(get.call_args_list[0].args[0].endswith("?id=DGS10"))
        with patch.dict(os.environ, GITHUB_RUN_ATTEMPT="2"), patch.object(
                fred, "download", side_effect=TimeoutError()):
            with self.assertRaisesRegex(RuntimeError, "DGS10 download failed"):
                fred.fetch_series("DGS10")

    def test_alfred_after_unusable_responses(self):
        vintage = self.csv.replace(b"DGS10", b"DGS10_" + self.today.replace("-", "").encode())
        with patch.object(fred, "download", side_effect=[b"<html>", b"", vintage]) as get:
            self.assertEqual(fred.fetch_series("DGS10")[-1], (self.today, 4.5))
            self.assertIn("alfredgraph.csv", get.call_args.args[0])

    def test_alfred_time_zone_boundary(self):
        for vintage in ("20260228", "20260301"):
            raw = f"observation_date,DGS10_{vintage}\n2026-02-27,4.5".encode()
            self.assertEqual(fred.parse_csv(raw, "DGS10", date(2026, 3, 1)), [("2026-02-27", 4.5)])
        with self.assertRaises(ValueError):
            fred.parse_csv(b"DATE,DGS10_20260201\n2026-02-27,4.5", "DGS10", date(2026, 3, 1))

    def test_unusable_csv(self):
        for raw in [b"", b"DATE,DGS2\n2026-03-01,1", b"DATE,DGS10\n2026-03-01,NaN",
                    b"DATE,DGS10\n2020-01-01,5", b"DATE,DGS10\n2026-03-02,4",
                    b"DATE,DGS10\n2026-03-01,1\n2026-02-28,2"]:
            with self.subTest(raw=raw), self.assertRaises(ValueError):
                fred.parse_csv(raw, "DGS10", date(2026, 3, 1))

    def test_release_frequencies(self):
        today = date(2026, 3, 1)
        for sid, day in [("NFCIRISK", "2026-02-13"), ("IRLTLT01ITM156N", "2025-12-01"),
                         ("IOER", "2021-07-28"), ("TEDRATE", "2022-01-21")]:
            raw = f"DATE,{sid}\n{day},0".encode()
            self.assertEqual(fred.parse_csv(raw, sid, today), [(day, 0)])

    def test_outage_leaves_snapshot_and_history_alone(self):
        snapshot, history = self.root / "latest.js", self.root / "history.json"
        snapshot.write_text("previous")
        empty = {k: [] for k in market.SERIES}
        with patch.multiple(market, OUTPUT=snapshot, HISTORY_JSON=history,
                            HISTORY_JS=self.root / "history.js"), patch.object(
                market, "fetch_all_series", return_value=empty):
            with self.assertRaisesRegex(RuntimeError, "Market data incomplete"):
                market.main()
        self.assertEqual(snapshot.read_text(), "previous")
        self.assertFalse(history.exists())

    def test_missing_proxies_leave_backtest_alone(self):
        output = self.root / "backtest.json"
        output.write_text("previous")
        empty = {k: [] for k in backtest.PROXY_SERIES}
        with patch.multiple(backtest, OUT_JSON=output, OUT_JS=self.root / "backtest.js"), \
                patch.object(backtest, "fetch_proxies", return_value=empty):
            with self.assertRaisesRegex(RuntimeError, "NFCIRISK"):
                backtest.main()
        self.assertEqual(output.read_text(), "previous")
        self.assertFalse((self.root / "backtest.js").exists())


if __name__ == "__main__":
    unittest.main()
