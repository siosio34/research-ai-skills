#!/usr/bin/env python3
"""prediction_markets.py — pull resolvable prediction-market odds for the research ledger.

Read-only, no API key. Hits Polymarket's public Gamma API (keyword search →
events → nested markets) and emits `[forecast]`-ready entries with the price
(implied probability), volume/open-interest, resolution wording, and an
F-strong / F-weak grade per references/evidence-ledger.md.

Why this exists: the skill already *grades* prediction-market evidence
(F-strong/F-weak) but had no way to *acquire* it. A `[forecast]` snapshot
(money-weighted probability for a dated, resolvable question) is often the best
public estimate — but it is a SNAPSHOT: always record the price AND its
timestamp, and never launder "market prices 78%" into "X will happen."

Usage:
  python3 prediction_markets.py "fed rate cut 2026"
  python3 prediction_markets.py "bloom energy" --min-volume 50000 --limit 12
  python3 prediction_markets.py "bitcoin 200k" --json

Provenance: read-only data pattern adapted from the public Polymarket Gamma API
(the same /public-search + /markets endpoints used by community MCP servers,
e.g. JamesANZ/prediction-market-mcp, berlinbra/polymarket-mcp). Only the
research-useful read path is vendored here — no trading/auth code.
"""
import argparse
import json
import sys
import urllib.parse
import urllib.request

GAMMA = "https://gamma-api.polymarket.com"
UA = {"User-Agent": "deep-research-report/1.0 (read-only research)"}
# F-strong volume floor (USD). Below this a market is thin = noise = F-weak.
STRONG_VOLUME = 100_000.0


def _get(path, params):
    url = f"{GAMMA}{path}?" + urllib.parse.urlencode(params)
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=25) as r:
        return json.loads(r.read().decode("utf-8"))


def _f(x, default=0.0):
    try:
        return float(x)
    except (TypeError, ValueError):
        return default


def search(query, min_volume, limit):
    """Return a flat list of market dicts matching the query, richest first."""
    out = []
    try:
        data = _get("/public-search", {"q": query, "limit_per_type": 20})
    except Exception as e:  # network blocked, API down, etc.
        return None, f"{type(e).__name__}: {e}"
    for ev in data.get("events", []):
        ev_slug = ev.get("slug", "")
        ev_title = ev.get("title", "")
        ev_end = ev.get("endDate") or ev.get("end_date") or "undated"
        for m in ev.get("markets", []):
            vol = _f(m.get("volumeNum"))
            if vol < min_volume:
                continue
            prices = m.get("outcomePrices")
            outcomes = m.get("outcomes")
            if isinstance(prices, str):
                try:
                    prices = json.loads(prices)
                except Exception:
                    prices = None
            if isinstance(outcomes, str):
                try:
                    outcomes = json.loads(outcomes)
                except Exception:
                    outcomes = None
            out.append({
                "question": m.get("question") or ev_title,
                "event": ev_title,
                "outcomes": outcomes,
                "prices": prices,
                "implied_pct": round(_f(prices[0]) * 100, 1) if prices else None,
                "volume_usd": round(vol),
                "liquidity_usd": round(_f(m.get("liquidityNum"))),
                "end_date": ev_end,
                "closed": bool(m.get("closed")),
                "url": f"https://polymarket.com/event/{ev_slug}" if ev_slug else "",
                "grade": "F-strong" if vol >= STRONG_VOLUME else "F-weak",
            })
    out.sort(key=lambda d: d["volume_usd"], reverse=True)
    return out[:limit], None


def to_ledger(m, accessed):
    """Render one market as an evidence-ledger [forecast] entry."""
    o = m["outcomes"] or ["Yes", "No"]
    p = m["prices"] or []
    pair = ", ".join(f"{o[i]} {round(_f(p[i])*100,1)}%" for i in range(min(len(o), len(p)))) if p else "n/a"
    return (
        f"## [PM-?] Polymarket — {m['question']}\n"
        f"- url: {m['url']}\n"
        f"- type: data (prediction market) / published: snapshot {accessed} / accessed: {accessed} / reliability: {m['grade']}\n"
        f"- why-this-tier: volume ${m['volume_usd']:,} ("
        f"{'deep' if m['grade']=='F-strong' else 'thin — treat as noise'}); "
        f"money-weighted probability, resolvable dated question.\n"
        f"- claims:\n"
        f"  - C1 [forecast]: {pair} as of {accessed} (volume ${m['volume_usd']:,}; "
        f"resolves {m['end_date']}). NOTE: snapshot — price moves; do not state as fact.\n"
    )


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("query")
    ap.add_argument("--min-volume", type=float, default=10_000.0,
                    help="USD volume floor (default 10000)")
    ap.add_argument("--limit", type=int, default=10)
    ap.add_argument("--accessed", default="(today)",
                    help="accessed date stamp, e.g. 2026-06-14")
    ap.add_argument("--json", action="store_true")
    a = ap.parse_args()

    markets, err = search(a.query, a.min_volume, a.limit)
    if err:
        print(f"NOTE: prediction-market lookup unavailable ({err}). "
              f"Skip [forecast] evidence for this run and record the skip.",
              file=sys.stderr)
        sys.exit(2)
    if not markets:
        print(f"NO_MARKETS: no Polymarket markets above ${a.min_volume:,.0f} "
              f"volume matched '{a.query}'. (Prediction markets only cover "
              f"resolvable, dated questions — many research topics have none.)")
        return
    if a.json:
        print(json.dumps(markets, ensure_ascii=False, indent=2))
        return
    print(f"# Polymarket forecast signals for '{a.query}'  (accessed {a.accessed})")
    print(f"# {len(markets)} market(s) above ${a.min_volume:,.0f} volume. "
          f"F-strong=deep/liquid, F-weak=thin/noise.\n")
    for m in markets:
        print(to_ledger(m, a.accessed))


if __name__ == "__main__":
    main()
