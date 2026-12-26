// Data and small renderers for the job-radar case study. No dependencies.
{
  const CODE = "https://github.com/moritz-podiebrad/job-radar/blob/main/";
  const byId = (id) => document.getElementById(id);
  const num = (n) => n.toLocaleString("en-US");

  // Source: raw_ba_sightings and raw_ba_jobs, aggregated per run.
  const runs = [
    { at: "18 Dec, 21:36", found: 68, fetched: 1, stored: 67, failed: 0 },
    { at: "18 Dec, 21:36", found: 68, fetched: 0, stored: 68, failed: 0 },
    { at: "19 Dec, 21:12", found: 66, fetched: 2, stored: 64, failed: 0 },
    { at: "19 Dec, 23:56", found: 1796, fetched: 1724, stored: 66, failed: 6, nationwide: true },
    { at: "20 Dec, 13:32", found: 2349, fetched: 582, stored: 1767, failed: 0, nationwide: true },
    { at: "20 Dec, 14:50", found: 2810, fetched: 460, stored: 2350, failed: 0, nationwide: true },
  ];
  const nationwide = runs.filter((r) => r.nationwide);
  const most = Math.max(...nationwide.map((r) => r.found));

  byId("bars").innerHTML = nationwide
    .map((r) => {
      const tip =
        `${num(r.found)} ads found\n${num(r.fetched)} details fetched\n${num(r.stored)} already stored` +
        (r.failed ? `\n${r.failed} requests failed` : "");
      return `<div class="bar" tabindex="0" role="img" data-tip="${tip}" aria-label="${r.at}: ${tip.replaceAll("\n", ", ")}">
        <p><b>${r.at}</b><span>${num(r.fetched)} fetched of ${num(r.found)} found</span></p>
        <div class="track"><i class="k1" style="width:${(100 * r.fetched) / most}%"></i><i class="k2" style="width:${(100 * r.stored) / most}%"></i></div>
      </div>`;
    })
    .join("");

  byId("runs").innerHTML = runs
    .map((r) => `<tr><td>${r.at}</td><td>${num(r.found)}</td><td>${num(r.fetched)}</td><td>${num(r.stored)}</td><td>${r.failed}</td></tr>`)
    .join("");

  // Output of bm25.rank_profile on invented ads, area "Technisch" of profiles/example.yaml.
  const scores = [
    ["Data engineer", 2.57],
    ["Junior data engineer", 2.04],
    ["Lab software developer", 0.49],
    ["Data steward, quality control", 0.45],
    ["Senior analytics engineer", 0.37],
    ["Data platform developer", null],
  ];
  byId("scores").innerHTML = scores
    .map(([title, score]) =>
      score === null
        ? `<div class="score none"><span>${title}</span><em>No match</em><b>–</b></div>`
        : `<div class="score"><span>${title}</span><i style="width:${(100 * score) / scores[0][1]}%"></i><b>${score.toFixed(2)}</b></div>`,
    )
    .join("");

  const decisions = [
    ["The PC was off for a week", "Each run searches back to the last completed run plus one day, and never less than 30 days. A break leaves no gap in the search window.", "src/job_radar/ingestion/watermark.py", "watermark.py"],
    ["A run is started twice", "The primary key is ad ID plus change date, and inserts ignore known keys. Running again adds no duplicates.", "src/job_radar/ingestion/bronze.py", "bronze.py"],
    ["The API cuts off a result list", "The pipeline compares the ads it received with the total the API reports and logs a warning. Missing ads would otherwise look offline.", "src/job_radar/ingestion/pipeline.py", "pipeline.py"],
    ["The API rejects valid requests", "Up to four attempts with growing pauses, but only for errors worth retrying. If an ad still fails, it is skipped and logged.", "src/job_radar/ingestion/ba.py", "ba.py"],
    ["DuckDB allows one writing process", "Dagster runs all steps of a run in one process, one after another. That is slower than parallel steps and avoids locked files.", "src/job_radar/definitions.py", "definitions.py"],
    ["dbt replaces the searched table", "The full-text index does not follow a rebuilt table, so the ranking step builds it fresh every time.", "src/job_radar/retrieval/bm25.py", "bm25.py"],
  ];
  byId("cards").innerHTML = decisions
    .map(([problem, answer, path, name]) => `<article><h3>${problem}</h3><p>${answer}</p><a href="${CODE}${path}">${name}</a></article>`)
    .join("");

  const milestones = [
    ["done", "Repository setup", "Done: uv, Ruff, pytest, CI"],
    ["done", "Ingestion", "Done: incremental, with retries"],
    ["done", "dbt models", "Done: Silver and Gold with tests"],
    ["done", "Nationwide search", "Done: completeness warning"],
    ["done", "Keyword ranking", "Done: BM25 and filters"],
    ["now", "Email digest", "In progress: daily schedule open"],
    ["open", "Semantic ranking", "Planned: embeddings and rank fusion"],
    ["open", "Second source", "Optional: Adzuna and deduplication"],
    ["open", "Data quality", "Planned: volume check, dbt build in CI"],
    ["open", "Release", "Planned: docs and decision records"],
  ];
  byId("road").innerHTML = milestones
    .map(([state, name, note]) => `<li class="${state}"><b>${name}</b><span>${note}</span></li>`)
    .join("");

  // Tooltip for the run bars: follows the mouse, sits under the bar on keyboard focus.
  const tip = byId("tip");
  const show = (bar, x, y) => {
    tip.textContent = bar.dataset.tip;
    tip.hidden = false;
    tip.style.left = `${Math.max(8, Math.min(x + 14, innerWidth - tip.offsetWidth - 8))}px`;
    tip.style.top = `${Math.max(8, Math.min(y + 16, innerHeight - tip.offsetHeight - 8))}px`;
  };
  const hide = () => { tip.hidden = true; };
  for (const bar of document.querySelectorAll(".bar")) {
    bar.addEventListener("pointermove", (e) => show(bar, e.clientX, e.clientY));
    bar.addEventListener("pointerleave", hide);
    bar.addEventListener("focus", () => {
      const box = bar.getBoundingClientRect();
      show(bar, box.left, box.bottom);
    });
    bar.addEventListener("blur", hide);
  }
}
