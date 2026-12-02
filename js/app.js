// UI wiring for the Mortgage Penalty Estimator. Math lives in calc.js.
import { $, money, pct, readForm, onInput, kpis, table, ready } from './ui.js';
import { analyze } from './calc.js';

function render() {
  const inp = readForm($('#inputs'));
  const r = analyze(inp);

  kpis($('#kpis'), [
    { label: 'Estimated penalty', value: money(r.penalty), tone: 'main' },
    { label: 'Three months of interest', value: money(r.threeMonth) },
    { label: 'Interest rate differential', value: money(r.ird) },
    { label: 'Comparison rate used', value: pct(r.comparison / 100, 2) },
  ]);

  $('#verdict').textContent = inp.type === 'variable'
    ? `Variable rate: the penalty is three months of interest, ${money(r.penalty)}.`
    : `Fixed rate: the penalty is the greater of three months of interest (${money(r.threeMonth)}) and the IRD (${money(r.ird)}), so ${money(r.penalty)}.`;

  table($('#table'), ['Method', 'Penalty'], [
    ['Three months of interest', money(r.threeMonth)],
    ['Interest rate differential', money(r.ird)],
    ['Penalty used (' + r.method + ')', money(r.penalty)],
  ], { num: [1], highlight: [r.method === 'IRD' ? 1 : 0] });
}

onInput($('#inputs'), render);
render();
ready();
