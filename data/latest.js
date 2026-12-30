window.__RISK_DATA__ = {
  "version": 6,
  "updated_at": "2026-12-30T03:36:14.984245Z",
  "score": 25.9,
  "raw_score": 25.9,
  "market_score": 26.0,
  "market_raw_score": 26.0,
  "market_coverage_pct": 100.0,
  "synchronization_bonus": 0.0,
  "level": "WATCH",
  "summary": "WATCH: no material sector-to-system transmission signal.",
  "coverage_pct": 100.0,
  "breadth": {
    "score": 22.2,
    "stressed": 2,
    "available": 9,
    "severe": 0
  },
  "transmission": {
    "stage": 0,
    "label": "CALM",
    "note": "No material sector-to-system transmission signal."
  },
  "flags": [
    {
      "type": "CLEAR",
      "label": "No cross-market contagion trigger"
    }
  ],
  "pillars": [
    {
      "name": "Broad Credit",
      "score": 29.1
    },
    {
      "name": "Funding / Liquidity",
      "score": 27.1
    },
    {
      "name": "Banking",
      "score": 13.8
    },
    {
      "name": "AI / Private Credit",
      "score": 25.4
    },
    {
      "name": "Europe / Energy",
      "score": 26.6
    }
  ],
  "weights": {
    "ig_credit": 10,
    "hy_credit": 14,
    "leveraged_credit": 10,
    "financial_stress": 8,
    "rates_liquidity": 8,
    "funding_market": 10,
    "banking_stress": 8,
    "europe": 6,
    "energy": 7,
    "data_center": 6,
    "private_credit": 8,
    "bank_ai": 5
  },
  "active_model_config": {
    "version": 1,
    "market_weights": {
      "ig_credit": 10,
      "hy_credit": 14,
      "leveraged_credit": 10,
      "financial_stress": 8,
      "rates_liquidity": 8,
      "funding_market": 10,
      "banking_stress": 8,
      "europe": 6,
      "energy": 7
    },
    "structural_weights": {
      "data_center": 6,
      "private_credit": 8,
      "bank_ai": 5
    },
    "hybrid": {
      "rule_weight": 0.6,
      "nn_weight": 0.4
    },
    "source": "self_improvement_agent",
    "last_agent_change": {
      "at": "2026-09-19T16:00:57.446038Z",
      "description": "NN weight 0.35 -> 0.40",
      "baseline_objective": 0.857334,
      "candidate_objective": 0.870146
    }
  },
  "methodology": {
    "auto_components": {
      "level_weight": 45,
      "deviation_weight": 30,
      "velocity_weight": 25
    },
    "lookback_observations": 1260,
    "missing_data_policy": "exclude_and_renormalize",
    "event_decay": "confidence multiplier plus age-based decay after 30 days",
    "v4_layers": "SOFR-IORB funding, financial CP spread, CCC OAS, optional CDX/CLO/bank-CDS/BDC overrides",
    "v5_validation": "walk-forward historical backtest uses market-only score; no future observations are allowed",
    "v6_neural": "separate neural ensemble is trained on historical-comparable channel scores; deterministic Stage remains authoritative"
  },
  "diagnostics": {
    "us10y": 5.04,
    "us2y": 4.85,
    "curve_2s10s_bps": 19.00000000000004,
    "vix": 15.43,
    "realized_10y_vol_bps": 78.70130073157685,
    "move_manual": null,
    "italy_bund_bps": 126.38209091000002,
    "wti": 86.64,
    "gas": 2.7,
    "sofr": 4.22,
    "iorb": 4.15,
    "sofr_iorb_bps": 6.99999999999994,
    "cpff": 0.15,
    "ccc_oas": 13.39,
    "cdx_hy_bps": null,
    "clo_aaa_bps": null,
    "clo_bbb_bps": null,
    "bank_cds_bps": null,
    "bdc_discount_pct": null
  },
  "data_failures": [],
  "observation_dates": {
    "BAMLC0A0CM": "2026-12-28",
    "BAMLH0A0HYM2": "2026-12-28",
    "STLFSI4": "2026-12-18",
    "VIXCLS": "2026-12-28",
    "DCOILWTICO": "2026-12-22",
    "DHHNGSP": "2026-12-22",
    "DGS10": "2026-12-28",
    "DGS2": "2026-12-28",
    "IRLTLT01ITM156N": "2026-10-01",
    "IRLTLT01DEM156N": "2026-11-01",
    "SOFR": "2026-12-28",
    "IORB": "2026-12-30",
    "CPFF": "2026-12-23",
    "BAMLH0A3HYC": "2026-12-28"
  },
  "indicators": [
    {
      "id": "ig_credit",
      "name": "US IG Corporate OAS",
      "score": 17.2,
      "value": "0.96%",
      "source": "FRED BAMLC0A0CM",
      "mode": "AUTO-DYNAMIC",
      "as_of": "2026-12-28",
      "weight": 10,
      "source_url": "https://fred.stlouisfed.org/series/BAMLC0A0CM",
      "note": "45% absolute level + 30% deviation from ~5y history + 25% 5/20-observation deterioration speed.",
      "components": {
        "level": 0.0,
        "deviation": 57.3,
        "velocity": 0.0
      },
      "stats": {
        "percentile": 85.0,
        "robust_z": 1.35,
        "delta_5": -0.01,
        "delta_20": -0.01,
        "velocity_pct_5": 47.6,
        "velocity_pct_20": 50.8
      },
      "quality": {}
    },
    {
      "id": "hy_credit",
      "name": "US High Yield OAS",
      "score": 22.6,
      "value": "3.52%",
      "source": "FRED BAMLH0A0HYM2",
      "mode": "AUTO-DYNAMIC",
      "as_of": "2026-12-28",
      "weight": 14,
      "source_url": "https://fred.stlouisfed.org/series/BAMLH0A0HYM2",
      "note": "Core contagion channel. Fast widening can score high even before the absolute OAS reaches crisis thresholds.",
      "components": {
        "level": 0.0,
        "deviation": 75.2,
        "velocity": 0.0
      },
      "stats": {
        "percentile": 91.3,
        "robust_z": 1.61,
        "delta_5": -0.13,
        "delta_20": -0.16,
        "velocity_pct_5": 15.3,
        "velocity_pct_20": 25.8
      },
      "quality": {}
    },
    {
      "id": "leveraged_credit",
      "name": "Leveraged / Structured Credit",
      "score": 47.6,
      "value": "CCC OAS 13.39%",
      "source": "FRED CCC OAS + optional CDX/CLO",
      "mode": "AUTO/OVERRIDE",
      "as_of": "2026-12-28",
      "weight": 10,
      "source_url": "https://fred.stlouisfed.org/series/BAMLH0A3HYC",
      "note": "CCC OAS is the automatic leveraged-credit proxy. Optional CDX HY and CLO AAA/BBB spreads can override when they show more stress.",
      "components": {
        "level": 39.1,
        "deviation": 100.0,
        "velocity": 0.0
      },
      "stats": {
        "ccc_oas": 13.39,
        "cdx_hy_bps": null,
        "clo_aaa_bps": null,
        "clo_bbb_bps": null
      },
      "quality": {}
    },
    {
      "id": "financial_stress",
      "name": "St. Louis Financial Stress",
      "score": 31.1,
      "value": "-0.24",
      "source": "FRED STLFSI4",
      "mode": "AUTO-DYNAMIC",
      "as_of": "2026-12-18",
      "weight": 8,
      "source_url": "https://fred.stlouisfed.org/series/STLFSI4",
      "note": "Cross-market stress measured against both fixed anchors and its own recent distribution.",
      "components": {
        "level": 0.0,
        "deviation": 45.9,
        "velocity": 69.1
      },
      "stats": {
        "percentile": 81.1,
        "robust_z": 1.11,
        "delta_5": -0.1666,
        "delta_20": 0.4652,
        "velocity_pct_5": 25.9,
        "velocity_pct_20": 90.7
      },
      "quality": {}
    },
    {
      "id": "rates_liquidity",
      "name": "Treasury Vol / Liquidity",
      "score": 0.0,
      "value": "RV20 78.70 bp / VIX 15.43",
      "source": "FRED DGS10 + VIXCLS",
      "mode": "AUTO/HYBRID",
      "as_of": "2026-12-28",
      "weight": 8,
      "source_url": "https://fred.stlouisfed.org/series/DGS10",
      "note": "Uses the strongest signal from 10Y realized yield volatility, VIX, and optional MOVE. Missing inputs are not treated as zero.",
      "components": {
        "level": 0.0,
        "deviation": 0.0,
        "velocity": 0.0
      },
      "stats": {
        "rv": 78.70130073157685,
        "move": null,
        "vix": 15.43
      },
      "quality": {}
    },
    {
      "id": "funding_market",
      "name": "Repo / Funding Market",
      "score": 50.3,
      "value": "7.0 bp",
      "source": "FRED SOFR - IORB",
      "mode": "AUTO-DYNAMIC",
      "as_of": "2026-12-28",
      "weight": 10,
      "source_url": "https://fred.stlouisfed.org/graph/?id=SOFR,IORB",
      "note": "Positive SOFR-IORB pressure is monitored against absolute thresholds, its own distribution and deterioration velocity.",
      "components": {
        "level": 6.7,
        "deviation": 100.0,
        "velocity": 69.0
      },
      "stats": {
        "percentile": 97.1,
        "robust_z": 5.06,
        "delta_5": 4.0,
        "delta_20": -1.0,
        "velocity_pct_5": 90.7,
        "velocity_pct_20": 22.0
      },
      "quality": {}
    },
    {
      "id": "banking_stress",
      "name": "Bank Short-term Funding",
      "score": 5.0,
      "value": "CP-FF 0.15%",
      "source": "FRED CPFF + optional bank CDS",
      "mode": "AUTO/OVERRIDE",
      "as_of": "2026-12-23",
      "weight": 8,
      "source_url": "https://fred.stlouisfed.org/series/CPFF",
      "note": "Financial commercial-paper spread is the public banking-funding proxy; an entered bank CDS reading overrides if more stressed.",
      "components": {
        "level": 0.0,
        "deviation": 16.7,
        "velocity": 0.0
      },
      "stats": {
        "cpff": 0.15,
        "bank_cds_bps": null
      },
      "quality": {}
    },
    {
      "id": "europe",
      "name": "Italy-Bund 10Y Spread",
      "score": 25.0,
      "value": "126 bp",
      "source": "OECD via FRED",
      "mode": "AUTO-DYNAMIC",
      "as_of": "2026-10-01",
      "weight": 6,
      "source_url": "https://fred.stlouisfed.org/graph/?g=j3d3",
      "note": "Monthly automatic series uses level/deviation/velocity. A daily manual override uses the absolute anchor only.",
      "components": {
        "level": 0.0,
        "deviation": 0.0,
        "velocity": 100.0
      },
      "stats": {
        "percentile": 39.0,
        "robust_z": -0.22,
        "delta_5": 37.5712,
        "delta_20": 45.3516,
        "velocity_pct_5": 100.0,
        "velocity_pct_20": 96.6
      },
      "quality": {}
    },
    {
      "id": "energy",
      "name": "Energy Shock",
      "score": 28.3,
      "value": "WTI $86.64 / Henry Hub $2.70",
      "source": "FRED DCOILWTICO + DHHNGSP",
      "mode": "AUTO-DYNAMIC",
      "as_of": "2026-12-22",
      "weight": 7,
      "source_url": "https://fred.stlouisfed.org/series/DCOILWTICO",
      "note": "Uses the more stressed oil/gas signal; fast shocks matter even before absolute prices reach extreme thresholds.",
      "components": {
        "level": 0.0,
        "deviation": 22.2,
        "velocity": 86.8
      },
      "stats": {
        "oil_score": 28.3,
        "gas_score": 0.0
      },
      "quality": {}
    },
    {
      "id": "data_center",
      "name": "AI Data-center Financing",
      "score": 26.7,
      "value": "Event score",
      "source": "Reuters / deal evidence",
      "mode": "EVENT-DECAY",
      "as_of": "2026-09-18",
      "weight": 6,
      "source_url": "https://www.reuters.com/business/finance/oracles-18-billion-data-center-debt-under-pressure-ft-reports-2026-09-18/",
      "note": "Material repricing: $18bn of Project Jupiter loans were quoted around 89-91 cents and broader syndication reportedly stalled. Treat as sector stress, not yet a system-wide freeze.",
      "components": {
        "level": 26.7,
        "deviation": null,
        "velocity": null
      },
      "stats": {
        "raw_score_0_3": 2,
        "confidence": "high",
        "confidence_multiplier": 1.0,
        "age_days": 103,
        "freshness_multiplier": 0.4
      },
      "quality": {
        "confidence": "high"
      }
    },
    {
      "id": "private_credit",
      "name": "Private-credit Liquidity",
      "score": 26.7,
      "value": "Event score",
      "source": "Fund disclosures / optional BDC NAV discount",
      "mode": "EVENT/MARKET",
      "as_of": "2026-09-18",
      "weight": 8,
      "source_url": "https://www.reuters.com/markets/wealth/morgan-stanley-private-credit-fund-redemptions-remain-elevated-third-quarter-2026-09-18/",
      "note": "Morgan Stanley North Haven PIF saw 11.4% redemption requests versus a 5% repurchase limit. Elevated liquidity pressure, though the backlog may be stabilizing.",
      "components": {
        "level": 26.7,
        "deviation": null,
        "velocity": null
      },
      "stats": {
        "raw_score_0_3": 2,
        "confidence": "high",
        "confidence_multiplier": 1.0,
        "age_days": 103,
        "freshness_multiplier": 0.4,
        "bdc_discount_pct": null,
        "bdc_score": null
      },
      "quality": {
        "confidence": "high"
      }
    },
    {
      "id": "bank_ai",
      "name": "Bank AI-credit Inventory",
      "score": 22.7,
      "value": "Event score",
      "source": "Syndication / lender evidence",
      "mode": "EVENT-DECAY",
      "as_of": "2026-09-18",
      "weight": 5,
      "source_url": "https://www.reuters.com/business/finance/oracles-18-billion-data-center-debt-under-pressure-ft-reports-2026-09-18/",
      "note": "Banks reportedly retained more Oracle-linked project debt than planned after distribution weakened. This overlaps with the data-center event; v3 limits double counting through explicit channel weights and requires broad-market transmission for higher stages.",
      "components": {
        "level": 22.7,
        "deviation": null,
        "velocity": null
      },
      "stats": {
        "raw_score_0_3": 2,
        "confidence": "medium",
        "confidence_multiplier": 0.85,
        "age_days": 103,
        "freshness_multiplier": 0.4
      },
      "quality": {
        "confidence": "medium"
      }
    }
  ]
};
