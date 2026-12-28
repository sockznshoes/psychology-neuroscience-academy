"use strict";

/*
 * Psychology & Neuroscience Research Academy
 * Expanded Academic Vocabulary Catalogue
 * Release: 1.0.0
 *
 * Adds research-level terminology to the foundational 65-term glossary.
 * Every entry includes a definition, a disciplinary example, and related terms.
 */
(() => {
  const entries = [
    // RESEARCH DESIGN, MEASUREMENT, AND OPEN SCIENCE
    {
      term: "Sampling frame", category: "Research Methods", level: "Intermediate",
      definition: "The operational list or source from which eligible members of a target population can be selected for a study.",
      example: "A school district's enrollment register may serve as a sampling frame for a study of enrolled students.",
      related: ["Target population", "Sample", "Selection bias"]
    },
    {
      term: "Target population", category: "Research Methods", level: "Foundational",
      definition: "The full group of people, events, or observations to which a researcher intends the study's conclusions to apply.",
      example: "A study of first-year university students identifies its target population before selecting participants.",
      related: ["Sampling frame", "Sample", "External validity"]
    },
    {
      term: "Sample", category: "Research Methods", level: "Foundational",
      definition: "The subset of a population from which a researcher collects observations or measurements.",
      example: "A researcher recruits 300 volunteers from several universities as the sample for a survey.",
      related: ["Target population", "Sampling frame", "Representativeness"]
    },
    {
      term: "Random sampling", category: "Research Methods", level: "Intermediate",
      definition: "A sampling procedure in which selection is governed by chance so that members of a defined population have known selection probabilities.",
      example: "A researcher uses a random-number generator to select student records from a complete enrollment list.",
      related: ["Stratified sampling", "Sampling frame", "External validity"]
    },
    {
      term: "Stratified sampling", category: "Research Methods", level: "Advanced",
      definition: "A probability-sampling method that divides a population into meaningful subgroups and samples from each subgroup.",
      example: "A survey samples students from each grade level so that all grades are represented.",
      related: ["Random sampling", "Sample", "Representativeness"]
    },
    {
      term: "Cluster sampling", category: "Research Methods", level: "Advanced",
      definition: "A sampling method in which naturally occurring groups are selected, often followed by sampling or measuring individuals within those groups.",
      example: "A research team randomly selects several schools and surveys students within the selected schools.",
      related: ["Stratified sampling", "Sampling frame", "Intraclass correlation"]
    },
    {
      term: "Convenience sampling", category: "Research Methods", level: "Foundational",
      definition: "A nonprobability sampling method that recruits participants because they are readily accessible to the researcher.",
      example: "A researcher recruits volunteers from a class in which the researcher is already teaching.",
      related: ["Selection bias", "Sample", "External validity"]
    },
    {
      term: "Selection bias", category: "Research Methods", level: "Intermediate",
      definition: "A systematic distortion that occurs when the process determining who enters or remains in a study creates groups that differ in relevant ways.",
      example: "An online well-being survey may overrepresent people who are especially interested in the topic.",
      related: ["Convenience sampling", "Nonresponse bias", "Attrition"]
    },
    {
      term: "Nonresponse bias", category: "Research Methods", level: "Advanced",
      definition: "Bias that occurs when people who do not participate differ systematically from those who do, in ways related to the study.",
      example: "A survey about work stress may underestimate stress if highly stressed employees are less likely to respond.",
      related: ["Selection bias", "Response bias", "Sampling frame"]
    },
    {
      term: "Response bias", category: "Research Methods", level: "Intermediate",
      definition: "A systematic tendency for participants to answer questions inaccurately or in a patterned way because of wording, context, memory, or social expectations.",
      example: "Participants may underreport a socially disapproved behavior when they believe their answers are identifiable.",
      related: ["Social desirability bias", "Measurement error", "Self-report"]
    },
    {
      term: "Attrition", category: "Research Methods", level: "Intermediate",
      definition: "The loss of participants from a study over time, especially when participants stop providing data or withdraw.",
      example: "A five-year study records how many participants stop completing the annual assessments.",
      related: ["Longitudinal study", "Attrition bias", "Missing data"]
    },
    {
      term: "Attrition bias", category: "Research Methods", level: "Advanced",
      definition: "A threat to validity that occurs when participant dropout is related to characteristics or outcomes relevant to the research question.",
      example: "If participants experiencing the greatest difficulty are more likely to leave an intervention study, the remaining sample may appear to improve more than the original group.",
      related: ["Attrition", "Selection bias", "Missing data"]
    },
    {
      term: "Cross-sectional study", category: "Research Methods", level: "Foundational",
      definition: "An observational design that measures people or groups at one point or within a limited period rather than following the same participants over time.",
      example: "Researchers compare attention scores among adolescents, adults, and older adults during the same semester.",
      related: ["Longitudinal study", "Cohort effect", "Developmental psychology"]
    },
    {
      term: "Cohort study", category: "Research Methods", level: "Intermediate",
      definition: "An observational study that examines a group of people who share a defined characteristic or experience, often tracking outcomes across time.",
      example: "A birth cohort is followed to study how early environmental exposures relate to later development.",
      related: ["Longitudinal study", "Prospective study", "Cohort effect"]
    },
    {
      term: "Cohort effect", category: "Research Methods", level: "Advanced",
      definition: "A difference associated with the historical, cultural, or environmental experiences shared by people born or entering a setting during a similar period.",
      example: "Differences in technology use between age groups may reflect the era in which each group grew up rather than aging alone.",
      related: ["Cross-sectional study", "Longitudinal study", "Historical context"]
    },
    {
      term: "Prospective study", category: "Research Methods", level: "Intermediate",
      definition: "A study that identifies participants or exposures and then collects information about outcomes as they occur in the future.",
      example: "Researchers measure sleep patterns at baseline and follow participants to examine later academic outcomes.",
      related: ["Retrospective study", "Cohort study", "Temporal precedence"]
    },
    {
      term: "Retrospective study", category: "Research Methods", level: "Intermediate",
      definition: "A study that examines past exposures, experiences, or outcomes using existing records or participants' reports about earlier events.",
      example: "Researchers review historical clinical records to identify patterns preceding a diagnosis.",
      related: ["Prospective study", "Recall bias", "Case-control study"]
    },
    {
      term: "Case-control study", category: "Research Methods", level: "Advanced",
      definition: "An observational design that compares people with an outcome or condition to a comparison group without it, then examines earlier exposures.",
      example: "Researchers compare past sleep patterns among people with a particular sleep disorder and a matched comparison group.",
      related: ["Retrospective study", "Matching", "Confounding variable"]
    },
    {
      term: "Quasi-experiment", category: "Research Methods", level: "Intermediate",
      definition: "A design that evaluates an intervention or exposure without random assignment to conditions.",
      example: "Researchers compare outcomes before and after a school introduces a new program, while using another school as a comparison.",
      related: ["Natural experiment", "Internal validity", "Comparison group"]
    },
    {
      term: "Natural experiment", category: "Research Methods", level: "Advanced",
      definition: "An observational situation in which an external event or policy creates exposure differences that researchers can study without assigning the exposure.",
      example: "Researchers examine outcomes before and after a policy change that affects some regions but not others.",
      related: ["Quasi-experiment", "Policy evaluation", "Confounding variable"]
    },
    {
      term: "Field experiment", category: "Research Methods", level: "Intermediate",
      definition: "An experiment conducted in a real-world setting rather than a highly controlled laboratory environment.",
      example: "Researchers randomly vary the wording of public messages in a community setting and compare observed responses.",
      related: ["Ecological validity", "Random assignment", "Experimental design"]
    },
    {
      term: "Ecological validity", category: "Research Methods", level: "Advanced",
      definition: "The extent to which a study's tasks, setting, and findings meaningfully reflect behavior in relevant real-world contexts.",
      example: "A memory task using ordinary daily activities may have greater ecological relevance to everyday remembering than an unfamiliar artificial task.",
      related: ["External validity", "Field experiment", "Generalizability"]
    },
    {
      term: "Preregistration", category: "Research Methods", level: "Advanced",
      definition: "A time-stamped record of research questions, hypotheses, design decisions, and planned analyses created before researchers examine the study's outcome data.",
      example: "A team posts its primary outcomes and analysis plan in a public registry before recruiting participants.",
      related: ["Open science", "Confirmatory analysis", "P-hacking"]
    },
    {
      term: "Open science", category: "Research Methods", level: "Advanced",
      definition: "A set of research practices that increase transparency and accessibility through approaches such as preregistration, open materials, data sharing, and reproducible analysis.",
      example: "A research team shares its study materials and analysis code so other researchers can inspect the procedure.",
      related: ["Preregistration", "Reproducibility", "Data sharing"]
    },
    {
      term: "Reproducibility", category: "Research Methods", level: "Advanced",
      definition: "The ability to obtain consistent results when the same data and analysis procedures are used again, subject to the stated computational and analytic conditions.",
      example: "An independent analyst runs the published code on the archived dataset and checks whether the reported tables are regenerated.",
      related: ["Replication", "Open science", "Research transparency"]
    },
    {
      term: "Replication crisis", category: "Research Methods", level: "Research-level",
      definition: "A term describing concerns that some published scientific findings have not been consistently reproduced in subsequent studies.",
      example: "Large multi-site projects have tested whether previously reported psychological effects appear across new samples and settings.",
      related: ["Replication", "Publication bias", "Statistical power"]
    },
    {
      term: "Publication bias", category: "Research Methods", level: "Advanced",
      definition: "A distortion in the published literature that occurs when the likelihood of publication depends on the direction, novelty, or statistical significance of findings.",
      example: "Studies reporting no effect may be less likely to appear in journals than studies reporting a positive result.",
      related: ["Meta-analysis", "File-drawer problem", "P-hacking"]
    },
    {
      term: "Blinding", category: "Research Methods", level: "Intermediate",
      definition: "A procedure that keeps participants, researchers, outcome assessors, or specified groups unaware of condition assignments to reduce expectation-related bias.",
      example: "A blinded outcome assessor rates study recordings without knowing which intervention each participant received.",
      related: ["Double-blind procedure", "Placebo", "Observer bias"]
    },
    {
      term: "Double-blind procedure", category: "Research Methods", level: "Advanced",
      definition: "A study procedure in which both participants and specified research personnel are kept unaware of treatment assignment when feasible.",
      example: "In a medication trial, participants and outcome assessors do not know which coded condition each person received.",
      related: ["Blinding", "Placebo", "Expectation effect"]
    },
    {
      term: "Manipulation check", category: "Research Methods", level: "Advanced",
      definition: "A measure used to assess whether an experimental manipulation changed the intended psychological state, perception, or condition.",
      example: "After a mood induction, researchers ask participants to rate their current mood to check whether the induction had the intended effect.",
      related: ["Independent variable", "Construct validity", "Experimental design"]
    },
    {
      term: "Social desirability bias", category: "Research Methods", level: "Intermediate",
      definition: "A response tendency in which people present themselves in ways they believe are socially approved or acceptable.",
      example: "A participant may overstate how often they engage in environmentally responsible behavior on a questionnaire.",
      related: ["Response bias", "Self-report", "Measurement error"]
    },
    {
      term: "Recall bias", category: "Research Methods", level: "Advanced",
      definition: "Systematic error that occurs when participants' memories or reports of past events differ in accuracy across groups or exposures.",
      example: "People who recently received a diagnosis may search their memories differently from people in a comparison group.",
      related: ["Retrospective study", "Measurement error", "Case-control study"]
    },
    {
      term: "Researcher degrees of freedom", category: "Research Methods", level: "Research-level",
      definition: "The many analytic and methodological choices researchers can make during a study, some of which may influence whether a result appears statistically significant.",
      example: "Trying several outcome definitions and reporting only the one with the smallest p-value illustrates problematic analytic flexibility.",
      related: ["P-hacking", "Preregistration", "Multiple comparisons"]
    },

    // STATISTICS AND QUANTITATIVE REASONING
    {
      term: "Mean", category: "Statistics", level: "Foundational",
      definition: "The arithmetic average, calculated by adding observed values and dividing by the number of values.",
      example: "The mean of scores 2, 4, and 6 is 4.",
      related: ["Median", "Mode", "Variance"]
    },
    {
      term: "Median", category: "Statistics", level: "Foundational",
      definition: "The middle value in an ordered dataset, or the average of the two middle values when the dataset has an even number of observations.",
      example: "For the ordered scores 2, 4, 9, the median is 4.",
      related: ["Mean", "Mode", "Skewness"]
    },
    {
      term: "Mode", category: "Statistics", level: "Foundational",
      definition: "The value or category that occurs most frequently in a dataset.",
      example: "In the responses red, blue, blue, and green, blue is the mode.",
      related: ["Mean", "Median", "Frequency distribution"]
    },
    {
      term: "Variance", category: "Statistics", level: "Intermediate",
      definition: "A measure of dispersion that represents the average squared deviation from the mean, with the exact divisor depending on whether the data describe a population or sample.",
      example: "Two classes may have the same average score but different variances because one class's scores are more spread out.",
      related: ["Standard deviation", "Mean", "Standard error"]
    },
    {
      term: "Standard error", category: "Statistics", level: "Advanced",
      definition: "A measure of the sampling variability of a statistic, describing how much the statistic would tend to vary across repeated samples under a specified model.",
      example: "The standard error of a sample mean is used to construct a confidence interval for a population mean.",
      related: ["Standard deviation", "Confidence interval", "Sampling distribution"]
    },
    {
      term: "Z-score", category: "Statistics", level: "Intermediate",
      definition: "A standardized score expressing how many standard deviations an observation lies above or below a reference mean.",
      example: "A score with a z-score of 1.5 lies 1.5 standard deviations above the reference mean.",
      related: ["Normal distribution", "Standard deviation", "Standardization"]
    },
    {
      term: "T-test", category: "Statistics", level: "Intermediate",
      definition: "A family of statistical tests that evaluate hypotheses about means using a t-distribution under specified assumptions.",
      example: "A researcher uses a t-test to compare the average test scores of two groups.",
      related: ["Independent-samples t-test", "Paired-samples t-test", "Degrees of freedom"]
    },
    {
      term: "Independent-samples t-test", category: "Statistics", level: "Intermediate",
      definition: "A t-test used to compare the means of two independent groups.",
      example: "Researchers compare average reaction times in two separately recruited groups.",
      related: ["T-test", "Paired-samples t-test", "Sampling variability"]
    },
    {
      term: "Paired-samples t-test", category: "Statistics", level: "Intermediate",
      definition: "A t-test applied to the within-pair differences from related observations, such as repeated measurements on the same participants.",
      example: "Researchers compare participants' scores before and after a training program by analyzing each person's change score.",
      related: ["T-test", "Repeated measures", "Difference score"]
    },
    {
      term: "Analysis of variance", category: "Statistics", level: "Advanced",
      definition: "A family of statistical methods that evaluates mean differences by comparing variation between modeled groups or conditions with variation within them.",
      example: "A researcher compares average memory scores across three instructional conditions using an analysis of variance.",
      related: ["F-statistic", "Post hoc comparison", "Effect size"]
    },
    {
      term: "Chi-square test", category: "Statistics", level: "Intermediate",
      definition: "A statistical procedure that evaluates patterns in categorical frequency data, such as differences from an expected distribution or association between categorical variables.",
      example: "Researchers test whether voting preference is associated with age group using a table of category counts.",
      related: ["Categorical variable", "Test of independence", "Goodness-of-fit test"]
    },
    {
      term: "Pearson correlation coefficient", category: "Statistics", level: "Intermediate",
      definition: "A statistic that describes the direction and strength of a linear association between two quantitative variables.",
      example: "Researchers calculate Pearson's r to describe the linear association between study time and assessment scores.",
      related: ["Correlation", "Spearman rank correlation", "Scatterplot"]
    },
    {
      term: "Spearman rank correlation", category: "Statistics", level: "Advanced",
      definition: "A rank-based measure of the strength and direction of a monotonic association between two variables.",
      example: "Researchers use Spearman's rho when examining whether ranked stress and ranked sleep-quality scores move together.",
      related: ["Pearson correlation coefficient", "Ordinal data", "Monotonic relationship"]
    },
    {
      term: "Linear regression", category: "Statistics", level: "Intermediate",
      definition: "A statistical model that represents the expected value of a quantitative outcome as a linear function of one or more predictors.",
      example: "A model estimates how average exam performance varies with study time while accounting for other measured predictors.",
      related: ["Regression", "Residual", "Regression coefficient"]
    },
    {
      term: "Logistic regression", category: "Statistics", level: "Advanced",
      definition: "A regression model commonly used when the outcome is categorical, especially binary, by modeling the log odds of an outcome as a function of predictors.",
      example: "Researchers estimate how several measured factors relate to the probability of completing a voluntary program.",
      related: ["Linear regression", "Odds ratio", "Binary outcome"]
    },
    {
      term: "Confidence interval", category: "Statistics", level: "Intermediate",
      definition: "An interval produced by a procedure that, under its assumptions and repeated-sampling interpretation, captures the fixed parameter at a stated long-run rate.",
      example: "A 95% confidence interval is reported alongside an estimated average to communicate uncertainty about the population value.",
      related: ["Standard error", "Effect size", "Sampling distribution"]
    },
    {
      term: "Effect size", category: "Statistics", level: "Intermediate",
      definition: "A quantitative description of the magnitude of a difference, association, or relationship, expressed on a specified scale.",
      example: "A standardized mean difference helps readers compare the magnitude of effects across studies using different measurement scales.",
      related: ["Confidence interval", "Statistical significance", "Power analysis"]
    },
    {
      term: "Statistical power", category: "Statistics", level: "Advanced",
      definition: "The probability that a statistical procedure will reject a specified null hypothesis when a particular alternative effect is true, under the model's assumptions.",
      example: "A study with adequate power is more likely to detect an effect of the size it was designed to investigate.",
      related: ["Power analysis", "Type II error", "Effect size"]
    },
    {
      term: "Power analysis", category: "Statistics", level: "Advanced",
      definition: "A calculation used to plan or evaluate statistical power based on assumptions about effect size, variability, sample size, and decision thresholds.",
      example: "Before data collection, a team estimates the sample size needed to detect an effect of practical interest with a chosen power level.",
      related: ["Statistical power", "Effect size", "Sample size"]
    },
    {
      term: "Type I error", category: "Statistics", level: "Intermediate",
      definition: "An error in which a statistical test rejects a null hypothesis that is true under the specified model.",
      example: "A study concludes that an intervention has an effect when the null model is actually true.",
      related: ["Type II error", "False positive", "Significance level"]
    },
    {
      term: "Type II error", category: "Statistics", level: "Intermediate",
      definition: "An error in which a statistical test fails to reject a null hypothesis that is false under the specified model.",
      example: "A study does not detect a real effect because the data provide insufficient evidence under the chosen test.",
      related: ["Type I error", "False negative", "Statistical power"]
    },
    {
      term: "Null hypothesis", category: "Statistics", level: "Foundational",
      definition: "A statistical statement that specifies a reference condition, often no difference or no association, against which data are evaluated.",
      example: "A null hypothesis may state that the average scores in two study conditions are equal in the population.",
      related: ["Alternative hypothesis", "P-value", "Hypothesis testing"]
    },
    {
      term: "Alternative hypothesis", category: "Statistics", level: "Foundational",
      definition: "A statistical statement that represents a possibility differing from the null hypothesis, such as a nonzero difference or association.",
      example: "An alternative hypothesis may state that the population means of two conditions differ.",
      related: ["Null hypothesis", "Hypothesis testing", "Statistical significance"]
    },
    {
      term: "Degrees of freedom", category: "Statistics", level: "Advanced",
      definition: "A quantity representing the number of independent pieces of information available for estimating variability or a model parameter after constraints are considered.",
      example: "A t-test's degrees of freedom depend on the design and the number of observations used in the analysis.",
      related: ["T-test", "Variance", "Sampling distribution"]
    },
    {
      term: "Normal distribution", category: "Statistics", level: "Foundational",
      definition: "A symmetric, bell-shaped probability distribution characterized by its mean and standard deviation.",
      example: "A normal model is sometimes used to describe measurement variation when its assumptions are reasonable.",
      related: ["Z-score", "Skewness", "Sampling distribution"]
    },
    {
      term: "Skewness", category: "Statistics", level: "Intermediate",
      definition: "A measure or description of asymmetry in a distribution, indicating whether one tail extends farther than the other.",
      example: "A small number of unusually long completion times can create a right-skewed distribution.",
      related: ["Mean", "Median", "Outlier"]
    },
    {
      term: "Outlier", category: "Statistics", level: "Foundational",
      definition: "An observation that is unusually distant from the main pattern of the data under a chosen descriptive or statistical criterion.",
      example: "A recorded reaction time far larger than the rest of the distribution is flagged for quality review.",
      related: ["Skewness", "Robust statistics", "Data quality"]
    },
    {
      term: "Bayesian inference", category: "Statistics", level: "Research-level",
      definition: "A framework for updating probability distributions about unknown quantities by combining prior information with the likelihood of observed data.",
      example: "A researcher updates a prior distribution for an intervention effect after observing results from a new study.",
      related: ["Prior distribution", "Likelihood", "Posterior distribution"]
    },
    {
      term: "Prior distribution", category: "Statistics", level: "Research-level",
      definition: "A probability distribution representing uncertainty about a parameter before incorporating the current dataset in a Bayesian analysis.",
      example: "A model may use a weakly informative prior to constrain implausibly large effect estimates while allowing the data to update the result.",
      related: ["Bayesian inference", "Likelihood", "Posterior distribution"]
    },
    {
      term: "Likelihood", category: "Statistics", level: "Research-level",
      definition: "A function describing how compatible observed data are with different parameter values under a specified statistical model.",
      example: "A likelihood function helps identify parameter values that make the observed data comparatively plausible.",
      related: ["Bayesian inference", "Prior distribution", "Maximum likelihood estimation"]
    },
    {
      term: "Posterior distribution", category: "Statistics", level: "Research-level",
      definition: "The probability distribution for unknown parameters after prior information has been updated using observed data in a Bayesian model.",
      example: "A posterior distribution summarizes the updated uncertainty about an intervention's effect after a study is completed.",
      related: ["Bayesian inference", "Prior distribution", "Likelihood"]
    },
    {
      term: "Multiple-comparisons correction", category: "Statistics", level: "Advanced",
      definition: "An adjustment or analysis strategy used to account for increased false-positive risk when many statistical comparisons are conducted.",
      example: "A researcher applies a planned correction when testing many pairwise differences among groups.",
      related: ["Type I error", "False discovery rate", "Hypothesis testing"]
    },
    {
      term: "False discovery rate", category: "Statistics", level: "Research-level",
      definition: "The expected proportion of false positives among the results declared statistically significant by a specified procedure.",
      example: "A genomics study uses a false-discovery-rate procedure when evaluating thousands of measured associations.",
      related: ["Multiple-comparisons correction", "Type I error", "P-value"]
    },
    {
      term: "Sampling distribution", category: "Statistics", level: "Advanced",
      definition: "The probability distribution of a statistic across repeated samples drawn under a specified sampling process and model.",
      example: "The sampling distribution of the mean describes how sample averages would vary across repeated samples of the same size.",
      related: ["Standard error", "Central limit theorem", "Confidence interval"]
    },
    {
      term: "Central limit theorem", category: "Statistics", level: "Research-level",
      definition: "A family of mathematical results showing that, under specified conditions, standardized sums or sample means approach a normal distribution as sample size increases.",
      example: "The theorem helps explain why the sampling distribution of a mean can be approximately normal under suitable conditions even when individual observations are not normally distributed.",
      related: ["Sampling distribution", "Standard error", "Normal distribution"]
    },

    // CELLULAR NEUROSCIENCE AND NEUROANATOMY
    {
      term: "Resting membrane potential", category: "Cellular Neuroscience", level: "Intermediate",
      definition: "The electrical potential difference across a cell membrane when the cell is not undergoing an action potential.",
      example: "A neuron maintains a negative internal voltage relative to the outside through ion gradients and selective permeability.",
      related: ["Action potential", "Ion channel", "Sodium-potassium pump"]
    },
    {
      term: "Depolarization", category: "Cellular Neuroscience", level: "Foundational",
      definition: "A change in membrane potential that makes the inside of a cell less negative relative to the outside.",
      example: "Opening certain ion channels allows positive ions to enter a neuron and depolarize its membrane.",
      related: ["Resting membrane potential", "Action potential", "Threshold potential"]
    },
    {
      term: "Repolarization", category: "Cellular Neuroscience", level: "Intermediate",
      definition: "The return of a membrane potential toward its resting level after depolarization.",
      example: "Potassium movement out of a neuron contributes to repolarization during an action potential.",
      related: ["Depolarization", "Action potential", "Hyperpolarization"]
    },
    {
      term: "Hyperpolarization", category: "Cellular Neuroscience", level: "Intermediate",
      definition: "A change in membrane potential that makes the inside of a cell more negative relative to the outside.",
      example: "Opening potassium or chloride channels can make a neuron less likely to reach threshold.",
      related: ["Repolarization", "Inhibitory postsynaptic potential", "Ion channel"]
    },
    {
      term: "Threshold potential", category: "Cellular Neuroscience", level: "Intermediate",
      definition: "The membrane-potential level at which regenerative processes initiate an action potential in an excitable membrane.",
      example: "When the axon initial segment reaches threshold, voltage-gated channels support an action potential.",
      related: ["Action potential", "Depolarization", "Refractory period"]
    },
    {
      term: "Refractory period", category: "Cellular Neuroscience", level: "Advanced",
      definition: "A period after an action potential during which a neuron is unable or less able to generate another action potential.",
      example: "The absolute refractory period prevents a second action potential from immediately beginning in the same membrane segment.",
      related: ["Action potential", "Threshold potential", "Repolarization"]
    },
    {
      term: "Synaptic vesicle", category: "Cellular Neuroscience", level: "Intermediate",
      definition: "A small membrane-bound structure in a presynaptic terminal that stores neurotransmitter for release.",
      example: "When an action potential reaches a terminal, vesicles can fuse with the membrane and release their contents.",
      related: ["Neurotransmission", "Synaptic cleft", "Neurotransmitter release"]
    },
    {
      term: "Synaptic cleft", category: "Cellular Neuroscience", level: "Foundational",
      definition: "The narrow extracellular space between a presynaptic cell and a postsynaptic cell at a chemical synapse.",
      example: "A neurotransmitter crosses the synaptic cleft and binds to receptors on the postsynaptic membrane.",
      related: ["Synapse", "Synaptic vesicle", "Neurotransmitter receptor"]
    },
    {
      term: "Neurotransmitter receptor", category: "Neurochemistry", level: "Intermediate",
      definition: "A protein that recognizes and binds a neurotransmitter and initiates a response in the target cell.",
      example: "A neurotransmitter binds to a receptor on a postsynaptic neuron and changes its signaling.",
      related: ["Neurotransmitter", "Agonist", "Antagonist"]
    },
    {
      term: "Agonist", category: "Neurochemistry", level: "Advanced",
      definition: "A substance that binds to a receptor and activates it or increases its signaling activity.",
      example: "A receptor agonist can mimic or enhance signaling normally produced by a naturally occurring neurotransmitter.",
      related: ["Antagonist", "Neurotransmitter receptor", "Pharmacology"]
    },
    {
      term: "Antagonist", category: "Neurochemistry", level: "Advanced",
      definition: "A substance that binds to a receptor and blocks or reduces activation by an agonist.",
      example: "A receptor antagonist prevents a neurotransmitter from producing its usual effect at that receptor.",
      related: ["Agonist", "Neurotransmitter receptor", "Pharmacology"]
    },
    {
      term: "Reuptake", category: "Neurochemistry", level: "Intermediate",
      definition: "The transport of a neurotransmitter from the synaptic space back into a presynaptic neuron or another cell.",
      example: "Transport proteins remove released neurotransmitter from the synaptic space and help regulate signaling duration.",
      related: ["Neurotransmission", "Neurotransmitter release", "Synaptic cleft"]
    },
    {
      term: "Enzymatic degradation", category: "Neurochemistry", level: "Advanced",
      definition: "The breakdown of a chemical substance through enzyme activity, including the termination or regulation of some neurotransmitter signals.",
      example: "Enzymes in or near a synapse break down a transmitter and help end its signaling action.",
      related: ["Neurotransmission", "Reuptake", "Neurotransmitter"]
    },
    {
      term: "Glial cell", category: "Cellular Neuroscience", level: "Foundational",
      definition: "A non-neuronal cell in nervous tissue that provides support, regulation, insulation, immune functions, or other essential contributions to neural activity.",
      example: "Glial cells help maintain the chemical environment surrounding neurons.",
      related: ["Astrocyte", "Oligodendrocyte", "Microglia"]
    },
    {
      term: "Astrocyte", category: "Cellular Neuroscience", level: "Intermediate",
      definition: "A star-shaped glial cell in the central nervous system that helps regulate the extracellular environment, support synapses, and contribute to the blood-brain barrier.",
      example: "Astrocytes help regulate extracellular potassium and participate in neurotransmitter clearance.",
      related: ["Glial cell", "Blood-brain barrier", "Synapse"]
    },
    {
      term: "Oligodendrocyte", category: "Cellular Neuroscience", level: "Intermediate",
      definition: "A central nervous system glial cell that forms myelin around segments of axons.",
      example: "One oligodendrocyte can extend processes that myelinate portions of multiple axons.",
      related: ["Myelin", "Node of Ranvier", "Schwann cell"]
    },
    {
      term: "Microglia", category: "Cellular Neuroscience", level: "Advanced",
      definition: "Immune-related cells of the central nervous system that monitor tissue conditions and participate in immune defense, cleanup, and synaptic remodeling.",
      example: "Microglia respond to tissue injury and can remove cellular debris.",
      related: ["Glial cell", "Neuroinflammation", "Synaptic pruning"]
    },
    {
      term: "Schwann cell", category: "Cellular Neuroscience", level: "Intermediate",
      definition: "A glial cell of the peripheral nervous system that supports axons and forms myelin around peripheral nerve fibers.",
      example: "Schwann cells help create the myelin sheath around a peripheral axon.",
      related: ["Oligodendrocyte", "Myelin", "Peripheral nervous system"]
    },
    {
      term: "Node of Ranvier", category: "Cellular Neuroscience", level: "Advanced",
      definition: "A gap between adjacent myelin segments along an axon where ion channels are concentrated and action potentials are regenerated.",
      example: "Electrical signals are renewed at nodes of Ranvier during saltatory conduction.",
      related: ["Myelin", "Saltatory conduction", "Action potential"]
    },
    {
      term: "Saltatory conduction", category: "Cellular Neuroscience", level: "Advanced",
      definition: "The rapid propagation of an action potential along a myelinated axon as regenerative activity occurs at successive nodes of Ranvier.",
      example: "A myelinated axon can transmit signals efficiently because the action potential is regenerated at gaps between myelin segments.",
      related: ["Node of Ranvier", "Myelin", "Action potential"]
    },
    {
      term: "Gray matter", category: "Neuroanatomy", level: "Foundational",
      definition: "Nervous tissue containing neuronal cell bodies, dendrites, synapses, and other structures involved in local processing.",
      example: "The cerebral cortex is a prominent sheet of gray matter.",
      related: ["White matter", "Cortex", "Neuroanatomy"]
    },
    {
      term: "White matter", category: "Neuroanatomy", level: "Foundational",
      definition: "Nervous tissue rich in axons, many of which are myelinated, that support communication between neural regions.",
      example: "White-matter pathways connect distant cortical and subcortical areas.",
      related: ["Gray matter", "Myelin", "Corpus callosum"]
    },
    {
      term: "Corpus callosum", category: "Neuroanatomy", level: "Intermediate",
      definition: "A large bundle of axons connecting the left and right cerebral hemispheres.",
      example: "The corpus callosum allows information to be exchanged between many regions of the two hemispheres.",
      related: ["White matter", "Cerebral hemisphere", "Interhemispheric communication"]
    },
    {
      term: "Basal ganglia", category: "Neuroanatomy", level: "Advanced",
      definition: "A group of interconnected subcortical nuclei involved in movement regulation, action selection, learning, and aspects of motivation.",
      example: "Basal ganglia circuits contribute to selecting and initiating learned actions.",
      related: ["Motor system", "Dopamine", "Cerebral cortex"]
    },
    {
      term: "Cerebellum", category: "Neuroanatomy", level: "Foundational",
      definition: "A brain structure important for coordinating movement, timing, balance, motor learning, and aspects of cognition.",
      example: "The cerebellum helps adjust the precision and timing of a practiced movement.",
      related: ["Motor learning", "Brainstem", "Basal ganglia"]
    },
    {
      term: "Brainstem", category: "Neuroanatomy", level: "Foundational",
      definition: "The brain region formed by the midbrain, pons, and medulla, containing pathways and nuclei important for arousal, sensory and motor functions, and vital regulation.",
      example: "Brainstem circuits contribute to breathing regulation and coordination of basic reflexes.",
      related: ["Midbrain", "Pons", "Medulla"]
    },
    {
      term: "Thalamus", category: "Neuroanatomy", level: "Intermediate",
      definition: "A diencephalic structure that relays and processes much sensory information headed toward the cerebral cortex and participates in broader cortical communication.",
      example: "Visual information from the retina is relayed through the thalamus before reaching primary visual cortex.",
      related: ["Hypothalamus", "Cortex", "Sensory pathway"]
    },
    {
      term: "Hypothalamus", category: "Neuroanatomy", level: "Intermediate",
      definition: "A small but influential brain region that helps regulate homeostasis, endocrine activity, autonomic function, motivation, and aspects of stress response.",
      example: "Hypothalamic systems help coordinate hunger, body temperature, and endocrine signaling.",
      related: ["Thalamus", "HPA axis", "Homeostasis"]
    },
    {
      term: "Occipital lobe", category: "Neuroanatomy", level: "Foundational",
      definition: "The posterior cerebral lobe that contains major cortical regions involved in visual processing.",
      example: "Primary visual cortex is located in the occipital lobe.",
      related: ["Visual cortex", "Parietal lobe", "Temporal lobe"]
    },
    {
      term: "Parietal lobe", category: "Neuroanatomy", level: "Foundational",
      definition: "A cerebral lobe involved in somatosensory processing, spatial attention, and integrating information used to guide action.",
      example: "Parietal regions help represent body position and direct attention toward locations in space.",
      related: ["Somatosensory cortex", "Occipital lobe", "Spatial attention"]
    },
    {
      term: "Temporal lobe", category: "Neuroanatomy", level: "Foundational",
      definition: "A cerebral lobe involved in auditory processing, language-related functions, memory, and recognition.",
      example: "Temporal cortical regions contribute to processing speech sounds and recognizing complex objects.",
      related: ["Hippocampus", "Auditory cortex", "Language processing"]
    },
    {
      term: "Broca's area", category: "Neuroanatomy", level: "Advanced",
      definition: "A region in the dominant frontal lobe traditionally associated with speech production and aspects of language planning and processing.",
      example: "Damage affecting a broader left frontal language network can impair fluent speech production.",
      related: ["Wernicke's area", "Language processing", "Frontal lobe"]
    },
    {
      term: "Wernicke's area", category: "Neuroanatomy", level: "Advanced",
      definition: "A traditionally described language-related region in the dominant posterior temporal cortex, associated with aspects of language comprehension.",
      example: "Damage to posterior temporal language networks can impair comprehension even when speech remains fluent.",
      related: ["Broca's area", "Language processing", "Temporal lobe"]
    },
    {
      term: "HPA axis", category: "Systems Neuroscience", level: "Advanced",
      definition: "The hypothalamic-pituitary-adrenal axis, a coordinated neuroendocrine system involved in regulating the body's response to stress and other demands.",
      example: "A stressor can activate hypothalamic signaling that leads to pituitary and adrenal hormone release.",
      related: ["Hypothalamus", "Cortisol", "Stress response"]
    },
    {
      term: "Cortisol", category: "Neurochemistry", level: "Intermediate",
      definition: "A glucocorticoid hormone released by the adrenal cortex that contributes to energy regulation and the body's response to stress.",
      example: "Researchers measure cortisol patterns to investigate aspects of stress physiology, while considering timing and context.",
      related: ["HPA axis", "Stress response", "Neuroendocrine system"]
    },
    {
      term: "Sympathetic nervous system", category: "Systems Neuroscience", level: "Intermediate",
      definition: "A division of the autonomic nervous system that helps coordinate physiological responses during challenge, exertion, or mobilization.",
      example: "Sympathetic activity can increase heart rate during a demanding situation.",
      related: ["Parasympathetic nervous system", "Autonomic nervous system", "Stress response"]
    },
    {
      term: "Parasympathetic nervous system", category: "Systems Neuroscience", level: "Intermediate",
      definition: "A division of the autonomic nervous system that supports functions such as digestion, energy conservation, and aspects of recovery and routine maintenance.",
      example: "Parasympathetic activity contributes to digestive processes when the body is not prioritizing immediate mobilization.",
      related: ["Sympathetic nervous system", "Autonomic nervous system", "Homeostasis"]
    },
    {
      term: "Autonomic nervous system", category: "Systems Neuroscience", level: "Foundational",
      definition: "The part of the peripheral nervous system that regulates many involuntary functions of organs, glands, and smooth and cardiac muscle.",
      example: "Autonomic pathways help regulate heart rate, digestion, and pupil size.",
      related: ["Sympathetic nervous system", "Parasympathetic nervous system", "Homeostasis"]
    },

    // COGNITIVE PSYCHOLOGY AND MEMORY
    {
      term: "Episodic memory", category: "Cognitive Psychology", level: "Intermediate",
      definition: "A form of long-term memory for personally experienced events situated in a particular time and place.",
      example: "Remembering the details of a specific school presentation is an example of episodic memory.",
      related: ["Semantic memory", "Autobiographical memory", "Hippocampus"]
    },
    {
      term: "Semantic memory", category: "Cognitive Psychology", level: "Intermediate",
      definition: "A form of long-term memory for facts, concepts, meanings, and general knowledge that is not necessarily tied to a specific personal event.",
      example: "Knowing that neurons communicate through electrical and chemical signaling relies on semantic memory.",
      related: ["Episodic memory", "Long-term memory", "Knowledge representation"]
    },
    {
      term: "Procedural memory", category: "Cognitive Psychology", level: "Intermediate",
      definition: "A form of long-term memory supporting learned skills and procedures, often expressed through performance rather than conscious recollection.",
      example: "Riding a bicycle after extensive practice relies partly on procedural memory.",
      related: ["Implicit memory", "Motor learning", "Long-term memory"]
    },
    {
      term: "Prospective memory", category: "Cognitive Psychology", level: "Advanced",
      definition: "Memory for carrying out an intended action at a future time or when a particular event occurs.",
      example: "Remembering to submit an assignment when arriving home is a prospective-memory task.",
      related: ["Working memory", "Executive function", "Retrieval cue"]
    },
    {
      term: "Autobiographical memory", category: "Cognitive Psychology", level: "Advanced",
      definition: "Memory for events and personal knowledge that form an individual's understanding of their own life history.",
      example: "A person recalls an important school experience and general facts about their educational history.",
      related: ["Episodic memory", "Semantic memory", "Identity"]
    },
    {
      term: "Memory consolidation", category: "Cognitive Psychology", level: "Advanced",
      definition: "A set of processes through which newly acquired memories become more stable over time, involving changes at synaptic and systems levels.",
      example: "Researchers study how sleep and repeated retrieval relate to the stabilization of newly learned information.",
      related: ["Long-term potentiation", "Hippocampus", "Retrieval"]
    },
    {
      term: "Memory reconsolidation", category: "Cognitive Psychology", level: "Research-level",
      definition: "A proposed process in which a reactivated memory can become temporarily modifiable before being stored again.",
      example: "Laboratory research investigates whether reactivating a learned association creates an opportunity for new information to alter later memory expression.",
      related: ["Memory consolidation", "Retrieval", "Neuroplasticity"]
    },
    {
      term: "Retrieval cue", category: "Cognitive Psychology", level: "Foundational",
      definition: "A piece of information or contextual signal that helps bring stored information into awareness.",
      example: "A familiar scent can act as a cue that helps someone recall a past event.",
      related: ["Retrieval", "Encoding specificity", "Episodic memory"]
    },
    {
      term: "Encoding specificity principle", category: "Cognitive Psychology", level: "Advanced",
      definition: "The principle that memory retrieval is often improved when cues at test overlap with information or context present during encoding.",
      example: "A student may remember material more easily when the test includes concepts or cues related to how the material was learned.",
      related: ["Encoding", "Retrieval cue", "Context-dependent memory"]
    },
    {
      term: "Proactive interference", category: "Cognitive Psychology", level: "Advanced",
      definition: "Interference in which older learning makes it more difficult to remember or use newer information.",
      example: "An old password may come to mind when a person is trying to recall a recently changed password.",
      related: ["Retroactive interference", "Working memory", "Retrieval"]
    },
    {
      term: "Retroactive interference", category: "Cognitive Psychology", level: "Advanced",
      definition: "Interference in which newer learning makes it more difficult to remember previously learned information.",
      example: "Learning a new set of vocabulary words may make a similar older list harder to recall.",
      related: ["Proactive interference", "Memory consolidation", "Retrieval"]
    },
    {
      term: "Selective attention", category: "Cognitive Psychology", level: "Foundational",
      definition: "The process of prioritizing some information for processing while limiting attention to competing information.",
      example: "A student focuses on a teacher's explanation while other conversations occur nearby.",
      related: ["Attention", "Divided attention", "Inhibition"]
    },
    {
      term: "Divided attention", category: "Cognitive Psychology", level: "Intermediate",
      definition: "The allocation of attention across more than one task or source of information, often with performance costs when tasks compete.",
      example: "A researcher compares performance when participants complete a memory task alone or while monitoring another signal.",
      related: ["Selective attention", "Cognitive load", "Executive function"]
    },
    {
      term: "Sustained attention", category: "Cognitive Psychology", level: "Intermediate",
      definition: "The ability to maintain attention on a task or source of information over an extended period.",
      example: "A continuous-performance task measures how consistently participants respond to target signals over time.",
      related: ["Attention", "Vigilance", "Executive function"]
    },
    {
      term: "Attentional blink", category: "Cognitive Psychology", level: "Research-level",
      definition: "A temporary reduction in the ability to detect a second target when it appears shortly after a first target in a rapid sequence.",
      example: "In a rapid visual presentation, participants may miss a second letter when it follows the first target too quickly.",
      related: ["Selective attention", "Temporal attention", "Working memory"]
    },
    {
      term: "Cognitive load", category: "Cognitive Psychology", level: "Intermediate",
      definition: "The demand that a task places on limited cognitive resources, especially working memory and attention.",
      example: "Instructions with too many simultaneous steps can increase cognitive load and make learning harder.",
      related: ["Working memory", "Executive function", "Divided attention"]
    },
    {
      term: "Metacognition", category: "Cognitive Psychology", level: "Intermediate",
      definition: "Knowledge and monitoring of one's own cognitive processes, including awareness of what one knows and how one is learning.",
      example: "A student checks whether they can explain a concept without looking at their notes and changes study strategies accordingly.",
      related: ["Executive function", "Self-regulated learning", "Monitoring"]
    },
    {
      term: "Schema", category: "Cognitive Psychology", level: "Intermediate",
      definition: "An organized mental framework that helps a person interpret, remember, and predict information based on prior knowledge.",
      example: "A restaurant schema helps a visitor anticipate common steps such as being seated, ordering, and receiving a bill.",
      related: ["Cognition", "Memory", "Top-down processing"]
    },
    {
      term: "Heuristic", category: "Cognitive Psychology", level: "Intermediate",
      definition: "A mental shortcut or practical rule that simplifies judgment or decision-making but can sometimes produce systematic errors.",
      example: "A person may judge a situation quickly by using a familiar rule rather than evaluating every available detail.",
      related: ["Availability heuristic", "Anchoring effect", "Cognitive bias"]
    },
    {
      term: "Availability heuristic", category: "Cognitive Psychology", level: "Advanced",
      definition: "A judgment strategy in which people estimate frequency or likelihood partly by how easily examples come to mind.",
      example: "After seeing repeated news reports about an unusual event, someone may overestimate how often it occurs.",
      related: ["Heuristic", "Cognitive bias", "Media exposure"]
    },
    {
      term: "Anchoring effect", category: "Cognitive Psychology", level: "Advanced",
      definition: "A judgment bias in which an initial value or piece of information influences later estimates, even when the anchor is arbitrary or only partly relevant.",
      example: "A first suggested price can influence how people evaluate a later price for the same item.",
      related: ["Heuristic", "Cognitive bias", "Adjustment"]
    },
    {
      term: "Confirmation bias", category: "Cognitive Psychology", level: "Advanced",
      definition: "A tendency to seek, interpret, remember, or emphasize information in ways that are consistent with existing beliefs or expectations.",
      example: "A researcher who favors one explanation may pay more attention to observations that support it than to observations that challenge it.",
      related: ["Cognitive bias", "Selective attention", "Hypothesis testing"]
    },

    // DEVELOPMENTAL PSYCHOLOGY
    {
      term: "Attachment theory", category: "Developmental Psychology", level: "Intermediate",
      definition: "A theoretical framework describing how early relationships with caregivers can organize expectations and patterns of seeking safety, comfort, and connection.",
      example: "Researchers study how infants use a familiar caregiver as a source of comfort when exploring an unfamiliar setting.",
      related: ["Secure attachment", "Caregiver sensitivity", "Socioemotional development"]
    },
    {
      term: "Secure attachment", category: "Developmental Psychology", level: "Intermediate",
      definition: "An attachment pattern in which a child generally uses a caregiver as a source of security and can seek comfort and return to exploration.",
      example: "In a structured observation, a child seeks contact with a caregiver after a stressful separation and is able to settle with the caregiver's support.",
      related: ["Attachment theory", "Caregiver sensitivity", "Attachment classification"]
    },
    {
      term: "Avoidant attachment pattern", category: "Developmental Psychology", level: "Advanced",
      definition: "An attachment classification describing a pattern in which a child shows relatively limited overt proximity-seeking or contact behavior toward a caregiver in a particular assessment context.",
      example: "Researchers code a child's behavior during a standardized separation and reunion procedure rather than inferring a permanent personality trait.",
      related: ["Attachment theory", "Secure attachment", "Attachment assessment"]
    },
    {
      term: "Ambivalent attachment pattern", category: "Developmental Psychology", level: "Advanced",
      definition: "An attachment classification characterized by heightened distress and difficulty settling after reunion with a caregiver in a specific assessment context.",
      example: "A child may seek contact while also showing resistance or difficulty being comforted during a structured observation.",
      related: ["Attachment theory", "Secure attachment", "Attachment assessment"]
    },
    {
      term: "Disorganized attachment pattern", category: "Developmental Psychology", level: "Research-level",
      definition: "An attachment classification describing behavior that appears disoriented, contradictory, or temporarily disrupted during a caregiver reunion in a structured assessment.",
      example: "A trained observer may code unusual or conflicting patterns of behavior during a standardized attachment procedure.",
      related: ["Attachment theory", "Attachment assessment", "Caregiver sensitivity"]
    },
    {
      term: "Temperament", category: "Developmental Psychology", level: "Intermediate",
      definition: "Relatively early-emerging individual differences in emotional reactivity, activity, and self-regulation that develop through interactions with experience and context.",
      example: "Researchers examine how infants differ in their responses to novelty and how those patterns change over time.",
      related: ["Personality psychology", "Self-regulation", "Gene-environment interaction"]
    },
    {
      term: "Sensitive period", category: "Developmental Psychology", level: "Advanced",
      definition: "A developmental window during which experience has a particularly strong influence on a specific capacity, although learning may remain possible later.",
      example: "Language learning research examines ages when exposure may be especially influential for certain aspects of language acquisition.",
      related: ["Critical period", "Neuroplasticity", "Experience-dependent development"]
    },
    {
      term: "Critical period", category: "Developmental Psychology", level: "Advanced",
      definition: "A developmental window during which a particular experience is required for typical development of a specific function, with substantially reduced effects outside that period.",
      example: "Some forms of sensory-system development depend on appropriately patterned input during a restricted period.",
      related: ["Sensitive period", "Neuroplasticity", "Experience-dependent development"]
    },
    {
      term: "Object permanence", category: "Developmental Psychology", level: "Foundational",
      definition: "The understanding that objects continue to exist even when they are not currently visible or perceptually accessible.",
      example: "An infant searches for a toy after watching it being covered by a cloth.",
      related: ["Sensorimotor development", "Cognitive development", "Piaget's theory"]
    },
    {
      term: "Conservation", category: "Developmental Psychology", level: "Intermediate",
      definition: "The understanding that certain properties, such as number or quantity, remain constant despite changes in appearance or arrangement.",
      example: "A child recognizes that the amount of liquid is unchanged when it is poured into a differently shaped container.",
      related: ["Concrete operational thought", "Piaget's theory", "Cognitive development"]
    },
    {
      term: "Scaffolding", category: "Developmental Psychology", level: "Intermediate",
      definition: "Temporary instructional or social support that helps a learner perform a task and is adjusted as the learner becomes more capable.",
      example: "A teacher models the first steps of a problem and gradually removes guidance as a student gains independence.",
      related: ["Zone of proximal development", "Guided participation", "Learning"]
    },
    {
      term: "Zone of proximal development", category: "Developmental Psychology", level: "Advanced",
      definition: "The range between what a learner can accomplish independently and what they can accomplish with appropriate guidance or collaboration.",
      example: "A child solves a more complex puzzle when an adult provides hints but cannot yet complete it alone.",
      related: ["Scaffolding", "Sociocultural theory", "Guided learning"]
    },
    {
      term: "Joint attention", category: "Developmental Psychology", level: "Advanced",
      definition: "The coordination of attention between people toward a shared object, event, or focus, often signaled through gaze, pointing, or other communication.",
      example: "A toddler points toward an airplane and looks toward a caregiver to share attention to it.",
      related: ["Social cognition", "Language development", "Caregiver interaction"]
    },
    {
      term: "Theory of mind", category: "Developmental Psychology", level: "Advanced",
      definition: "The ability to represent and reason about mental states, such as beliefs, intentions, desires, and knowledge, in oneself and other people.",
      example: "A child predicts where another person will search for an object based on what that person last saw.",
      related: ["Social cognition", "Perspective taking", "Cognitive development"]
    },
    {
      term: "Developmental cascade", category: "Developmental Psychology", level: "Research-level",
      definition: "A process in which changes or influences in one developmental domain spread over time and affect outcomes in other domains.",
      example: "Early language skills may support later peer interaction, which can then influence additional learning opportunities.",
      related: ["Developmental psychology", "Transactional model", "Longitudinal study"]
    },
    {
      term: "Pubertal development", category: "Developmental Psychology", level: "Foundational",
      definition: "The biological changes associated with sexual maturation and the transition from childhood toward reproductive maturity.",
      example: "Developmental researchers examine how timing of pubertal changes relates to sleep, mood, and social experiences.",
      related: ["Adolescence", "Endocrine system", "Lifespan development"]
    },
    {
      term: "Emerging adulthood", category: "Developmental Psychology", level: "Intermediate",
      definition: "A proposed developmental period in some societies, often spanning the late teens through the twenties, involving transitions in education, work, relationships, and identity.",
      example: "Researchers study how opportunities, economic conditions, and cultural expectations shape transitions after secondary school.",
      related: ["Lifespan development", "Identity development", "Social context"]
    },
    {
      term: "Ageism", category: "Developmental Psychology", level: "Intermediate",
      definition: "Stereotypes, prejudice, or discrimination directed toward people because of their age.",
      example: "A study investigates whether employers evaluate applicants differently based on age-related assumptions.",
      related: ["Stereotype", "Prejudice", "Social identity"]
    },

    // SOCIAL AND PERSONALITY PSYCHOLOGY
    {
      term: "Attribution", category: "Social Psychology", level: "Intermediate",
      definition: "The process of explaining the causes of behavior or events by making inferences about people, situations, or other influences.",
      example: "An observer considers whether a missed deadline reflects a person's habits or an unexpected external obstacle.",
      related: ["Fundamental attribution error", "Situational explanation", "Dispositional explanation"]
    },
    {
      term: "Fundamental attribution error", category: "Social Psychology", level: "Advanced",
      definition: "A tendency in some contexts to overemphasize personal characteristics and underweight situational influences when explaining another person's behavior.",
      example: "An observer labels a late student irresponsible without considering a transit delay.",
      related: ["Attribution", "Actor-observer bias", "Situational explanation"]
    },
    {
      term: "Actor-observer bias", category: "Social Psychology", level: "Advanced",
      definition: "A tendency to explain one's own behavior more through situational factors while explaining another person's behavior more through personal factors, although the pattern depends on context.",
      example: "A person explains their own mistake as caused by difficult circumstances but attributes someone else's similar mistake to carelessness.",
      related: ["Attribution", "Fundamental attribution error", "Self-serving bias"]
    },
    {
      term: "Self-serving bias", category: "Social Psychology", level: "Advanced",
      definition: "A tendency to explain successes in ways that support a positive view of oneself while attributing failures more to external circumstances.",
      example: "A student credits a high score to ability but explains a low score mainly through a difficult test.",
      related: ["Attribution", "Self-concept", "Actor-observer bias"]
    },
    {
      term: "Conformity", category: "Social Psychology", level: "Foundational",
      definition: "A change in behavior, judgment, or expressed belief in response to real or perceived group expectations.",
      example: "A participant changes a public answer after hearing a unanimous group response.",
      related: ["Normative influence", "Informational influence", "Social norms"]
    },
    {
      term: "Obedience", category: "Social Psychology", level: "Foundational",
      definition: "A form of social influence in which a person changes behavior in response to a direct instruction or command from an authority figure.",
      example: "A study examines how people respond to instructions from a person presented as an authority.",
      related: ["Conformity", "Authority", "Social influence"]
    },
    {
      term: "Compliance", category: "Social Psychology", level: "Intermediate",
      definition: "A change in behavior that occurs in response to a direct request, whether or not the person privately agrees with the request.",
      example: "A person agrees to complete a survey after being asked by a classmate.",
      related: ["Obedience", "Conformity", "Persuasion"]
    },
    {
      term: "Social identity theory", category: "Social Psychology", level: "Advanced",
      definition: "A framework proposing that aspects of self-concept are connected to group memberships and that people may use group categories when evaluating themselves and others.",
      example: "Researchers examine how identifying with a university affects perceptions of students from other universities.",
      related: ["In-group", "Out-group", "Self-concept"]
    },
    {
      term: "In-group", category: "Social Psychology", level: "Foundational",
      definition: "A social group that a person identifies with or experiences as belonging to.",
      example: "A student may identify with members of their research team as an in-group.",
      related: ["Out-group", "Social identity theory", "Group membership"]
    },
    {
      term: "Out-group", category: "Social Psychology", level: "Foundational",
      definition: "A social group that a person does not identify with or perceives as outside their own group.",
      example: "A study investigates how people evaluate an unfamiliar group compared with their own group.",
      related: ["In-group", "Social identity theory", "Intergroup relations"]
    },
    {
      term: "Group polarization", category: "Social Psychology", level: "Advanced",
      definition: "A tendency for discussion among like-minded group members to shift the group's average position toward a more extreme version of its initial inclination.",
      example: "After discussion, a group that initially favored a policy moderately expresses stronger support for it.",
      related: ["Group decision-making", "Conformity", "Informational influence"]
    },
    {
      term: "Groupthink", category: "Social Psychology", level: "Advanced",
      definition: "A group decision-making failure in which pressure for agreement can discourage critical evaluation of alternatives and dissenting information.",
      example: "A committee ignores warning signs because members prioritize apparent consensus.",
      related: ["Group polarization", "Conformity", "Decision-making"]
    },
    {
      term: "Bystander effect", category: "Social Psychology", level: "Intermediate",
      definition: "A finding that the presence of other bystanders can reduce the likelihood or slow the likelihood of an individual intervening in some situations.",
      example: "Researchers examine whether people are slower to offer help when they believe several others are also present.",
      related: ["Diffusion of responsibility", "Prosocial behavior", "Social influence"]
    },
    {
      term: "Diffusion of responsibility", category: "Social Psychology", level: "Advanced",
      definition: "A process in which each person feels less personally responsible for acting when responsibility appears to be shared among several people.",
      example: "In a group, each observer assumes someone else will contact the appropriate support service.",
      related: ["Bystander effect", "Group decision-making", "Prosocial behavior"]
    },
    {
      term: "Stereotype threat", category: "Social Psychology", level: "Research-level",
      definition: "A situational concern that one's performance may confirm a negative stereotype about a group with which one is identified.",
      example: "A study investigates whether making a group stereotype salient changes performance on a task, while carefully considering measurement and context.",
      related: ["Stereotype", "Social identity", "Performance"]
    },
    {
      term: "Prejudice", category: "Social Psychology", level: "Foundational",
      definition: "An attitude or evaluation toward a person based on perceived membership in a social group rather than individual evidence.",
      example: "Researchers measure whether group labels influence participants' evaluations of otherwise identical profiles.",
      related: ["Discrimination", "Stereotype", "Intergroup relations"]
    },
    {
      term: "Discrimination", category: "Social Psychology", level: "Foundational",
      definition: "Unequal or differential treatment of people based on perceived group membership or identity.",
      example: "An audit study examines whether equivalent applications receive different responses when group cues differ.",
      related: ["Prejudice", "Stereotype", "Institutional context"]
    },
    {
      term: "Prosocial behavior", category: "Social Psychology", level: "Intermediate",
      definition: "Behavior intended to benefit another person or group, including helping, sharing, cooperation, or comforting.",
      example: "A researcher studies whether students volunteer to help a peer understand a difficult concept.",
      related: ["Empathy", "Altruism", "Bystander effect"]
    },
    {
      term: "Empathy", category: "Social Psychology", level: "Intermediate",
      definition: "A set of processes involving understanding or sharing aspects of another person's emotional or mental experience.",
      example: "A participant recognizes that a classmate is frustrated and considers what the situation may feel like from the classmate's perspective.",
      related: ["Perspective taking", "Prosocial behavior", "Emotion"]
    },
    {
      term: "Social loafing", category: "Social Psychology", level: "Advanced",
      definition: "A tendency for some individuals to exert less effort on a collective task when individual contributions are less identifiable than when working alone.",
      example: "Researchers compare effort when participants believe their individual contribution will or will not be evaluated separately.",
      related: ["Group performance", "Diffusion of responsibility", "Motivation"]
    },
    {
      term: "Deindividuation", category: "Social Psychology", level: "Research-level",
      definition: "A proposed reduction in self-focused attention or accountability that can occur in some group contexts and influence behavior.",
      example: "Researchers investigate whether anonymity and group settings change self-monitoring or adherence to situational norms.",
      related: ["Group behavior", "Social identity", "Accountability"]
    },

    // CLINICAL PSYCHOLOGY, PREVENTION, AND INTERVENTION SCIENCE
    {
      term: "Differential diagnosis", category: "Clinical Psychology", level: "Advanced",
      definition: "The process of distinguishing among conditions that may produce similar symptoms or patterns of difficulty.",
      example: "A clinician considers several possible explanations for concentration problems before drawing a diagnostic conclusion.",
      related: ["Clinical interview", "Comorbidity", "Psychological assessment"]
    },
    {
      term: "Comorbidity", category: "Clinical Psychology", level: "Advanced",
      definition: "The presence of two or more diagnosable conditions or health problems in the same person during a specified period.",
      example: "A study examines how co-occurring anxiety and sleep difficulties relate to treatment outcomes.",
      related: ["Differential diagnosis", "Psychopathology", "Clinical assessment"]
    },
    {
      term: "Prevalence", category: "Clinical Psychology", level: "Intermediate",
      definition: "The proportion of a defined population that has a particular condition or characteristic during a specified time period.",
      example: "A population survey estimates the one-year prevalence of a diagnosed condition.",
      related: ["Incidence", "Epidemiology", "Population health"]
    },
    {
      term: "Incidence", category: "Clinical Psychology", level: "Intermediate",
      definition: "The occurrence of new cases of a condition in a population at risk over a specified period.",
      example: "Researchers estimate the number of new diagnoses emerging in a defined population over two years.",
      related: ["Prevalence", "Epidemiology", "Risk factor"]
    },
    {
      term: "Epidemiology", category: "Clinical Psychology", level: "Advanced",
      definition: "The study of the distribution and determinants of health-related states or events in populations and the application of this knowledge to control health problems.",
      example: "Researchers investigate how the frequency of a condition varies by age, location, and exposure.",
      related: ["Prevalence", "Incidence", "Risk factor"]
    },
    {
      term: "Case formulation", category: "Clinical Psychology", level: "Research-level",
      definition: "An individualized, evidence-informed account of how biological, psychological, social, and contextual factors may contribute to a person's current difficulties and maintain them over time.",
      example: "A clinician organizes assessment information into a working explanation that guides treatment goals and is revised as new evidence emerges.",
      related: ["Etiology", "Clinical assessment", "Treatment planning"]
    },
    {
      term: "Structured clinical interview", category: "Clinical Psychology", level: "Advanced",
      definition: "An assessment interview that uses standardized questions and procedures to improve consistency in evaluating symptoms or diagnostic criteria.",
      example: "Trained interviewers follow the same question sequence when evaluating participants in a research study.",
      related: ["Differential diagnosis", "Psychological assessment", "Reliability"]
    },
    {
      term: "Mental status examination", category: "Clinical Psychology", level: "Advanced",
      definition: "A structured description of a person's current psychological functioning across domains such as appearance, behavior, mood, thought, perception, cognition, and insight.",
      example: "A clinician documents a person's orientation, speech, mood, and thought organization during an assessment.",
      related: ["Clinical interview", "Psychological assessment", "Cognition"]
    },
    {
      term: "Cognitive behavioral therapy", category: "Clinical Psychology", level: "Intermediate",
      definition: "A family of structured psychological interventions that examine relationships among thoughts, emotions, behaviors, and context while teaching and testing practical strategies.",
      example: "A treatment plan may help a client identify unhelpful thinking patterns and practice alternative behaviors.",
      related: ["Psychotherapy", "Cognitive restructuring", "Behavioral activation"]
    },
    {
      term: "Exposure therapy", category: "Clinical Psychology", level: "Advanced",
      definition: "A behavioral treatment approach in which a person, under appropriate clinical guidance, gradually engages with feared but safe situations or cues to support new learning and reduce avoidance.",
      example: "A clinician may develop a planned, consent-based sequence of safe practice experiences for a client with a specific fear.",
      related: ["Cognitive behavioral therapy", "Avoidance", "Inhibitory learning"]
    },
    {
      term: "Therapeutic alliance", category: "Clinical Psychology", level: "Advanced",
      definition: "The collaborative working relationship between a client and clinician, commonly involving agreement on goals, agreement on tasks, and an interpersonal bond.",
      example: "A research team measures therapeutic alliance to examine whether it is associated with engagement and outcomes.",
      related: ["Psychotherapy", "Treatment engagement", "Clinical outcome"]
    },
    {
      term: "Treatment fidelity", category: "Clinical Psychology", level: "Research-level",
      definition: "The extent to which an intervention is delivered as intended according to its documented model, procedures, and core components.",
      example: "Independent reviewers assess session recordings using a standardized checklist to determine whether a program was delivered consistently.",
      related: ["Implementation science", "Intervention", "Quality assurance"]
    },
    {
      term: "Treatment outcome", category: "Clinical Psychology", level: "Intermediate",
      definition: "A measured result used to evaluate changes associated with a treatment, program, or service.",
      example: "A study evaluates symptom ratings, daily functioning, and quality of life before and after an intervention.",
      related: ["Clinical outcome", "Effect size", "Treatment fidelity"]
    },
    {
      term: "Remission", category: "Clinical Psychology", level: "Advanced",
      definition: "A state in which the signs or symptoms of a condition have substantially decreased or are below a specified threshold for a defined period.",
      example: "A clinical trial defines remission using a prespecified symptom scale and assessment window.",
      related: ["Treatment outcome", "Relapse", "Clinical assessment"]
    },
    {
      term: "Relapse", category: "Clinical Psychology", level: "Advanced",
      definition: "The return or meaningful worsening of symptoms after a period of improvement or remission, as defined for a particular condition or study.",
      example: "Researchers track whether participants meet predefined criteria for symptom recurrence during follow-up.",
      related: ["Remission", "Relapse prevention", "Treatment outcome"]
    },
    {
      term: "Relapse prevention", category: "Clinical Psychology", level: "Advanced",
      definition: "A set of strategies designed to identify risk situations, strengthen coping resources, and reduce the likelihood or impact of a return of difficulties.",
      example: "A treatment plan identifies early warning signs and supportive actions that a client and care team can use if symptoms increase.",
      related: ["Treatment outcome", "Protective factor", "Coping"]
    },
    {
      term: "Primary prevention", category: "Prevention Science", level: "Intermediate",
      definition: "A prevention approach intended to reduce the likelihood that a problem or condition develops in a population before it occurs.",
      example: "A universal school program teaches evidence-informed skills to support well-being before a specific difficulty emerges.",
      related: ["Secondary prevention", "Tertiary prevention", "Universal intervention"]
    },
    {
      term: "Secondary prevention", category: "Prevention Science", level: "Intermediate",
      definition: "An approach focused on early identification and timely response to a problem, often to reduce its duration or prevent worsening.",
      example: "A community screening program connects people with early signs of difficulty to appropriate assessment and support.",
      related: ["Primary prevention", "Tertiary prevention", "Early identification"]
    },
    {
      term: "Tertiary prevention", category: "Prevention Science", level: "Intermediate",
      definition: "An approach intended to reduce complications, recurrence, or continuing impact after a problem or condition has already developed.",
      example: "A coordinated support program helps people maintain functioning and reduce the impact of a chronic condition.",
      related: ["Primary prevention", "Secondary prevention", "Rehabilitation"]
    },
    {
      term: "Universal intervention", category: "Prevention Science", level: "Intermediate",
      definition: "A preventive intervention offered to an entire defined population without requiring members to be individually identified as being at elevated risk.",
      example: "All students in a grade receive the same evidence-informed lesson on recognizing stress and seeking support.",
      related: ["Selective intervention", "Indicated intervention", "Primary prevention"]
    },
    {
      term: "Selective intervention", category: "Prevention Science", level: "Advanced",
      definition: "A preventive intervention offered to people whose group, setting, or circumstances are associated with elevated risk, before the target problem is necessarily present in each individual.",
      example: "A program offers additional family and community supports in settings identified through population-level evidence as facing elevated barriers.",
      related: ["Universal intervention", "Indicated intervention", "Risk factor"]
    },
    {
      term: "Indicated intervention", category: "Prevention Science", level: "Advanced",
      definition: "An intervention for individuals showing early signs, symptoms, or measurable risk indicators, but who may not meet criteria for a full diagnosis or established condition.",
      example: "A support service offers targeted assessment and skill-building to people with early signs of a developing difficulty.",
      related: ["Selective intervention", "Secondary prevention", "Early identification"]
    },
    {
      term: "Adverse childhood experiences", category: "Prevention Science", level: "Advanced",
      definition: "A research term for potentially stressful or harmful experiences during childhood that may be associated with later health and developmental outcomes; measures and definitions vary across studies.",
      example: "A population study examines whether exposure to specified childhood adversities is associated with later health indicators while accounting for support and context.",
      related: ["Risk factor", "Protective factor", "Developmental psychology"]
    },
    {
      term: "Trauma-informed care", category: "Prevention Science", level: "Advanced",
      definition: "An organizational and service approach that recognizes the possible effects of trauma and emphasizes safety, trust, collaboration, choice, and sensitivity to individual context.",
      example: "A service explains procedures in advance, offers meaningful choices, and avoids unnecessary practices that may feel threatening.",
      related: ["Safeguarding", "Clinical practice", "Protective factor"]
    },
    {
      term: "Implementation science", category: "Prevention Science", level: "Research-level",
      definition: "The study of methods that support the adoption, delivery, quality, and sustained use of evidence-informed practices in real-world settings.",
      example: "Researchers examine why an effective program is delivered consistently in some schools but not others.",
      related: ["Treatment fidelity", "Evidence-based practice", "Scale-up"]
    },
    {
      term: "Implementation fidelity", category: "Prevention Science", level: "Research-level",
      definition: "The degree to which a program or intervention is delivered according to its intended components, dose, and delivery procedures in practice.",
      example: "A study checks whether each site provides the planned number and content of program sessions.",
      related: ["Implementation science", "Treatment fidelity", "Program evaluation"]
    },
    {
      term: "Risk accumulation", category: "Prevention Science", level: "Research-level",
      definition: "A developmental or population process in which exposure to multiple risks, or prolonged exposure to risks, may combine to increase the likelihood of an adverse outcome.",
      example: "A longitudinal study examines how several persistent environmental stressors relate to later educational and health outcomes.",
      related: ["Risk factor", "Protective factor", "Cumulative risk"]
    },
    {
      term: "Protective mechanism", category: "Prevention Science", level: "Advanced",
      definition: "A process through which a resource, relationship, or environmental condition reduces the likelihood or impact of a risk under specified circumstances.",
      example: "Reliable access to supportive adults may help reduce the association between a stressful context and later difficulty.",
      related: ["Protective factor", "Resilience", "Risk accumulation"]
    },
    {
      term: "Program evaluation", category: "Prevention Science", level: "Advanced",
      definition: "The systematic collection and analysis of information about a program's design, implementation, outcomes, and value for informing decisions.",
      example: "An evaluation examines whether a school-based program reached the intended students and achieved its planned outcomes.",
      related: ["Implementation science", "Treatment outcome", "Logic model"]
    },
    {
      term: "Logic model", category: "Prevention Science", level: "Advanced",
      definition: "A structured representation linking a program's resources and activities to its expected outputs and short-, medium-, and long-term outcomes.",
      example: "A prevention program maps staff training and workshops to immediate participation measures and later changes in access to support.",
      related: ["Program evaluation", "Implementation science", "Theory of change"]
    },

    // RESEARCH INTEGRITY, MEASUREMENT, AND ADVANCED ANALYSIS
    {
      term: "Registered report", category: "Research Integrity", level: "Advanced",
      definition: "A publication format in which a research question and proposed methods are peer reviewed before the results are known, with publication decisions made in principle on the basis of the question and protocol.",
      example: "A journal provisionally accepts a study after reviewing its design, then evaluates the completed work against the approved protocol.",
      related: ["Preregistration", "Confirmatory analysis", "Publication bias"]
    },
    {
      term: "Reproducible workflow", category: "Research Integrity", level: "Intermediate",
      definition: "A documented and organized sequence of data-processing, analytical, and reporting steps that allows the same data and procedures to be examined again.",
      example: "A project includes source data, a codebook, versioned analysis scripts, software details, and instructions for generating its tables.",
      related: ["Reproducibility", "Data provenance", "Version control"]
    },
    {
      term: "Data provenance", category: "Research Integrity", level: "Advanced",
      definition: "A record of the origin, transformations, handling, and movement of data throughout a research project.",
      example: "A data log records when a survey file was imported, which variables were recoded, and which script produced the analysis dataset.",
      related: ["Reproducible workflow", "Data management", "Audit trail"]
    },
    {
      term: "Codebook", category: "Research Methods", level: "Intermediate",
      definition: "A document describing dataset variables, labels, coding rules, units, valid values, and missing-value conventions.",
      example: "A survey codebook explains that a response value of 99 represents a missing response rather than a high score.",
      related: ["Operational definition", "Data dictionary", "Measurement"]
    },
    {
      term: "FAIR data principles", category: "Research Integrity", level: "Advanced",
      definition: "Guidelines encouraging research data and outputs to be findable, accessible under appropriate conditions, interoperable, and reusable.",
      example: "A research group deposits metadata in a repository and provides controlled access to sensitive participant data.",
      related: ["Open science", "Data stewardship", "Data minimization"]
    },
    {
      term: "Data minimization", category: "Research Ethics", level: "Intermediate",
      definition: "The practice of collecting, retaining, and sharing only the information necessary for a clearly defined and legitimate research purpose.",
      example: "A study collects age bands instead of full birth dates because exact dates are not needed for its research question.",
      related: ["Privacy", "Informed consent", "Data governance"]
    },
    {
      term: "Measurement invariance", category: "Psychometrics", level: "Advanced",
      definition: "Evidence that a measurement model operates sufficiently similarly across groups, settings, or occasions to support a specified comparison.",
      example: "Researchers test whether a well-being scale measures the same latent construct across two language groups before comparing group means.",
      related: ["Configural invariance", "Metric invariance", "Scalar invariance"]
    },
    {
      term: "Configural invariance", category: "Psychometrics", level: "Research-level",
      definition: "A level of measurement invariance in which the same general factor pattern is supported across the groups or occasions being compared.",
      example: "A scale is evaluated to determine whether the same items are associated with the same factors in two samples.",
      related: ["Measurement invariance", "Metric invariance", "Factor analysis"]
    },
    {
      term: "Metric invariance", category: "Psychometrics", level: "Research-level",
      definition: "A level of measurement invariance in which factor loadings are constrained to be sufficiently comparable across groups or occasions.",
      example: "A researcher tests whether items relate to a latent anxiety construct with comparable strength across two language groups.",
      related: ["Measurement invariance", "Configural invariance", "Scalar invariance"]
    },
    {
      term: "Scalar invariance", category: "Psychometrics", level: "Research-level",
      definition: "A level of measurement invariance that additionally evaluates whether item intercepts are sufficiently comparable across groups or occasions.",
      example: "A team examines scalar invariance before interpreting a latent-mean difference between two populations.",
      related: ["Measurement invariance", "Metric invariance", "Latent variable"]
    },
    {
      term: "Differential item functioning", category: "Psychometrics", level: "Research-level",
      definition: "A measurement condition in which people from different groups, matched on the underlying construct, have different probabilities of responding to a particular item.",
      example: "An assessment item is examined because equally able respondents in two groups show different response patterns after controlling for the latent trait.",
      related: ["Measurement invariance", "Item response theory", "Assessment fairness"]
    },
    {
      term: "Missing completely at random", category: "Statistics", level: "Advanced",
      definition: "A missing-data mechanism in which the probability that a value is missing is unrelated to observed or unobserved data in the model.",
      example: "A technical file-transfer error removes a random set of records without relation to participants or their responses.",
      related: ["Missing at random", "Missing not at random", "Missingness mechanism"]
    },
    {
      term: "Missing at random", category: "Statistics", level: "Advanced",
      definition: "A missing-data mechanism in which missingness may depend on observed information but, conditional on that information, does not depend on the missing value itself.",
      example: "Follow-up response probability differs by recorded baseline age, and age is included in the missing-data model.",
      related: ["Missing completely at random", "Missing not at random", "Multiple imputation"]
    },
    {
      term: "Missing not at random", category: "Statistics", level: "Research-level",
      definition: "A missing-data mechanism in which missingness still depends on unobserved information, including the missing value, after conditioning on observed data.",
      example: "People with especially high unobserved stress scores may be less likely to complete a stress questionnaire.",
      related: ["Missingness mechanism", "Sensitivity analysis", "Missing at random"]
    },
    {
      term: "Multiple imputation", category: "Statistics", level: "Advanced",
      definition: "A missing-data procedure that creates multiple plausible completed datasets, analyzes each dataset, and combines estimates while accounting for within- and between-imputation uncertainty.",
      example: "An analyst imputes missing questionnaire items several times using a model with relevant observed predictors, then pools the estimates.",
      related: ["Missing at random", "Missing data", "Sensitivity analysis"]
    },
    {
      term: "Sensitivity analysis", category: "Research Methods", level: "Advanced",
      definition: "A set of analyses examining whether conclusions remain similar under reasonable alternative assumptions, models, or analytic decisions.",
      example: "A review tests whether its pooled result changes when studies with a high risk of bias are excluded.",
      related: ["Robustness check", "Missing data", "Model specification"]
    },
    {
      term: "Bayesian updating", category: "Statistics", level: "Advanced",
      definition: "The process of combining prior information with the likelihood of observed data to obtain an updated probability distribution under a specified model.",
      example: "A researcher updates uncertainty about an intervention effect after collecting new outcome data.",
      related: ["Prior distribution", "Likelihood function", "Posterior distribution"]
    },
    {
      term: "Likelihood function", category: "Statistics", level: "Advanced",
      definition: "A function describing how compatible observed data are with different parameter values under a specified statistical model.",
      example: "An analyst compares the likelihood of the observed responses across candidate values of a model parameter.",
      related: ["Bayesian updating", "Maximum likelihood estimation", "Posterior distribution"]
    },
    {
      term: "Posterior predictive check", category: "Statistics", level: "Research-level",
      definition: "A model-evaluation procedure comparing characteristics of observed data with corresponding characteristics of data simulated from a fitted Bayesian model.",
      example: "Researchers compare the observed distribution of response times with response-time distributions generated from the fitted model.",
      related: ["Posterior distribution", "Model fit", "Bayesian updating"]
    },
    {
      term: "Selective reporting", category: "Research Integrity", level: "Advanced",
      definition: "The preferential presentation or omission of particular outcomes, analyses, or findings from a study or research record.",
      example: "A report emphasizes the one significant outcome while leaving several measured outcomes unmentioned.",
      related: ["Publication bias", "Outcome switching", "Preregistration"]
    },
    {
      term: "Small-study effects", category: "Statistics", level: "Research-level",
      definition: "A pattern in which findings from smaller studies differ systematically from those of larger studies, potentially for several methodological or dissemination-related reasons.",
      example: "A meta-analysis observes larger estimated associations in small samples and investigates design differences and possible dissemination bias.",
      related: ["Publication bias", "Meta-analysis", "Heterogeneity"]
    },
    {
      term: "P-hacking", category: "Research Integrity", level: "Advanced",
      definition: "The use of undisclosed or flexible analytic decisions aimed at obtaining a statistically significant result, increasing the risk of misleading evidence.",
      example: "A researcher repeatedly changes outcome definitions and exclusions but reports only the analysis that crosses a significance threshold.",
      related: ["Analytic flexibility", "Selective reporting", "Researcher degrees of freedom"]
    },
    {
      term: "HARKing", category: "Research Integrity", level: "Research-level",
      definition: "Hypothesizing after the results are known, then presenting a post hoc explanation as though it had been specified before examining the data.",
      example: "After observing a subgroup pattern, an author describes that pattern as the study's original prediction without disclosing its exploratory origin.",
      related: ["Exploratory analysis", "Preregistration", "P-hacking"]
    },
    {
      term: "Analytic flexibility", category: "Research Integrity", level: "Advanced",
      definition: "The range of reasonable choices researchers can make about data processing, model specification, exclusions, and outcome analysis.",
      example: "A researcher documents alternative defensible models and explains why the primary model was selected.",
      related: ["Researcher degrees of freedom", "Preregistration", "Robustness check"]
    },
    {
      term: "Multiverse analysis", category: "Statistics", level: "Research-level",
      definition: "An approach that evaluates how results vary across a set of defensible analytic choices rather than reporting only one specification.",
      example: "A team compares results across prespecified reasonable coding, exclusion, and model decisions.",
      related: ["Analytic flexibility", "Specification curve analysis", "Robustness check"]
    },
    {
      term: "Specification curve analysis", category: "Statistics", level: "Research-level",
      definition: "A method that displays estimates from many theoretically defensible model specifications to show how conclusions depend on analytic choices.",
      example: "An analyst plots effect estimates from alternative covariate sets and outcome codings to assess the stability of an association.",
      related: ["Multiverse analysis", "Sensitivity analysis", "Model specification"]
    },
    {
      term: "Robustness check", category: "Research Methods", level: "Intermediate",
      definition: "An additional analysis used to examine whether a finding persists under a reasonable alternative method or assumption.",
      example: "A researcher tests whether an association remains similar when an influential observation is handled using a justified alternative rule.",
      related: ["Sensitivity analysis", "Multiverse analysis", "Research transparency"]
    },
    {
      term: "Bayes factor", category: "Statistics", level: "Research-level",
      definition: "A ratio comparing the marginal likelihood of observed data under two specified models, with each marginal likelihood averaging over its parameter prior.",
      example: "A research report compares how well the observed data are predicted by a null model and a model representing a specified effect.",
      related: ["Bayesian inference", "Model comparison", "Prior distribution"]
    },
    {
      term: "Model comparison", category: "Statistics", level: "Advanced",
      definition: "The evaluation of competing statistical or explanatory models using criteria appropriate to the research question and assumptions.",
      example: "Researchers compare candidate models using predictive performance and theoretical interpretability rather than relying on fit alone.",
      related: ["Bayes factor", "Information criterion", "Posterior predictive check"]
    },
    {
      term: "Calibration", category: "Psychometrics", level: "Advanced",
      definition: "The degree to which predicted probabilities or scores correspond to observed frequencies or outcomes in the population where they are evaluated.",
      example: "Among cases assigned a predicted probability near 0.3, calibration is examined by checking whether the outcome occurs at a similar rate in an appropriate sample.",
      related: ["Predictive validity", "Base rate", "Positive predictive value"]
    },
    {
      term: "Positive predictive value", category: "Statistics", level: "Advanced",
      definition: "The proportion of positive test results that are true positives in a specified population and context.",
      example: "A screening study calculates the share of positive screens that are confirmed by an appropriate reference assessment.",
      related: ["Sensitivity", "Specificity", "Base rate"]
    },
    {
      term: "False-positive rate", category: "Statistics", level: "Advanced",
      definition: "The proportion of people without a target condition or outcome who are incorrectly classified as positive by a test or decision rule.",
      example: "A diagnostic evaluation examines how often a measure flags people who do not meet the reference criterion.",
      related: ["Specificity", "Sensitivity", "Positive predictive value"]
    },
    {
      term: "Generalizability theory", category: "Psychometrics", level: "Research-level",
      definition: "A measurement framework that partitions observed-score variation into multiple sources, such as persons, items, raters, and occasions, to evaluate dependability.",
      example: "A team estimates how much rating variability is associated with raters versus differences among the people being assessed.",
      related: ["Reliability", "Measurement error", "Inter-rater reliability"]
    },
    {
      term: "Multilevel modeling", category: "Statistics", level: "Advanced",
      definition: "A family of statistical models that represents data organized into nested or clustered levels, allowing relevant variation to be modeled at more than one level.",
      example: "A study models student outcomes while accounting for students nested within classrooms and schools.",
      related: ["Hierarchical data", "Intraclass correlation coefficient", "Random effects"]
    },
    {
      term: "Intraclass correlation coefficient", category: "Statistics", level: "Research-level",
      definition: "A family of coefficients describing the degree of similarity or clustering of measurements within groups, often used to quantify reliability or between-group variation.",
      example: "A school study estimates how much variation in test scores is associated with differences between classrooms.",
      related: ["Multilevel modeling", "Reliability", "Cluster sampling"]
    },
    {
      term: "Propensity score", category: "Statistics", level: "Research-level",
      definition: "The estimated probability of receiving a particular exposure or treatment given measured baseline covariates.",
      example: "In an observational study, analysts estimate each participant's probability of receiving a program using recorded pre-intervention characteristics.",
      related: ["Confounding", "Matching", "Causal inference"]
    },
    {
      term: "Regression discontinuity design", category: "Research Methods", level: "Research-level",
      definition: "A quasi-experimental design that estimates a treatment effect near a threshold where treatment assignment changes according to a continuous assignment variable.",
      example: "Researchers compare outcomes for observations just above and below an eligibility cutoff, assessing whether other determinants change smoothly at that threshold.",
      related: ["Quasi-experimental design", "Causal inference", "Assignment mechanism"]
    },
    {
      term: "Interrupted time-series design", category: "Research Methods", level: "Advanced",
      definition: "A quasi-experimental approach that examines changes in the level or trend of repeated outcome measurements following a clearly defined intervention or event.",
      example: "Analysts compare a series of monthly outcomes before and after a policy change while considering pre-existing trends and concurrent events.",
      related: ["Quasi-experimental design", "Autocorrelation", "Program evaluation"]
    },
    {
      term: "Difference-in-differences", category: "Statistics", level: "Research-level",
      definition: "A quasi-experimental estimator comparing the before-to-after change in an outcome for a treated group with the corresponding change in a comparison group.",
      example: "A policy evaluation contrasts outcome changes in participating and non-participating regions while assessing whether the parallel-trends assumption is plausible.",
      related: ["Parallel trends assumption", "Causal inference", "Quasi-experimental design"]
    },
    {
      term: "Parallel trends assumption", category: "Statistics", level: "Research-level",
      definition: "The difference-in-differences assumption that, in the absence of the intervention, treated and comparison groups would have followed similar outcome trends over the relevant period.",
      example: "A policy study examines pre-intervention trends and contextual evidence to assess whether the groups appear to have followed comparable trajectories.",
      related: ["Difference-in-differences", "Causal inference", "Pre-trend"]
    },
    {
      term: "Missingness mechanism", category: "Statistics", level: "Advanced",
      definition: "The process or assumptions describing how the probability that data are missing relates to observed and unobserved variables.",
      example: "An analyst considers whether follow-up nonresponse may depend on recorded baseline characteristics or on the unobserved outcome itself.",
      related: ["Missing completely at random", "Missing at random", "Missing not at random"]
    },
    {
      term: "Experience sampling method", category: "Research Methods", level: "Advanced",
      definition: "A research approach that gathers repeated reports of experiences, contexts, or behaviors close to the time they occur in everyday life.",
      example: "Participants receive brief prompts during the day to report current activity, context, and mood.",
      related: ["Ecological momentary assessment", "Longitudinal study", "Within-person variation"]
    },
    {
      term: "Ecological momentary assessment", category: "Research Methods", level: "Research-level",
      definition: "A method of collecting repeated real-time or near-real-time measures in natural settings to reduce reliance on distant retrospective reports.",
      example: "A study collects short repeated reports of stress and context during ordinary daily activities.",
      related: ["Experience sampling method", "Recall bias", "Within-person variation"]
    },
    // CORCON RESEARCH INSTITUTE: ADVANCED METHODS, ANALYSIS, AND PREVENTION
    {
      term: "Causal diagram", category: "Research Methods", level: "Advanced",
      definition: "A visual representation of assumed causal relationships among variables, used to clarify pathways, confounding, selection, and possible adjustment strategies.",
      example: "A directed graph represents prior knowledge as a common cause of study strategy and later assessment performance.",
      related: ["Directed acyclic graph", "Confounder", "Collider", "Causal inference"]
    },
    {
      term: "Directed acyclic graph", category: "Research Methods", level: "Research-level",
      definition: "A directed graph with no directed cycles, commonly used to represent assumptions about causal relationships and temporal or logical pathways among variables.",
      example: "A researcher uses a directed acyclic graph to distinguish a confounder from a mediator before selecting covariates.",
      related: ["Causal diagram", "Confounder", "Mediator", "Collider"]
    },
    {
      term: "Collider", category: "Research Methods", level: "Research-level",
      definition: "A variable that is caused by two or more other variables in a causal graph; conditioning on it can induce a noncausal association between its causes.",
      example: "Restricting analysis to people selected through a process influenced by both exposure and outcome-related factors can create a spurious relationship.",
      related: ["Directed acyclic graph", "Selection bias", "Confounder"]
    },
    {
      term: "Counterfactual outcome", category: "Research Methods", level: "Research-level",
      definition: "The outcome that would be observed for a unit under a particular condition or intervention, including conditions that were not actually observed for that unit.",
      example: "A potential-outcomes framework contrasts the outcome under a support program with the outcome that would have occurred for the same unit without it.",
      related: ["Causal effect", "Potential outcomes", "Random assignment"]
    },
    {
      term: "Exchangeability", category: "Research Methods", level: "Research-level",
      definition: "A condition under which comparison groups are sufficiently comparable with respect to potential outcomes, either through design or defensible assumptions.",
      example: "Random assignment supports exchangeability in expectation between intervention and comparison groups.",
      related: ["Random assignment", "Confounding", "Causal inference"]
    },
    {
      term: "Positivity assumption", category: "Research Methods", level: "Research-level",
      definition: "The requirement that each relevant combination of covariates has a nonzero probability of receiving each treatment or exposure level being compared.",
      example: "A causal analysis checks whether learners with similar baseline characteristics have a realistic chance of appearing in both study conditions.",
      related: ["Exchangeability", "Overlap", "Causal inference"]
    },
    {
      term: "Instrumental variable", category: "Research Methods", level: "Research-level",
      definition: "A variable used in some causal analyses to isolate variation in an exposure under assumptions about relevance, independence, and exclusion.",
      example: "A natural policy assignment may be considered as an instrument only when its relationship with the outcome satisfies demanding substantive assumptions.",
      related: ["Causal inference", "Exclusion restriction", "Natural experiment"]
    },
    {
      term: "Regression discontinuity", category: "Research Methods", level: "Advanced",
      definition: "A quasi-experimental design that estimates effects near a threshold when treatment assignment changes according to a prespecified running variable cutoff.",
      example: "A study compares outcomes for applicants just above and below a documented eligibility threshold.",
      related: ["Quasi-experiment", "Running variable", "Causal inference"]
    },
    {
      term: "Interrupted time series", category: "Research Methods", level: "Advanced",
      definition: "A quasi-experimental design that examines changes in outcome level or trend after an intervention using repeated observations before and after its introduction.",
      example: "A district evaluates a new support policy using monthly attendance patterns over several periods before and after implementation.",
      related: ["Quasi-experiment", "Time trend", "Program evaluation"]
    },
    {
      term: "Measurement reactivity", category: "Research Methods", level: "Advanced",
      definition: "A change in behavior, experience, or reporting that occurs because people know they are being measured or monitored.",
      example: "Participants temporarily change their study routines after being asked to keep a detailed daily log.",
      related: ["Observer effect", "Demand characteristic", "Measurement"]
    },
    {
      term: "Construct underrepresentation", category: "Research Methods", level: "Research-level",
      definition: "A validity problem in which an assessment or measure omits important dimensions of the construct it is intended to represent.",
      example: "A complex reasoning measure includes only vocabulary items and omits the other abilities specified by its construct definition.",
      related: ["Construct validity", "Construct-irrelevant variance", "Content validity"]
    },
    {
      term: "Construct-irrelevant variance", category: "Research Methods", level: "Research-level",
      definition: "Variation in scores attributable to factors outside the intended construct, such as avoidable language demands, access barriers, or confusing instructions.",
      example: "A test intended to measure memory produces score differences because some items use unfamiliar cultural references unrelated to the target construct.",
      related: ["Construct validity", "Measurement bias", "Construct underrepresentation"]
    },
    {
      term: "Response process evidence", category: "Research Methods", level: "Advanced",
      definition: "Evidence about the cognitive or behavioral processes people use when responding to assessment items, used to evaluate whether responses reflect the intended construct.",
      example: "Cognitive interviews examine how participants interpret an item and choose an answer.",
      related: ["Validity evidence", "Cognitive interview", "Measurement"]
    },
    {
      term: "Sampling coverage", category: "Research Methods", level: "Advanced",
      definition: "The extent to which a sampling frame includes the relevant units in the target population and avoids systematically omitting eligible groups.",
      example: "A web-only recruitment process may fail to cover people with limited internet access in the intended population.",
      related: ["Sampling frame", "Coverage error", "Generalizability"]
    },
    {
      term: "Cluster randomization", category: "Research Methods", level: "Advanced",
      definition: "A design in which groups such as classrooms, schools, or sites, rather than individual participants, are randomly assigned to conditions.",
      example: "Whole classrooms are assigned to different learning conditions to reduce contamination between students in the same class.",
      related: ["Multilevel model", "Intraclass correlation", "Experimental design"]
    },
    {
      term: "Stepped-wedge design", category: "Research Methods", level: "Research-level",
      definition: "A cluster-randomized design in which groups transition from a comparison condition to an intervention in a randomized sequence over time.",
      example: "Several sites begin a support program at different randomly assigned time points, with all sites eventually receiving it.",
      related: ["Cluster randomization", "Time trend", "Program evaluation"]
    },
    {
      term: "Heteroscedasticity", category: "Statistics", level: "Advanced",
      definition: "A condition in which the variance of a model's errors or residuals differs across levels of a predictor or fitted value.",
      example: "Residuals spread more widely at higher predicted outcome values, suggesting unequal error variance.",
      related: ["Homoscedasticity", "Residual diagnostics", "Linear regression"]
    },
    {
      term: "Logit link", category: "Statistics", level: "Research-level",
      definition: "A link function that maps a probability between zero and one to the logarithm of its odds, commonly used in logistic regression.",
      example: "A binary-outcome model estimates a linear predictor on the log-odds scale and transforms it into predicted probabilities.",
      related: ["Logistic regression", "Odds", "Odds ratio"]
    },
    {
      term: "Odds ratio", category: "Statistics", level: "Advanced",
      definition: "A ratio comparing the odds of an outcome between two conditions or per unit change in a predictor, often reported from logistic regression.",
      example: "A model reports the odds ratio associated with a one-unit increase in a predictor while holding other included variables constant.",
      related: ["Odds", "Logistic regression", "Risk ratio"]
    },
    {
      term: "Model specification", category: "Statistics", level: "Research-level",
      definition: "The selection and mathematical form of predictors, outcomes, functional relationships, interactions, and error structure in a statistical model.",
      example: "An analyst specifies whether a study-time relationship is linear and whether it may differ by prior knowledge.",
      related: ["Regression", "Model diagnostics", "Overfitting"]
    },
    {
      term: "Residual diagnostics", category: "Statistics", level: "Advanced",
      definition: "Checks of model residuals and influential observations used to identify patterns that may indicate misspecification or violated assumptions.",
      example: "A residual-versus-fitted plot reveals curvature that suggests a straight-line relationship may be inadequate.",
      related: ["Residual", "Heteroscedasticity", "Model specification"]
    },
    {
      term: "Family-wise error rate", category: "Statistics", level: "Research-level",
      definition: "The probability of making at least one Type I error across a defined family of statistical tests.",
      example: "A correction procedure is used when a study makes several confirmatory comparisons within one outcome family.",
      related: ["Multiplicity", "Type I error", "False discovery rate"]
    },
    {
      term: "Multiplicity", category: "Statistics", level: "Advanced",
      definition: "The presence of multiple statistical comparisons or analytic opportunities that affect the interpretation of error rates and selected results.",
      example: "Testing many outcomes and subgroups increases the need to explain which analyses were planned and how results were selected.",
      related: ["Family-wise error rate", "False discovery rate", "Analytic flexibility"]
    },
    {
      term: "Minimum detectable effect", category: "Statistics", level: "Research-level",
      definition: "The smallest effect a planned study is designed to detect with a specified power, error rate, and set of assumptions.",
      example: "A sample-size plan identifies the smallest score difference that would be meaningful and realistically detectable under the proposed design.",
      related: ["Statistical power", "Sample-size planning", "Effect size"]
    },
    {
      term: "Design effect", category: "Statistics", level: "Research-level",
      definition: "A factor describing how a sampling or assignment design changes the variance of an estimate relative to a reference design, often simple random sampling.",
      example: "A clustered school survey accounts for within-school similarity when estimating how much information the sample provides.",
      related: ["Cluster randomization", "Intraclass correlation", "Complex sampling"]
    },
    {
      term: "Intraclass correlation coefficient", category: "Statistics", level: "Advanced",
      definition: "A statistic describing the proportion of modeled variation attributable to differences between clusters or the similarity of observations within a grouping, depending on the model.",
      example: "An educational study estimates how much outcome variation is associated with differences between classrooms.",
      related: ["Multilevel model", "Cluster", "Design effect"]
    },
    {
      term: "Variance inflation factor", category: "Statistics", level: "Research-level",
      definition: "A diagnostic quantity describing how much the variance of an estimated regression coefficient is inflated by linear relationships among predictors.",
      example: "A researcher examines variance inflation factors when two related background measures produce unstable regression coefficients.",
      related: ["Multicollinearity", "Regression", "Model diagnostics"]
    },
    {
      term: "Type I error", category: "Statistics", level: "Foundational",
      definition: "A false positive decision in which a statistical procedure rejects a null hypothesis that is true under the specified model.",
      example: "A test reports evidence against a null model even though that null model is the data-generating condition.",
      related: ["Type II error", "Family-wise error rate", "Statistical significance"]
    },
    {
      term: "Type II error", category: "Statistics", level: "Intermediate",
      definition: "A false negative decision in which a statistical procedure fails to reject a null hypothesis under a specified alternative condition.",
      example: "A study does not detect a real effect because the estimate is too uncertain under its sample size and design.",
      related: ["Statistical power", "Type I error", "Minimum detectable effect"]
    },
    {
      term: "Universal prevention", category: "Prevention Science", level: "Foundational",
      definition: "A prevention approach offered to an entire population or setting without selecting recipients according to individual risk status.",
      example: "All students in a grade receive a structured lesson on help-seeking and access to support.",
      related: ["Selective prevention", "Indicated prevention", "Ecological framework"]
    },
    {
      term: "Selective prevention", category: "Prevention Science", level: "Intermediate",
      definition: "A prevention approach directed toward groups with elevated exposure to specified risk factors, without assuming that every group member will experience the outcome.",
      example: "A community offers additional support to a group facing a documented service-access barrier.",
      related: ["Universal prevention", "Indicated prevention", "Risk factor"]
    },
    {
      term: "Indicated prevention", category: "Prevention Science", level: "Advanced",
      definition: "A prevention approach offered to people showing early signs or risk indicators associated with an outcome, without treating those indicators as a definitive diagnosis.",
      example: "A school offers additional learning support to students showing early difficulties on a transparent, appropriate measure.",
      related: ["Universal prevention", "Selective prevention", "Early intervention"]
    },
    {
      term: "Theory of change", category: "Prevention Science", level: "Research-level",
      definition: "An explicit account of how program inputs and activities are expected to activate mechanisms and contribute to short-, intermediate-, and long-term outcomes under stated assumptions.",
      example: "A support program maps how educator training is expected to improve feedback practices and, in turn, strengthen student engagement.",
      related: ["Logic model", "Mechanism of action", "Program evaluation"]
    },
    {
      term: "Mechanism of action", category: "Prevention Science", level: "Research-level",
      definition: "The process through which an intervention or exposure is expected to influence an outcome.",
      example: "A program proposes that structured feedback improves strategy monitoring, which may contribute to later learning outcomes.",
      related: ["Theory of change", "Mediator", "Intervention"]
    },
    {
      term: "Implementation outcome", category: "Prevention Science", level: "Advanced",
      definition: "An outcome describing how an intervention is adopted, delivered, accepted, integrated, or sustained in a real-world setting.",
      example: "A program evaluation measures educator acceptability and the proportion of eligible schools adopting the intervention.",
      related: ["Implementation science", "Acceptability", "Adoption"]
    },
    {
      term: "Program reach", category: "Prevention Science", level: "Advanced",
      definition: "The extent to which an intervention reaches the intended population, including who participates and who is not reached.",
      example: "A school reports the proportion of eligible learners who received the support activity and examines differences in access.",
      related: ["Coverage", "Implementation outcome", "Equity"]
    },
    {
      term: "Intervention fidelity", category: "Prevention Science", level: "Advanced",
      definition: "The degree to which an intervention is delivered in accordance with its specified core components or intended protocol.",
      example: "Observers document whether the active practice and feedback elements of a learning program were delivered as planned.",
      related: ["Implementation science", "Adaptation", "Core component"]
    },
    {
      term: "Knowledge translation", category: "Prevention Science", level: "Research-level",
      definition: "A process of synthesizing, exchanging, adapting, and applying research evidence with relevant stakeholders and decision-makers.",
      example: "A research team prepares an evidence brief with educators and community partners, preserving the study's uncertainty and context.",
      related: ["Dissemination", "Knowledge mobilization", "Evidence-informed practice"]
    },
    {
      term: "Sustainability planning", category: "Prevention Science", level: "Research-level",
      definition: "The process of planning the resources, ownership, workforce, monitoring, and adaptation needed to maintain beneficial practices over time.",
      example: "A district identifies long-term program ownership, training responsibilities, and funding before a pilot ends.",
      related: ["Sustainability", "Implementation science", "Organizational readiness"]
    },
    {
      term: "Co-design", category: "Prevention Science", level: "Advanced",
      definition: "A collaborative process in which researchers, practitioners, and affected communities contribute to the design or adaptation of an intervention or research process.",
      example: "Students and educators help refine a learning-support tool so that its language, format, and delivery fit the setting.",
      related: ["Participatory research", "Knowledge translation", "Cultural responsiveness"]
    },
  ];

  if (!window.AcademyVocabulary ||
      typeof window.AcademyVocabulary.addTerms !== "function") {
    throw new Error("The base AcademyVocabulary module must load before this expansion.");
  }

  const result = window.AcademyVocabulary.addTerms(entries);
  window.AcademyVocabularyExpansion = {
    version: "1.0.0",
    added: result.added,
    total: result.total,
    categories: result.categories
  };

  console.info("[PNRA vocabulary expansion]", window.AcademyVocabularyExpansion);
})();
