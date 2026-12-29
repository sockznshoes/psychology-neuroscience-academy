"use strict";

/*
 * CorCon Research Curriculum Assessment Banks
 * Four lesson-aligned multiple-choice questions per research-level lesson:
 * one authored knowledge check and three section-to-summary retrieval items.
 * The question bank uses actual lesson section headings and instructional text.
 */
(() => {
  const LESSON_IDS = [
    "theory-driven-research-questions", "construct-operationalization-validity",
    "sampling-representativeness-selection", "reliability-measurement-error",
    "experimental-quasi-experimental-design", "causal-inference-confounding",
    "qualitative-methods-reflexivity", "mixed-methods-integration",
    "distribution-shape-robust-summary", "estimation-confidence-effect-size",
    "t-tests-anova-design-match", "multiple-testing-model-selection",
    "linear-regression-diagnostics", "logistic-regression-categorical-outcomes",
    "multilevel-clustered-data", "missing-data-sensitivity",
    "power-precision-sample-planning", "systematic-review-meta-analysis",
    "prevention-ecological-framework", "risk-protective-factors-development",
    "etiology-developmental-mechanisms", "prevention-theory-of-change",
    "evidence-informed-intervention-adaptation", "implementation-science-outcomes",
    "process-outcome-evaluation", "prevention-program-evaluation-design",
    "knowledge-translation-sustainability"
  ];

  const compact = (value, max = 260) => String(value || "").replace(/\s+/g, " ").trim().slice(0, max);
  const hash = value => String(value).split("").reduce((total, character) =>
    (total * 31 + character.charCodeAt(0)) >>> 0, 17);

  function initialize() {
    const curriculum = window.CurriculumModule;
    const quizzes = window.AcademyLessonQuizzes;
    if (!curriculum?.getAllLessons || !quizzes?.registerQuestionBanks) {
      console.warn("[CorCon assessments] Curriculum or quiz extension API is unavailable.");
      return;
    }

    const lessons = curriculum.getAllLessons();
    const lessonById = new Map(lessons.map(lesson => [lesson.id, lesson]));
    const sectionIndex = [];
    lessons.forEach(lesson => {
      (lesson.content?.sections || []).forEach(section => {
        if (section.title) sectionIndex.push({ title: compact(section.title, 120), lessonId: lesson.id, summary: compact((section.paragraphs || []).join(" "), 190) });
      });
    });

    const appliedQuestionBanks = {
      "theory-driven-research-questions": [
        { question: "A theory proposes that supportive school relationships reduce academic disengagement by increasing students' sense of belonging. Which research question most directly tests the proposed mechanism?", answers: ["Do schools with more students have higher average grades?", "Does perceived belonging statistically account for part of the association between supportive relationships and disengagement?", "Do students prefer one school subject over another?", "Are supportive relationships mentioned in school mission statements?"], correct: 1, explanation: "The proposed mechanism is belonging, so the question must examine the pathway between the theoretical predictor and outcome rather than only describing either variable." },
        { question: "A researcher asks how common a behavior is in a defined population without proposing why it occurs. What is the primary purpose of this question?", answers: ["Descriptive estimation", "Causal identification", "Mechanism testing", "Intervention optimization"], correct: 0, explanation: "A descriptive question estimates frequency or distribution. It does not, by itself, identify causes or mechanisms." }
      ],
      "construct-operationalization-validity": [
        { question: "A team defines self-regulation using only the number of completed homework assignments. What is the strongest measurement concern?", answers: ["The indicator may capture task completion without representing the broader construct", "The indicator automatically has high construct validity", "The measure cannot produce numerical data", "The measure eliminates contextual influences"], correct: 0, explanation: "Operational indicators must represent the intended construct. A single behavioral proxy may omit important dimensions and be influenced by opportunity or context." },
        { question: "Which pattern would provide useful convergent-validity evidence for a new measure of academic anxiety?", answers: ["It correlates with an unrelated measure of shoe size", "It shows an expected association with established measures of related anxiety constructs", "It produces identical scores for every participant", "It has a visually appealing response scale"], correct: 1, explanation: "Convergent validity is supported when measures intended to assess related constructs show theoretically expected relationships." }
      ],
      "sampling-representativeness-selection": [
        { question: "A statewide study wants estimates for students in each grade and expects grade-level participation rates to differ. Which sampling plan directly protects grade representation?", answers: ["Recruit only from the largest school", "Use stratified probability sampling by grade", "Recruit whoever responds first", "Exclude schools with small enrollments"], correct: 1, explanation: "Stratification creates planned representation across defined subgroups, while probability selection supports defensible population inference." },
        { question: "A survey has a low response rate, and respondents differ from the target population on observed characteristics. What is the most defensible next step?", answers: ["Assume the sample is representative because it is large", "Describe the nonresponse pattern and assess justified weighting or sensitivity approaches", "Delete all respondents with unusual answers", "Treat the response rate as proof of validity"], correct: 1, explanation: "A large sample does not automatically remove nonresponse bias. Researchers should examine who responded and make adjustment assumptions transparent." }
      ],
      "reliability-measurement-error": [
        { question: "A scale produces highly consistent scores but measures reading fluency rather than the intended construct of social confidence. What does this illustrate?", answers: ["Reliability guarantees validity", "A measure can be reliable without being valid for its intended interpretation", "Measurement error is impossible", "Internal consistency proves causal validity"], correct: 1, explanation: "Reliability concerns score consistency; validity concerns whether evidence supports the intended interpretation and use of scores." },
        { question: "Two raters score the same structured observations. Which analysis most directly evaluates agreement attributable to raters?", answers: ["A measure of inter-rater reliability appropriate to the scoring design", "A comparison of the sample mean with zero", "A test of normality alone", "A calculation of the response rate"], correct: 0, explanation: "Rater agreement is a reliability question. The coefficient and model should match whether the goal is consistency or absolute agreement." }
      ],
      "experimental-quasi-experimental-design": [
        { question: "A trial randomly assigns eligible participants to a program or comparison condition. Which design feature most directly reduces systematic baseline differences between conditions?", answers: ["Random assignment", "Random sampling from the entire country", "A larger number of survey items", "Blinding the data analyst after results are known"], correct: 0, explanation: "Random assignment distributes measured and unmeasured baseline characteristics across conditions in expectation; random sampling serves a different purpose." },
        { question: "A program is offered to applicants scoring above a fixed eligibility threshold. Researchers compare applicants just above and below the cutoff. Which design is most relevant?", answers: ["Regression discontinuity", "Cross-sectional convenience sampling", "Unstructured case description", "Simple pre-post comparison without a comparison group"], correct: 0, explanation: "Regression discontinuity uses a prespecified assignment threshold and estimates a local contrast around that cutoff." }
      ],
      "causal-inference-confounding": [
        { question: "A causal diagram shows that a variable is caused by both the exposure and an unmeasured factor related to the outcome. What is the main risk of adjusting for this variable?", answers: ["It may open a noncausal path through a collider", "It always removes all confounding", "It guarantees positivity", "It turns an observational study into a randomized trial"], correct: 0, explanation: "Conditioning on a collider can create an association between its causes and introduce bias rather than remove it." },
        { question: "An observational study reports a causal estimate that may be affected by unmeasured confounding. Which reporting practice is strongest?", answers: ["State that statistical adjustment proves causality", "Use a justified sensitivity analysis and explain the assumptions and limitations", "Hide the variables that were unavailable", "Report only the model with the smallest p-value"], correct: 1, explanation: "Sensitivity analysis makes the dependence of the estimate on untestable assumptions more transparent." }
      ],
      "qualitative-methods-reflexivity": [
        { question: "A researcher keeps analytic memos describing how their professional role may shape interview questions and interpretation. What practice is this?", answers: ["Reflexivity", "Random assignment", "Instrument calibration", "Statistical imputation"], correct: 0, explanation: "Reflexivity involves examining how the researcher's position, assumptions, and relationships influence the research process." },
        { question: "A qualitative team compares interview accounts, fieldnotes, and document evidence while preserving differences among sources. What is the main purpose?", answers: ["Triangulation to examine the depth and credibility of interpretation", "To force every source to say the same thing", "To replace informed consent", "To calculate a population prevalence"], correct: 0, explanation: "Triangulation can strengthen interpretation by examining convergence, complementarity, and disagreement across sources." }
      ],
      "mixed-methods-integration": [
        { question: "A team first surveys a large sample, then interviews a purposive subsample to explain an unexpected quantitative pattern. Which design best describes this sequence?", answers: ["Explanatory sequential mixed methods", "Exploratory sequential mixed methods", "A purely experimental design", "A single-method ethnography"], correct: 0, explanation: "Explanatory sequential designs begin with quantitative findings and use a later qualitative phase to explain or contextualize them." },
        { question: "A report places quantitative estimates and qualitative themes side by side to interpret where they converge and diverge. What is this integration aid commonly called?", answers: ["Joint display", "Sampling frame", "Funnel plot", "Randomization schedule"], correct: 0, explanation: "A joint display makes integration visible by connecting findings from different methods within a shared analytic structure." }
      ],
      "distribution-shape-robust-summary": [
        { question: "A continuous outcome has a long right tail and several unusually high observations. Which descriptive summary is often more resistant to those extreme values?", answers: ["Median and interquartile range", "Mean and standard deviation only", "Maximum and minimum only", "The most frequent category"], correct: 0, explanation: "The median and interquartile range are resistant summaries of location and spread when a distribution is strongly skewed." },
        { question: "Two groups have similar means but very different distribution shapes. What should the analyst do before interpreting the mean comparison?", answers: ["Inspect distributions and report shape-sensitive summaries or models where appropriate", "Assume the groups are identical", "Remove observations until the histograms match", "Report only the p-value"], correct: 0, explanation: "Means alone can conceal skew, multimodality, and influential observations. Distributional inspection informs appropriate summaries and models." }
      ],
      "estimation-confidence-effect-size": [
        { question: "A 95% confidence interval is reported for a population parameter using a procedure with valid repeated-sampling coverage. Which interpretation is appropriate?", answers: ["The procedure would cover the fixed parameter in about 95% of repeated samples under its assumptions", "There is a 95% probability that this particular fixed parameter moves inside the observed interval", "95% of participants fall inside the interval", "The interval proves the null hypothesis"], correct: 0, explanation: "The conventional frequentist interpretation concerns the long-run coverage of the procedure, not a probability distribution over a fixed parameter." },
        { question: "A very small effect estimate is statistically distinguishable from zero in a large sample. What additional information is essential for practical interpretation?", answers: ["Effect magnitude, uncertainty, outcome context, and consequences of the difference", "Only the number of decimal places", "Whether the p-value is below every possible threshold", "The name of the statistical software"], correct: 0, explanation: "Statistical evidence does not determine practical importance. Magnitude, precision, context, and consequences all matter." }
      ],
      "t-tests-anova-design-match": [
        { question: "Two independent groups have noticeably unequal variances and different sample sizes. Which common comparison is designed to avoid assuming equal population variances?", answers: ["Welch's independent-samples t-test", "A paired t-test", "A one-sample t-test", "A chi-square goodness-of-fit test"], correct: 0, explanation: "Welch's t-test adjusts the degrees of freedom and standard error for unequal variances in independent groups." },
        { question: "A study compares mean outcomes across three intervention conditions. Which analysis is a natural starting point when its assumptions and design are appropriate?", answers: ["One-way ANOVA", "A two-sample t-test repeated across every pair without adjustment", "A correlation coefficient alone", "A test of one sample proportion"], correct: 0, explanation: "One-way ANOVA evaluates evidence of mean differences across three or more independent groups, followed by appropriately controlled comparisons when needed." }
      ],
      "multiple-testing-model-selection": [
        { question: "A team plans to test several primary outcomes. Which practice best reduces undisclosed analytic flexibility?", answers: ["Prespecify primary outcomes and analysis decisions before examining outcome data", "Choose outcomes after seeing which are significant", "Report only the most favorable model", "Change exclusion criteria until the effect is largest"], correct: 0, explanation: "Prespecification makes confirmatory decisions transparent and helps distinguish planned analyses from exploratory work." },
        { question: "A discovery-oriented project tests hundreds of related hypotheses and wants to control the expected proportion of false discoveries among rejected tests. Which framework is relevant?", answers: ["False discovery rate control", "A single unadjusted p-value threshold for every test", "A post hoc increase in sample size", "A reliability coefficient"], correct: 0, explanation: "False discovery rate procedures address the expected proportion of false discoveries among rejected hypotheses, under their assumptions." }
      ],
      "linear-regression-diagnostics": [
        { question: "A residual-versus-fitted plot shows a clear curved pattern. What does this suggest?", answers: ["The linear mean structure may be misspecified", "The outcome must be categorical", "The model has perfect fit", "The sample was randomly assigned"], correct: 0, explanation: "Systematic curvature in residuals can indicate that a linear functional form does not adequately represent the relationship." },
        { question: "A model's residual variance increases with fitted values. Which response is most defensible?", answers: ["Investigate heteroscedasticity and consider a model or inference approach appropriate to the data", "Ignore the pattern because the coefficient signs are unchanged", "Delete the largest fitted values automatically", "Interpret every coefficient as causal"], correct: 0, explanation: "Changing residual variance can affect conventional standard errors and may signal a need for robust inference or a revised model." }
      ],
      "logistic-regression-categorical-outcomes": [
        { question: "A logistic regression coefficient is exponentiated. What quantity does the result represent under the model?", answers: ["An odds ratio", "A risk difference", "A mean difference", "A correlation coefficient"], correct: 0, explanation: "Exponentiated logistic coefficients are odds ratios, which are not generally identical to risk ratios." },
        { question: "A program team wants predicted outcome probabilities for groups with different baseline profiles. Which output is most directly interpretable?", answers: ["Model-based predicted probabilities with uncertainty and stated covariate profiles", "The intercept alone", "The sign of the largest coefficient only", "The model's software version"], correct: 0, explanation: "Predicted probabilities translate the fitted model into outcome scales that are often easier to interpret, provided the profiles and uncertainty are stated." }
      ],
      "multilevel-clustered-data": [
        { question: "Students are sampled within schools, and outcomes from the same school are correlated. What is the main modeling implication?", answers: ["The analysis should account for clustering rather than assume all observations are independent", "The school identifier should always be discarded", "The sample size should be treated as the number of schools times students without adjustment", "A simple correlation proves the program works"], correct: 0, explanation: "Within-cluster dependence affects uncertainty and may be substantively meaningful, so the design and analysis should reflect the clustering." },
        { question: "A multilevel model estimates school-specific effects while partially pooling them toward a shared distribution. What is the main benefit?", answers: ["It can stabilize noisy group estimates while retaining between-school variation", "It forces all schools to have exactly the same effect", "It removes the need to inspect model assumptions", "It guarantees that every school estimate is unbiased"], correct: 0, explanation: "Partial pooling balances group-specific information with shared information, often reducing instability in estimates from small groups." }
      ],
      "missing-data-sensitivity": [
        { question: "Participants with more severe unobserved outcomes may be less likely to complete follow-up, even after accounting for observed variables. Which missingness mechanism may be plausible?", answers: ["Missing not at random", "Missing completely at random", "No missingness", "Random assignment"], correct: 0, explanation: "When missingness depends on the unseen value itself after conditioning on observed information, a missing-not-at-random mechanism may be relevant." },
        { question: "A study's conclusions differ substantially under plausible missing-data assumptions. What should the research team report?", answers: ["The sensitivity of conclusions to assumptions and the limits of identification", "Only the preferred result", "That missingness has no effect because a model converged", "A single imputed dataset without explanation"], correct: 0, explanation: "Sensitivity across plausible assumptions is part of the substantive result when missingness cannot be fully resolved from observed data." }
      ],
      "power-precision-sample-planning": [
        { question: "A study expects a smaller effect than originally planned but wants to preserve the same power and significance level. What generally happens to the required sample size?", answers: ["It increases", "It decreases to zero", "It remains fixed for every effect size", "It becomes independent of outcome variability"], correct: 0, explanation: "Smaller effects are harder to distinguish from sampling variation, so more information is generally needed to achieve the same power." },
        { question: "A team wants a narrow confidence interval around an estimated mean, rather than a binary significant/not-significant decision. Which planning emphasis is most aligned?", answers: ["Precision-based sample-size planning", "Selecting the smallest p-value", "Increasing the number of hypotheses", "Removing uncertainty intervals"], correct: 0, explanation: "Precision-based planning targets a desired interval width or estimation accuracy directly." }
      ],
      "systematic-review-meta-analysis": [
        { question: "A review team defines databases, eligibility criteria, outcomes, and synthesis plans before screening begins. What is the main benefit?", answers: ["It makes the review process more transparent and reproducible", "It guarantees that every included study is high quality", "It eliminates publication bias", "It ensures all studies report the same effect"], correct: 0, explanation: "A prespecified protocol makes review decisions auditable and reduces opportunities for outcome-driven selection." },
        { question: "Studies estimate effects that differ across settings and populations. What should a meta-analysis examine before presenting a pooled estimate?", answers: ["Between-study heterogeneity and whether a common summary is meaningful", "Only the largest study's p-value", "Whether all titles use identical wording", "The color of the forest plot"], correct: 0, explanation: "Heterogeneity informs how consistently effects vary and whether a pooled estimate needs contextual interpretation." }
      ],
      "prevention-ecological-framework": [
        { question: "A prevention plan addresses individual skills, family support, school climate, and community access. Which framework does this reflect?", answers: ["An ecological, multi-level framework", "A single-factor biological model", "A measurement-only framework", "A one-time outcome audit"], correct: 0, explanation: "Ecological approaches recognize that prevention opportunities and risks operate across interacting levels of context." },
        { question: "A program is offered to an entire population regardless of individual risk status. Which prevention category best describes this approach?", answers: ["Universal prevention", "Indicated prevention", "Treatment for a diagnosed condition only", "A selected high-risk intervention"], correct: 0, explanation: "Universal prevention is offered to a whole defined population, whereas selected and indicated approaches target more specific risk or symptom groups." }
      ],
      "risk-protective-factors-development": [
        { question: "A supportive adult relationship is associated with a weaker link between stress exposure and a negative outcome. What role might this factor play?", answers: ["A protective or buffering factor", "A guaranteed cause of the outcome", "A measurement artifact by definition", "A randomized assignment variable"], correct: 0, explanation: "A protective factor may reduce the likelihood or impact of risk, including by moderating a risk-outcome association." },
        { question: "Why should prevention research examine when a risk or protective factor occurs during development?", answers: ["Its meaning and association with outcomes may differ across developmental periods", "Developmental timing never affects interpretation", "Age automatically explains every association", "Timing removes the need for longitudinal evidence"], correct: 0, explanation: "Developmental processes are time-sensitive, so timing can shape exposure, mechanisms, opportunities, and appropriate intervention windows." }
      ],
      "etiology-developmental-mechanisms": [
        { question: "A research model proposes that biological sensitivity, learning history, and social context jointly shape an outcome over time. What is its main strength?", answers: ["It offers a multi-level developmental explanation rather than a single-cause account", "It assumes every person follows the same pathway", "It proves that one factor is sufficient", "It removes the need to measure context"], correct: 0, explanation: "Multi-level etiological models consider interacting processes and developmental pathways while leaving room for heterogeneity." },
        { question: "A longitudinal association is observed between an early experience and a later outcome. What is needed before describing the association as causal?", answers: ["A defensible causal design and assessment of alternative explanations", "A larger font in the report", "A correlation above zero only", "A post hoc explanation that fits the result"], correct: 0, explanation: "Temporal order alone does not eliminate confounding, selection, measurement error, or other alternative explanations." }
      ],
      "prevention-theory-of-change": [
        { question: "A theory of change links program resources to activities, immediate outputs, intermediate mechanisms, and longer-term outcomes. What does this structure help make explicit?", answers: ["The causal assumptions connecting program components to intended outcomes", "Only the program's annual budget", "A guarantee that outcomes will occur", "The names of all participants"], correct: 0, explanation: "A theory of change makes the proposed pathway and assumptions visible so they can be examined and evaluated." },
        { question: "A program's activities are delivered as planned, but the expected intermediate change does not occur. What should evaluators examine?", answers: ["Whether the proposed mechanism and contextual assumptions are supported", "Only whether the final report was submitted", "Whether outcome measures can be removed", "Whether the program should be declared effective"], correct: 0, explanation: "A missing intermediate change can indicate that the hypothesized mechanism or context assumptions need revision." }
      ],
      "evidence-informed-intervention-adaptation": [
        { question: "A community adapts the language and delivery schedule of a program while preserving its hypothesized active components. What is the strongest description?", answers: ["Contextual adaptation with attention to core functions", "Uncontrolled replacement of the intervention", "Evidence elimination", "Random measurement error"], correct: 0, explanation: "Responsible adaptation responds to context while documenting which core functions are preserved and what changes are introduced." },
        { question: "A team co-designs an adapted program with practitioners and intended participants. What should it do next?", answers: ["Document adaptations and monitor feasibility, reach, and outcomes", "Assume co-design alone proves effectiveness", "Stop measuring implementation", "Remove the original program theory"], correct: 0, explanation: "Co-design improves contextual fit but should be paired with transparent documentation and evaluation." }
      ],
      "implementation-science-outcomes": [
        { question: "Practitioners say a program is easy to carry out with current staffing and schedules. Which implementation outcome is most directly described?", answers: ["Feasibility", "Acceptability", "Effectiveness", "Cost-effectiveness"], correct: 0, explanation: "Feasibility concerns whether an intervention can be carried out in a particular setting with available resources." },
        { question: "A program is delivered with high fidelity in a small number of sites but reaches very few eligible sites. Which implementation dimension is the clearest concern?", answers: ["Reach or adoption", "Internal consistency", "Outcome blinding", "Measurement invariance"], correct: 0, explanation: "Reach and adoption concern who or which settings take up the program, distinct from fidelity among those already delivering it." }
      ],
      "process-outcome-evaluation": [
        { question: "A program evaluation finds no improvement in the primary outcome and also discovers that many planned sessions were never delivered. Which evidence is essential for interpreting the result?", answers: ["Process data about delivery alongside outcome data", "Only the final outcome p-value", "The program logo", "A new outcome selected after analysis"], correct: 0, explanation: "Process evidence helps distinguish a weak intervention theory from implementation failure or inadequate exposure." },
        { question: "A program improves its primary outcome but also creates an unexpected burden for a subgroup. What should the evaluation report?", answers: ["The intended outcome and the unintended consequences, with subgroup context", "Only the favorable average result", "The subgroup finding only if it is statistically significant", "Neither result because the program had a positive average"], correct: 0, explanation: "Responsible evaluation reports benefits, harms or burdens, distributional effects, and uncertainty rather than only favorable averages." }
      ],
      "prevention-program-evaluation-design": [
        { question: "A district plans a phased rollout in which schools are randomly assigned to different start dates, and all eventually receive the program. Which design may fit?", answers: ["Stepped-wedge cluster randomized trial", "Simple case report", "Convenience cross-section", "One-group posttest only"], correct: 0, explanation: "A stepped-wedge cluster randomized design assigns clusters to rollout sequences and requires explicit modeling of time and clustering." },
        { question: "A difference-in-differences evaluation compares changes in program and comparison districts. Which assumption is especially important?", answers: ["Parallel trends in the absence of the intervention", "Identical sample sizes at every time point", "No measurement of baseline outcomes", "A significant result in every subgroup"], correct: 0, explanation: "The parallel-trends assumption concerns how the groups' outcomes would have changed without the intervention." }
      ],
      "knowledge-translation-sustainability": [
        { question: "Researchers prepare a plain-language evidence brief with practitioners and community partners. What should the brief preserve?", answers: ["The strength, uncertainty, limitations, and context of the evidence", "Only the most persuasive result", "A guarantee that the program works everywhere", "Technical terms without explanation"], correct: 0, explanation: "Knowledge translation should make evidence usable without overstating certainty or removing contextual limitations." },
        { question: "A prevention program is effective during a funded pilot. What is a key part of sustainability planning?", answers: ["Identify long-term ownership, resources, workforce capacity, and monitoring", "Assume the pilot budget will continue automatically", "Stop evaluating after the first positive result", "Remove local partners from decisions"], correct: 0, explanation: "Sustainability depends on organizational ownership, resources, workforce, adaptation, and continued monitoring." }
      ]
    };

    const banks = {};
    for (const lessonId of LESSON_IDS) {
      const lesson = lessonById.get(lessonId);
      if (!lesson) {
        console.warn("[CorCon assessments] Research lesson is missing:", lessonId);
        continue;
      }
      const content = lesson.content || {};
      const sections = Array.isArray(content.sections) ? content.sections : [];
      const bank = [];
      if (content.question?.prompt && Array.isArray(content.question.options) &&
          content.question.options.length === 4) {
        bank.push({
          question: content.question.prompt,
          answers: content.question.options.slice(),
          correct: content.question.answer,
          explanation: content.question.explanation
        });
      }

      sections.slice(0, 3).forEach((section, sectionNumber) => {
        const summary = compact((section.paragraphs || []).join(" "), 190);
        if (!section.title || summary.length < 45) return;
        const distractors = sectionSummaryPool(lessonId, sectionNumber, summary);
        if (distractors.length < 3) return;
        const answers = distractors.slice(0, 3);
        const correctPosition = hash(lessonId + ":answer-position:" + sectionNumber) % 4;
        answers.splice(correctPosition, 0, summary);
        bank.push({
          question: "Which statement best captures the central point of the section “" +
            compact(section.title, 120) + "”?",
          answers,
          correct: correctPosition,
          explanation: "This statement accurately summarizes the lesson section “" +
            compact(section.title, 120) + "”: " + summary
        });
      });

      bank.push(...(appliedQuestionBanks[lessonId] || []));
      if (bank.length === 6) banks[lessonId] = bank;
      else console.warn("[CorCon assessments] Expected six lesson-aligned questions:", lessonId, bank.length);
    }

    function sectionSummaryPool(lessonId, offset, correctSummary) {
      const seen = new Set([correctSummary.toLowerCase()]);
      const candidates = sectionIndex
        .filter(item => item.lessonId !== lessonId && item.summary.length >= 45)
        .map(item => item.summary)
        .filter(summary => {
          const normalized = summary.toLowerCase();
          if (seen.has(normalized)) return false;
          seen.add(normalized);
          return true;
        });
      const seed = hash(lessonId + ":section-summary:" + offset);
      const selected = [];
      for (let i = 0; i < candidates.length && selected.length < 3; i++) {
        selected.push(candidates[(seed + i) % candidates.length]);
      }
      return selected;
    }

    const registered = quizzes.registerQuestionBanks(banks);
    const totalQuestions = Object.values(banks).reduce((sum, bank) => sum + bank.length, 0);
    window.CorConResearchAssessments = {
      lessonCount: registered,
      questionCount: totalQuestions,
      getQuestionBanks: () => banks
    };
    console.info("[CorCon assessments] Registered " + registered +
      " research lesson banks and " + totalQuestions + " questions.");
  }

  if (window.AcademyLessonQuizzes && window.CurriculumModule) initialize();
  else document.addEventListener("corcon:academy-ready", initialize, { once: true });
})();
