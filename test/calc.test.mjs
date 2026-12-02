import { test } from 'node:test';
import assert from 'node:assert/strict';
import { threeMonthInterest, ird, analyze } from '../js/calc.js';

const near = (a, b, tol = 0.01) => assert.ok(Math.abs(a - b) <= tol, `expected ${b}, got ${a}`);

// Spec: 400,000 x 5% x 3/12 = 5,000.
test('spec: three months of interest on 400,000 at 5% is 5,000', () => {
  near(threeMonthInterest(400000, 5), 5000, 0.01);
});

// Spec: 400,000 x (5% - 3.5%) x 24/12 = 400,000 x 0.015 x 2 = 12,000.
test('spec: IRD on 400,000 at 5% against 3.5% with 24 months left is 12,000', () => {
  near(ird(400000, 5, 3.5, 24), 12000, 0.01);
});

// Fixed: the greater of IRD (12,000) and three months (5,000) is 12,000.
test('fixed rate pays the greater of IRD and three months: 12,000', () => {
  const r = analyze({ balance: 400000, rate: 5, type: 'fixed', monthsLeft: 24, postedComparison: 3.5, discount: 0 });
  near(r.penalty, 12000);
  assert.equal(r.method, 'IRD');
});

// Variable: three months' interest only, even though IRD would be 12,000.
test('variable rate pays three months of interest: 5,000', () => {
  const r = analyze({ balance: 400000, rate: 5, type: 'variable', monthsLeft: 24, postedComparison: 3.5, discount: 0 });
  near(r.penalty, 5000);
  assert.equal(r.method, 'three months');
});

// Posted 4.0% less a 0.5% original discount is a 3.5% comparison, so the IRD is 12,000 again.
test('discount comes off the posted rate: posted 4.0 with 0.5 discount is a 3.5 comparison', () => {
  const r = analyze({ balance: 400000, rate: 5, type: 'fixed', monthsLeft: 24, postedComparison: 4, discount: 0.5 });
  near(r.comparison, 3.5, 1e-9);
  near(r.penalty, 12000);
});

// Contract 3.0% is below the 3.5% comparison, so IRD is negative and floors at 0.
// The penalty is then three months: 400,000 x 3% x 3/12 = 3,000.
test('IRD never goes negative: a rate below the comparison pays three months: 3,000', () => {
  assert.equal(ird(400000, 3, 3.5, 24), 0);
  near(analyze({ balance: 400000, rate: 3, type: 'fixed', monthsLeft: 24, postedComparison: 3.5 }).penalty, 3000);
});

// Realistic: 470,000 at 4.39%, 30 months left, posted 4.99 less 1.10 discount = 3.89 comparison.
// IRD = 470,000 x 0.50% x 30/12 = 5,875. Three months = 470,000 x 4.39% x 3/12 = 470,000 x 0.010975 = 5,158.25. IRD is greater.
test('realistic Windsor-sized loan: IRD of 5,875 beats three months of 5,158.25', () => {
  const r = analyze({ balance: 470000, rate: 4.39, type: 'fixed', monthsLeft: 30, postedComparison: 4.99, discount: 1.1 });
  near(r.threeMonth, 5158.25, 0.01);
  near(r.ird, 5875, 0.01);
  near(r.penalty, 5875, 0.01);
});

// Edge: an empty form gives 0, never NaN.
test('empty form gives a zero penalty', () => {
  const r = analyze({});
  assert.equal(r.penalty, 0);
  assert.equal(r.threeMonth, 0);
});
