window.__AGENT_STATE__ = {
  "version": 1,
  "updated_at": "2026-12-27T02:07:11.525030Z",
  "decision": "reject_all",
  "policy_summary": {
    "optimization_cutoff": "2022-12-31",
    "holdout_start": "2023-01-01",
    "holdout_used_for_selection": false,
    "allow_code_rewrite": false,
    "max_changes_per_cycle": 1
  },
  "baseline": {
    "objective": 0.8671837544154483,
    "roc_auc": 0.8723813671029094,
    "average_precision": 0.9264708711595803,
    "event_recall": 0.75,
    "false_positive_rate": 0.09883720930232558,
    "specificity": 0.9011627906976745,
    "threshold": 34.0,
    "event_peaks": {
      "gfc": 93.72762151394696,
      "euro": 53.145002797483876,
      "repo2019": 20.437398082206414,
      "covid": 80.42878518752852
    }
  },
  "accepted_change": null,
  "candidate_count": 74,
  "top_candidates": [
    {
      "kind": "hybrid_mix",
      "description": "NN weight 0.40 -> 0.45",
      "objective": 0.871751,
      "improvement": 0.004567,
      "passes_guardrails": false,
      "rejection_reasons": [
        "objective improvement below minimum"
      ],
      "fpr": 0.084302,
      "event_recall": 0.75
    },
    {
      "kind": "market_weight_transfer",
      "description": "energy -1, europe +1",
      "objective": 0.86946,
      "improvement": 0.002277,
      "passes_guardrails": false,
      "rejection_reasons": [
        "objective improvement below minimum"
      ],
      "fpr": 0.090116,
      "event_recall": 0.75
    },
    {
      "kind": "market_weight_transfer",
      "description": "rates_liquidity -1, europe +1",
      "objective": 0.869351,
      "improvement": 0.002167,
      "passes_guardrails": false,
      "rejection_reasons": [
        "objective improvement below minimum"
      ],
      "fpr": 0.090116,
      "event_recall": 0.75
    },
    {
      "kind": "market_weight_transfer",
      "description": "funding_market -1, europe +1",
      "objective": 0.869328,
      "improvement": 0.002144,
      "passes_guardrails": false,
      "rejection_reasons": [
        "objective improvement below minimum"
      ],
      "fpr": 0.090116,
      "event_recall": 0.75
    },
    {
      "kind": "market_weight_transfer",
      "description": "hy_credit -1, europe +1",
      "objective": 0.86911,
      "improvement": 0.001926,
      "passes_guardrails": false,
      "rejection_reasons": [
        "objective improvement below minimum"
      ],
      "fpr": 0.09157,
      "event_recall": 0.75
    },
    {
      "kind": "market_weight_transfer",
      "description": "leveraged_credit -1, europe +1",
      "objective": 0.869055,
      "improvement": 0.001871,
      "passes_guardrails": false,
      "rejection_reasons": [
        "objective improvement below minimum"
      ],
      "fpr": 0.09157,
      "event_recall": 0.75
    },
    {
      "kind": "market_weight_transfer",
      "description": "ig_credit -1, europe +1",
      "objective": 0.869017,
      "improvement": 0.001833,
      "passes_guardrails": false,
      "rejection_reasons": [
        "objective improvement below minimum"
      ],
      "fpr": 0.09157,
      "event_recall": 0.75
    },
    {
      "kind": "market_weight_transfer",
      "description": "financial_stress -1, europe +1",
      "objective": 0.868987,
      "improvement": 0.001804,
      "passes_guardrails": false,
      "rejection_reasons": [
        "objective improvement below minimum"
      ],
      "fpr": 0.09157,
      "event_recall": 0.75
    },
    {
      "kind": "market_weight_transfer",
      "description": "banking_stress -1, europe +1",
      "objective": 0.868873,
      "improvement": 0.001689,
      "passes_guardrails": false,
      "rejection_reasons": [
        "objective improvement below minimum"
      ],
      "fpr": 0.093023,
      "event_recall": 0.75
    },
    {
      "kind": "market_weight_transfer",
      "description": "energy -1, ig_credit +1",
      "objective": 0.868541,
      "improvement": 0.001357,
      "passes_guardrails": false,
      "rejection_reasons": [
        "objective improvement below minimum"
      ],
      "fpr": 0.093023,
      "event_recall": 0.75
    }
  ],
  "active_config": {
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
  "holdout_report": {
    "incumbent": {
      "objective": 0.6618346495782166,
      "roc_auc": 0.8571650124069479,
      "average_precision": 0.720425860513032,
      "event_recall": 0.0,
      "false_positive_rate": 0.0913978494623656,
      "specificity": 0.9086021505376344,
      "threshold": 21.0,
      "event_peaks": {
        "gfc": null,
        "euro": null,
        "repo2019": null,
        "covid": null
      }
    },
    "post_decision": {
      "objective": 0.6618346495782166,
      "roc_auc": 0.8571650124069479,
      "average_precision": 0.720425860513032,
      "event_recall": 0.0,
      "false_positive_rate": 0.0913978494623656,
      "specificity": 0.9086021505376344,
      "threshold": 21.0,
      "event_peaks": {
        "gfc": null,
        "euro": null,
        "repo2019": null,
        "covid": null
      }
    },
    "used_for_selection": false
  }
};
