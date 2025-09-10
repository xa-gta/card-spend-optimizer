import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

export type RulePack = {
  card_product: string;
  version: string;
  currency: 'points' | 'cashback' | string;
  base_value_per_point_in_inr?: number | null;
  base_earn_rate_percent: number;
  category_multipliers: Record<string, number>;
  monthly_caps: Record<string, { cap_inr: number; cap_benefit_inr?: number }>;
  exclusions: string[];
  milestones: Array<{ name: string; threshold_inr: number; benefit_inr: number }>;
  cycle_day: number;
};

// ESM-safe __dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export function loadRulePacks(): Record<string, RulePack> {
  // ../utils/../../shared/rules
  const base = path.resolve(__dirname, '../../../shared/rules');
  const out: Record<string, RulePack> = {};
  for (const file of fs.readdirSync(base)) {
    const data = JSON.parse(fs.readFileSync(path.join(base, file), 'utf-8'));
    out[data.card_product] = data;
  }
  return out;
}

export function evaluateReward(rule: RulePack, txn: { category: string; amount_inr: number }) {
  const baseEarn = (txn.amount_inr * rule.base_earn_rate_percent) / 100;
  const catMult = rule.category_multipliers[txn.category] || 0;
  const catEarn = (txn.amount_inr * catMult) / 100;
  let effective = Math.max(baseEarn, catEarn);

  const cap = rule.monthly_caps[txn.category];
  if (cap && txn.amount_inr > cap.cap_inr) {
    const cappedAmount = cap.cap_inr;
    const uncappedAmount = Math.max(0, txn.amount_inr - cappedAmount);
    const cappedEarn = (cappedAmount * (catMult || rule.base_earn_rate_percent)) / 100;
    const uncappedEarn = (uncappedAmount * rule.base_earn_rate_percent) / 100;
    effective = cappedEarn + uncappedEarn;
    if (cap.cap_benefit_inr !== undefined) {
      effective = Math.min(effective, cap.cap_benefit_inr);
    }
  }
  return effective;
}

export function rewardToInr(rule: RulePack, reward: number) {
  if (rule.currency === 'cashback') return reward;
  const val = rule.base_value_per_point_in_inr ?? 0.25;
  return reward * val;
}
