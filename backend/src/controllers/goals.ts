import { Router } from 'express';
import fs from 'fs';
import path from 'path';
import { loadRulePacks } from '../utils/rules.js';
import { allocateGoals } from '../services/goals.js';
export const goalsRouter = Router();
goalsRouter.post('/:month', (req, res) => {
  const month = req.params.month;
  const budget_inr = Number(req.body?.budget_inr ?? 20000);
  const rules = loadRulePacks();
  const cards = [
    { id: 'cardA', name: 'Generic Cashback 1.5%', rule: rules['Generic Cashback 1.5%'] },
    { id: 'cardB', name: 'Dining Boost 5% up to ₹5k/mo', rule: rules['Dining Boost 5% up to ₹5k/mo'] }
  ];
  const p = path.resolve('./data/last_upload.json');
  const categories = fs.existsSync(p) ? Object.entries(
    JSON.parse(fs.readFileSync(p,'utf-8')).txns.reduce((acc:any,t:any)=>{acc[t.category]=(acc[t.category]||0)+t.amount_inr; return acc;}, {})
  ).map(([name, amount]:any)=>({name, expected_spend_inr: amount})) : [
    {name:'groceries', expected_spend_inr: 6000},
    {name:'dining', expected_spend_inr: 4000},
    {name:'fuel', expected_spend_inr: 3000},
    {name:'shopping', expected_spend_inr: 7000}
  ];
  const plan = allocateGoals({ month, budget_inr, categories, cards });
  res.json(plan);
});