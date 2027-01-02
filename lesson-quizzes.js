
"use strict";

/*
 * Psychology & Neuroscience Research Academy
 * Lesson Quiz Engine
 * Version: 1.0.1
 *
 * Features:
 * - Lesson-specific question banks
 * - Multiple-choice assessments
 * - Immediate answer feedback
 * - Explanations for every question
 * - Progress tracking
 * - Assessment results
 * - Retake functionality
 * - Persistent local quiz history
 *
 * Integration:
 * - Adds quizzes ONLY to the existing Practice tab.
 * - Does not create, replace, or reorganize lesson tabs.
 * - Preserves the existing Knowledge Check.
 */

(() => {
  const MODULE_ID = "pnra-lesson-quizzes";
  const STORAGE_KEY = "pnra_lesson_quiz_results_v1";

  if (window.AcademyLessonQuizzes) return;

  const questionBanks = {
    origins: [
      {
        question: "What is the central goal of psychological science?",
        answers: [
          "To describe, explain, predict, and influence behavior and mental processes",
          "To study only observable behavior",
          "To explain every behavior through biology",
          "To replace philosophy with medical treatment"
        ],
        correct: 0,
        explanation: "Psychology investigates behavior and mental processes through systematic scientific inquiry."
      },
      {
        question: "Which ancient Greek philosopher is associated with extensive writing about the mind and soul?",
        answers: [
          "Aristotle",
          "Ivan Pavlov",
          "B. F. Skinner",
          "Wilhelm Wundt"
        ],
        correct: 0,
        explanation: "Aristotle wrote about memory, perception, emotion, and the nature of the soul."
      },
      {
        question: "What distinguishes a scientific explanation from an unsupported opinion?",
        answers: [
          "It is based on systematic evidence and can be evaluated",
          "It is accepted by the largest number of people",
          "It cannot be challenged",
          "It depends entirely on personal experience"
        ],
        correct: 0,
        explanation: "Scientific explanations are evaluated using observable evidence, logical reasoning, and methods that permit scrutiny."
      },
      {
        question: "What is empiricism?",
        answers: [
          "The view that knowledge is developed through experience and observation",
          "The belief that all behavior is inherited",
          "The study of unconscious conflict",
          "The rejection of systematic observation"
        ],
        correct: 0,
        explanation: "Empiricism emphasizes knowledge gained through experience and observation."
      },
      {
        question: "Why is the history of psychology important?",
        answers: [
          "It explains how theories and scientific methods developed",
          "It proves that older theories are always correct",
          "It eliminates the need for modern research",
          "It shows that psychology has never changed"
        ],
        correct: 0,
        explanation: "Historical study helps explain how psychological questions, theories, methods, and debates evolved."
      }
    ],

    physiology: [
      {
        question: "What is the primary role of neurons?",
        answers: [
          "To receive, process, and transmit information",
          "To produce all hormones in the body",
          "To transport oxygen through the bloodstream",
          "To form the body's skeletal structure"
        ],
        correct: 0,
        explanation: "Neurons are specialized cells that communicate through electrical and chemical signaling."
      },
      {
        question: "What is the function of the central nervous system?",
        answers: [
          "To process information and coordinate responses",
          "To digest nutrients",
          "To regulate bone growth exclusively",
          "To transport blood throughout the body"
        ],
        correct: 0,
        explanation: "The brain and spinal cord form the central nervous system and coordinate information processing."
      },
      {
        question: "What is a neurotransmitter?",
        answers: [
          "A chemical messenger involved in neural communication",
          "A type of brain structure",
          "An electrical organ",
          "A specialized blood cell"
        ],
        correct: 0,
        explanation: "Neurotransmitters transmit signals between neurons and other target cells, often across synapses."
      },
      {
        question: "What is the role of the myelin sheath?",
        answers: [
          "To insulate axons and support faster signal conduction",
          "To produce neurotransmitters",
          "To store memories permanently",
          "To connect the brain directly to muscles"
        ],
        correct: 0,
        explanation: "Myelin insulates many axons and enables rapid conduction through saltatory conduction."
      },
      {
        question: "What is an action potential?",
        answers: [
          "A rapid electrical change that propagates along a neuron's membrane",
          "A permanent change in personality",
          "A hormone released by the adrenal glands",
          "A structural change in the skull"
        ],
        correct: 0,
        explanation: "An action potential is a brief, regenerative change in membrane voltage that carries signals along an axon."
      }
    ],

    "scientific-method": [
      {
        question: "What is an operational definition?",
        answers: [
          "A precise description of how a variable is measured or manipulated",
          "A broad philosophical explanation",
          "A list of research participants",
          "A conclusion written before data collection"
        ],
        correct: 0,
        explanation: "Operational definitions specify exactly how researchers observe, measure, or manipulate variables."
      },
      {
        question: "What is a hypothesis?",
        answers: [
          "A testable prediction or proposed explanation",
          "A guaranteed research conclusion",
          "A list of references",
          "A measurement instrument"
        ],
        correct: 0,
        explanation: "A hypothesis is a testable statement that guides investigation."
      },
      {
        question: "What is the independent variable in an experiment?",
        answers: [
          "The variable manipulated by the researcher",
          "The outcome being measured",
          "A variable that is never recorded",
          "The final research conclusion"
        ],
        correct: 0,
        explanation: "Researchers manipulate the independent variable to examine its effects on an outcome."
      },
      {
        question: "What is the dependent variable?",
        answers: [
          "The outcome measured in a study",
          "The variable deliberately manipulated",
          "The researcher's personal opinion",
          "A variable that cannot change"
        ],
        correct: 0,
        explanation: "The dependent variable is the measured outcome that researchers analyze."
      },
      {
        question: "Why is replication important?",
        answers: [
          "It helps evaluate the reliability and generalizability of findings",
          "It guarantees that a hypothesis is true",
          "It removes the need for peer review",
          "It ensures every study produces identical results"
        ],
        correct: 0,
        explanation: "Replication tests whether findings can be observed again under the same or similar conditions."
      }
    ],

    "structuralism-functionalism": [
      {
        question: "What was the central focus of structuralism?",
        answers: [
          "Analyzing the basic components of conscious experience",
          "Studying only reinforcement",
          "Explaining behavior through social learning",
          "Measuring brain activity with modern imaging"
        ],
        correct: 0,
        explanation: "Structuralism attempted to identify the basic elements of conscious experience."
      },
      {
        question: "Who is most closely associated with structuralism?",
        answers: [
          "Edward Titchener",
          "William James",
          "Albert Bandura",
          "Carl Rogers"
        ],
        correct: 0,
        explanation: "Edward Titchener developed structuralism in the United States after studying under Wilhelm Wundt."
      },
      {
        question: "What question was central to functionalism?",
        answers: [
          "How do mental processes help organisms adapt?",
          "What are the smallest elements of consciousness?",
          "How can all behavior be explained by reinforcement?",
          "How can unconscious dreams be measured?"
        ],
        correct: 0,
        explanation: "Functionalism examined how mental processes and behavior contribute to adaptation."
      },
      {
        question: "Which psychologist is strongly associated with functionalism?",
        answers: [
          "William James",
          "Edward Titchener",
          "Ivan Pavlov",
          "John B. Watson"
        ],
        correct: 0,
        explanation: "William James emphasized the functions of consciousness and the adaptive significance of mental processes."
      }
    ],

    behaviorism: [
      {
        question: "What is the primary focus of classical behaviorism?",
        answers: [
          "Observable behavior and its relationship to the environment",
          "Dream interpretation",
          "Unconscious conflicts",
          "Introspection as the only scientific method"
        ],
        correct: 0,
        explanation: "Behaviorism emphasized observable behavior and environmental influences."
      },
      {
        question: "Who is associated with classical conditioning?",
        answers: [
          "Ivan Pavlov",
          "Carl Rogers",
          "Jean Piaget",
          "Abraham Maslow"
        ],
        correct: 0,
        explanation: "Ivan Pavlov demonstrated classical conditioning through research on associative learning."
      },
      {
        question: "What is operant conditioning?",
        answers: [
          "Learning through consequences that influence behavior",
          "Learning exclusively through observation",
          "Learning through genetic inheritance",
          "Learning through unconscious symbolism"
        ],
        correct: 0,
        explanation: "Operant conditioning examines how consequences influence the future probability of behavior."
      },
      {
        question: "What is positive reinforcement?",
        answers: [
          "Adding a consequence that increases a behavior",
          "Removing a consequence that increases a behavior",
          "Adding a consequence that decreases a behavior",
          "Removing every consequence from a situation"
        ],
        correct: 0,
        explanation: "Positive reinforcement involves presenting a stimulus after a behavior, increasing the likelihood of that behavior."
      },
      {
        question: "Which psychologist is closely associated with operant conditioning?",
        answers: [
          "B. F. Skinner",
          "Wilhelm Wundt",
          "Sigmund Freud",
          "William James"
        ],
        correct: 0,
        explanation: "B. F. Skinner conducted influential research on operant conditioning and reinforcement schedules."
      }
    ],

    "gestalt-psychoanalytic-humanistic": [
      {
        question: "What is a central principle of Gestalt psychology?",
        answers: [
          "Experience is organized into meaningful wholes",
          "All behavior is caused by reinforcement",
          "Consciousness is irrelevant to perception",
          "Personality is determined only by genetics"
        ],
        correct: 0,
        explanation: "Gestalt psychology emphasizes how people organize sensory information into meaningful patterns and wholes."
      },
      {
        question: "Which psychologist is associated with psychoanalysis?",
        answers: [
          "Sigmund Freud",
          "B. F. Skinner",
          "Edward Thorndike",
          "William James"
        ],
        correct: 0,
        explanation: "Sigmund Freud developed psychoanalysis, emphasizing unconscious processes and psychological conflict."
      },
      {
        question: "What does humanistic psychology emphasize?",
        answers: [
          "Personal growth, agency, and subjective experience",
          "Only measurable reflexes",
          "Only unconscious drives",
          "The elimination of individual experience"
        ],
        correct: 0,
        explanation: "Humanistic psychology emphasizes personal meaning, human potential, and the capacity for growth."
      },
      {
        question: "Who developed person-centered therapy?",
        answers: [
          "Carl Rogers",
          "Ivan Pavlov",
          "Edward Titchener",
          "John B. Watson"
        ],
        correct: 0,
        explanation: "Carl Rogers developed person-centered therapy, emphasizing empathy, genuineness, and unconditional positive regard."
      }
    ],

    "cognitive-revolution": [
      {
        question: "What did the cognitive revolution bring to psychology?",
        answers: [
          "Renewed scientific study of mental processes",
          "The complete rejection of experimental research",
          "A return to studying only physical reflexes",
          "The removal of memory from psychological science"
        ],
        correct: 0,
        explanation: "The cognitive revolution renewed systematic investigation of memory, attention, language, and other mental processes."
      },
      {
        question: "Which topic is central to cognitive psychology?",
        answers: [
          "Information processing",
          "Bone development",
          "Muscle contraction",
          "Blood circulation"
        ],
        correct: 0,
        explanation: "Cognitive psychology studies processes such as perception, attention, memory, language, and reasoning."
      },
      {
        question: "What is working memory?",
        answers: [
          "A system for temporarily maintaining and manipulating information",
          "A permanent storage system for every life event",
          "A type of long-term procedural memory",
          "A reflex controlled exclusively by the spinal cord"
        ],
        correct: 0,
        explanation: "Working memory supports the temporary maintenance and manipulation of information during ongoing tasks."
      },
      {
        question: "Why are computational models useful in cognitive psychology?",
        answers: [
          "They help formalize and test theories about mental processes",
          "They directly reveal every person's thoughts",
          "They eliminate the need for experiments",
          "They prove that cognition is identical in every person"
        ],
        correct: 0,
        explanation: "Computational models make theoretical assumptions explicit and generate predictions that can be tested."
      }
    ],

    "modern-perspectives": [
      {
        question: "What does the biopsychosocial perspective emphasize?",
        answers: [
          "Interactions among biological, psychological, and social factors",
          "Biology as the only cause of behavior",
          "Social influences as the only cause of behavior",
          "The rejection of psychological explanations"
        ],
        correct: 0,
        explanation: "The biopsychosocial perspective examines interacting influences across biological, psychological, and social levels."
      },
      {
        question: "What is evolutionary psychology concerned with?",
        answers: [
          "How evolutionary processes may have shaped psychological mechanisms",
          "How individual memories are stored in computers",
          "How reinforcement schedules are calculated",
          "How brain structures are named"
        ],
        correct: 0,
        explanation: "Evolutionary psychology investigates possible evolutionary influences on psychological mechanisms and behavior."
      },
      {
        question: "What does cultural psychology examine?",
        answers: [
          "How cultural contexts shape psychological processes",
          "How behavior occurs independently of social context",
          "How every culture has identical psychological practices",
          "How genes determine all social behavior"
        ],
        correct: 0,
        explanation: "Cultural psychology examines relationships between cultural contexts and psychological processes."
      },
      {
        question: "What is neuroplasticity?",
        answers: [
          "The capacity of the nervous system to change with experience",
          "The inability of the brain to change",
          "The process of producing red blood cells",
          "A theory that denies neural development"
        ],
        correct: 0,
        explanation: "Neuroplasticity refers to changes in neural structure, function, or connections in response to experience and other influences."
      }
    ],

    "levels-analysis": [
      {
        question: "What is a level of analysis in psychology?",
        answers: [
          "A perspective used to investigate a phenomenon",
          "A score on a personality test",
          "A stage of sleep",
          "A method of assigning grades"
        ],
        correct: 0,
        explanation: "Levels of analysis describe different perspectives from which researchers investigate psychological phenomena."
      },
      {
        question: "Which is an example of a biological level of analysis?",
        answers: [
          "Investigating neural activity associated with memory",
          "Studying classroom rules",
          "Examining cultural expectations",
          "Measuring friendship networks"
        ],
        correct: 0,
        explanation: "A biological level of analysis investigates physiological and neural mechanisms."
      },
      {
        question: "Which is an example of a social level of analysis?",
        answers: [
          "Investigating how group norms influence behavior",
          "Measuring neurotransmitter release",
          "Examining neuron membrane potentials",
          "Studying individual gene expression"
        ],
        correct: 0,
        explanation: "A social level of analysis examines interpersonal relationships, groups, and social environments."
      },
      {
        question: "Why should researchers consider multiple levels of analysis?",
        answers: [
          "Complex behavior can involve interacting mechanisms",
          "One level always provides every necessary explanation",
          "Different levels cannot be studied scientifically",
          "Multiple levels make evidence unnecessary"
        ],
        correct: 0,
        explanation: "Integrating levels can produce a more complete explanation of complex psychological phenomena."
      }
    ],

    ethics: [
      {
        question: "What is informed consent?",
        answers: [
          "A process of explaining a study so participants can make a voluntary decision",
          "A guarantee that a study has no limitations",
          "Permission obtained without explaining the research",
          "A researcher's personal approval of a hypothesis"
        ],
        correct: 0,
        explanation: "Informed consent involves providing relevant information about a study and allowing a voluntary participation decision."
      },
      {
        question: "What is confidentiality in research?",
        answers: [
          "Protecting participants' identifiable information from unauthorized disclosure",
          "Publishing all participant identities",
          "Avoiding data security procedures",
          "Allowing anyone to access private records"
        ],
        correct: 0,
        explanation: "Confidentiality involves safeguarding participant information and controlling access to identifiable data."
      },
      {
        question: "What is the purpose of an institutional review board?",
        answers: [
          "To review research involving human participants and protect their rights and welfare",
          "To guarantee that every hypothesis is correct",
          "To write the research results",
          "To select participants based on personal preference"
        ],
        correct: 0,
        explanation: "Institutional review boards review covered human-subjects research to help protect participant rights and welfare."
      },
      {
        question: "What does the principle of beneficence require?",
        answers: [
          "Researchers should seek to maximize benefits and minimize possible harms",
          "Researchers should ignore participant welfare",
          "Researchers should publish results regardless of risk",
          "Researchers should avoid explaining study procedures"
        ],
        correct: 0,
        explanation: "Beneficence emphasizes protecting participants by considering potential benefits and minimizing risks."
      },
      {
        question: "Why is voluntary participation important?",
        answers: [
          "Participants should be free to decide whether to take part without coercion",
          "Researchers must require everyone to participate",
          "Participants should not be allowed to withdraw",
          "Consent is unnecessary in psychological research"
        ],
        correct: 0,
        explanation: "Voluntary participation protects autonomy and helps prevent coercion."
      }
    ]
,

    "preregistration-registered-reports": [
      {
        question: "What is the main transparency benefit of preregistration?",
        answers: ["It records important planned decisions before outcome data are examined.", "It guarantees that a hypothesis will be supported.", "It removes the need to report deviations.", "It prevents researchers from conducting exploratory analyses."],
        correct: 0,
        explanation: "Preregistration creates a time-stamped record of intended methods and analyses, allowing readers to distinguish planned decisions from later choices."
      },
      {
        question: "A researcher finds an unanticipated pattern after inspecting the data. How should it be described?",
        answers: ["As a confirmed prediction from the original protocol.", "As exploratory, with an explanation of how it was identified.", "As proof that the original theory was correct.", "As a result that should never be reported."],
        correct: 1,
        explanation: "Exploratory analyses can generate useful hypotheses, but their post hoc origin should be disclosed."
      },
      {
        question: "When does a registered report normally receive its initial scientific review?",
        answers: ["Only after the final results are published.", "After the authors remove all non-significant findings.", "Before the results are known, based on the question and proposed methods.", "Only after the intervention has been shown to work."],
        correct: 2,
        explanation: "Registered reports review the rationale and protocol before outcome data are known, with publication decisions made in principle on methodological grounds."
      },
      {
        question: "What should a research team do when it must depart from its preregistered plan?",
        answers: ["Erase the original plan and replace it without explanation.", "Avoid mentioning the change if the final model is statistically significant.", "Describe every deviation as a failed study.", "Document the change, explain why it occurred, and label affected analyses accurately."],
        correct: 3,
        explanation: "Transparent reporting preserves the original plan and explains justified changes, helping readers evaluate how conclusions were reached."
      }
    ],
    "reproducible-workflows-open-materials": [
      {
        question: "Which item most directly explains variable names, labels, coding rules, and missing-value conventions?",
        answers: ["A codebook.", "A journal cover letter.", "A participant recruitment poster.", "A statistical significance threshold."],
        correct: 0,
        explanation: "A codebook documents what variables mean and how their values are represented."
      },
      {
        question: "What is data provenance?",
        answers: ["A guarantee that a dataset contains no errors.", "A record of where data came from and how they were transformed or handled.", "A method for turning every variable into a percentage.", "A rule requiring public release of all participant records."],
        correct: 1,
        explanation: "Provenance records the origin and transformations of data across a project."
      },
      {
        question: "Which statement best reflects responsible open-science practice?",
        answers: ["All data must be posted publicly, regardless of consent.", "Only the final article needs to be preserved.", "Share code and appropriate materials while restricting sensitive data when required.", "Privacy concerns disappear when names are removed."],
        correct: 2,
        explanation: "Open research materials can improve transparency, but privacy, consent, identifiability, and security remain relevant."
      },
      {
        question: "What is a central role of version control in a research workflow?",
        answers: ["It decides whether a hypothesis is true.", "It replaces research documentation.", "It ensures every analysis produces the same result.", "It records changes to files and supports tracing how the project evolved."],
        correct: 3,
        explanation: "Version control creates a history of changes, helping researchers review and understand modifications to code and project files."
      }
    ],
    "measurement-invariance-fair-assessment": [
      {
        question: "What does configural invariance primarily examine?",
        answers: ["Whether the same general factor pattern is supported across groups.", "Whether every group has the same mean score.", "Whether all participants select identical responses.", "Whether the measure predicts an outcome perfectly."],
        correct: 0,
        explanation: "Configural invariance concerns whether the same broad factor structure is supported across the groups being compared."
      },
      {
        question: "Which level of measurement invariance focuses on comparable factor loadings?",
        answers: ["Scalar invariance.", "Metric invariance.", "Configural invariance.", "Criterion validity."],
        correct: 1,
        explanation: "Metric invariance evaluates whether factor loadings are sufficiently comparable across groups or occasions."
      },
      {
        question: "Differential item functioning is present when:",
        answers: ["A questionnaire contains more than ten items.", "A scale has a high internal-consistency estimate.", "People matched on the underlying construct have different probabilities of responding to an item across groups.", "Every participant receives the same total score."],
        correct: 2,
        explanation: "Differential item functioning concerns item-level differences after matching on the underlying construct."
      },
      {
        question: "Why might researchers test scalar invariance before comparing latent means?",
        answers: ["It proves that the measure is culturally fair in every context.", "It guarantees that the groups are identical.", "It eliminates the need to inspect item content.", "It evaluates whether item intercepts are sufficiently comparable for the intended mean comparison."],
        correct: 3,
        explanation: "Scalar invariance evaluates item intercept comparability, an important condition for interpreting latent-mean differences."
      }
    ],
    "missing-data-mechanisms-responsible-analysis": [
      {
        question: "Under MCAR, the probability that a value is missing is:",
        answers: ["Unrelated to observed or unobserved data in the model.", "Determined by the unobserved value itself.", "Always higher for the youngest participants.", "Fully explained by every observed covariate."],
        correct: 0,
        explanation: "Missing completely at random means missingness is unrelated to observed or unobserved data in the relevant model."
      },
      {
        question: "Which description best matches MAR?",
        answers: ["Missingness cannot be related to any variable.", "After conditioning on included observed information, missingness does not depend on the missing value itself.", "Missingness always depends on the unobserved value.", "All incomplete records must be removed."],
        correct: 1,
        explanation: "Under MAR, missingness can depend on observed information, but not on the missing value after conditioning on that information."
      },
      {
        question: "Why is replacing every missing value with the sample mean often problematic?",
        answers: ["It always creates a larger sample.", "It guarantees unbiased estimates.", "It can understate uncertainty and distort relationships among variables.", "It proves that the data are missing completely at random."],
        correct: 2,
        explanation: "Single mean replacement generally fails to represent uncertainty about missing values and can distort variance and associations."
      },
      {
        question: "What is a useful purpose of sensitivity analysis in missing-data research?",
        answers: ["To conceal assumptions that affect the result.", "To prove which missingness mechanism is certainly true.", "To replace the original data collection process.", "To examine whether conclusions change under alternative plausible assumptions about missingness."],
        correct: 3,
        explanation: "Sensitivity analyses examine the dependence of conclusions on assumptions that cannot be fully verified from observed data."
      }
    ],
    "bayesian-evidence-updating": [
      {
        question: "What role does a likelihood play in Bayesian inference?",
        answers: ["It describes how compatible observed data are with different parameter values under a model.", "It records the number of participants who withdrew.", "It guarantees that a model is correctly specified.", "It replaces the prior without using observed data."],
        correct: 0,
        explanation: "The likelihood represents the relationship between possible parameter values and the observed data under the specified model."
      },
      {
        question: "A posterior distribution is formed by combining:",
        answers: ["A sample mean and a standard deviation only.", "A prior distribution and a likelihood under a specified model.", "Two p-values from unrelated studies.", "A questionnaire and a codebook."],
        correct: 1,
        explanation: "Bayes' rule combines prior information with the likelihood of the observed data to produce a posterior distribution."
      },
      {
        question: "What can a posterior predictive check help researchers evaluate?",
        answers: ["Whether every participant answered truthfully.", "Whether the prior is the only possible prior.", "Whether data simulated from the fitted model reproduce important features of the observed data.", "Whether a finding will replicate with certainty."],
        correct: 2,
        explanation: "Posterior predictive checks compare observed data features with those generated under the fitted model, helping identify aspects of model misfit."
      },
      {
        question: "Why should a Bayesian report describe prior choices?",
        answers: ["Because prior choices always determine the result completely.", "Because prior distributions are identical across all analyses.", "Because readers do not need to know the model assumptions.", "Because posterior conclusions are conditional on the prior and model, and results may be sensitive to those choices."],
        correct: 3,
        explanation: "The prior is part of the model and can matter, particularly when data are limited or weakly informative."
      }
    ],
    "publication-bias-evidence-synthesis": [
      {
        question: "What is publication bias?",
        answers: ["A process in which whether a study becomes available is related to the direction, size, or statistical significance of its findings.", "A requirement that all studies use identical measures.", "A method for combining results with different effect sizes.", "A rule that journals must publish every submitted manuscript."],
        correct: 0,
        explanation: "Publication bias can make the visible literature differ systematically from the full set of studies that were conducted."
      },
      {
        question: "Why are small-study effects not proof of publication bias by themselves?",
        answers: ["Small studies never have sampling error.", "Differences in design, populations, study quality, and sampling variation can also contribute.", "Meta-analysis removes every source of bias.", "Large studies always report smaller effects."],
        correct: 1,
        explanation: "Publication bias is one possible explanation, but study quality, design, heterogeneity, and sampling variation may also produce small-study effects."
      },
      {
        question: "What is an important feature of a systematic review protocol?",
        answers: ["It is written after all results are known and hides excluded records.", "It guarantees that all included studies are unbiased.", "It specifies the question, eligibility criteria, search, screening, and planned synthesis methods.", "It requires a meta-analysis regardless of study comparability."],
        correct: 2,
        explanation: "A transparent protocol makes the review process traceable and reduces undocumented decisions."
      },
      {
        question: "What should a review team do when studies differ substantially in population and methods?",
        answers: ["Assume the pooled estimate applies equally to every setting.", "Remove all studies with different results.", "Ignore study quality and report only the average.", "Investigate heterogeneity and explain the limits of any pooled estimate."],
        correct: 3,
        explanation: "Substantial heterogeneity can limit the meaning and generalizability of a pooled estimate, so it should be examined and communicated."
      }
    ],
  };

  const lessonTitleMap = {
    "The Origins of Psychological Inquiry": "origins",
    "The Biological Foundations of Behavior": "physiology",
    "The Scientific Method in Psychology": "scientific-method",
    "Structuralism and Functionalism": "structuralism-functionalism",
    "The Development of Behaviorism": "behaviorism",
    "Gestalt, Psychoanalytic, and Humanistic Psychology": "gestalt-psychoanalytic-humanistic",
    "The Cognitive Revolution": "cognitive-revolution",
    "Modern Psychological Perspectives": "modern-perspectives",
    "Levels of Analysis in Psychology": "levels-analysis",
    "Ethics in Psychological Research": "ethics"
  };

  const generatedQuestionCache = Object.create(null);

  function compactQuestionText(value, limit = 360) {
    const text = String(value || "").replace(/\s+/g, " ").trim();
    if (text.length <= limit) return text;
    const shortened = text.slice(0, limit - 1);
    const lastSpace = shortened.lastIndexOf(" ");
    return shortened.slice(0, lastSpace > limit * 0.72 ? lastSpace : shortened.length) + "…";
  }

  function buildSupplementalQuestionBank(lessonId) {
    let lesson = null;
    try {
      lesson = window.CurriculumModule?.getAllLessons?.()
        .find(item => item.id === lessonId) || null;
    } catch (error) {
      console.warn("Could not retrieve lesson content for the quiz engine.", error);
    }
    if (!lesson) return [];

    const generated = [];
    const seen = new Set();
    const vocabulary = window.AcademyVocabulary;
    const allTerms = vocabulary?.getTerms?.() || [];

    function add(question, answers, correct, explanation) {
      const prompt = compactQuestionText(question, 240);
      const options = Array.isArray(answers)
        ? answers.map(answer => compactQuestionText(answer, 360)).filter(Boolean)
        : [];
      const uniqueOptions = [...new Set(options)];
      const answerIndex = Number(correct);

      if (!prompt || uniqueOptions.length !== 4 ||
          !Number.isInteger(answerIndex) || answerIndex < 0 ||
          answerIndex >= options.length) return;

      const signature = prompt.toLowerCase();
      if (seen.has(signature)) return;
      seen.add(signature);

      generated.push({
        question: prompt,
        answers: options,
        correct: answerIndex,
        explanation: compactQuestionText(explanation || options[answerIndex], 520)
      });
    }

    const lessonTerms = Array.isArray(lesson.vocabulary) ? lesson.vocabulary : [];
    lessonTerms.forEach(term => {
      if (generated.length >= 5) return;
      const entry = vocabulary?.getDefinition?.(term);
      if (!entry?.definition) return;

      const correctDefinition = compactQuestionText(entry.definition, 360);
      const candidates = allTerms
        .filter(item => item && item.definition &&
          String(item.term).toLowerCase() !== String(entry.term || term).toLowerCase() &&
          compactQuestionText(item.definition, 360) !== correctDefinition)
        .sort((a, b) => {
          const aMatch = a.category === entry.category ? 0 : 1;
          const bMatch = b.category === entry.category ? 0 : 1;
          return aMatch - bMatch;
        });

      if (candidates.length < 3) return;

      const seed = String(term).split("").reduce(
        (total, character) => (total * 31 + character.charCodeAt(0)) >>> 0, 7
      );
      const distractors = [];
      for (let offset = 0; offset < candidates.length && distractors.length < 3; offset++) {
        const candidate = candidates[(seed + offset * 7) % candidates.length];
        const definition = compactQuestionText(candidate.definition, 360);
        if (definition !== correctDefinition && !distractors.includes(definition)) {
          distractors.push(definition);
        }
      }

      if (distractors.length !== 3) return;

      const answer = [
        correctDefinition,
        ...distractors
      ];
      add(
        "Which definition best describes " + (entry.term || term) + "?",
        answer,
        0,
        [
          correctDefinition,
          entry.example ? "Example: " + entry.example : ""
        ].filter(Boolean).join(" ")
      );
    });

    const content = lesson.content || {};
    const sections = Array.isArray(content.sections) ? content.sections : [];
    const facts = [
      ...sections.map(section => compactQuestionText(
        (Array.isArray(section.paragraphs) ? section.paragraphs : []).join(" "),
        360
      )),
      ...(Array.isArray(content.keyTakeaways)
        ? content.keyTakeaways.map(item => compactQuestionText(item, 360))
        : [])
    ].filter(Boolean);

    sections.forEach(section => {
      if (generated.length >= 5 || !section.title) return;
      const correctStatement = compactQuestionText(
        (Array.isArray(section.paragraphs) ? section.paragraphs : []).join(" "),
        360
      );
      if (!correctStatement) return;

      const distractors = facts.filter(item => item !== correctStatement);
      const uniqueDistractors = [...new Set(distractors)].slice(0, 3);
      if (uniqueDistractors.length !== 3) return;

      add(
        "Which statement best summarizes " + section.title + "?",
        [correctStatement, ...uniqueDistractors],
        0,
        "This statement summarizes the lesson section \"" + section.title + "\". " + correctStatement
      );
    });

    if (generated.length < 3 && content.question?.prompt &&
        Array.isArray(content.question.options)) {
      add(
        content.question.prompt,
        content.question.options,
        content.question.answer,
        content.question.explanation
      );
    }

    return generated.slice(0, 5);
  }

  function getQuestionBank(lessonId) {
    if (questionBanks[lessonId]) return questionBanks[lessonId];

    if (!Object.prototype.hasOwnProperty.call(generatedQuestionCache, lessonId)) {
      generatedQuestionCache[lessonId] = buildSupplementalQuestionBank(lessonId);
    }

    return generatedQuestionCache[lessonId];
  }

  function getAllQuestionBanks() {
    const result = { ...questionBanks };
    const lessons = window.CurriculumModule?.getAllLessons?.() || [];
    lessons.forEach(lesson => {
      if (!result[lesson.id]) {
        result[lesson.id] = getQuestionBank(lesson.id);
      }
    });
    return result;
  }

  function readHistory() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      return saved && typeof saved === "object" ? saved : {};
    } catch (error) {
      return {};
    }
  }

  function saveHistory(history) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
    } catch (error) {
      console.warn("Lesson quiz history could not be saved.", error);
    }
  }

  function getLessonTitle(workspace) {
    const heading = workspace.querySelector(".lesson-header h2");
    return heading ? heading.textContent.trim() : "";
  }

  function getLessonId(workspace) {
    if (workspace.dataset.lessonId) {
      return workspace.dataset.lessonId;
    }

    const title = getLessonTitle(workspace);
    return lessonTitleMap[title] || null;
  }

  function createElement(tag, className, textContent) {
    const element = document.createElement(tag);

    if (className) element.className = className;
    if (textContent !== undefined) element.textContent = textContent;

    return element;
  }

  function shuffleAnswers(question) {
    const answers = question.answers.map((answer, index) => ({
      text: answer,
      correct: index === question.correct
    }));

    for (let i = answers.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [answers[i], answers[j]] = [answers[j], answers[i]];
    }

    return {
      question: question.question,
      answers: answers.map(answer => answer.text),
      correct: answers.findIndex(answer => answer.correct),
      explanation: question.explanation
    };
  }

  function createQuizInterface(workspace, practicePanel, lessonId, questions) {
    const container = createElement("section", "lesson-quiz-engine");
    container.dataset.quizEngine = MODULE_ID;

    const heading = createElement("h3", "lesson-quiz-heading", "Lesson Quiz");
    const description = createElement(
      "p",
      "lesson-quiz-description",
      "Test your understanding of this lesson. Each answer includes an explanation."
    );

    const progressTrack = createElement("div", "lesson-quiz-progress-track");
    const progressBar = createElement("div", "lesson-quiz-progress-bar");
    progressTrack.appendChild(progressBar);

    const progressText = createElement("p", "lesson-quiz-progress-text");
    const questionCounter = createElement("p", "lesson-quiz-counter");
    const questionHeading = createElement("h4", "lesson-quiz-question");
    const optionsContainer = createElement("div", "lesson-quiz-options");
    const feedback = createElement("div", "lesson-quiz-feedback");
    const actionRow = createElement("div", "lesson-quiz-actions");

    const nextButton = createElement("button", "lesson-quiz-next", "Next question");
    nextButton.type = "button";
    nextButton.disabled = true;

    const previousButton = createElement("button", "lesson-quiz-previous", "Previous");
    previousButton.type = "button";
    previousButton.disabled = true;

    actionRow.append(previousButton, nextButton);

    const resultsPanel = createElement("div", "lesson-quiz-results");
    resultsPanel.hidden = true;

    container.append(
      heading,
      description,
      progressTrack,
      progressText,
      questionCounter,
      questionHeading,
      optionsContainer,
      feedback,
      actionRow,
      resultsPanel
    );

    let quizQuestions = questions.map(shuffleAnswers);
    let currentIndex = 0;
    let selectedAnswers = new Array(quizQuestions.length).fill(null);
    let finished = false;

    function renderQuestion() {
      const question = quizQuestions[currentIndex];
      const selected = selectedAnswers[currentIndex];

      questionCounter.textContent =
        `Question ${currentIndex + 1} of ${quizQuestions.length}`;

      questionHeading.textContent = question.question;

      progressText.textContent =
        `${Math.round((currentIndex / quizQuestions.length) * 100)}% completed`;

      progressBar.style.width =
        `${(currentIndex / quizQuestions.length) * 100}%`;

      optionsContainer.replaceChildren();
      feedback.replaceChildren();

      question.answers.forEach((answer, index) => {
        const button = createElement("button", "lesson-quiz-option", answer);
        button.type = "button";

        if (selected !== null) {
          button.disabled = true;

          if (index === question.correct) {
            button.classList.add("correct");
          }

          if (index === selected && index !== question.correct) {
            button.classList.add("incorrect");
          }
        }

        button.addEventListener("click", () => {
          if (selectedAnswers[currentIndex] !== null || finished) return;

          selectedAnswers[currentIndex] = index;
          renderQuestion();
        });

        optionsContainer.appendChild(button);
      });

      if (selected !== null) {
        const correct = selected === question.correct;

        feedback.className = correct
          ? "lesson-quiz-feedback correct"
          : "lesson-quiz-feedback incorrect";

        const result = createElement(
          "strong",
          "",
          correct ? "Correct!" : "Not quite."
        );

        const explanation = createElement(
          "p",
          "",
          question.explanation
        );

        feedback.append(result, explanation);
      }

      previousButton.disabled = currentIndex === 0;
      nextButton.disabled = selected === null;
      nextButton.textContent =
        currentIndex === quizQuestions.length - 1
          ? "View results"
          : "Next question";
    }

    function showResults() {
      finished = true;

      const correctCount = quizQuestions.reduce(
        (total, question, index) =>
          total + (selectedAnswers[index] === question.correct ? 1 : 0),
        0
      );

      const percentage = Math.round(
        (correctCount / quizQuestions.length) * 100
      );
      const questionResults = quizQuestions.map((question, index) => ({
        questionId: lessonId + "-" + index,
        question: question.question,
        correct: selectedAnswers[index] === question.correct
      }));

      const history = readHistory();

      if (!Array.isArray(history[lessonId])) {
        history[lessonId] = [];
      }

      history[lessonId].push({
        date: new Date().toISOString(),
        score: correctCount,
        total: quizQuestions.length,
        percentage,
        questionResults
      });

      saveHistory(history);
      window.dispatchEvent(new CustomEvent("corcon:lesson-quiz-completed", {
        detail: { lessonId, score: correctCount, total: quizQuestions.length, percentage }
      }));

      questionCounter.hidden = true;
      questionHeading.hidden = true;
      optionsContainer.hidden = true;
      feedback.hidden = true;
      actionRow.hidden = true;
      progressText.hidden = true;
      progressTrack.hidden = true;

      resultsPanel.replaceChildren();
      resultsPanel.hidden = false;

      resultsPanel.appendChild(
        createElement("h4", "", "Assessment complete")
      );

      resultsPanel.appendChild(
        createElement(
          "p",
          "lesson-quiz-score",
          `${correctCount} / ${quizQuestions.length}`
        )
      );

      resultsPanel.appendChild(
        createElement(
          "p",
          "lesson-quiz-percentage",
          `${percentage}%`
        )
      );

      let message = "Keep reviewing the lesson and try again.";

      if (percentage === 100) {
        message = "Excellent work. You answered every question correctly.";
      } else if (percentage >= 80) {
        message = "Strong understanding. Review the explanations to reinforce your knowledge.";
      } else if (percentage >= 60) {
        message = "Good progress. Revisit the concepts you found challenging.";
      }

      resultsPanel.appendChild(
        createElement("p", "lesson-quiz-result-message", message)
      );

      const learningCoachButton = createElement(
        "button",
        "lesson-quiz-restart",
        "See what to study next"
      );
      learningCoachButton.type = "button";
      learningCoachButton.addEventListener("click", () => {
        window.location.hash = "learning-intelligence";
        window.setTimeout(() => window.CorConLearningIntelligence?.refresh?.(), 160);
      });
      resultsPanel.appendChild(learningCoachButton);

      const restartButton = createElement(
        "button",
        "lesson-quiz-restart",
        "Retake quiz"
      );

      restartButton.type = "button";
      restartButton.addEventListener("click", restartQuiz);

      resultsPanel.appendChild(restartButton);

      progressBar.style.width = "100%";
      progressText.textContent = "100% completed";
    }

    function restartQuiz() {
      quizQuestions = questions.map(shuffleAnswers);
      currentIndex = 0;
      selectedAnswers = new Array(quizQuestions.length).fill(null);
      finished = false;

      questionCounter.hidden = false;
      questionHeading.hidden = false;
      optionsContainer.hidden = false;
      feedback.hidden = false;
      actionRow.hidden = false;
      progressText.hidden = false;
      progressTrack.hidden = false;

      resultsPanel.hidden = true;
      resultsPanel.replaceChildren();

      renderQuestion();
    }

    nextButton.addEventListener("click", () => {
      if (selectedAnswers[currentIndex] === null) return;

      if (currentIndex === quizQuestions.length - 1) {
        showResults();
      } else {
        currentIndex++;
        renderQuestion();
      }
    });

    previousButton.addEventListener("click", () => {
      if (currentIndex > 0) {
        currentIndex--;
        renderQuestion();
      }
    });

    renderQuestion();

    return container;
  }

  function attachToLesson(workspace) {
    if (!workspace || workspace.dataset.lessonQuizReady === "true") {
      return;
    }

    const practicePanel = workspace.querySelector(
      '[data-lesson-tab-panel="practice"]'
    );

    if (!practicePanel) return;

    const lessonId = getLessonId(workspace);

    if (!lessonId) return;
    const questions = getQuestionBank(lessonId);
    if (!questions.length) return;

    if (practicePanel.querySelector('[data-quiz-engine="' + MODULE_ID + '"]')) {
      workspace.dataset.lessonQuizReady = "true";
      return;
    }

    const styles = document.getElementById("pnra-lesson-quiz-styles");

    if (!styles) {
      const style = document.createElement("style");
      style.id = "pnra-lesson-quiz-styles";

      style.textContent = `
        .lesson-quiz-engine {
          margin-top: 2rem;
          padding: 1.5rem;
          border: 1px solid rgba(78, 0, 0, 0.2);
          border-radius: 10px;
          background: rgba(255, 255, 255, 0.55);
        }

        .lesson-quiz-heading {
          margin-top: 0;
        }

        .lesson-quiz-description,
        .lesson-quiz-progress-text,
        .lesson-quiz-counter {
          line-height: 1.6;
        }

        .lesson-quiz-progress-track {
          height: 8px;
          overflow: hidden;
          border-radius: 10px;
          background: rgba(78, 0, 0, 0.12);
          margin: 1rem 0;
        }

        .lesson-quiz-progress-bar {
          height: 100%;
          width: 0;
          background: #4e0000;
          transition: width 0.2s ease;
        }

        .lesson-quiz-options {
          display: grid;
          gap: 0.7rem;
          margin: 1rem 0;
        }

        .lesson-quiz-option {
          display: block;
          width: 100%;
          padding: 0.9rem 1rem;
          border: 1px solid rgba(78, 0, 0, 0.25);
          border-radius: 7px;
          background: transparent;
          color: inherit;
          text-align: left;
          cursor: pointer;
          font: inherit;
        }

        .lesson-quiz-option:not(:disabled):hover {
          border-color: #4e0000;
          background: rgba(78, 0, 0, 0.06);
        }

        .lesson-quiz-option.correct {
          border-color: #39734a;
          background: rgba(57, 115, 74, 0.12);
        }

        .lesson-quiz-option.incorrect {
          border-color: #a33a3a;
          background: rgba(163, 58, 58, 0.1);
        }

        .lesson-quiz-option:disabled {
          cursor: default;
          opacity: 1;
        }

        .lesson-quiz-feedback {
          margin: 1rem 0;
          padding: 1rem;
          border-radius: 7px;
          line-height: 1.6;
        }

        .lesson-quiz-feedback.correct {
          background: rgba(57, 115, 74, 0.1);
        }

        .lesson-quiz-feedback.incorrect {
          background: rgba(163, 58, 58, 0.1);
        }

        .lesson-quiz-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 0.7rem;
          margin-top: 1rem;
        }

        .lesson-quiz-actions button,
        .lesson-quiz-restart {
          padding: 0.7rem 1.1rem;
          border: 1px solid #4e0000;
          border-radius: 6px;
          background: #4e0000;
          color: white;
          cursor: pointer;
          font: inherit;
        }

        .lesson-quiz-actions button:disabled {
          opacity: 0.45;
          cursor: not-allowed;
        }

        .lesson-quiz-results {
          padding-top: 1rem;
          text-align: center;
        }

        .lesson-quiz-score {
          margin: 1rem 0 0;
          font-size: 2rem;
          font-weight: bold;
        }

        .lesson-quiz-percentage {
          font-size: 1.5rem;
          color: #4e0000;
        }
      `;

      document.head.appendChild(style);
    }

    const quiz = createQuizInterface(
      workspace,
      practicePanel,
      lessonId,
      questions
    );

    practicePanel.appendChild(quiz);
    workspace.dataset.lessonQuizReady = "true";
  }

  function scanLessons() {
    document.querySelectorAll(".lesson-workspace").forEach(attachToLesson);
  }

  function observeLessons() {
    scanLessons();

    const observer = new MutationObserver(() => {
      scanLessons();
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true
    });
  }

  function getHistory() {
    return readHistory();
  }

  function getBestScore(lessonId) {
    const attempts = readHistory()[lessonId] || [];

    if (!attempts.length) return null;

    return Math.max(...attempts.map(attempt => attempt.percentage));
  }

  function registerQuestionBanks(additionalBanks) {
    if (!additionalBanks || typeof additionalBanks !== "object" || Array.isArray(additionalBanks)) {
      throw new TypeError("Question banks must be supplied as an object keyed by lesson ID.");
    }
    let registered = 0;
    for (const [lessonId, questions] of Object.entries(additionalBanks)) {
      if (!Array.isArray(questions) || questions.length < 1) continue;
      const validQuestions = questions.filter(question =>
        question &&
        typeof question.question === "string" &&
        question.question.trim() &&
        Array.isArray(question.answers) &&
        question.answers.length === 4 &&
        new Set(question.answers.map(answer => String(answer).trim())).size === 4 &&
        question.answers.every(answer => typeof answer === "string" && answer.trim()) &&
        Number.isInteger(question.correct) &&
        question.correct >= 0 &&
        question.correct < 4 &&
        typeof question.explanation === "string" &&
        question.explanation.trim()
      );
      if (validQuestions.length !== questions.length) {
        console.warn("Question bank registration skipped an invalid lesson bank:", lessonId);
        continue;
      }
      questionBanks[lessonId] = validQuestions.map(question => ({
        question: question.question.trim(),
        answers: question.answers.map(answer => answer.trim()),
        correct: question.correct,
        explanation: question.explanation.trim()
      }));
      delete generatedQuestionCache[lessonId];
      registered++;
    }
    return registered;
  }

  window.AcademyLessonQuizzes = {
    registerQuestionBanks,
    getQuestionBanks: getAllQuestionBanks,
    getHistory,
    getBestScore,
    getQuestionBank,
    refresh: scanLessons
  };

  document.addEventListener("corcon:academy-ready", observeLessons, { once: true });
})();
