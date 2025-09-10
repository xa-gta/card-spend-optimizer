import { RulePack, evaluateReward, rewardToInr } from '../utils/rules.js';
export type GoalInput = { month: string; budget_inr: number; categories: Array<{name:string, expected_spend_inr:number}>; cards: Array<{id:string, name:string, rule:RulePack}>; };
export function allocateGoals(input: GoalInput) {
  const plan: any[] = [];
  for (const cat of input.categories) {
    let best: null | {cardId:string, cardName:string, value:number} = null;
    for (const card of input.cards) {
      const rew = evaluateReward(card.rule, {category: cat.name, amount_inr: cat.expected_spend_inr});
      const inr = rewardToInr(card.rule, rew);
      if (!best || inr > best.value) best = {cardId: card.id, cardName: card.name, value: inr};
    }
    if (best) {
      plan.push({ category: cat.name, target_amount_inr: cat.expected_spend_inr, recommended_card_id: best.cardId, recommended_card_name: best.cardName, expected_roi_inr: best.value });
    }
  }
  const totalExpectedValue = plan.reduce((s, p) => s + p.expected_roi_inr, 0);
  return { month: input.month, plan, totalExpectedValue };
}