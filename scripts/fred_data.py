"""Read matching FRED/ALFRED observations for the two dashboard steps."""
import csv
import io
import math
import os
from pathlib import Path
import subprocess
from datetime import date, datetime, timezone, timedelta
from zoneinfo import ZoneInfo
from concurrent.futures import ThreadPoolExecutor, as_completed

import requests

FRED = "https://fred.stlouisfed.org/graph/fredgraph.csv"
ALFRED = "https://alfred.stlouisfed.org/graph/alfredgraph.csv"
# Age of the observation, not the download. Monthly OECD dates are month starts.
MAX_AGE = {
    "STLFSI4": 21, "NFCICREDIT": 21, "NFCIRISK": 21,
    "IRLTLT01ITM156N": 130, "IRLTLT01DEM156N": 130,
    "IOER": None, "TEDRATE": None,  # discontinued, historical use only
}


def parse_csv(raw, sid, today):
    reader = csv.reader(io.StringIO(raw.decode("utf-8-sig")))
    header = next(reader, [])
    # ALFRED uses Central time, which can be one day behind UTC.
    columns = {sid}
    for day in (today, today - timedelta(days=1)):
        columns.update((f"{sid}_{day:%Y%m%d}", f"{sid}_{day}"))
    if (len(header) != 2 or header[0].lower() not in ("date", "observation_date")
            or header[1] not in columns):
        if header and header[0].lower() in ("date", "observation_date"):
            raise ValueError(f"unexpected series column {repr(header[1:])[:80]}")
        raise ValueError(f"expected CSV, received {len(raw)} bytes")
    observations = []
    for row in reader:
        if not row:
            continue
        if len(row) != 2:
            raise ValueError("incomplete CSV record")
        day, value = row
        if value in (".", "") or date.fromisoformat(day) > today:
            continue
        number = float(value)
        if not math.isfinite(number) or (observations and day <= observations[-1][0]):
            raise ValueError("invalid or unordered observation")
        observations.append((day, number))
    if not observations:
        raise ValueError("no observations")
    limit = MAX_AGE.get(sid, 10)
    last = date.fromisoformat(observations[-1][0])
    if limit is not None and (today - last).days > limit:
        raise ValueError(f"stale observations ending {last}")
    return observations


def download(url, use_curl):
    if use_curl:
        # curl negotiates HTTP/2 on the hosted Ubuntu runner.
        result = subprocess.run(
            ["curl", "-q", "-fsSL", "--max-redirs", "3", "--proto-redir", "=https",
             "--compressed", "--connect-timeout", "5",
             "--max-time", "15", url], capture_output=True, timeout=18,
        )
        if result.returncode:
            raise OSError(result.stderr.decode(errors="replace").strip()[:160])
        return result.stdout
    response = requests.get(url, timeout=(5, 15))
    response.raise_for_status()
    return response.content


def run_cache(sid):
    # Only share full series between steps of this job. Never reuse old runs.
    temp, run = os.getenv("RUNNER_TEMP"), os.getenv("GITHUB_RUN_ID")
    if temp and run:
        attempt = os.getenv("GITHUB_RUN_ATTEMPT", "1")
        return Path(temp) / f"fred-{run}-{attempt}" / f"{sid}.csv"
    return None


def fetch_series(sid, start_date="2018-01-01"):
    now = datetime.now(timezone.utc)
    today = now.date()
    vintage = now.astimezone(ZoneInfo("America/Chicago")).date()
    # Request the canonical full CSV once. A common series needs different
    # cutoffs for production (2018) and walk-forward validation (1990).
    sources = [
        ("FRED", f"{FRED}?id={sid}", False),
        ("ALFRED", f"{ALFRED}?id={sid}&vintage_date={vintage}", True),
        ("ALFRED/latest", f"{ALFRED}?id={sid}", False),
    ]
    cache = run_cache(sid)
    if cache and cache.is_file():
        sources.insert(0, ("run cache", None, False))
    errors = []
    for label, url, use_curl in sources:
        try:
            raw = cache.read_bytes() if url is None else download(url, use_curl)
            rows = [r for r in parse_csv(raw, sid, today) if r[0] >= start_date]
            if not rows:
                raise ValueError(f"no data since {start_date}")
        except (OSError, ValueError, csv.Error, subprocess.TimeoutExpired) as exc:
            errors.append(f"{label} {exc}")
            if isinstance(exc, requests.HTTPError) and exc.response.status_code == 429:
                break
            continue
        if cache and url is not None:
            cache.parent.mkdir(exist_ok=True)
            cache.write_bytes(raw)
        print(f"{sid} via {label} | {len(rows)} rows | {rows[0][0]} to {rows[-1][0]}", flush=True)
        return rows
    raise RuntimeError(f"{sid} download failed | " + " | ".join(errors))


def fetch_many(series, failures, start_date, max_workers=3):
    out = {name: [] for name in series}
    with ThreadPoolExecutor(max_workers=max_workers) as pool:
        jobs = {pool.submit(fetch_series, sid, start_date): name for name, sid in series.items()}
        for job in as_completed(jobs):
            name = jobs[job]
            try:
                out[name] = job.result()
            except RuntimeError as exc:
                failures.append(f"{name}: {exc}")
                print(f"Missing {name} | {exc}", flush=True)
    return out
