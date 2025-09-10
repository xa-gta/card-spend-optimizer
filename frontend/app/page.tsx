'use client';
import React, { useState } from 'react';
export default function Home() {
  const [file, setFile] = useState<File|null>(null);
  const [preview, setPreview] = useState<any>(null);
  const [summary, setSummary] = useState<any>(null);
  const [plan, setPlan] = useState<any>(null);
  const backend = process.env.NEXT_PUBLIC_BACKEND || 'http://localhost:4000';
  async function upload() { if (!file) return; const fd = new FormData(); fd.append('file', file); const res = await fetch(backend + '/upload', { method:'POST', body: fd }); const j = await res.json(); setPreview(j); }
  async function fetchSummary() { const res = await fetch(backend + '/analytics/summary'); setSummary(await res.json()); }
  async function fetchGoals() { const res = await fetch(backend + '/goals/2025-09', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({budget_inr: 25000}) }); setPlan(await res.json()); }
  return (<main style={{padding:24, fontFamily:'ui-sans-serif'}}>
    <h1>Card Spend Optimizer</h1>
    <section style={{marginTop:16}}><input type="file" onChange={(e)=> setFile(e.target.files?.[0] ?? null)} /><button onClick={upload} style={{marginLeft:8}}>Upload</button></section>
    {preview && <pre style={{background:'#f6f6f6', padding:12, marginTop:12}}>{JSON.stringify(preview, null, 2)}</pre>}
    <section style={{marginTop:16}}><button onClick={fetchSummary}>Get Analytics Summary</button>{summary && <pre style={{background:'#f6f6f6', padding:12, marginTop:12}}>{JSON.stringify(summary, null, 2)}</pre>}</section>
    <section style={{marginTop:16}}><button onClick={fetchGoals}>Generate Next-Month Plan</button>{plan && <pre style={{background:'#f6f6f6', padding:12, marginTop:12}}>{JSON.stringify(plan, null, 2)}</pre>}</section>
    <p style={{marginTop:24}}>Tip: If you don't upload a file, backend uses a built-in fixture.</p>
  </main>); }