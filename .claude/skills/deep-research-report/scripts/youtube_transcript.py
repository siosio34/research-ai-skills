#!/usr/bin/env python3
"""youtube_transcript.py — pull YouTube captions + metadata for the research ledger.

Read-only, no API key. Wraps the locally-installed `yt-dlp` to fetch a video's
**subtitles** (manual first, auto-generated as fallback) and metadata
(title/channel/date/views/duration), strips the VTT timestamps to plain text,
and emits an evidence-ledger entry (source type `video`) plus the cleaned
transcript.

Why this exists: video is often the ONLY first-party source for a spoken claim —
conference keynotes, earnings calls, interviews, demos — that text articles only
paraphrase. But a transcript is testimony, not proof: grade the *existence/quote*
of a statement, never launder "the speaker said X" into "X is true." Auto-captions
additionally degrade wording (no punctuation, misheard proper nouns), so quotes
from auto-subs are paraphrase-risk and must be marked.

No audio/whisper fallback by design: if a video has no captions at all, this
records a SKIP — it does not download audio or transcribe.

Usage:
  python3 youtube_transcript.py "https://www.youtube.com/watch?v=VIDEO_ID"
  python3 youtube_transcript.py "https://youtu.be/ID" --langs ko,en --accessed 2026-06-15
  python3 youtube_transcript.py --search "jensen huang keynote 2026" --max 3
  python3 youtube_transcript.py "URL" --json          # machine-readable
  python3 youtube_transcript.py "URL" --text-only      # just the transcript

Provenance: thin read-only wrapper over yt-dlp's public subtitle/metadata path
(--write-subs / --write-auto-subs / --write-info-json). No download of A/V
streams; --skip-download is always set.
"""
import argparse
import glob
import html
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile

# Lines in a VTT we never want as transcript text.
_TS = re.compile(r"-->")
_CUE_IDX = re.compile(r"^\d+$")
_INLINE_TAG = re.compile(r"<[^>]+>")          # <00:00:01.200>, <c>, </c>, <i>...
_CUE_SETTING = re.compile(r"\b(align|position|size|line):\S+")


def _have_yt_dlp():
    return shutil.which("yt-dlp") is not None


def _run(cmd, cwd):
    return subprocess.run(cmd, cwd=cwd, capture_output=True, text=True, timeout=180)


_BULK_URL = re.compile(r"[?&]list=|/playlist|/channel/|/@|/c/|/user/")


def resolve_targets(arg, search, max_results):
    """Return (urls, err): 1 url for a positional arg, N for a --search.

    err is non-None only on an actual failure (network/yt-dlp error) so the
    caller can emit the NOTE/exit-2 unavailable path instead of "nothing
    matched" — same contract as prediction_markets.search().
    """
    if not search:
        if _BULK_URL.search(arg):
            return None, ("playlist/channel URL given — this tool fetches one "
                          "video's captions. Pass a single /watch?v= or youtu.be URL.")
        return [arg], None
    # ytsearchN: returns N results; --print to avoid downloading anything.
    cmd = ["yt-dlp", f"ytsearch{max_results}:{search}", "--skip-download",
           "--print", "%(webpage_url)s", "--no-warnings"]
    try:
        r = subprocess.run(cmd, capture_output=True, text=True, timeout=120)
    except Exception as e:  # timeout, yt-dlp missing mid-run, etc.
        return None, f"{type(e).__name__}: {e}"
    if r.returncode != 0:
        tail = (r.stderr or "").strip().splitlines()
        return None, tail[-1] if tail else f"yt-dlp search exited {r.returncode}"
    urls = [ln.strip() for ln in r.stdout.splitlines() if ln.strip().startswith("http")]
    return urls, None


def fetch(url, langs, workdir):
    """Fetch info.json + subs for one URL into workdir.

    Tries manual subs first; if none land, retries with auto-subs. Returns
    (meta_dict, vtt_path, sub_kind, err):
      - sub_kind ∈ {manual, auto, none, error}
      - "none"  = extraction succeeded but the video genuinely has no captions
      - "error" = extraction failed (private/geo-blocked/deleted/network); err set
    Distinguishing the two is why err exists: a fetch failure must route to the
    NOTE/exit-2 unavailable path, not be reported as "no captions".
    """
    base = os.path.join(workdir, "v")
    common = ["yt-dlp", url, "--skip-download", "--no-warnings",
              "--write-info-json", "--sub-langs", langs, "--sub-format", "vtt",
              "-o", base + ".%(ext)s"]

    # Pass 1: manual subtitles only (highest fidelity).
    r1 = _run(common + ["--write-subs"], workdir)
    meta = _read_info(workdir)
    vtt = _pick_vtt(workdir, langs)
    if vtt:
        return meta, vtt, "manual", None

    # Pass 2: auto-generated captions fallback.
    r2 = _run(common + ["--write-auto-subs"], workdir)
    meta = meta or _read_info(workdir)
    vtt = _pick_vtt(workdir, langs)
    if vtt:
        return meta, vtt, "auto", None

    # No subtitle file. If we never got metadata either, extraction itself
    # failed — surface it as an error, not a (misleading) "no captions".
    if meta is None:
        tail = ((r2.stderr or "") or (r1.stderr or "")).strip().splitlines()
        return None, None, "error", (tail[-1] if tail else "extraction failed")
    return meta, None, "none", None


def _read_info(workdir):
    for p in glob.glob(os.path.join(workdir, "*.info.json")):
        try:
            with open(p, encoding="utf-8") as f:
                return json.load(f)
        except Exception:
            pass
    return None


def _pick_vtt(workdir, langs):
    """Pick the best .vtt: first requested lang that exists, prefer non-auto names."""
    order = [l.strip() for l in langs.split(",") if l.strip()]
    files = glob.glob(os.path.join(workdir, "*.vtt"))
    if not files:
        return None
    for lang in order:
        # exact (ko.vtt) or regional (ko-KR.vtt, en-en.vtt) match
        cands = [f for f in files if re.search(rf"\.{re.escape(lang)}(-[\w]+)?\.vtt$", f)]
        if cands:
            cands.sort(key=len)  # shortest = closest to the bare lang code
            return cands[0]
    # None of the requested langs matched — return None rather than silently
    # handing back a transcript in a language nobody asked for.
    return None


def vtt_to_text(path):
    """Strip a VTT to plain prose, collapsing rolling auto-caption duplicates."""
    with open(path, encoding="utf-8") as f:
        raw = f.read()
    out = []
    for line in raw.splitlines():
        s = line.strip()
        if not s or s.startswith("WEBVTT") or s.startswith("Kind:") \
                or s.startswith("Language:") or s.startswith("NOTE") \
                or _TS.search(s) or _CUE_IDX.match(s):
            continue
        s = _INLINE_TAG.sub("", s)
        s = _CUE_SETTING.sub("", s)
        s = html.unescape(s).strip()
        if not s:
            continue
        # Rolling auto-captions repeat/extend the previous cue. Dedupe only on
        # *anchored* overlap (prefix/suffix), not arbitrary substring — otherwise
        # genuinely distinct short lines ("네.", "감사합니다") that happen to be
        # contained in a neighbor get wrongly merged.
        if out:
            prev = out[-1]
            if s == prev:
                continue
            if s.startswith(prev):     # cue grew (rolling window) → keep the longer
                out[-1] = s
                continue
            if prev.endswith(s):       # tail already shown at end of previous → skip
                continue
        out.append(s)
    text = " ".join(out)
    return re.sub(r"\s+", " ", text).strip()


def grade(meta, sub_kind):
    """Reliability tier for the *transcript as testimony* (see evidence-ledger.md).

    A video is a primary record of WHAT WAS SAID. Manual captions are a faithful
    record (B). Auto-captions garble wording (C — paraphrase-risk). The *truth* of
    the speaker's claims still follows the normal fact rubric downstream.
    """
    return "B" if sub_kind == "manual" else "C"


def to_ledger(meta, sub_kind, text, accessed):
    title = (meta or {}).get("title", "(unknown title)")
    chan = (meta or {}).get("uploader") or (meta or {}).get("channel", "?")
    up = (meta or {}).get("upload_date", "")
    up_fmt = f"{up[:4]}-{up[4:6]}-{up[6:]}" if len(up) == 8 else (up or "undated")
    url = (meta or {}).get("webpage_url", "")
    views = (meta or {}).get("view_count")
    dur = (meta or {}).get("duration")
    tier = grade(meta, sub_kind)
    kind_note = ("manual captions — faithful wording"
                 if sub_kind == "manual"
                 else "AUTO captions — wording is approximate; quote as paraphrase")
    excerpt = text[:280] + ("…" if len(text) > 280 else "")
    # Only manual captions are faithful enough to call verbatim.
    qlabel = "verbatim" if sub_kind == "manual" else "approx auto-caption"
    meta_bits = []
    if views is not None:
        meta_bits.append(f"{views:,} views")
    if dur:
        meta_bits.append(f"{dur//60}m{dur%60:02d}s")
    meta_line = ("; " + ", ".join(meta_bits)) if meta_bits else ""
    return (
        f"## [V-?] {chan} — {title}\n"
        f"- url: {url}\n"
        f"- type: video / published: {up_fmt} / accessed: {accessed} / reliability: {tier}\n"
        f"- why-this-tier: {kind_note}{meta_line}. Primary record of what was said; "
        f"the speaker's claims still need their own fact-grading.\n"
        f"- claims:\n"
        f"  - C1 [fact]: (speaker statement — fill from transcript) "
        f"({qlabel}: \"{excerpt}\")\n"
        f"  - # add C2 [sentiment]: ... if the video signals mood/reaction\n"
        f"- transcript-len: {len(text):,} chars ({sub_kind})\n"
    )


def main():
    ap = argparse.ArgumentParser(description=__doc__,
                                 formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("url", nargs="?", help="YouTube video/short URL")
    ap.add_argument("--search", help="search query instead of a URL (uses ytsearch)")
    ap.add_argument("--max", type=int, default=3, help="max results for --search (default 3)")
    ap.add_argument("--langs", default="ko,en",
                    help="comma sub-lang priority (default ko,en)")
    ap.add_argument("--accessed", default="(today)", help="accessed date stamp")
    ap.add_argument("--json", action="store_true", help="machine-readable output")
    ap.add_argument("--text-only", action="store_true", help="print only the transcript")
    a = ap.parse_args()

    if not _have_yt_dlp():
        print("NOTE: yt-dlp not installed — cannot fetch video transcripts. "
              "Record the skip and rely on text sources.", file=sys.stderr)
        sys.exit(2)
    if not a.url and not a.search:
        ap.error("provide a URL or --search")

    targets, err = resolve_targets(a.url, a.search, a.max)
    if err:
        print(f"NOTE: video lookup unavailable ({err}). Record the skip and rely "
              f"on text sources.", file=sys.stderr)
        sys.exit(2)
    if not targets:
        print(f"NO_RESULTS: nothing matched '{a.search}'. (Search ran fine; no "
              f"videos returned.)")
        return

    results = []
    for url in targets:
        with tempfile.TemporaryDirectory() as wd:
            try:
                meta, vtt, kind, ferr = fetch(url, a.langs, wd)
            except subprocess.TimeoutExpired:
                results.append({"url": url, "sub_kind": "error", "text": "",
                                "error": "timeout", "_meta": None})
                continue
            if kind == "error":
                results.append({"url": url, "sub_kind": "error", "text": "",
                                "error": ferr, "_meta": None})
                continue
            text = vtt_to_text(vtt) if vtt else ""
            results.append({
                "url": (meta or {}).get("webpage_url", url),
                "title": (meta or {}).get("title"),
                "channel": (meta or {}).get("uploader") or (meta or {}).get("channel"),
                "upload_date": (meta or {}).get("upload_date"),
                "view_count": (meta or {}).get("view_count"),
                "duration": (meta or {}).get("duration"),
                "sub_kind": kind,
                "reliability": grade(meta, kind) if kind in ("manual", "auto") else None,
                "text": text,
                "_meta": meta,
            })

    if a.json:
        for r in results:
            r.pop("_meta", None)
        print(json.dumps(results, ensure_ascii=False, indent=2))
        return
    if a.text_only:
        for r in results:
            if r["text"]:
                print(f"# {r.get('title') or r['url']}\n{r['text']}\n")
            else:
                print(f"# {r['url']}\n(no transcript: {r['sub_kind']})\n")
        _exit_for(results)
        return

    for r in results:
        if r["sub_kind"] == "error":
            print(f"ERROR: {r['url']} could not be fetched "
                  f"({r.get('error', 'unavailable')}) — private/geo-blocked/"
                  f"deleted or network. Record the skip.\n", file=sys.stderr)
            continue
        if r["sub_kind"] == "none":
            print(f"NO_SUBTITLES: {r['url']} has no captions in [{a.langs}]. "
                  f"No audio/whisper fallback — record the skip and find the claim "
                  f"in a text source instead.\n")
            continue
        print(to_ledger(r["_meta"], r["sub_kind"], r["text"], a.accessed))
        print(f"<<< TRANSCRIPT ({r['sub_kind']}, {len(r['text']):,} chars) >>>")
        print(r["text"])
        print("<<< END TRANSCRIPT >>>\n")
    _exit_for(results)


def _exit_for(results):
    """Exit 2 only when every target failed to fetch (true unavailability);
    a clean 'no captions' is a successful empty result (exit 0)."""
    if results and all(r["sub_kind"] == "error" for r in results):
        sys.exit(2)


if __name__ == "__main__":
    main()
