import React, { useState, useMemo, useEffect } from "react";

/* ============================================================================
   FANTASY 5 ODDS LAB — a personal probability sandbox for California Fantasy 5
   Pick 5 of 1-39. Every combination is 1 in 575,757. Nothing in this app
   changes that. This tool makes pattern-picking transparent and shows, using
   your own year of real draws, that "smart" picks match pure chance.
   For personal insight and entertainment only. Not gambling advice.
   ========================================================================== */

// --- EDIT ME AFTER DEPLOY ---------------------------------------------------
// Paste your GitHub repo's README link here so the "SEED block" link in the
// Draw log opens the real instructions. Example:
//   https://github.com/yourname/fantasy5-odds-lab#updating-after-the-first-deploy
const README_URL = "https://github.com/YOUR-USERNAME/fantasy5-odds-lab#updating-after-the-first-deploy";

// --- Seed: 365 REAL CA Fantasy 5 draws, Aug 11 2025 - Aug 10 2026 -----------
// Source: LotteryUSA CSV (unofficial). Verify against calottery.com.
// Format per line: YYYY-MM-DD,n-n-n-n-n
const SEED = `2025-08-11,4-9-14-21-27
2025-08-12,3-6-9-32-39
2025-08-13,14-18-24-32-33
2025-08-14,13-17-23-29-35
2025-08-15,13-23-32-33-38
2025-08-16,1-2-9-11-39
2025-08-17,10-14-17-21-30
2025-08-18,3-13-15-19-37
2025-08-19,14-22-26-29-33
2025-08-20,6-20-33-34-35
2025-08-21,9-10-25-31-34
2025-08-22,19-21-26-34-37
2025-08-23,1-19-21-26-30
2025-08-24,5-14-20-37-39
2025-08-25,15-22-25-38-39
2025-08-26,3-14-27-31-33
2025-08-27,4-15-17-18-38
2025-08-28,14-21-23-33-36
2025-08-29,2-17-22-25-37
2025-08-30,1-3-20-29-36
2025-08-31,2-10-28-33-39
2025-09-01,7-30-33-36-38
2025-09-02,2-7-18-19-30
2025-09-03,9-10-17-18-32
2025-09-04,11-15-18-36-37
2025-09-05,15-17-20-33-34
2025-09-06,3-5-31-33-35
2025-09-07,3-9-12-23-26
2025-09-08,2-16-29-34-38
2025-09-09,13-16-22-36-38
2025-09-10,10-11-21-25-30
2025-09-11,11-15-22-23-32
2025-09-12,6-21-23-28-31
2025-09-13,1-9-25-26-30
2025-09-14,2-19-21-23-24
2025-09-15,7-8-27-28-34
2025-09-16,8-10-11-14-29
2025-09-17,2-7-12-30-32
2025-09-18,3-8-27-29-32
2025-09-19,9-11-28-31-35
2025-09-20,6-15-16-23-31
2025-09-21,9-18-19-24-30
2025-09-22,27-28-30-35-37
2025-09-23,3-8-19-26-28
2025-09-24,11-25-26-33-35
2025-09-25,7-18-25-28-38
2025-09-26,16-17-24-26-33
2025-09-27,15-17-24-25-33
2025-09-28,6-9-16-17-25
2025-09-29,3-13-23-25-30
2025-09-30,6-20-29-31-39
2025-10-01,3-6-7-37-38
2025-10-02,7-11-14-34-37
2025-10-03,4-9-10-14-15
2025-10-04,14-15-16-29-39
2025-10-05,12-20-25-28-33
2025-10-06,5-7-10-16-28
2025-10-07,10-16-25-32-39
2025-10-08,3-27-28-32-39
2025-10-09,14-25-26-31-34
2025-10-10,26-30-37-38-39
2025-10-11,8-9-24-31-38
2025-10-12,1-7-9-32-36
2025-10-13,2-6-18-31-39
2025-10-14,6-17-20-21-23
2025-10-15,4-19-30-31-39
2025-10-16,2-13-16-17-23
2025-10-17,19-21-33-35-37
2025-10-18,1-8-10-17-23
2025-10-19,11-14-15-16-17
2025-10-20,2-5-11-36-37
2025-10-21,8-14-24-26-32
2025-10-22,7-19-21-23-37
2025-10-23,4-14-30-33-38
2025-10-24,18-21-25-30-39
2025-10-25,2-15-20-33-35
2025-10-26,10-14-18-22-29
2025-10-27,1-7-17-26-29
2025-10-28,10-13-33-38-39
2025-10-29,3-6-11-13-29
2025-10-30,1-13-19-23-28
2025-10-31,7-8-26-27-35
2025-11-01,1-2-21-30-35
2025-11-02,1-10-11-14-30
2025-11-03,7-8-21-24-31
2025-11-04,18-24-25-28-34
2025-11-05,16-17-23-30-33
2025-11-06,2-6-16-20-38
2025-11-07,5-12-14-32-38
2025-11-08,1-19-20-22-29
2025-11-09,14-16-23-27-33
2025-11-10,5-14-17-21-30
2025-11-11,4-5-20-34-35
2025-11-12,2-11-24-25-39
2025-11-13,6-10-17-23-35
2025-11-14,7-11-13-32-39
2025-11-15,6-12-18-25-36
2025-11-16,10-20-33-35-38
2025-11-17,4-7-18-29-38
2025-11-18,9-13-14-19-33
2025-11-19,3-6-7-13-37
2025-11-20,4-7-17-28-33
2025-11-21,10-11-17-28-33
2025-11-22,9-11-21-31-35
2025-11-23,3-16-21-35-38
2025-11-24,5-17-20-36-39
2025-11-25,3-5-7-18-24
2025-11-26,2-3-21-25-27
2025-11-27,10-24-28-31-37
2025-11-28,13-14-21-23-32
2025-11-29,2-10-27-28-34
2025-11-30,2-5-8-24-33
2025-12-01,1-2-20-30-38
2025-12-02,6-16-18-20-33
2025-12-03,6-7-28-29-32
2025-12-04,16-21-30-33-34
2025-12-05,9-10-16-27-36
2025-12-06,9-11-12-13-34
2025-12-07,11-13-14-19-39
2025-12-08,7-31-33-35-38
2025-12-09,10-15-16-20-33
2025-12-10,1-2-5-10-17
2025-12-11,7-13-23-26-30
2025-12-12,16-18-27-32-38
2025-12-13,2-3-22-24-32
2025-12-14,10-14-18-31-32
2025-12-15,10-16-17-22-35
2025-12-16,14-15-24-32-34
2025-12-17,13-25-28-31-33
2025-12-18,2-6-11-18-31
2025-12-19,14-16-22-35-36
2025-12-20,11-28-29-32-37
2025-12-21,15-23-26-28-37
2025-12-22,1-14-16-18-19
2025-12-23,5-14-15-19-26
2025-12-24,7-11-18-28-30
2025-12-25,5-17-20-29-38
2025-12-26,2-6-7-8-35
2025-12-27,8-9-20-26-36
2025-12-28,1-21-22-33-35
2025-12-29,1-8-13-17-20
2025-12-30,10-12-22-28-37
2025-12-31,1-3-9-11-21
2026-01-01,13-14-24-25-35
2026-01-02,9-14-19-20-24
2026-01-03,1-4-34-37-39
2026-01-04,9-19-20-26-32
2026-01-05,5-9-15-21-24
2026-01-06,1-10-28-31-39
2026-01-07,2-3-9-11-31
2026-01-08,2-15-19-24-36
2026-01-09,23-25-28-29-35
2026-01-10,12-13-15-24-34
2026-01-11,7-16-17-19-35
2026-01-12,13-18-27-28-35
2026-01-13,4-9-25-27-35
2026-01-14,2-9-12-25-39
2026-01-15,6-18-28-32-36
2026-01-16,3-8-16-31-33
2026-01-17,8-18-28-33-39
2026-01-18,16-18-19-31-37
2026-01-19,11-19-22-27-30
2026-01-20,7-8-13-22-28
2026-01-21,13-14-18-26-32
2026-01-22,6-8-11-27-28
2026-01-23,11-14-15-20-36
2026-01-24,15-18-25-33-35
2026-01-25,1-14-19-27-37
2026-01-26,1-2-5-7-20
2026-01-27,1-4-22-33-39
2026-01-28,5-6-13-27-32
2026-01-29,2-4-8-17-21
2026-01-30,9-13-18-24-28
2026-01-31,2-14-18-20-35
2026-02-01,6-12-19-22-25
2026-02-02,1-8-23-24-36
2026-02-03,5-6-13-15-23
2026-02-04,9-11-25-26-29
2026-02-05,8-26-28-32-38
2026-02-06,5-11-26-28-39
2026-02-07,8-12-15-24-34
2026-02-08,18-20-24-29-33
2026-02-09,2-8-11-36-37
2026-02-10,4-5-12-26-32
2026-02-11,4-10-19-23-26
2026-02-12,14-18-23-27-29
2026-02-13,11-15-18-25-27
2026-02-14,2-13-20-28-30
2026-02-15,4-9-14-26-34
2026-02-16,1-3-15-17-21
2026-02-17,8-11-26-28-35
2026-02-18,6-8-14-22-28
2026-02-19,3-22-27-31-37
2026-02-20,10-19-22-31-36
2026-02-21,19-23-29-30-36
2026-02-22,3-24-25-34-37
2026-02-23,3-10-20-26-30
2026-02-24,3-4-14-31-33
2026-02-25,5-7-10-33-34
2026-02-26,3-9-10-20-27
2026-02-27,26-29-30-31-32
2026-02-28,10-13-24-32-38
2026-03-01,8-10-11-21-29
2026-03-02,6-7-30-32-33
2026-03-03,12-13-16-25-38
2026-03-04,1-3-4-13-17
2026-03-05,3-17-18-27-35
2026-03-06,10-15-31-35-38
2026-03-07,10-19-29-33-36
2026-03-08,4-14-15-23-29
2026-03-09,21-22-32-35-38
2026-03-10,18-24-28-34-39
2026-03-11,16-19-21-29-38
2026-03-12,9-15-18-26-35
2026-03-13,9-21-23-27-33
2026-03-14,14-17-24-34-35
2026-03-15,13-23-25-34-36
2026-03-16,10-12-13-19-26
2026-03-17,12-19-20-30-36
2026-03-18,8-13-21-27-31
2026-03-19,3-14-20-27-37
2026-03-20,13-18-27-31-32
2026-03-21,4-30-33-37-39
2026-03-22,4-7-10-28-37
2026-03-23,4-9-17-26-35
2026-03-24,9-12-20-23-26
2026-03-25,4-5-17-24-38
2026-03-26,2-17-18-26-35
2026-03-27,4-6-25-26-33
2026-03-28,2-10-16-27-39
2026-03-29,1-3-14-20-29
2026-03-30,1-9-18-31-36
2026-03-31,4-5-10-13-32
2026-04-01,7-12-16-20-32
2026-04-02,7-21-25-31-37
2026-04-03,14-15-23-30-37
2026-04-04,1-4-9-18-32
2026-04-05,4-13-16-19-37
2026-04-06,4-5-20-21-39
2026-04-07,4-8-23-28-29
2026-04-08,6-7-8-27-32
2026-04-09,1-5-17-23-32
2026-04-10,11-12-28-29-31
2026-04-11,10-16-18-27-28
2026-04-12,14-16-20-22-38
2026-04-13,3-13-20-29-37
2026-04-14,2-8-23-33-34
2026-04-15,21-28-30-32-39
2026-04-16,8-10-21-22-38
2026-04-17,9-10-23-24-25
2026-04-18,1-10-13-14-31
2026-04-19,13-16-23-33-36
2026-04-20,7-17-36-38-39
2026-04-21,2-11-12-35-39
2026-04-22,9-14-19-30-33
2026-04-23,15-17-30-34-35
2026-04-24,3-6-18-29-34
2026-04-25,1-5-6-20-34
2026-04-26,9-11-18-33-37
2026-04-27,2-4-5-10-31
2026-04-28,14-19-33-37-38
2026-04-29,1-5-20-21-39
2026-04-30,10-14-21-33-39
2026-05-01,8-19-28-35-36
2026-05-02,11-16-18-20-23
2026-05-03,5-10-14-16-22
2026-05-04,9-13-17-19-31
2026-05-05,8-13-18-32-36
2026-05-06,2-5-13-16-36
2026-05-07,3-8-12-26-29
2026-05-08,5-9-12-14-15
2026-05-09,4-11-12-28-35
2026-05-10,9-11-17-25-29
2026-05-11,14-17-19-29-38
2026-05-12,8-17-25-31-33
2026-05-13,4-19-23-24-32
2026-05-14,1-8-31-32-38
2026-05-15,6-10-26-29-33
2026-05-16,10-12-21-22-30
2026-05-17,3-12-15-29-33
2026-05-18,11-16-30-31-33
2026-05-19,9-13-15-18-19
2026-05-20,2-10-16-20-39
2026-05-21,1-6-11-34-39
2026-05-22,6-14-16-28-36
2026-05-23,7-26-33-35-37
2026-05-24,2-4-11-12-24
2026-05-25,2-14-34-35-39
2026-05-26,2-6-19-22-27
2026-05-27,7-15-16-22-30
2026-05-28,2-12-20-30-34
2026-05-29,2-5-27-35-36
2026-05-30,1-15-21-23-24
2026-05-31,4-9-15-20-30
2026-06-01,6-14-23-28-37
2026-06-02,5-11-19-25-31
2026-06-03,9-17-28-29-33
2026-06-04,6-23-25-27-38
2026-06-05,2-5-6-24-28
2026-06-06,14-23-32-36-37
2026-06-07,11-22-23-26-28
2026-06-08,4-11-24-26-39
2026-06-09,5-6-21-23-31
2026-06-10,6-28-35-36-37
2026-06-11,2-6-31-33-37
2026-06-12,13-14-16-17-33
2026-06-13,2-6-26-32-37
2026-06-14,1-14-24-32-35
2026-06-15,5-9-19-33-37
2026-06-16,1-6-27-30-37
2026-06-17,13-21-22-25-30
2026-06-18,5-8-20-32-38
2026-06-19,17-23-33-35-39
2026-06-20,1-2-13-19-35
2026-06-21,5-11-20-32-36
2026-06-22,1-5-11-16-24
2026-06-23,3-5-23-32-38
2026-06-24,2-3-12-19-36
2026-06-25,3-6-18-27-35
2026-06-26,12-22-29-33-36
2026-06-27,22-29-34-36-37
2026-06-28,3-15-25-27-34
2026-06-29,9-12-22-37-38
2026-06-30,11-17-28-35-36
2026-07-01,4-22-27-34-39
2026-07-02,4-9-28-35-36
2026-07-03,4-6-15-26-29
2026-07-04,6-11-29-34-38
2026-07-05,11-16-17-19-36
2026-07-06,13-18-21-23-30
2026-07-07,6-13-26-27-36
2026-07-08,11-23-25-28-36
2026-07-09,2-6-11-21-27
2026-07-10,10-12-25-28-34
2026-07-11,1-7-12-15-33
2026-07-12,2-5-19-27-34
2026-07-13,6-9-31-33-37
2026-07-14,12-23-26-29-38
2026-07-15,2-5-10-26-34
2026-07-16,7-8-11-17-39
2026-07-17,3-27-31-32-36
2026-07-18,4-12-19-27-33
2026-07-19,12-13-21-27-28
2026-07-20,14-27-29-31-33
2026-07-21,16-25-27-28-39
2026-07-22,1-14-16-22-23
2026-07-23,3-16-19-30-33
2026-07-24,11-14-16-22-32
2026-07-25,4-12-14-17-20
2026-07-26,14-16-18-24-25
2026-07-27,1-11-19-34-39
2026-07-28,5-14-21-30-34
2026-07-29,12-19-26-29-39
2026-07-30,6-13-26-29-31
2026-07-31,3-17-18-20-37
2026-08-01,2-15-21-25-29
2026-08-02,2-3-20-24-27
2026-08-03,8-16-19-24-32
2026-08-04,19-23-29-30-38
2026-08-05,4-10-35-37-39
2026-08-06,8-17-28-32-34
2026-08-07,1-14-19-35-38
2026-08-08,5-11-14-27-33
2026-08-09,9-14-19-26-32
2026-08-10,9-10-11-13-25`;

// ---------------------------------------------------------------------------
// Data helpers
// ---------------------------------------------------------------------------
function parseSeed(text) {
  const out = [];
  for (const raw of text.split("\n")) {
    const line = raw.trim();
    if (!line) continue;
    const [date, nums] = line.split(",");
    if (!date || !nums) continue;
    const arr = nums.split("-").map((x) => parseInt(x, 10)).filter((n) => !isNaN(n));
    if (arr.length !== 5) continue;
    if (arr.some((n) => n < 1 || n > 39)) continue;
    out.push({ date, nums: arr.slice().sort((a, b) => a - b) });
  }
  // oldest -> newest
  out.sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0));
  return out;
}

const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
function prettyDate(iso) {
  // iso = YYYY-MM-DD -> "August 11, 2026"
  const [y, m, d] = iso.split("-").map((x) => parseInt(x, 10));
  if (!y || !m || !d) return iso;
  return `${MONTHS[m - 1]} ${d}, ${y}`;
}
function todayISO() {
  const t = new Date();
  const z = (n) => String(n).padStart(2, "0");
  return `${t.getFullYear()}-${z(t.getMonth() + 1)}-${z(t.getDate())}`;
}
function daysBetween(isoA, isoB) {
  const a = new Date(isoA + "T00:00:00");
  const b = new Date(isoB + "T00:00:00");
  return Math.round((b - a) / 86400000);
}

// ---------------------------------------------------------------------------
// Stats
// ---------------------------------------------------------------------------
function computeStats(draws) {
  const freq = {};
  for (let n = 1; n <= 39; n++) freq[n] = 0;
  const lastSeenIdx = {};
  draws.forEach((d, i) => {
    d.nums.forEach((n) => {
      freq[n] += 1;
      lastSeenIdx[n] = i;
    });
  });
  const total = draws.length;
  const expected = total > 0 ? (total * 5) / 39 : 0;

  const byFreqDesc = Object.keys(freq).map(Number).sort((a, b) => freq[b] - freq[a] || a - b);
  const hottest = byFreqDesc.slice(0, 5).map((n) => ({ n, count: freq[n] }));
  const coldest = byFreqDesc.slice(-5).reverse().map((n) => ({ n, count: freq[n] }));

  const overdue = Object.keys(lastSeenIdx)
    .map(Number)
    .sort((a, b) => lastSeenIdx[a] - lastSeenIdx[b])
    .slice(0, 5)
    .map((n) => ({ n, gap: total - 1 - lastSeenIdx[n] }));

  return { freq, hottest, coldest, overdue, total, expected };
}

// ---------------------------------------------------------------------------
// Number generation (all cosmetic - odds never change)
// ---------------------------------------------------------------------------
function pickRandom5() {
  const pool = [];
  for (let n = 1; n <= 39; n++) pool.push(n);
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, 5).sort((a, b) => a - b);
}

function pickBalanced5() {
  // A "smart-looking" pick: 3 odd / 2 even, spread low & high.
  // Purely cosmetic - it wins exactly as often as pickRandom5.
  const odds = [], evens = [];
  for (let n = 1; n <= 39; n++) (n % 2 ? odds : evens).push(n);
  const shuf = (a) => { for (let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];} return a; };
  shuf(odds); shuf(evens);
  const pick = [...odds.slice(0, 3), ...evens.slice(0, 2)];
  return pick.sort((a, b) => a - b);
}

const WHY_LINES = [
  "This mixes three odd and two even numbers, spread across low and high. That pattern shows up in most real draws — but so do thousands of others. It is not more likely to win.",
  "These are all 'average temperature' numbers, neither hot nor cold. That feels balanced. It changes nothing: still 1 in 575,757.",
  "Pure random pick, no pattern at all. This is the honest baseline every other method secretly matches.",
];

// ---------------------------------------------------------------------------
// Small UI atoms
// ---------------------------------------------------------------------------
function Ball({ n, tone }) {
  const cls = tone === "hot" ? "ball hot" : tone === "cold" ? "ball cold" : tone === "signal" ? "ball signal" : "ball";
  return <span className={cls}>{String(n).padStart(2, "0")}</span>;
}

function Section({ eyebrow, title, children }) {
  return (
    <section className="card">
      {eyebrow ? <div className="eyebrow">{eyebrow}</div> : null}
      {title ? <h2 className="cardTitle">{title}</h2> : null}
      {children}
    </section>
  );
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------
export default function App() {
  const [draws, setDraws] = useState(() => parseSeed(SEED));
  const [tab, setTab] = useState("moods");

  const stats = useMemo(() => computeStats(draws), [draws]);
  const latest = draws.length ? draws[draws.length - 1] : null;
  const staleDays = latest ? daysBetween(latest.date, todayISO()) : null;

  return (
    <div className="wrap">
      <header className="masthead">
        <div className="brandRow">
          <span className="brandMark">◇</span>
          <div>
            <div className="brand">Fantasy 5 Odds Lab</div>
            <div className="brandSub">California · pick 5 of 1–39 · one draw daily</div>
          </div>
        </div>
        <div className="oddsBanner">
          Every ticket is <b>1 in 575,757</b>. This app can’t change that — it just makes the guessing honest.
        </div>
      </header>

      <nav className="tabs">
        <button className={tab==="moods"?"tab on":"tab"} onClick={()=>setTab("moods")}>Number moods</button>
        <button className={tab==="pick"?"tab on":"tab"} onClick={()=>setTab("pick")}>Pick for me</button>
        <button className={tab==="scale"?"tab on":"tab"} onClick={()=>setTab("scale")}>The real odds</button>
        <button className={tab==="log"?"tab on":"tab"} onClick={()=>setTab("log")}>Draw log</button>
        <button className={tab==="money"?"tab on":"tab"} onClick={()=>setTab("money")}>Money tracker</button>
      </nav>

      {staleDays !== null && staleDays > 1 ? (
        <div className="stale">
          Newest draw on file is {prettyDate(latest.date)} — {staleDays} days ago. Add recent draws in the Draw log so the stats stay current.
        </div>
      ) : null}

      <main>
        {tab === "moods" && <Moods stats={stats} />}
        {tab === "pick" && <PickForMe />}
        {tab === "scale" && <RealOdds />}
        {tab === "log" && <DrawLog draws={draws} setDraws={setDraws} />}
        {tab === "money" && <MoneyTracker />}
      </main>

      <footer className="foot">
        <p><b>The one true thing.</b> Fantasy 5 is pari-mutuel and returns about 50¢ of every $1 to players as prizes. Over time, playing costs money — that’s the design. This app is a personal sandbox for curiosity, built to be honest. Not gambling advice. Verify numbers and prizes at <a className="link" href="https://www.calottery.com/en/draw-games/fantasy-5" target="_blank" rel="noopener noreferrer">calottery.com</a>.</p>
      </footer>
    </div>
  );
}

// --- Number moods -----------------------------------------------------------
function Moods({ stats }) {
  const { hottest, coldest, overdue, total, expected } = stats;
  return (
    <>
      <Section eyebrow={`Based on ${total} real draws`} title="Hottest numbers this year">
        <div className="balls">{hottest.map((x) => <Ball key={x.n} n={x.n} tone="hot" />)}</div>
        <div className="counts">{hottest.map((x)=>`${String(x.n).padStart(2,"0")}: ${x.count}×`).join("   ")}</div>
        <p className="debunk">
          These came up most often — but expected is about {expected.toFixed(0)}× each, and this much spread is exactly what randomness produces. A “hot” number is <b>not</b> more likely next draw. The machine has no memory.
        </p>
      </Section>

      <Section eyebrow={`Based on ${total} real draws`} title="Coldest numbers this year">
        <div className="balls">{coldest.map((x) => <Ball key={x.n} n={x.n} tone="cold" />)}</div>
        <div className="counts">{coldest.map((x)=>`${String(x.n).padStart(2,"0")}: ${x.count}×`).join("   ")}</div>
        <p className="debunk">
          Drawn least often so far. That does <b>not</b> mean they’re “due.” Each is exactly as likely as the hottest number above: 5 chances in 39 every single draw.
        </p>
      </Section>

      <Section eyebrow="Longest unseen" title="“Overdue” numbers">
        <div className="balls">{overdue.map((x) => <Ball key={x.n} n={x.n} tone="signal" />)}</div>
        <div className="counts">{overdue.map((x)=>`${String(x.n).padStart(2,"0")}: ${x.gap} draws ago`).join("   ")}</div>
        <p className="debunk">
          “Overdue” is the gambler’s fallacy in a nice outfit. A number skipping 25 draws is normal noise, not pressure building up. Its odds next draw are unchanged.
        </p>
      </Section>
    </>
  );
}

// --- Pick for me ------------------------------------------------------------
function PickForMe() {
  const [pick, setPick] = useState(null);
  const [why, setWhy] = useState("");
  const [mode, setMode] = useState("balanced");

  function generate() {
    let p, w;
    if (mode === "random") { p = pickRandom5(); w = WHY_LINES[2]; }
    else { p = pickBalanced5(); w = WHY_LINES[0]; }
    setPick(p); setWhy(w);
  }

  return (
    <Section eyebrow="One tap" title="Pick 5 numbers for me">
      <div className="segwrap">
        <button className={mode==="balanced"?"seg on":"seg"} onClick={()=>setMode("balanced")}>“Smart” pattern</button>
        <button className={mode==="random"?"seg on":"seg"} onClick={()=>setMode("random")}>Pure random</button>
      </div>

      <button className="bigBtn" onClick={generate}>Pick my numbers</button>

      {pick ? (
        <>
          <div className="balls big pickRow">{pick.map((n) => <Ball key={n} n={n} tone="signal" />)}</div>
          <p className="why">{why}</p>
          <div className="verdict">
            Odds for these 5 numbers: <b>1 in 575,757</b>. Same as any other 5. The two buttons above produce the exact same chance — the only difference is the story.
          </div>
        </>
      ) : (
        <p className="hint">Tap the button. Then read the note — that’s the actual point of this app.</p>
      )}
    </Section>
  );
}

// --- Real odds visualizer ---------------------------------------------------
function RealOdds() {
  const [revealed, setRevealed] = useState(false);
  return (
    <>
      <Section eyebrow="Make it physical" title="What “1 in 575,757” means">
        <p className="body">
          The number is easy to say and impossible to feel. Here are three ways to feel it:
        </p>
        <ul className="factlist">
          <li>Buy <b>one ticket every day</b> and, on average, you’d expect to hit all five about <b>once every 1,577 years</b>.</li>
          <li>Your odds of matching all five are close to <b>flipping a coin and getting heads 19 times in a row</b>.</li>
          <li>If each of the 575,757 combinations were a single second, playing them all would take about <b>6.7 days</b> of non-stop counting — and only one second wins.</li>
        </ul>
      </Section>

      <Section eyebrow="The four ways to win" title="Why 1 in 9 “any prize” is not what it sounds like">
        <p className="body">
          The overall “1 in 9” odds are real, but the common win is matching just two numbers — which pays a <b>free ticket</b>, not cash. The odds climb steeply for real money:
        </p>
        <table className="odds">
          <tbody>
            <tr><td>Match 5</td><td className="mono">1 in 575,757</td><td>jackpot</td></tr>
            <tr><td>Match 4</td><td className="mono">1 in 3,387</td><td>modest cash</td></tr>
            <tr><td>Match 3</td><td className="mono">1 in 103</td><td>small cash</td></tr>
            <tr><td>Match 2</td><td className="mono">1 in 10</td><td>free play</td></tr>
          </tbody>
        </table>
        <p className="debunk">Match-2 “free play” is what makes it feel like you win often. You’re mostly winning another chance to spend.</p>
      </Section>

      <Section eyebrow="The honest gut-check" title="Would a pattern ever help?">
        <button className="bigBtn ghost" onClick={()=>setRevealed(true)}>Show me the answer</button>
        {revealed ? (
          <p className="why">
            No. Not hot numbers, not overdue numbers, not odd/even mixes, not birthdays, not any system. All 575,757 combinations are equally likely every draw. The only things a pattern can change are (1) how many people you’d split a jackpot with, and (2) how clever you feel. Neither changes your odds of winning.
          </p>
        ) : null}
      </Section>
    </>
  );
}

// --- Draw log ---------------------------------------------------------------
function DrawLog({ draws, setDraws }) {
  const [date, setDate] = useState(todayISO());
  const [vals, setVals] = useState(["","","","",""]);
  const [err, setErr] = useState("");
  const [showAll, setShowAll] = useState(false);

  function setVal(i, v) {
    const next = vals.slice();
    next[i] = v.replace(/[^0-9]/g, "").slice(0, 2);
    setVals(next);
  }

  function addDraw() {
    setErr("");
    const nums = vals.map((v) => parseInt(v, 10));
    if (nums.some((n) => isNaN(n))) { setErr("Enter all five numbers."); return; }
    if (nums.some((n) => n < 1 || n > 39)) { setErr("Each number must be between 1 and 39."); return; }
    if (new Set(nums).size !== 5) { setErr("The five numbers must be different."); return; }
    if (draws.some((d) => d.date === date)) { setErr("There’s already a draw on that date."); return; }
    const entry = { date, nums: nums.slice().sort((a, b) => a - b) };
    const next = [...draws, entry].sort((a, b) => (a.date < b.date ? -1 : 1));
    setDraws(next);
    setVals(["","","","",""]);
  }

  function removeDraw(dateToRemove) {
    setDraws(draws.filter((d) => d.date !== dateToRemove));
  }

  const recent = draws.slice().reverse();
  const shown = showAll ? recent : recent.slice(0, 12);

  return (
    <>
      <Section eyebrow="Keep it current" title="Add a draw">
        <label className="lbl">Date</label>
        <input className="inp" type="date" value={date} onChange={(e)=>setDate(e.target.value)} />
        <label className="lbl">The five numbers (1–39)</label>
        <div className="fiveIn">
          {vals.map((v, i) => (
            <input key={i} className="numIn" inputMode="numeric" value={v}
              onChange={(e)=>setVal(i, e.target.value)} placeholder="—" aria-label={`Number ${i+1}`} />
          ))}
        </div>
        {err ? <div className="err">{err}</div> : null}
        <button className="bigBtn" onClick={addDraw}>Add this draw</button>
        <p className="hint">Added draws update every stat instantly, but reset if you close the app. To make them permanent, see <a className="link" href={README_URL} target="_blank" rel="noopener noreferrer">the README’s note on the SEED block</a>.</p>
      </Section>

      <Section eyebrow={`${draws.length} draws on file`} title="Draw history">
        <div className="logList">
          {shown.map((d) => (
            <div className="logRow" key={d.date}>
              <span className="logDate">{prettyDate(d.date)}</span>
              <span className="logNums">{d.nums.map((n)=><Ball key={n} n={n} />)}</span>
              <button className="delBtn" onClick={()=>removeDraw(d.date)} aria-label={`Remove draw from ${prettyDate(d.date)}`}>×</button>
            </div>
          ))}
        </div>
        {recent.length > 12 ? (
          <button className="bigBtn ghost" onClick={()=>setShowAll(!showAll)}>
            {showAll ? "Show less" : `Show all ${draws.length} draws`}
          </button>
        ) : null}
      </Section>
    </>
  );
}

// --- Money tracker ----------------------------------------------------------
function MoneyTracker() {
  const [spent, setSpent] = useState("");
  const [won, setWon] = useState("");

  const s = parseFloat(spent) || 0;
  const w = parseFloat(won) || 0;
  const net = w - s;
  const expectedReturn = s * 0.5;   // ~50% payout, verified
  const expectedLoss = s * 0.5;

  return (
    <>
      <Section eyebrow="Your real numbers" title="Bet / win / loss">
        <label className="lbl">Total you’ve spent on tickets ($)</label>
        <input className="inp" inputMode="decimal" value={spent} onChange={(e)=>setSpent(e.target.value.replace(/[^0-9.]/g,""))} placeholder="0" />
        <label className="lbl">Total you’ve won back ($)</label>
        <input className="inp" inputMode="decimal" value={won} onChange={(e)=>setWon(e.target.value.replace(/[^0-9.]/g,""))} placeholder="0" />

        <div className={net >= 0 ? "netBox up" : "netBox down"}>
          <div className="netLabel">Your net so far</div>
          <div className="netVal">{net >= 0 ? "+" : "−"}${Math.abs(net).toFixed(2)}</div>
        </div>
      </Section>

      <Section eyebrow="The house edge, stated plainly" title="What the math expects">
        <p className="body">
          California returns about <b>50¢ in prizes for every $1</b> of Fantasy 5 sales. So the expected value of ${s.toFixed(2)} in tickets is about:
        </p>
        <div className="edgeRow"><span>Expected prizes back</span><span className="mono">${expectedReturn.toFixed(2)}</span></div>
        <div className="edgeRow loss"><span>Expected long-run loss</span><span className="mono">−${expectedLoss.toFixed(2)}</span></div>
        <p className="debunk">
          Winning streaks happen and they’re fun. But the longer anyone plays, the closer results drift toward that expected loss. That’s not bad luck — it’s the game working as designed. If you play, treat the cost as the price of entertainment, not an investment.
        </p>
      </Section>
    </>
  );
}
