import { Router } from 'express';
import fs from 'fs';
import path from 'path';
export const analyticsRouter = Router();
analyticsRouter.get('/summary', (_req, res) => {
  const p = path.resolve('./data/last_upload.json');
  if (!fs.existsSync(p)) return res.json({txns:0, categories:[], total_spend:0});
  const data = JSON.parse(fs.readFileSync(p,'utf-8'));
  const byCat:any = {};
  let total = 0;
  for (const t of data.txns) {
    byCat[t.category] = (byCat[t.category]||0)+ t.amount_inr;
    total += t.amount_inr;
  }
  const categories = Object.entries(byCat).map(([name, amount])=>({name, amount_inr: amount}));
  res.json({ txns: data.txns.length, total_spend: total, categories });
});