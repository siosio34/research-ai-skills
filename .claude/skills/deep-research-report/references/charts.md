# Charts — inline-SVG data visualization (Phase 4)

A long-form report on anything quantitative is weaker without charts. A reader
skims figures first. This file is how the orchestrator adds charts to
`report.html` **without any external library** (no Chart.js, no D3, no `<img>`):
hand-authored inline `<svg>`, styled by tokens already in the template. Self-
contained, prints cleanly, survives offline.

## When to add a chart

Add one wherever the prose carries a numeric **series, comparison, or trajectory**
that a picture reads faster than a sentence. Typical triggers from a research run:
- an allocation / breakdown (bars)
- winners-vs-losers or above/below-zero (diverging bars)
- a value over time, especially a spike/crash (line)
- a wide-range comparison like valuation multiples (log-scale bars)

Aim for **roughly one chart per two analysis subsections** on a data-heavy topic;
do not force charts onto qualitative sections. A report with zero charts on a
markets/metrics/benchmark topic is under-built.

## Non-negotiable rules

1. **Every datapoint is sourced.** A chart is a claim. Its `<figcaption>` ends
   with `출처:` and the `[S#]` references, exactly like a cited sentence. Cite the
   ledger entry the numbers came from; never plot a number that isn't in the ledger.
2. **Numbers must match the prose.** If the body says SK PER 6.8 and the chart
   shows 12, one is wrong. Cross-check every chart value against the section it sits
   in (this is the consistency check Phase 5 now requires).
3. **No fabricated precision.** If a value is `확인불가`, leave it out or annotate
   it as estimated. Don't invent bar heights to look complete.
4. **Accessible.** `<svg role="img" aria-label="...">`, real `<text>` labels (not
   decorative ticks only), value labels on/next to each bar.
5. **Em-dash ban applies inside SVG too.** Labels, captions, annotations use the
   regular hyphen. Zero `—` / `–` anywhere in the file.
6. **Use the template palette tokens** (added to `report-template.html`): classes
   `cl-bar`, `cl-bar-2`, `cl-pos`, `cl-neg`, `cl-hi`, `cl-val`, `cl-lbl`,
   `cl-line`, `cl-dot`, `cl-axis`, `cl-zero`, `cl-note`. Do not hard-code new hex.
7. **`viewBox`, never fixed width.** `figure.chart svg { width:100% }` makes it
   responsive. Pick a `viewBox` like `0 0 620 240` and compute coordinates in it.

## Wrapper (always)

```html
<figure class="chart">
  <div class="chart-title">그림 N. 제목</div>
  <div class="chart-sub">단위/맥락 한 줄</div>
  <svg viewBox="0 0 620 240" role="img" aria-label="설명">…</svg>
  <figcaption>한 줄 해석. 출처: <a href="#src-S1">[S1]</a><a href="#src-S3">[S3]</a></figcaption>
</figure>
```

The validator counts `<figure class="chart">` and treats `<a href="#src-S#">`
inside a `<figcaption>` as a real citation, so chart sources are NOT flagged as
orphan references. (Body sentences still use `<sup class="cite">`.)

## Skeletons (copy, then fill coordinates)

Scale rule for all: pick `PX` = pixels per data unit so the largest value fits the
plot width, then `bar_len = value * PX`. Compute, don't eyeball.

### Horizontal bar (allocation / ranking)
```html
<svg viewBox="0 0 620 200" role="img" aria-label="...">
  <g class="cl-lbl" text-anchor="end">
    <text x="118" y="36">라벨1</text>      <!-- one per row -->
  </g>
  <rect class="cl-bar" x="130" y="24" width="460" height="20" rx="3"/>
  <text class="cl-val" x="598" y="39" text-anchor="start">6</text>
</svg>
```
Rows: `y = 24 + i*34`, bar height 20. Bar `x=130`; `width = value*PX`. Highlight
one bar with `cl-bar-2`.

### Diverging bar (above/below zero, e.g. returns)
```html
<line class="cl-zero" x1="419" y1="14" x2="419" y2="276"/>   <!-- zero line -->
<rect class="cl-pos" x="419" y="22" width="178" height="22" rx="3"/>  <!-- +ve: x=ZERO -->
<rect class="cl-neg" x="141" y="238" width="278" height="22" rx="3"/> <!-- -ve: x=ZERO-len, ends at ZERO -->
```
`ZERO_x = left + (maxNeg / (maxNeg+maxPos)) * plotWidth`. Positive bars start at
`ZERO_x` going right; negative start at `ZERO_x - len` ending at `ZERO_x`. Value
labels: `+ve` right of bar (`text-anchor:start`), `-ve` left (`text-anchor:end`).

### Line (trajectory / time series, spikes)
```html
<line class="cl-axis" x1="60" y1="157" x2="600" y2="157" stroke-dasharray="4 4"/>
<polyline class="cl-line" points="60,49 128,47 195,69 263,135 330,228 398,144"/>
<circle class="cl-dot" cx="60" cy="49" r="3.5"/>          <!-- normal point -->
<circle class="cl-dot-crash" cx="330" cy="228" r="5"/>    <!-- highlighted event -->
<text class="cl-lbl" x="330" y="272" text-anchor="middle" font-size="11">날짜</text>
```
`x_i = left + i*step` (step = plotWidth/(n-1)). `y(v) = bottom - (v-min)/(max-min)*plotHeight`.
Annotate the one or two points that carry the story (peak, crash, rebound).

### Log-scale bar (wide range, e.g. PER 6 to 10000)
Plot `log10(v)`: `bar_len = (log10(v) - log10(min)) * PX`, `PX = plotWidth /
(log10(max) - log10(min))`. Color two groups (`cl-pos` low / `cl-hi` high). State
"로그 스케일" in `chart-sub`, and footnote any value too extreme to plot (e.g. an
adjacent loss-making PER) as a `cl-note` text line instead of a bar.

## Failure modes to avoid
- Mislabeled axis direction on diverging bars (positive going left). Recompute `ZERO_x`.
- A line chart with evenly-spaced x for unevenly-spaced dates without saying so;
  note skipped/non-trading days in the caption.
- Bars that overflow the `viewBox` because `PX` was guessed. Largest value must
  land inside the plot width.
- A chart whose numbers silently disagree with the table or prose. Always reconcile.
