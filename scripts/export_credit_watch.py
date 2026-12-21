"""Publish a small, data-only view of a single validated dashboard update."""
import json
import re
from datetime import date, datetime, timezone
from pathlib import Path


DATA = Path(__file__).resolve().parents[1] / "data"


def snapshot(latest, history, model, backtest):
    updated = datetime.fromisoformat(latest["updated_at"].replace("Z", "+00:00"))
    updated = updated.astimezone(timezone.utc)
    current = model["current"]
    market = latest["market_score"]
    last = history[-1]
    if (last["date"] != updated.date().isoformat() or last["score"] != latest["score"]
            or last["market_score"] != market or current["rule_market_score"] != market
            or backtest["current"]["production_market_score"] != market):
        raise ValueError("Inconsistent history, backtest or model for this snapshot")
    test = model["metrics"]["test_holdout"]["at_selected_threshold"]
    points = [[row["date"], row["score"]] for row in history[-90:]]
    dates = [date.fromisoformat(day) for day, _ in points]
    if dates != sorted(set(dates)):
        raise ValueError("History is not strictly chronological")
    return {
        "version": 1,
        "updatedAt": updated.isoformat(timespec="milliseconds").replace("+00:00", "Z"),
        "score": latest["score"],
        "level": latest["level"],
        "stage": latest["transmission"]["stage"],
        "marketScore": market,
        "marketCoverage": latest["market_coverage_pct"],
        "missing": [k for k, v in latest["observation_dates"].items() if not v],
        "pillars": {row["name"]: row["score"] for row in latest["pillars"]},
        "indicators": [
            {"id": row["id"], "score": row["score"], "value": row["value"],
             "asOf": row["as_of"], "weight": row["weight"]}
            for row in latest["indicators"]
        ],
        "history": points,
        "neural": {
            "score": current["production_nn_score"],
            "threshold": current["threshold_score"],
            "dispersion": current["production_uncertainty_std"],
            "hybrid": current["hybrid_market_score"],
            "detected": test["tp"],
            "positive": test["tp"] + test["fn"],
        },
        "backtest": {
            "end": backtest["range"]["end"],
            "count": backtest["range"]["observations"],
            "score": backtest["current"]["historical_comparable_score"],
            "percentile": backtest["current"]["percentile_all_history"],
        },
    }


def main():
    raw = (DATA / "latest.js").read_text(encoding="utf-8")
    match = re.fullmatch(r"\s*window\.__RISK_DATA__\s*=\s*(\{.*\});\s*", raw, re.S)
    if not match:
        raise ValueError("Missing risk dashboard payload")

    def read(name):
        return json.loads((DATA / name).read_text(encoding="utf-8"))

    data = snapshot(json.loads(match[1]), read("history.json"), read("nn_model.json"),
                    read("backtest.json"))
    encoded = json.dumps(data, allow_nan=False, separators=(",", ":"), ensure_ascii=False)
    path = DATA / "credit-watch.json"
    temp = path.with_suffix(".tmp")
    temp.write_text(encoded + "\n", encoding="utf-8")
    temp.replace(path)
    print(f"Credit watch {data['updatedAt']} | {len(data['history'])} observations")


if __name__ == "__main__":
    main()
