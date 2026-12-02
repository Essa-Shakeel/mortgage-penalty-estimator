# Mortgage Penalty Estimator

Breaking your mortgage? Estimate 3 months' interest vs the IRD penalty before you call the bank.

**Live demo: [essa-shakeel.github.io/mortgage-penalty-estimator/](https://essa-shakeel.github.io/mortgage-penalty-estimator/)**

[![Mortgage Penalty Estimator screenshot](assets/preview.png)](https://essa-shakeel.github.io/mortgage-penalty-estimator/)

[![tests](https://github.com/Essa-Shakeel/mortgage-penalty-estimator/actions/workflows/test.yml/badge.svg)](https://github.com/Essa-Shakeel/mortgage-penalty-estimator/actions/workflows/test.yml) ![license: MIT](https://img.shields.io/badge/license-MIT-blue) ![dependencies: 0](https://img.shields.io/badge/dependencies-0-brightgreen)

Tool #27 of **[Finance 100](https://github.com/Essa-Shakeel/finance-100)**: 100 free, open-source money tools by [Essa Shakeel](https://www.essashakeel.com). Category: Housing & Real Estate.

## Features

- Three months of interest and interest rate differential (IRD) side by side
- Fixed rates pay the greater of the two, variable rates pay three months
- Comparison rate built from the posted rate less your original discount
- Floors IRD at zero when your rate is below the comparison rate
- Runs in your browser with nothing sent anywhere

## How it works

Three months' interest is `balance x contract rate x 3/12`. IRD is `balance x (contract rate - comparison rate) x months left / 12`, floored at zero, where the comparison rate is the posted rate less your original discount. A fixed-rate penalty is the greater of the two; a variable-rate penalty is three months of interest.

The full method, assumptions and limits are on the page under **How it works**.

## Run it locally

No build step and no dependencies. It is plain HTML, CSS and JavaScript modules.

```bash
git clone https://github.com/Essa-Shakeel/mortgage-penalty-estimator.git
cd mortgage-penalty-estimator
npx serve .            # or: python -m http.server 8000
```

Then open the URL it prints. Browsers block JavaScript modules on `file://`, so you need a local server rather than double-clicking `index.html`.

## Tests

```bash
node --test "test/*.test.mjs"
```

All the math lives in `js/calc.js` as pure functions with unit tests in `test/`. `js/app.js` connects them to the page, and GitHub Actions runs the tests on every push.

```
index.html        page and inputs
js/calc.js        the finance math (pure, tested)
js/app.js         UI wiring
js/fin.js         shared finance helpers (PMT, NPV, IRR, ...)
js/ui.js          formatting, forms, CSV, local storage
js/chart.js       tiny canvas charts, no libraries
test/             node:test unit tests
```

## Privacy

Everything runs in your browser. No accounts, no tracking, no server: nothing you type leaves your device.

## Disclaimer

This is an educational tool, not financial, tax, legal or investment advice. Check the results against official sources or a qualified professional before you make decisions. Government rates and limits change. They are editable in the tool, so verify them for the current year.

## Contributing

Issues and pull requests are welcome. Keep the zero-dependency approach and add a test for any change to `js/calc.js`.

## License

[MIT](LICENSE) © 2026 [Essa Shakeel](https://www.essashakeel.com)
