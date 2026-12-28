"use strict";

const fs = require("node:fs");
const vm = require("node:vm");

const source = fs.readFileSync("corcon-quantitative-lab.js", "utf8");
const errors = [];
const check = (condition, message) => { if (!condition) errors.push(message); };
const documentStub = { addEventListener() {} };
const windowStub = {};
const context = vm.createContext({ document: documentStub, window: windowStub, console });

try {
  vm.runInContext(source, context, { filename: "corcon-quantitative-lab.js", timeout: 5000 });
} catch (error) {
  errors.push("Quantitative Methods Lab could not initialize: " + error.message);
}

const math = windowStub.CorConQuantitativeMath;
check(Boolean(math), "Pure quantitative-method functions were not exposed for regression validation.");

if (math) {
  const close = (actual, expected, tolerance) =>
    Number.isFinite(actual) && Math.abs(actual - expected) <= tolerance;

  check(close(math.twoSidedTP(0, 10), 1, 1e-10),
    "Two-sided t probability at t=0 should equal 1.");
  check(close(math.twoSidedTP(2.2281388519649385, 10), 0.05, 2e-6),
    "Two-sided t probability does not match the 5% critical value for 10 degrees of freedom.");
  check(close(math.regularizedGammaQ(0.5, 1.920729410347062), 0.05, 2e-6),
    "Chi-square upper-tail probability does not match the 5% critical value for 1 degree of freedom.");
  check(close(math.fUpperP(1, 1, 10), 0.340893132302059, 2e-5),
    "F-distribution upper-tail probability failed its reference check.");
  check(close(math.inverseNormal(0.975), 1.959963986120195, 2e-6),
    "Inverse-normal approximation failed its 97.5th percentile reference check.");
  check(close(math.regularizedBeta(0.5, 1, 1), 0.5, 1e-10),
    "Regularized beta sanity check failed.");
  check(close(math.regularizedGammaQ(1, 0), 1, 1e-10),
    "Regularized gamma boundary check failed.");
}

for (const marker of [
  "Welch independent-samples t-test",
  "One-way ANOVA",
  "Chi-square test of independence",
  "Simple linear regression",
  "Simple logistic regression",
  "Two-group sample-size planning",
  "data-cqm-example",
  "Causal inference"
]) {
  check(source.includes(marker), "Quantitative Methods Lab feature marker is missing: " + marker + ".");
}

const index = fs.readFileSync("index.html", "utf8");
const loader = fs.readFileSync("supabase-auth.js", "utf8");
check(index.includes("corcon-quantitative-lab.css"),
  "Quantitative Methods Lab stylesheet is not loaded by the page.");
check(loader.includes('"corcon-quantitative-lab.js?v=corcon-quant-lab-20261228"'),
  "Quantitative Methods Lab is not loaded by the authenticated bootstrap.");

if (errors.length) {
  errors.forEach(error => console.error("[quantitative-lab-audit] FAIL: " + error));
  process.exit(1);
}

console.log("[quantitative-lab-audit] Six analyses, synthetic examples, caveats, and app integration verified.");
console.log("[quantitative-lab-audit] Distribution-function numerical reference checks passed.");
