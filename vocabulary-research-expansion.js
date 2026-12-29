"use strict";

/*
 * CorCon Research Vocabulary Expansion
 * Adds advanced and research-level terminology across methods, statistics,
 * psychometrics, prevention science, research integrity, and neuroscience.
 * Every entry includes a definition, applied example, and related concepts.
 */
(() => {
  const entries = [
    {
      term: "Estimand", category: "Research Methods", level: "Research-level",
      definition: "The precisely defined quantity a study seeks to estimate, including the population, outcome, treatment or exposure conditions, and handling of intercurrent events.",
      example: "A prevention trial specifies whether its primary estimand is the average effect of assignment to the program among all eligible participants, regardless of attendance.",
      related: ["Intention-to-treat", "Target population", "Causal inference"]
    },
    {
      term: "Directed acyclic graph", category: "Research Methods", level: "Research-level",
      definition: "A diagram of hypothesized causal relationships in which arrows represent directed relations and no path forms a directed cycle.",
      example: "A researcher maps socioeconomic context, program access, and an outcome to clarify which variables may confound an estimated association.",
      related: ["Causal diagram", "Confounding", "Collider bias"]
    },
    {
      term: "Collider bias", category: "Research Methods", level: "Research-level",
      definition: "Bias that can arise when an analysis conditions on a common effect of two variables, potentially creating a noncausal association between them.",
      example: "A study restricted to people selected into a specialist service may create an association between two otherwise unrelated reasons for referral.",
      related: ["Directed acyclic graph", "Selection bias", "Confounding"]
    },
    {
      term: "Positivity assumption", category: "Research Methods", level: "Research-level",
      definition: "The causal-inference condition that each relevant covariate pattern has a nonzero probability of receiving each treatment or exposure condition being compared.",
      example: "If no participants in a particular setting can access a program, the study cannot estimate that setting's contrast from the observed data without additional assumptions.",
      related: ["Exchangeability", "Consistency", "Causal inference"]
    },
    {
      term: "Exchangeability", category: "Research Methods", level: "Research-level",
      definition: "A condition under which the potential outcomes being compared are independent of treatment assignment, possibly after conditioning on measured covariates.",
      example: "A randomized trial supports exchangeability through random assignment, while an observational study must justify it using design and measured covariates.",
      related: ["Random assignment", "Confounding", "Positivity assumption"]
    },
    {
      term: "Consistency assumption", category: "Research Methods", level: "Research-level",
      definition: "The assumption that an individual's observed outcome under the condition actually received corresponds to that individual's potential outcome under the same well-defined condition.",
      example: "A multi-site evaluation defines the intervention components clearly so that the program condition has a consistent interpretation across sites.",
      related: ["Potential outcomes", "Treatment definition", "Causal inference"]
    },
    {
      term: "Target trial emulation", category: "Research Methods", level: "Research-level",
      definition: "The design of an observational analysis to explicitly mimic the eligibility criteria, treatment strategies, assignment procedures, follow-up, outcomes, and analysis of a hypothetical randomized trial.",
      example: "Researchers specify a hypothetical trial of a school-based support program before using longitudinal records to emulate its comparison.",
      related: ["Causal inference", "Eligibility criteria", "Time zero"]
    },
    {
      term: "Time-zero alignment", category: "Research Methods", level: "Research-level",
      definition: "The alignment of eligibility assessment, treatment assignment or initiation, and start of follow-up to reduce selection and immortal-time biases.",
      example: "An evaluation begins follow-up on the same defined date for participants entering either program strategy.",
      related: ["Target trial emulation", "Immortal time bias", "Follow-up"]
    },
    {
      term: "Instrumental variable", category: "Statistics", level: "Research-level",
      definition: "A variable used to identify a causal effect when it influences treatment or exposure, is independent of relevant unmeasured causes under stated assumptions, and affects the outcome only through the treatment.",
      example: "A researcher evaluates whether a plausibly exogenous scheduling rule changes program participation and uses it as an instrument only after defending the required assumptions.",
      related: ["Causal inference", "Exclusion restriction", "Two-stage least squares"]
    },
    {
      term: "Regression discontinuity design", category: "Research Methods", level: "Research-level",
      definition: "A quasi-experimental design that estimates a local treatment effect by comparing observations just above and below a prespecified assignment threshold.",
      example: "A program evaluation compares applicants whose eligibility scores fall narrowly on either side of a published cutoff.",
      related: ["Quasi-experimental design", "Assignment threshold", "Local treatment effect"]
    },
    {
      term: "Difference-in-differences", category: "Statistics", level: "Research-level",
      definition: "A quasi-experimental estimator that compares outcome changes over time between a group exposed to a policy or intervention and a comparison group.",
      example: "An evaluation compares pre-to-post changes across participating and comparison districts while examining whether their pre-intervention trends were plausibly parallel.",
      related: ["Parallel trends", "Quasi-experimental design", "Fixed effects"]
    },
    {
      term: "Interrupted time-series design", category: "Research Methods", level: "Research-level",
      definition: "A quasi-experimental design that analyzes repeated observations before and after an intervention or policy interruption to estimate changes in outcome level or trend.",
      example: "A public service monitors monthly referral rates over several years to examine whether a new prevention policy coincides with a change in level or trajectory.",
      related: ["Segmented regression", "Autocorrelation", "Quasi-experimental design"]
    },
    {
      term: "Propensity score", category: "Statistics", level: "Advanced",
      definition: "The conditional probability of receiving a treatment or exposure given observed covariates.",
      example: "An observational evaluation estimates program participation probabilities from baseline characteristics before using matching or weighting.",
      related: ["Matching", "Inverse probability weighting", "Confounding"]
    },
    {
      term: "Inverse probability weighting", category: "Statistics", level: "Research-level",
      definition: "A weighting approach that uses inverse probabilities of observed treatment or censoring patterns to construct a pseudo-population for a specified analysis.",
      example: "An analyst weights observations by estimated treatment probabilities and checks for extreme weights and limited covariate overlap.",
      related: ["Propensity score", "Marginal structural model", "Positivity assumption"]
    },
    {
      term: "Intention-to-treat estimand", category: "Research Methods", level: "Research-level",
      definition: "The effect of assignment to an intervention strategy, analyzed according to original assignment regardless of adherence or subsequent participation.",
      example: "A school-based trial compares outcomes by randomized program assignment even when some students attend fewer sessions.",
      related: ["Estimand", "Randomized controlled trial", "Nonadherence"]
    },
    {
      term: "Per-protocol estimand", category: "Research Methods", level: "Research-level",
      definition: "The effect associated with following specified intervention strategies, defined with explicit assumptions and methods for handling deviations from the protocol.",
      example: "An evaluation prespecifies adherence criteria and a causal method for estimating outcomes under sustained participation rather than simply excluding nonparticipants.",
      related: ["Estimand", "Adherence", "Causal inference"]
    },
    {
      term: "Informative censoring", category: "Statistics", level: "Research-level",
      definition: "A loss of outcome observation related to prognosis or variables associated with the outcome, such that censoring is not independent under the analysis model.",
      example: "Participants with worsening outcomes are more likely to leave follow-up, making a complete-case summary potentially misleading.",
      related: ["Missing data", "Survival analysis", "Inverse probability weighting"]
    },
    {
      term: "Sensitivity analysis", category: "Research Methods", level: "Advanced",
      definition: "A set of analyses that examine how conclusions change under alternative defensible assumptions, specifications, or data-handling choices.",
      example: "A team reports whether the estimated program effect changes under different missing-data assumptions and plausible unmeasured-confounding strengths.",
      related: ["Robustness", "Missing data", "Unmeasured confounding"]
    },
    {
      term: "Multicollinearity", category: "Statistics", level: "Advanced",
      definition: "A condition in which predictors in a regression model are strongly linearly related, which can make individual coefficient estimates unstable or imprecise.",
      example: "A model includes highly overlapping measures of household resources, producing inflated uncertainty for their separate coefficients.",
      related: ["Variance inflation factor", "Regression diagnostics", "Standard error"]
    },
    {
      term: "Heteroscedasticity", category: "Statistics", level: "Advanced",
      definition: "A pattern in which the variance of model errors differs across values of predictors or fitted outcomes.",
      example: "Residual spread increases with predicted scores, prompting diagnostic review and consideration of robust standard errors.",
      related: ["Homoscedasticity", "Residual analysis", "Robust standard errors"]
    },
    {
      term: "Robust standard errors", category: "Statistics", level: "Advanced",
      definition: "Standard-error estimators designed to remain valid under specified departures from a model's conventional variance assumptions, subject to their own conditions.",
      example: "An analyst reports heteroscedasticity-consistent standard errors when residual variance is not constant.",
      related: ["Heteroscedasticity", "Inference", "Regression diagnostics"]
    },
    {
      term: "Bootstrap resampling", category: "Statistics", level: "Advanced",
      definition: "A computational method that repeatedly resamples observations from the collected sample to approximate the sampling distribution of a statistic.",
      example: "A researcher estimates a confidence interval for a skewed outcome summary using many bootstrap resamples.",
      related: ["Sampling distribution", "Confidence interval", "Resampling"]
    },
    {
      term: "Permutation test", category: "Statistics", level: "Research-level",
      definition: "A test that evaluates a statistic against a reference distribution generated by rearranging labels or observations under a justified exchangeability scheme.",
      example: "A team compares two randomized groups by repeatedly permuting assignment labels and recalculating the difference in means.",
      related: ["Randomization inference", "Null distribution", "Exchangeability"]
    },
    {
      term: "Bayes factor", category: "Statistics", level: "Research-level",
      definition: "The ratio of the marginal likelihood of data under one model or hypothesis to that under another, quantifying relative predictive support under the specified models and priors.",
      example: "A paper reports a Bayes factor comparing a model with a theoretically predicted association against a prespecified null model.",
      related: ["Bayesian inference", "Prior distribution", "Marginal likelihood"]
    },
    {
      term: "Prior predictive check", category: "Statistics", level: "Research-level",
      definition: "An examination of data simulated from a model's prior predictive distribution to assess whether the prior and model imply plausible observations before fitting the observed data.",
      example: "Researchers simulate outcomes from proposed priors and revise implausible assumptions before analyzing participant data.",
      related: ["Bayesian inference", "Prior distribution", "Model checking"]
    },
    {
      term: "Posterior predictive check", category: "Statistics", level: "Research-level",
      definition: "A model diagnostic that compares observed data with replicated data generated from the fitted posterior predictive distribution.",
      example: "A team compares observed score distributions with simulated replications to identify systematic patterns the model fails to reproduce.",
      related: ["Bayesian inference", "Posterior distribution", "Model fit"]
    },
    {
      term: "False discovery rate", category: "Statistics", level: "Advanced",
      definition: "The expected proportion of rejected null hypotheses that are false discoveries within a defined family of tests, under the procedure's assumptions.",
      example: "A large exploratory analysis applies a false-discovery-rate procedure and clearly distinguishes adjusted from unadjusted results.",
      related: ["Multiple testing", "Benjamini-Hochberg procedure", "Type I error"]
    },
    {
      term: "Familywise error rate", category: "Statistics", level: "Advanced",
      definition: "The probability of making at least one Type I error across a specified family of statistical tests.",
      example: "A study with several planned comparisons uses an adjustment to control the probability of any false positive across the family.",
      related: ["Multiple testing", "Bonferroni correction", "Type I error"]
    },
    {
      term: "Generalizability theory", category: "Psychometrics", level: "Research-level",
      definition: "A measurement framework that decomposes observed-score variation into multiple sources, such as persons, raters, items, and occasions, to evaluate dependability.",
      example: "A research team estimates how much a performance score varies across raters and assessment occasions before deciding how many ratings are needed.",
      related: ["Reliability", "Variance components", "Measurement error"]
    },
    {
      term: "Item response theory", category: "Psychometrics", level: "Research-level",
      definition: "A family of latent-variable models that relates responses to individual test items to an underlying trait or ability and item characteristics.",
      example: "A scale-development team examines whether items provide useful information at different levels of a latent psychological construct.",
      related: ["Latent trait", "Item difficulty", "Differential item functioning"]
    },
    {
      term: "Differential item functioning", category: "Psychometrics", level: "Research-level",
      definition: "A measurement property in which people from different groups with the same level of the modeled trait have different probabilities of responding to an item in a particular way.",
      example: "A team tests whether an assessment item behaves differently across language groups after matching on the underlying construct.",
      related: ["Item response theory", "Measurement fairness", "Measurement invariance"]
    },
    {
      term: "McDonald's omega", category: "Psychometrics", level: "Advanced",
      definition: "A model-based coefficient used to estimate score reliability under specified factor-model assumptions, often allowing item loadings to differ.",
      example: "A scale report presents omega alongside evidence about dimensionality rather than treating one reliability coefficient as proof of validity.",
      related: ["Reliability", "Factor analysis", "Cronbach's alpha"]
    },
    {
      term: "Intraclass correlation coefficient", category: "Psychometrics", level: "Advanced",
      definition: "A family of statistics that quantify similarity or agreement among measurements of the same targets, with the interpretation depending on the model and design.",
      example: "A study reports an intraclass correlation to describe consistency among trained raters scoring the same structured observations.",
      related: ["Inter-rater reliability", "Variance components", "Generalizability theory"]
    },
    {
      term: "Ecological fallacy", category: "Research Methods", level: "Advanced",
      definition: "An error that occurs when associations observed for groups are assumed to apply to individuals without appropriate individual-level evidence.",
      example: "A regional association between average income and service use is not treated as proof that higher-income individuals within each region use more services.",
      related: ["Aggregation", "Cross-level inference", "Multilevel modeling"]
    },
    {
      term: "Simpson's paradox", category: "Statistics", level: "Advanced",
      definition: "A pattern in which an association observed within several groups changes or reverses when the groups are combined, often because group composition differs.",
      example: "A program's overall success rate appears higher in one district, but comparisons within relevant baseline-risk groups show a different pattern.",
      related: ["Confounding", "Stratification", "Aggregation"]
    },
    {
      term: "Mediation estimand", category: "Research Methods", level: "Research-level",
      definition: "A precisely defined causal quantity intended to separate or characterize pathways through which an exposure or intervention may affect an outcome.",
      example: "A study distinguishes the total intervention effect from a prespecified indirect effect through a measured intermediate process.",
      related: ["Mediation analysis", "Direct effect", "Indirect effect"]
    },
    {
      term: "Effect modification", category: "Research Methods", level: "Advanced",
      definition: "A condition in which the magnitude or direction of an association or treatment effect differs across levels of another variable on a specified scale.",
      example: "An evaluation examines whether program effects differ by school context and reports the scale used to define the difference.",
      related: ["Interaction", "Moderation", "Subgroup analysis"]
    },
    {
      term: "Transportability", category: "Research Methods", level: "Research-level",
      definition: "The extent to which an effect or finding estimated in one study population can be validly applied to a distinct target population under stated assumptions.",
      example: "Researchers assess whether a university-based intervention trial can inform a community setting with different participant and service characteristics.",
      related: ["External validity", "Generalizability", "Selection bias"]
    },
    {
      term: "Implementation fidelity", category: "Prevention Science", level: "Advanced",
      definition: "The degree to which an intervention is delivered as intended, including adherence to core components, dose, quality, and differentiation from other practices.",
      example: "A prevention program records whether essential sessions were delivered and whether facilitators used the specified core activities.",
      related: ["Implementation science", "Dose", "Adaptation"]
    },
    {
      term: "Implementation reach", category: "Prevention Science", level: "Advanced",
      definition: "The proportion and representativeness of the intended population that participates in or is exposed to an intervention.",
      example: "A district reports how many eligible schools adopted a prevention program and how participating schools differ from nonparticipating schools.",
      related: ["Adoption", "Representativeness", "Implementation outcomes"]
    },
    {
      term: "Implementation acceptability", category: "Prevention Science", level: "Advanced",
      definition: "The degree to which stakeholders consider an intervention or implementation strategy agreeable or satisfactory.",
      example: "Students, families, and practitioners provide structured feedback about whether a support program is acceptable in their setting.",
      related: ["Feasibility", "Appropriateness", "Implementation outcomes"]
    },
    {
      term: "Implementation appropriateness", category: "Prevention Science", level: "Research-level",
      definition: "The perceived fit, relevance, or compatibility of an intervention or implementation strategy for a particular setting, provider, or population.",
      example: "A community partnership evaluates whether a prevention model fits local service structures and the needs identified by participants.",
      related: ["Acceptability", "Feasibility", "Contextual adaptation"]
    },
    {
      term: "Implementation feasibility", category: "Prevention Science", level: "Advanced",
      definition: "The extent to which an intervention or implementation strategy can be successfully used within a particular setting and its available resources.",
      example: "A pilot assesses staffing, training time, scheduling, and technical requirements before a larger rollout.",
      related: ["Acceptability", "Appropriateness", "Implementation outcomes"]
    },
    {
      term: "Implementation maintenance", category: "Prevention Science", level: "Research-level",
      definition: "The extent to which an intervention or implementation strategy becomes sustained within routine practice over time.",
      example: "A long-term evaluation examines whether a prevention program remains active after initial implementation funding ends.",
      related: ["Sustainability", "Institutionalization", "Implementation outcomes"]
    },
    {
      term: "Stepped-wedge cluster randomized trial", category: "Prevention Science", level: "Research-level",
      definition: "A cluster randomized design in which groups cross from control to intervention at different randomized time points, with all clusters eventually receiving the intervention.",
      example: "Schools are randomly assigned to rollout sequences, allowing evaluation while accounting for calendar time and clustering.",
      related: ["Cluster randomization", "Implementation evaluation", "Time effects"]
    },
    {
      term: "Adaptive intervention", category: "Prevention Science", level: "Research-level",
      definition: "An intervention strategy in which the type, intensity, or sequence of support is adjusted according to prespecified participant information or response.",
      example: "A support pathway offers a different level of follow-up when a participant does not meet a previously defined response criterion.",
      related: ["Treatment tailoring", "Decision rule", "Sequential design"]
    },
    {
      term: "Sequential multiple assignment randomized trial", category: "Prevention Science", level: "Research-level",
      definition: "A multi-stage randomized design used to evaluate adaptive intervention strategies by randomizing participants at multiple decision points.",
      example: "A study evaluates alternative next-step supports for participants who do not respond to an initial program component.",
      related: ["Adaptive intervention", "Dynamic treatment regime", "Randomization"]
    },
    {
      term: "Data provenance", category: "Research Integrity", level: "Research-level",
      definition: "The documented origin, transformations, custody, and processing history of data used in a research workflow.",
      example: "A team records where each dataset originated, which cleaning steps were applied, and which analysis version produced a reported table.",
      related: ["Reproducibility", "Audit trail", "Data governance"]
    },
    {
      term: "Data minimization", category: "Research Ethics", level: "Advanced",
      definition: "A privacy-protective practice of collecting and retaining only the information necessary for a clearly specified research purpose.",
      example: "A survey omits direct identifiers that are not needed to answer the study question and documents the reason for each retained data field.",
      related: ["Privacy", "Data governance", "Purpose limitation"]
    },
    {
      term: "De-identification", category: "Research Ethics", level: "Advanced",
      definition: "The process of reducing or removing direct identifiers and assessing indirect identifiers to lower the risk that research records can be linked to an individual.",
      example: "A research team removes names and reviews combinations of dates and rare characteristics before sharing a limited dataset.",
      related: ["Confidentiality", "Re-identification risk", "Data minimization"]
    },
    {
      term: "Neurovascular coupling", category: "Systems Neuroscience", level: "Research-level",
      definition: "The set of physiological relationships linking neural activity with local changes in cerebral blood flow and oxygenation.",
      example: "A functional imaging study interprets a blood-oxygen-level-dependent signal while recognizing that it reflects vascular responses associated with neural activity.",
      related: ["Hemodynamic response", "Functional MRI", "Neuroimaging"]
    },
    {
      term: "Representational similarity analysis", category: "Systems Neuroscience", level: "Research-level",
      definition: "A family of methods that compares patterns of neural activity with computational, behavioral, or stimulus-based representations using a defined similarity or distance measure.",
      example: "Researchers compare neural pattern distances with a model of semantic similarity across experimental stimuli.",
      related: ["Neural representation", "Multivariate analysis", "Computational neuroscience"]
    },
    {
      term: "Effective connectivity", category: "Systems Neuroscience", level: "Research-level",
      definition: "A model-based description of directed influences among neural systems, inferred under the assumptions of a specified connectivity model.",
      example: "A neuroimaging analysis compares models describing how task-related signals may influence activity across connected regions.",
      related: ["Functional connectivity", "Structural connectivity", "Dynamic causal modeling"]
    }
  ];

  const result = window.AcademyVocabulary.addTerms(entries);
  window.AcademyResearchVocabularyExpansion = {
    version: "1.0.0",
    added: result.added,
    total: result.total,
    categories: result.categories
  };

  console.info("[CorCon research vocabulary expansion]", window.AcademyResearchVocabularyExpansion);
})();
