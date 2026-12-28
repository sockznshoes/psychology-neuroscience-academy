"use strict";

/* CorCon Quantitative Methods Lab
 * Design-matched analysis for teaching with transparent assumptions.
 * This module only uses in-browser calculations and synthetic/user-entered values.
 */
(() => {
  const $ = (selector, root = document) => root.querySelector(selector);
  const escape = value => String(value ?? "").replace(/[&<>"']/g, c => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
  })[c]);
  const format = value => Number.isFinite(value)
    ? (Math.abs(value) >= 1e5 || (Math.abs(value) > 0 && Math.abs(value) < 1e-4)
      ? value.toExponential(3) : Number(value.toFixed(4)).toString())
    : "Not defined";
  const parseNumbers = raw => String(raw || "").trim()
    ? String(raw).trim().split(/[,;\s]+/).filter(Boolean).map(Number)
    : [];
  const mean = values => values.reduce((sum, value) => sum + value, 0) / values.length;
  const variance = values => {
    const m = mean(values);
    return values.reduce((sum, value) => sum + (value - m) ** 2, 0) / (values.length - 1);
  };
  const valid = values => values.length >= 2 && values.length <= 5000 && values.every(Number.isFinite);

  // Lanczos log-gamma approximation used by the regularized beta/gamma functions.
  function logGamma(z) {
    const coefficients = [
      676.5203681218851, -1259.1392167224028, 771.3234287776531,
      -176.6150291621406, 12.507343278686905, -0.13857109526572012,
      9.984369578019572e-6, 1.5056327351493116e-7
    ];
    if (z < 0.5) return Math.log(Math.PI) - Math.log(Math.sin(Math.PI * z)) - logGamma(1 - z);
    z -= 1;
    let x = 0.99999999999980993;
    coefficients.forEach((coefficient, index) => { x += coefficient / (z + index + 1); });
    const t = z + coefficients.length - 0.5;
    return 0.5 * Math.log(2 * Math.PI) + (z + 0.5) * Math.log(t) - t + Math.log(x);
  }

  function betaFraction(a, b, x) {
    const maxIterations = 250, epsilon = 3e-14, tiny = 1e-300;
    const qab = a + b, qap = a + 1, qam = a - 1;
    let c = 1, d = 1 - qab * x / qap;
    if (Math.abs(d) < tiny) d = tiny;
    d = 1 / d;
    let h = d;
    for (let m = 1; m <= maxIterations; m++) {
      const m2 = 2 * m;
      let aa = m * (b - m) * x / ((qam + m2) * (a + m2));
      d = 1 + aa * d; if (Math.abs(d) < tiny) d = tiny;
      c = 1 + aa / c; if (Math.abs(c) < tiny) c = tiny;
      d = 1 / d; h *= d * c;
      aa = -(a + m) * (qab + m) * x / ((a + m2) * (qap + m2));
      d = 1 + aa * d; if (Math.abs(d) < tiny) d = tiny;
      c = 1 + aa / c; if (Math.abs(c) < tiny) c = tiny;
      d = 1 / d;
      const delta = d * c;
      h *= delta;
      if (Math.abs(delta - 1) < epsilon) break;
    }
    return h;
  }

  function regularizedBeta(x, a, b) {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    const front = Math.exp(logGamma(a + b) - logGamma(a) - logGamma(b) + a * Math.log(x) + b * Math.log1p(-x));
    if (x < (a + 1) / (a + b + 2)) return front * betaFraction(a, b, x) / a;
    return 1 - front * betaFraction(b, a, 1 - x) / b;
  }

  function regularizedGammaQ(a, x) {
    if (x <= 0) return 1;
    if (a <= 0 || x < 0) return NaN;
    const gln = logGamma(a), maxIterations = 500, epsilon = 3e-14, tiny = 1e-300;
    if (x < a + 1) {
      let sum = 1 / a, delta = sum, ap = a;
      for (let n = 1; n <= maxIterations; n++) {
        ap += 1; delta *= x / ap; sum += delta;
        if (Math.abs(delta) < Math.abs(sum) * epsilon) break;
      }
      const p = sum * Math.exp(-x + a * Math.log(x) - gln);
      return Math.max(0, Math.min(1, 1 - p));
    }
    let b = x + 1 - a, c = 1 / tiny, d = 1 / Math.max(tiny, b), h = d;
    for (let i = 1; i <= maxIterations; i++) {
      const an = -i * (i - a);
      b += 2;
      d = an * d + b; if (Math.abs(d) < tiny) d = tiny;
      c = b + an / c; if (Math.abs(c) < tiny) c = tiny;
      d = 1 / d;
      const delta = d * c;
      h *= delta;
      if (Math.abs(delta - 1) < epsilon) break;
    }
    return Math.max(0, Math.min(1, Math.exp(-x + a * Math.log(x) - gln) * h));
  }

  function tTwoSidedP(t, df) {
    return regularizedBeta(df / (df + t * t), df / 2, 0.5);
  }
  function tCritical95(df) {
    let low = 0, high = 100;
    for (let i = 0; i < 90; i++) {
      const mid = (low + high) / 2;
      if (tTwoSidedP(mid, df) > 0.05) low = mid; else high = mid;
    }
    return (low + high) / 2;
  }
  function fUpperP(f, d1, d2) {
    if (!Number.isFinite(f) || f < 0) return NaN;
    return regularizedBeta(d2 / (d2 + d1 * f), d2 / 2, d1 / 2);
  }

  function inverseNormalQuantile(p) {
    if (!(p > 0 && p < 1)) return NaN;
    const a=[-39.69683028665376,220.9460984245205,-275.9285104469687,138.357751867269,-30.66479806614716,2.506628277459239];
    const b=[-54.47609879822406,161.5858368580409,-155.6989798598866,66.80131188771972,-13.28068155288572];
    const c=[-0.007784894002430293,-0.3223964580411365,-2.400758277161838,-2.549732539343734,4.374664141464968,2.938163982698783];
    const d=[0.007784695709041462,0.3224671290700398,2.445134137142996,3.754408661907416];
    const plow=0.02425, phigh=1-plow;
    if(p<plow){const q=Math.sqrt(-2*Math.log(p));return (((((c[0]*q+c[1])*q+c[2])*q+c[3])*q+c[4])*q+c[5])/((((d[0]*q+d[1])*q+d[2])*q+d[3])*q+1);}
    if(p>phigh){const q=Math.sqrt(-2*Math.log(1-p));return -(((((c[0]*q+c[1])*q+c[2])*q+c[3])*q+c[4])*q+c[5])/((((d[0]*q+d[1])*q+d[2])*q+d[3])*q+1);}
    const q=p-.5,r=q*q;
    return (((((a[0]*r+a[1])*r+a[2])*r+a[3])*r+a[4])*r+a[5])*q/(((((b[0]*r+b[1])*r+b[2])*r+b[3])*r+b[4])*r+1);
  }

  function mount() {
    const root = $("#statistics-app");
    if (!root || root.dataset.corconQuantLab === "ready") return;
    root.dataset.corconQuantLab = "ready";

    const panel = document.createElement("section");
    panel.className = "pnra-suite-panel cqm-panel";
    panel.innerHTML = `
      <p class="pnra-suite-count">CORCON QUANTITATIVE METHODS</p>
      <h2>Inference &amp; Modeling Studio</h2>
      <p class="cqm-intro">Choose an analysis that matches the design. Enter fictional or appropriately authorized data, inspect assumptions, and report estimates with uncertainty. These tools are instructional calculators, not substitutes for a validated statistical package or methodological review.</p>
      <div class="cqm-controls">
        <label class="cqm-select-label">Analysis
          <select id="cqm-method">
            <option value="welch">Welch independent-samples t-test</option>
            <option value="anova">One-way ANOVA</option>
            <option value="chisquare">Chi-square test of independence</option>
            <option value="regression">Simple linear regression</option>
            <option value="logistic">Simple logistic regression</option>
            <option value="power">Two-group sample-size planning</option>
          </select>
        </label>
      </div>
      <div id="cqm-inputs" class="cqm-inputs"></div>
      <button type="button" id="cqm-calculate" class="pnra-suite-button">Run analysis</button>
      <div id="cqm-results" class="cqm-results" role="status" aria-live="polite" aria-atomic="true"></div>
      <div class="cqm-examples">
        <strong>Practice datasets</strong>
        <p>Choose a synthetic example to populate a method's fields. All generated values are fictional.</p>
        <div class="cqm-example-buttons">
          <button type="button" class="pnra-suite-button secondary" data-cqm-example="welch">Group comparison</button>
          <button type="button" class="pnra-suite-button secondary" data-cqm-example="anova">Three groups</button>
          <button type="button" class="pnra-suite-button secondary" data-cqm-example="chisquare">Categorical table</button>
          <button type="button" class="pnra-suite-button secondary" data-cqm-example="regression">Regression</button>
          <button type="button" class="pnra-suite-button secondary" data-cqm-example="logistic">Binary outcome</button>
        </div>
      </div>
      <p class="cqm-caveat">Interpret results within the study design. A statistically significant result does not automatically imply a large, useful, unbiased, or causal effect. Do not enter identifying or sensitive participant information.</p>`;

    root.append(panel);
    const method = $("#cqm-method", panel), inputs = $("#cqm-inputs", panel), results = $("#cqm-results", panel);
    function field(label, name, placeholder, multiline = true) {
      const wrap = document.createElement("label"); wrap.className = "cqm-field";
      const title = document.createElement("span"); title.textContent = label;
      const input = multiline ? document.createElement("textarea") : document.createElement("input");
      input.name = name; input.placeholder = placeholder;
      if (multiline) input.rows = 3; else input.type = "text";
      wrap.append(title, input); return wrap;
    }
    function showError(message) {
      results.replaceChildren();
      const p = document.createElement("p"); p.className = "cqm-error"; p.setAttribute("role", "alert"); p.textContent = message; results.append(p);
    }
    function resultTable(items) {
      const grid = document.createElement("div"); grid.className = "cqm-result-grid";
      items.forEach(([label, value]) => {
        const card = document.createElement("article"); card.className = "pnra-suite-card";
        const key = document.createElement("span"); key.className = "pnra-suite-count"; key.textContent = label;
        const val = document.createElement("strong"); val.textContent = value;
        card.append(key, val); grid.append(card);
      });
      results.append(grid);
    }
    function drawFields() {
      inputs.replaceChildren();
      const mode = method.value;
      if (mode === "welch") inputs.append(field("Group A observations", "a", "Example: 12, 14, 15, 17, 19"), field("Group B observations", "b", "Example: 10, 11, 13, 14, 16"));
      if (mode === "anova") inputs.append(field("Groups (one group per line; comma-separated values)", "groups", "12, 14, 15\n10, 11, 13\n15, 16, 18"));
      if (mode === "chisquare") inputs.append(field("Observed frequency table (one row per line; comma-separated counts)", "table", "18, 12\n10, 20"));
      if (mode === "regression") inputs.append(field("Predictor X values", "x", "1, 2, 3, 4, 5"), field("Outcome Y values in matching order", "y", "2, 3, 5, 4, 7"));
      if (mode === "logistic") inputs.append(field("Predictor X values", "x", "1, 2, 3, 4, 5, 6"), field("Binary outcome Y values (0 or 1)", "y", "0, 0, 0, 1, 1, 1"));
      if (mode === "power") inputs.append(field("Target standardized mean difference (Cohen's d)", "d", "0.4", false), field("Desired power (e.g. 0.80)", "power", "0.80", false), field("Two-sided alpha (e.g. 0.05)", "alpha", "0.05", false));
      results.replaceChildren();
    }
    function values(name) {
      const input = inputs.querySelector('[name="' + name + '"]');
      return input ? input.value : "";
    }
    function checkNumbers(data, label, min = 2, max = 5000) {
      if (data.length < min || data.length > max || data.some(value => !Number.isFinite(value))) throw new Error(label + " must contain " + min + " to " + max + " valid numeric observations.");
    }

    function runWelch() {
      const a = parseNumbers(values("a")), b = parseNumbers(values("b"));
      checkNumbers(a, "Group A"); checkNumbers(b, "Group B");
      const ma = mean(a), mb = mean(b), va = variance(a), vb = variance(b);
      const se = Math.sqrt(va / a.length + vb / b.length);
      if (!se) throw new Error("The standard error is zero; the comparison is undefined for these data.");
      const t = (ma - mb) / se;
      const df = (va / a.length + vb / b.length) ** 2 /
        ((va / a.length) ** 2 / (a.length - 1) + (vb / b.length) ** 2 / (b.length - 1));
      const p = tTwoSidedP(t, df), critical = tCritical95(df);
      const lower = (ma - mb) - critical * se, upper = (ma - mb) + critical * se;
      resultTable([
        ["Group A mean", format(ma)], ["Group B mean", format(mb)],
        ["Mean difference (A − B)", format(ma - mb)], ["Welch t", format(t)],
        ["Degrees of freedom", format(df)], ["Two-sided p-value", format(p)],
        ["95% CI for mean difference", format(lower) + " to " + format(upper)]
      ]);
      const note = document.createElement("p"); note.className = "cqm-method-note";
      note.textContent = "Welch's test does not assume equal group variances. It assumes independent observations within and between groups and an appropriate sampling model. The interval describes uncertainty in the mean difference under those assumptions; p is not the probability that the null hypothesis is true.";
      results.append(note);
    }

    function runAnova() {
      const groups = values("groups").split(/\n+/).map(line => parseNumbers(line)).filter(group => group.length);
      if (groups.length < 3 || groups.length > 20) throw new Error("Enter 3 to 20 non-empty groups, one per line.");
      groups.forEach((group, index) => checkNumbers(group, "Group " + (index + 1)));
      const all = groups.flat(), grand = mean(all), k = groups.length, n = all.length;
      const between = groups.reduce((sum, group) => sum + group.length * (mean(group) - grand) ** 2, 0);
      const within = groups.reduce((sum, group) => sum + group.reduce((total, value) => total + (value - mean(group)) ** 2, 0), 0);
      const df1 = k - 1, df2 = n - k, msBetween = between / df1, msWithin = within / df2;
      if (msWithin === 0) throw new Error("Within-group variance is zero; the F ratio cannot be interpreted.");
      const f = msBetween / msWithin, p = fUpperP(f, df1, df2);
      resultTable([
        ["Groups", String(k)], ["Total observations", String(n)],
        ["Between-group SS", format(between)], ["Within-group SS", format(within)],
        ["F statistic", format(f)], ["df (between, within)", df1 + ", " + df2],
        ["Upper-tail p-value", format(p)]
      ]);
      const means = document.createElement("p"); means.className = "cqm-method-note";
      means.textContent = "Group means: " + groups.map((group, i) => "G" + (i + 1) + " = " + format(mean(group))).join(" · ") +
        ". A significant omnibus result indicates that not all group means are equal under the model; it does not identify which groups differ. Planned contrasts or multiplicity-adjusted post-hoc comparisons are separate analyses.";
      results.append(means);
    }

    function runChiSquare() {
      const rows = values("table").split(/\n+/).filter(line => line.trim()).map(line => line.split(/[,;\s]+/).filter(Boolean).map(Number));
      if (rows.length < 2 || rows.length > 30) throw new Error("Enter a table with 2 to 30 rows.");
      const cols = rows[0].length;
      if (cols < 2 || cols > 30 || rows.some(row => row.length !== cols || row.some(value => !Number.isFinite(value) || value < 0))) {
        throw new Error("Every row must contain the same number of nonnegative observed counts, with at least two columns.");
      }
      const rowTotals = rows.map(row => row.reduce((sum, value) => sum + value, 0));
      const colTotals = Array(cols).fill(0);
      rows.forEach(row => row.forEach((value, index) => { colTotals[index] += value; }));
      const total = rowTotals.reduce((sum, value) => sum + value, 0);
      if (!total || rowTotals.some(value => value === 0) || colTotals.some(value => value === 0)) throw new Error("Every row and column must have a positive total.");
      let statistic = 0, minExpected = Infinity;
      rows.forEach((row, i) => row.forEach((observed, j) => {
        const expected = rowTotals[i] * colTotals[j] / total;
        minExpected = Math.min(minExpected, expected);
        statistic += (observed - expected) ** 2 / expected;
      }));
      const df = (rows.length - 1) * (cols - 1), p = regularizedGammaQ(df / 2, statistic / 2);
      resultTable([
        ["Total observations", format(total)], ["Rows × columns", rows.length + " × " + cols],
        ["Chi-square statistic", format(statistic)], ["Degrees of freedom", String(df)],
        ["Upper-tail p-value", format(p)], ["Smallest expected count", format(minExpected)]
      ]);
      const note = document.createElement("p"); note.className = "cqm-method-note";
      note.textContent = minExpected < 5
        ? "At least one expected count is below 5. The usual chi-square approximation may be unreliable; consider an exact or simulation-based method appropriate to the table and design."
        : "The smallest expected count is at least 5, but independence, sampling design, and the table's category definitions still require review. Statistical association does not establish causation.";
      results.append(note);
    }

    function runRegression() {
      const x = parseNumbers(values("x")), y = parseNumbers(values("y"));
      checkNumbers(x, "Predictor X", 3); checkNumbers(y, "Outcome Y", 3);
      if (x.length !== y.length) throw new Error("X and Y must contain the same number of paired observations.");
      const mx = mean(x), my = mean(y);
      const ssx = x.reduce((sum, value) => sum + (value - mx) ** 2, 0);
      if (!ssx) throw new Error("The predictor has no variation.");
      const slope = x.reduce((sum, value, index) => sum + (value - mx) * (y[index] - my), 0) / ssx;
      const intercept = my - slope * mx;
      const residuals = y.map((value, index) => value - (intercept + slope * x[index]));
      const sse = residuals.reduce((sum, value) => sum + value ** 2, 0);
      const sst = y.reduce((sum, value) => sum + (value - my) ** 2, 0);
      const r2 = sst ? 1 - sse / sst : NaN;
      const residualSe = x.length > 2 ? Math.sqrt(sse / (x.length - 2)) : NaN;
      const correlation = Math.sign(slope) * Math.sqrt(Math.max(0, Math.min(1, r2)));
      resultTable([
        ["Observations", String(x.length)], ["Slope", format(slope)],
        ["Intercept", format(intercept)], ["Pearson r", format(correlation)],
        ["R²", format(r2)], ["Residual standard error", format(residualSe)],
        ["Residual sum of squares", format(sse)]
      ]);
      const note = document.createElement("p"); note.className = "cqm-method-note";
      note.textContent = "Model: ŷ = " + format(intercept) + " + " + format(slope) + "X. R² describes the proportion of sample outcome variation accounted for by this fitted linear model. Inspect residual patterns, influential observations, nonlinearity, independence, and predictor range. Regression does not by itself establish causation.";
      results.append(note);
    }

    function runLogistic() {
      const x = parseNumbers(values("x")), y = parseNumbers(values("y"));
      checkNumbers(x, "Predictor X", 8); checkNumbers(y, "Binary outcome Y", 8);
      if (x.length !== y.length) throw new Error("X and Y must contain the same number of observations.");
      if (y.some(value => value !== 0 && value !== 1) || new Set(y).size !== 2) throw new Error("The outcome must contain both 0 and 1 values only.");
      const mx = mean(x), sx = Math.sqrt(variance(x));
      if (!sx) throw new Error("The predictor has no variation.");
      const z = x.map(value => (value - mx) / sx);
      let beta0 = 0, beta1 = 0, converged = false, separation = false;
      const sigmoid = value => value >= 0 ? 1 / (1 + Math.exp(-value)) : Math.exp(value) / (1 + Math.exp(value));
      for (let iteration = 0; iteration < 100; iteration++) {
        let g0 = 0, g1 = 0, h00 = 0, h01 = 0, h11 = 0;
        z.forEach((value, index) => {
          const probability = sigmoid(beta0 + beta1 * value);
          const weight = Math.max(1e-10, probability * (1 - probability));
          const residual = y[index] - probability;
          g0 += residual; g1 += residual * value;
          h00 += weight; h01 += weight * value; h11 += weight * value * value;
        });
        const determinant = h00 * h11 - h01 * h01;
        if (Math.abs(determinant) < 1e-12) { separation = true; break; }
        const step0 = (h11 * g0 - h01 * g1) / determinant;
        const step1 = (h00 * g1 - h01 * g0) / determinant;
        beta0 += step0; beta1 += step1;
        if (!Number.isFinite(beta0) || !Number.isFinite(beta1) || Math.abs(beta0) > 30 || Math.abs(beta1) > 30) { separation = true; break; }
        if (Math.max(Math.abs(step0), Math.abs(step1)) < 1e-8) { converged = true; break; }
      }
      if (separation || !converged) throw new Error("The logistic model did not converge reliably. Complete or quasi-complete separation, small samples, or a poorly distributed predictor may be present. Use a validated statistical package and an appropriate penalized or alternative model.");
      const rawSlope = beta1 / sx, rawIntercept = beta0 - beta1 * mx / sx;
      const likelihood = y.reduce((sum, value, index) => {
        const p = Math.min(1 - 1e-12, Math.max(1e-12, sigmoid(beta0 + beta1 * z[index])));
        return sum + value * Math.log(p) + (1 - value) * Math.log(1 - p);
      }, 0);
      const llNull = y.reduce((sum, value) => sum + value * Math.log(mean(y)) + (1 - value) * Math.log(1 - mean(y)), 0);
      resultTable([
        ["Observations", String(x.length)], ["Intercept (log-odds)", format(rawIntercept)],
        ["Slope per X unit (log-odds)", format(rawSlope)], ["Odds ratio per X unit", format(Math.exp(rawSlope))],
        ["Log likelihood", format(likelihood)], ["Null-model log likelihood", format(llNull)],
        ["Likelihood-ratio statistic", format(2 * (likelihood - llNull))]
      ]);
      const note = document.createElement("p"); note.className = "cqm-method-note";
      note.textContent = "This is an unpenalized simple logistic model with one predictor, fit by Newton iteration. The odds ratio is conditional on this model and is not a risk ratio or causal effect. The calculator does not provide robust standard errors, confidence intervals, calibration diagnostics, or validation; use a validated package for research reporting.";
      results.append(note);
    }

    function inverseNormal(p) {
      // Acklam's approximation.
      if (!(p > 0 && p < 1)) return NaN;
      const a=[-39.69683028665376,220.9460984245205,-275.9285104469687,138.357751867269,-30.66479806614716,2.506628277459239];
      const b=[-54.47609879822406,161.5858368580409,-155.6989798598866,66.80131188771972,-13.28068155288572];
      const c=[-0.007784894002430293,-0.3223964580411365,-2.400758277161838,-2.549732539343734,4.374664141464968,2.938163982698783];
      const d=[0.007784695709041462,0.3224671290700398,2.445134137142996,3.754408661907416];
      const plow=0.02425, phigh=1-plow;
      if(p<plow){const q=Math.sqrt(-2*Math.log(p));return (((((c[0]*q+c[1])*q+c[2])*q+c[3])*q+c[4])*q+c[5])/((((d[0]*q+d[1])*q+d[2])*q+d[3])*q+1);}
      if(p>phigh){const q=Math.sqrt(-2*Math.log(1-p));return -(((((c[0]*q+c[1])*q+c[2])*q+c[3])*q+c[4])*q+c[5])/((((d[0]*q+d[1])*q+d[2])*q+d[3])*q+1);}
      const q=p-.5,r=q*q;
      return (((((a[0]*r+a[1])*r+a[2])*r+a[3])*r+a[4])*r+a[5])*q/(((((b[0]*r+b[1])*r+b[2])*r+b[3])*r+b[4])*r+1);
    }
    function runPower() {
      const d = Number(values("d")), power = Number(values("power")), alpha = Number(values("alpha"));
      if (!(d > 0 && d <= 5)) throw new Error("Enter a positive standardized mean difference greater than 0 and no larger than 5.");
      if (!(power > 0.5 && power < 0.999)) throw new Error("Desired power must be greater than 0.50 and below 0.999.");
      if (!(alpha > 0.001 && alpha < 0.2)) throw new Error("Two-sided alpha must be greater than 0.001 and below 0.20.");
      const zAlpha = inverseNormal(1 - alpha / 2), zPower = inverseNormal(power);
      const n = Math.ceil(2 * (zAlpha + zPower) ** 2 / d ** 2);
      resultTable([
        ["Standardized mean difference", format(d)], ["Desired power", format(power)],
        ["Two-sided alpha", format(alpha)], ["Approximate n per group", String(n)],
        ["Approximate total n", String(2 * n)]
      ]);
      const note = document.createElement("p"); note.className = "cqm-method-note";
      note.textContent = "This is a normal-approximation planning calculation for two equal-sized independent groups, a continuous outcome, a standardized mean difference, and a simple two-sided comparison. It does not account for clustering, attrition, unequal allocation, multiplicity, covariate adjustment, noncompliance, or uncertainty in the assumed effect. Treat it as a teaching estimate, not a final protocol calculation.";
      results.append(note);
    }

    function run() {
      results.replaceChildren();
      try {
        if (method.value === "welch") runWelch();
        else if (method.value === "anova") runAnova();
        else if (method.value === "chisquare") runChiSquare();
        else if (method.value === "regression") runRegression();
        else if (method.value === "logistic") runLogistic();
        else if (method.value === "power") runPower();
      } catch (error) { showError(error.message); }
    }

    method.addEventListener("change", drawFields);
    $("#cqm-calculate", panel).addEventListener("click", run);
    panel.querySelectorAll("[data-cqm-example]").forEach(button => button.addEventListener("click", () => {
      const examples = {
        welch: { method:"welch", a:"12, 14, 15, 17, 19, 18, 16", b:"10, 11, 13, 14, 16, 12, 15" },
        anova: { method:"anova", groups:"12, 14, 15, 16, 13\n10, 11, 13, 12, 14\n15, 16, 18, 17, 16" },
        chisquare: { method:"chisquare", table:"18, 12\n10, 20" },
        regression: { method:"regression", x:"1, 2, 3, 4, 5, 6, 7", y:"2, 3, 4, 4, 6, 7, 7" },
        logistic: { method:"logistic", x:"1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12", y:"0, 0, 0, 0, 1, 0, 1, 1, 0, 1, 1, 1" }
      };
      const data = examples[button.dataset.cqmExample];
      method.value = data.method; drawFields();
      Object.entries(data).forEach(([key,value]) => {
        if (key === "method") return;
        const input = inputs.querySelector('[name="' + key + '"]');
        if (input) input.value = value;
      });
      results.replaceChildren();
    }));
    drawFields();
  }

  window.CorConQuantitativeMath = {
    regularizedBeta,
    regularizedGammaQ,
    twoSidedTP: tTwoSidedP,
    fUpperP,
    inverseNormal: inverseNormalQuantile
  };

  document.addEventListener("corcon:academy-ready", mount, { once: true });
})();
