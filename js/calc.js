// Mortgage prepayment penalty: three months' interest versus interest rate differential (IRD).
// Pure math, no DOM: unit-tested in Node. Rates are percents (5 = 5%), as in the form.
import { round2 } from './fin.js';

/** Three months of interest on the balance at the contract rate. */
export function threeMonthInterest(balance, contractPct) {
  return (balance * (contractPct / 100) * 3) / 12;
}

/** Interest rate differential: the rate gap over the months left in the term. Never negative. */
export function ird(balance, contractPct, comparisonPct, monthsLeft) {
  const gap = contractPct - comparisonPct;
  return Math.max(0, (balance * (gap / 100) * monthsLeft) / 12);
}

/**
 * @param {{balance:number, rate:number, type:string, monthsLeft:number, postedComparison:number, discount:number}} inp
 *   postedComparison is the bank's posted rate for the remaining term; discount is the discount you got at signing.
 *   Banks subtract your original discount from the posted rate to get the comparison rate.
 */
export function analyze(inp = {}) {
  const n = (v) => Math.max(0, Number(v) || 0);
  const balance = n(inp.balance);
  const rate = n(inp.rate);
  const monthsLeft = n(inp.monthsLeft);
  const comparison = Math.max(0, n(inp.postedComparison) - n(inp.discount));

  const threeMonth = threeMonthInterest(balance, rate);
  const differential = ird(balance, rate, comparison, monthsLeft);
  // Variable loans pay three months' interest. Fixed loans pay the greater of the two.
  const fixed = inp.type !== 'variable';
  const penalty = fixed ? Math.max(threeMonth, differential) : threeMonth;
  return {
    comparison,
    threeMonth: round2(threeMonth),
    ird: round2(differential),
    penalty: round2(penalty),
    method: fixed && differential > threeMonth ? 'IRD' : 'three months',
  };
}
