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
      term: "Collider bias", category: "Research Methods", level: "Research-level",
      definition: "Bias that can arise when an analysis conditions on a common effect of two variables, potentially creating a noncausal association between them.",
      example: "A study restricted to people selected into a specialist service may create an association between two otherwise unrelated reasons for referral.",
      related: ["Directed acyclic graph", "Selection bias", "Confounding"]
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
      term: "Multicollinearity", category: "Statistics", level: "Advanced",
      definition: "A condition in which predictors in a regression model are strongly linearly related, which can make individual coefficient estimates unstable or imprecise.",
      example: "A model includes highly overlapping measures of household resources, producing inflated uncertainty for their separate coefficients.",
      related: ["Variance inflation factor", "Regression diagnostics", "Standard error"]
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
      term: "Prior predictive check", category: "Statistics", level: "Research-level",
      definition: "An examination of data simulated from a model's prior predictive distribution to assess whether the prior and model imply plausible observations before fitting the observed data.",
      example: "Researchers simulate outcomes from proposed priors and revise implausible assumptions before analyzing participant data.",
      related: ["Bayesian inference", "Prior distribution", "Model checking"]
    },
    {
      term: "Familywise error rate", category: "Statistics", level: "Advanced",
      definition: "The probability of making at least one Type I error across a specified family of statistical tests.",
      example: "A study with several planned comparisons uses an adjustment to control the probability of any false positive across the family.",
      related: ["Multiple testing", "Bonferroni correction", "Type I error"]
    },
    {
      term: "Item response theory", category: "Psychometrics", level: "Research-level",
      definition: "A family of latent-variable models that relates responses to individual test items to an underlying trait or ability and item characteristics.",
      example: "A scale-development team examines whether items provide useful information at different levels of a latent psychological construct.",
      related: ["Latent trait", "Item difficulty", "Differential item functioning"]
    },
    {
      term: "McDonald's omega", category: "Psychometrics", level: "Advanced",
      definition: "A model-based coefficient used to estimate score reliability under specified factor-model assumptions, often allowing item loadings to differ.",
      example: "A scale report presents omega alongside evidence about dimensionality rather than treating one reliability coefficient as proof of validity.",
      related: ["Reliability", "Factor analysis", "Cronbach's alpha"]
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
    },
    {
      term: "Missing not at random", category: "Statistics", level: "Research-level",
      definition: "A missing-data mechanism in which the probability that a value is missing depends on the unobserved value itself, even after conditioning on observed information.",
      example: "A longitudinal study considers whether participants with the most difficult-to-report outcomes are less likely to complete the final assessment.",
      related: ["Missing data", "Missing at random", "Sensitivity analysis"]
    },
    {
      term: "Multiple imputation", category: "Statistics", level: "Advanced",
      definition: "A missing-data approach that creates multiple plausible completed datasets, analyzes each dataset, and combines estimates to reflect within- and between-imputation uncertainty.",
      example: "An analyst imputes missing questionnaire scores under a stated model and combines results across imputed datasets.",
      related: ["Missing data", "Missing at random", "Sensitivity analysis"]
    },
    {
      term: "Full information maximum likelihood", category: "Statistics", level: "Research-level",
      definition: "A likelihood-based method that estimates model parameters using the available observed data under a specified missing-data model and its assumptions.",
      example: "A longitudinal factor model uses participants' available waves rather than discarding every record with one missing observation.",
      related: ["Maximum likelihood estimation", "Missing data", "Latent variable model"]
    },
    {
      term: "Latent growth curve model", category: "Statistics", level: "Research-level",
      definition: "A structural equation modeling approach that represents repeated measurements through latent factors describing an individual's initial status and pattern of change over time.",
      example: "A developmental study estimates average starting levels and rates of change in self-regulation across several measurement occasions.",
      related: ["Longitudinal data", "Structural equation modeling", "Growth trajectory"]
    },
    {
      term: "Growth mixture model", category: "Statistics", level: "Research-level",
      definition: "A latent-variable model that represents population heterogeneity through unobserved subgroups with different longitudinal trajectory patterns.",
      example: "A research team evaluates whether repeated symptom scores are better represented by a single average trajectory or a small number of theoretically defensible patterns.",
      related: ["Latent class analysis", "Latent growth curve model", "Model selection"]
    },
    {
      term: "Meta-regression", category: "Statistics", level: "Research-level",
      definition: "A meta-analytic method that examines whether study-level characteristics are associated with variation in effect estimates across studies.",
      example: "A systematic review explores whether intervention duration is associated with differences in reported program effects while accounting for between-study heterogeneity.",
      related: ["Meta-analysis", "Heterogeneity", "Moderator analysis"]
    },
    {
      term: "Network meta-analysis", category: "Statistics", level: "Research-level",
      definition: "A synthesis method that compares multiple interventions by combining direct comparisons with indirect evidence through a connected network of studies.",
      example: "A review compares several prevention approaches when the evidence base includes different pairs of interventions rather than every approach being tested head-to-head.",
      related: ["Meta-analysis", "Indirect comparison", "Consistency assumption"]
    },
    {
      term: "Competing risks", category: "Statistics", level: "Research-level",
      definition: "Events that prevent the event of primary interest from occurring or being observed, requiring methods that account for the distinct event processes.",
      example: "A time-to-event study distinguishes the outcome of interest from another event that makes the original outcome no longer observable.",
      related: ["Survival analysis", "Cumulative incidence", "Cause-specific hazard"]
    },
    {
      term: "Hazard ratio", category: "Statistics", level: "Advanced",
      definition: "A relative measure comparing instantaneous event rates between groups at a given time among individuals who have not yet experienced the event, under the model's interpretation.",
      example: "A longitudinal evaluation reports a hazard ratio and explains the follow-up context and proportional-hazards assumption.",
      related: ["Survival analysis", "Cox proportional hazards model", "Risk ratio"]
    },
    {
      term: "Risk difference", category: "Statistics", level: "Advanced",
      definition: "The difference between two probabilities of an outcome over a defined period or under specified conditions.",
      example: "A program evaluation reports the absolute difference in the proportion of participants meeting a prespecified outcome between comparison groups.",
      related: ["Risk ratio", "Absolute effect", "Number needed to treat"]
    },
    {
      term: "Risk ratio", category: "Statistics", level: "Advanced",
      definition: "The ratio of the probability of an outcome in one group to the probability in a comparison group over a defined period.",
      example: "A report compares outcome probabilities between intervention and comparison groups and presents the risk ratio with its confidence interval.",
      related: ["Risk difference", "Relative effect", "Confidence interval"]
    },
    {
      term: "Number needed to treat", category: "Statistics", level: "Advanced",
      definition: "The number of people who would need to receive an intervention, rather than a specified comparison condition, for one additional beneficial outcome over a defined period, when the underlying effect estimate is appropriate.",
      example: "An evaluation translates an absolute risk difference into a number needed to treat and states the population and follow-up period to which it applies.",
      related: ["Risk difference", "Absolute effect", "Clinical significance"]
    },
    {
      term: "Population attributable fraction", category: "Statistics", level: "Research-level",
      definition: "The proportion of outcome occurrence in a population that is statistically attributable to an exposure under a specified causal interpretation and assumptions.",
      example: "A public-health analysis estimates a population attributable fraction while clearly stating that causal interpretation depends on valid exposure and outcome measurement and adequate confounding control.",
      related: ["Causal inference", "Population impact", "Risk factor"]
    },
    {
      term: "Bayesian hierarchical model", category: "Statistics", level: "Research-level",
      definition: "A Bayesian model with parameters organized across levels, allowing group-specific estimates to be informed by both group-level data and shared population distributions.",
      example: "A multi-site study estimates site-specific program effects while partially pooling information across sites.",
      related: ["Partial pooling", "Multilevel model", "Bayesian inference"]
    },
    {
      term: "Researcher degrees of freedom", category: "Research Integrity", level: "Research-level",
      definition: "The set of analytic and reporting choices available during a study that can influence results, especially when choices are made after examining the data without transparent disclosure.",
      example: "A team preregisters primary outcomes and analyses, then labels additional exploratory models clearly to make analytic decisions visible.",
      related: ["Preregistration", "Analytic flexibility", "Selective reporting"]
    },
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
