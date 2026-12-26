
"use strict";

/*
 * Psychology & Neuroscience Research Academy
 * Academic Vocabulary Module
 * Version: 2.0.0
 *
 * Features:
 * - Categorized academic vocabulary
 * - Four academic difficulty levels
 * - Definitions and applied examples
 * - Related academic concepts
 * - Search by term, definition, example, or related concept
 * - Category and level filtering
 * - Vocabulary statistics
 * - Backward compatibility with Vocabulary Practice Lab
 */

(() => {
  const vocabulary = [

    // =========================================================
    // PSYCHOLOGY FOUNDATIONS
    // =========================================================

    {
      term: "Abnormal psychology",
      category: "Clinical Psychology",
      level: "Foundational",
      definition: "The scientific study of patterns of thought, emotion, and behaviour associated with psychological disorders.",
      example: "Researchers investigate how anxiety affects cognition and daily functioning.",
      related: ["Clinical psychology", "Psychopathology"]
    },
    {
      term: "Behaviourism",
      category: "Foundations of Psychology",
      level: "Foundational",
      definition: "A psychological approach emphasizing the scientific study of observable behaviour and learning.",
      example: "A researcher studies how reinforcement changes the frequency of a behaviour.",
      related: ["Classical conditioning", "Operant conditioning"]
    },
    {
      term: "Cognition",
      category: "Cognitive Psychology",
      level: "Foundational",
      definition: "The mental processes involved in acquiring, processing, storing, and using information.",
      example: "Problem-solving, attention, and memory are cognitive processes.",
      related: ["Memory", "Attention", "Executive function"]
    },
    {
      term: "Developmental psychology",
      category: "Developmental Psychology",
      level: "Foundational",
      definition: "The scientific study of psychological change and continuity across the lifespan.",
      example: "Researchers examine how reasoning develops from childhood into adulthood.",
      related: ["Lifespan development", "Cognitive development"]
    },
    {
      term: "Psychopathology",
      category: "Clinical Psychology",
      level: "Intermediate",
      definition: "The scientific study of psychological disorders, including their symptoms, causes, development, and classification.",
      example: "A researcher investigates factors associated with the development of depressive disorders.",
      related: ["Abnormal psychology", "Clinical psychology"]
    },
    {
      term: "Classical conditioning",
      category: "Learning and Behaviour",
      level: "Foundational",
      definition: "A learning process in which an organism develops an association between two stimuli.",
      example: "A person develops an automatic response to a sound previously associated with an important event.",
      related: ["Conditioned stimulus", "Conditioned response", "Associative learning"]
    },
    {
      term: "Operant conditioning",
      category: "Learning and Behaviour",
      level: "Foundational",
      definition: "A learning process in which the consequences of behaviour influence the likelihood that the behaviour will occur again.",
      example: "Positive reinforcement can increase the likelihood of a behaviour.",
      related: ["Reinforcement", "Punishment", "Behaviourism"]
    },
    {
      term: "Social psychology",
      category: "Social Psychology",
      level: "Foundational",
      definition: "The scientific study of how social contexts, relationships, and other people influence thoughts, feelings, and behaviour.",
      example: "Researchers investigate how group expectations influence individual decisions.",
      related: ["Social influence", "Conformity"]
    },
    {
      term: "Personality psychology",
      category: "Personality Psychology",
      level: "Foundational",
      definition: "The scientific study of relatively enduring patterns of thought, emotion, motivation, and behaviour.",
      example: "Researchers examine how personality traits relate to decision-making.",
      related: ["Personality traits", "Individual differences"]
    },
    {
      term: "Clinical psychology",
      category: "Clinical Psychology",
      level: "Foundational",
      definition: "A field of psychology concerned with the assessment, understanding, and treatment of psychological difficulties and disorders.",
      example: "Clinical psychologists evaluate psychological assessments and evidence-based interventions.",
      related: ["Psychotherapy", "Psychological assessment"]
    },

    // =========================================================
    // NEUROSCIENCE AND BIOLOGICAL PSYCHOLOGY
    // =========================================================

    {
      term: "Action potential",
      category: "Cellular Neuroscience",
      level: "Foundational",
      definition: "A rapid electrical signal that travels along a neuron's axon when its membrane reaches threshold.",
      example: "An action potential carries information toward another neuron.",
      related: ["Neuron", "Depolarization", "Axon"]
    },
    {
      term: "Amygdala",
      category: "Neuroanatomy",
      level: "Foundational",
      definition: "A group of nuclei in the medial temporal lobe involved in emotional processing, learning, and memory.",
      example: "The amygdala contributes to learning associations between events and emotional significance.",
      related: ["Limbic system", "Emotion", "Hippocampus"]
    },
    {
      term: "Axon",
      category: "Cellular Neuroscience",
      level: "Foundational",
      definition: "The elongated neuronal projection that conducts electrical signals away from the cell body.",
      example: "An axon carries signals toward other neurons or target cells.",
      related: ["Dendrite", "Myelin", "Action potential"]
    },
    {
      term: "Cortex",
      category: "Neuroanatomy",
      level: "Foundational",
      definition: "The outer layer of the cerebrum, containing regions involved in complex sensory, motor, and cognitive functions.",
      example: "The cerebral cortex contributes to language, planning, and perception.",
      related: ["Frontal lobe", "Neocortex"]
    },
    {
      term: "Dendrite",
      category: "Cellular Neuroscience",
      level: "Foundational",
      definition: "A branching neuronal structure that receives signals from other cells.",
      example: "Dendrites receive chemical signals at synapses.",
      related: ["Neuron", "Synapse", "Axon"]
    },
    {
      term: "Dopamine",
      category: "Neurochemistry",
      level: "Foundational",
      definition: "A neurotransmitter involved in movement, motivation, learning, and reward-related processes.",
      example: "Dopamine signalling contributes to reinforcement learning.",
      related: ["Neurotransmitter", "Reward system"]
    },
    {
      term: "Frontal lobe",
      category: "Neuroanatomy",
      level: "Foundational",
      definition: "The anterior cerebral lobe involved in executive functions, voluntary movement, and aspects of language.",
      example: "Prefrontal regions contribute to planning and decision-making.",
      related: ["Prefrontal cortex", "Executive function"]
    },
    {
      term: "Hippocampus",
      category: "Neuroanatomy",
      level: "Foundational",
      definition: "A medial temporal brain structure essential for forming and organizing many types of new declarative memories.",
      example: "The hippocampus helps establish new memories of events.",
      related: ["Memory", "Medial temporal lobe"]
    },
    {
      term: "Long-term potentiation",
      category: "Cellular Neuroscience",
      level: "Advanced",
      definition: "A persistent increase in synaptic strength following particular patterns of neural activity.",
      example: "Long-term potentiation is studied as one mechanism contributing to learning and memory.",
      related: ["Synaptic plasticity", "Learning"]
    },
    {
      term: "Myelin",
      category: "Cellular Neuroscience",
      level: "Intermediate",
      definition: "A lipid-rich insulating material surrounding many axons that increases the speed and efficiency of neural signalling.",
      example: "Myelinated axons can conduct action potentials through saltatory conduction.",
      related: ["Oligodendrocyte", "Schwann cell", "Axon"]
    },
    {
      term: "Neuron",
      category: "Cellular Neuroscience",
      level: "Foundational",
      definition: "A specialized cell that receives, processes, and transmits information through electrical and chemical signalling.",
      example: "Neurons communicate with other cells at synapses.",
      related: ["Dendrite", "Axon", "Synapse"]
    },
    {
      term: "Neuroplasticity",
      category: "Cellular Neuroscience",
      level: "Intermediate",
      definition: "The nervous system's capacity to change its structure or function in response to experience, activity, or injury.",
      example: "Learning a new skill can be associated with changes in neural connections.",
      related: ["Synaptic plasticity", "Learning"]
    },
    {
      term: "Neurotransmitter",
      category: "Neurochemistry",
      level: "Foundational",
      definition: "A chemical messenger released by a neuron that influences another cell through receptor interactions.",
      example: "Dopamine and serotonin are neurotransmitters.",
      related: ["Synapse", "Receptor"]
    },
    {
      term: "Prefrontal cortex",
      category: "Neuroanatomy",
      level: "Intermediate",
      definition: "The anterior portion of the frontal cortex involved in planning, decision-making, working memory, and cognitive control.",
      example: "Prefrontal networks contribute to goal-directed behaviour.",
      related: ["Executive function", "Frontal lobe"]
    },
    {
      term: "Serotonin",
      category: "Neurochemistry",
      level: "Foundational",
      definition: "A neurotransmitter involved in several functions, including mood regulation, sleep, and sensory processing.",
      example: "Serotonin signalling is studied across multiple brain systems.",
      related: ["Neurotransmitter", "Neurochemistry"]
    },
    {
      term: "Synapse",
      category: "Cellular Neuroscience",
      level: "Foundational",
      definition: "A specialized junction through which a neuron communicates with another cell.",
      example: "At a chemical synapse, neurotransmitters transmit signals across a small gap.",
      related: ["Neurotransmitter", "Receptor"]
    },
    {
      term: "Neurogenesis",
      category: "Cellular Neuroscience",
      level: "Advanced",
      definition: "The process through which new neurons are generated from neural precursor cells.",
      example: "Researchers investigate adult neurogenesis in specific brain regions.",
      related: ["Neural stem cells", "Hippocampus"]
    },
    {
      term: "Neural circuit",
      category: "Systems Neuroscience",
      level: "Intermediate",
      definition: "A network of interconnected neurons that collectively contributes to particular neural computations or functions.",
      example: "Researchers investigate neural circuits involved in attention and learning.",
      related: ["Neural network", "Synaptic connectivity"]
    },
    {
      term: "Neurotransmission",
      category: "Cellular Neuroscience",
      level: "Intermediate",
      definition: "The process through which neurons communicate with other neurons or target cells using electrical and chemical signals.",
      example: "Chemical neurotransmission involves neurotransmitter release and receptor activation.",
      related: ["Synapse", "Neurotransmitter"]
    },

    // =========================================================
    // COGNITIVE PSYCHOLOGY
    // =========================================================

    {
      term: "Memory",
      category: "Cognitive Psychology",
      level: "Foundational",
      definition: "The processes through which information is encoded, stored, and later retrieved.",
      example: "Remembering a previously learned concept involves retrieval.",
      related: ["Encoding", "Storage", "Retrieval"]
    },
    {
      term: "Working memory",
      category: "Cognitive Psychology",
      level: "Intermediate",
      definition: "A limited-capacity cognitive system used to temporarily maintain and manipulate information.",
      example: "Holding intermediate steps in mind while solving a problem uses working memory.",
      related: ["Cognition", "Executive function"]
    },
    {
      term: "Attention",
      category: "Cognitive Psychology",
      level: "Foundational",
      definition: "The cognitive processes involved in selecting and prioritizing information for further processing.",
      example: "A student directs attention toward a lecture while filtering out background conversation.",
      related: ["Selective attention", "Working memory"]
    },
    {
      term: "Executive function",
      category: "Cognitive Psychology",
      level: "Intermediate",
      definition: "A collection of higher-order cognitive processes involved in goal-directed behaviour, including planning, inhibition, and cognitive flexibility.",
      example: "Planning a research project requires several executive functions.",
      related: ["Prefrontal cortex", "Working memory"]
    },
    {
      term: "Cognitive bias",
      category: "Cognitive Psychology",
      level: "Intermediate",
      definition: "A systematic pattern of deviation from certain standards of rational judgment or information processing.",
      example: "Confirmation bias can influence which evidence a person notices or remembers.",
      related: ["Heuristics", "Decision-making"]
    },
    {
      term: "Encoding",
      category: "Cognitive Psychology",
      level: "Foundational",
      definition: "The process through which information is transformed into a form that can be stored in memory.",
      example: "Connecting a new concept to prior knowledge can support encoding.",
      related: ["Memory", "Storage", "Retrieval"]
    },
    {
      term: "Retrieval",
      category: "Cognitive Psychology",
      level: "Foundational",
      definition: "The process of accessing information previously stored in memory.",
      example: "Answering a question about a previously studied concept involves retrieval.",
      related: ["Memory", "Encoding"]
    },

    // =========================================================
    // RESEARCH METHODS AND SCIENTIFIC REASONING
    // =========================================================

    {
      term: "Confounding variable",
      category: "Research Methods",
      level: "Intermediate",
      definition: "An uncontrolled variable associated with both a proposed cause and an outcome, complicating interpretation.",
      example: "A study of sleep and grades must consider other factors that influence academic performance.",
      related: ["Research methods", "Internal validity"]
    },
    {
      term: "Ethics",
      category: "Research Ethics",
      level: "Foundational",
      definition: "Principles and standards guiding responsible research and the treatment of research participants.",
      example: "Researchers must protect participant privacy and obtain informed consent.",
      related: ["Informed consent", "Research integrity"]
    },
    {
      term: "Experimental design",
      category: "Research Methods",
      level: "Foundational",
      definition: "The planned structure of a study used to investigate relationships between variables.",
      example: "A randomized experiment assigns participants to conditions using chance.",
      related: ["Random assignment", "Control group"]
    },
    {
      term: "Hypothesis",
      category: "Research Methods",
      level: "Foundational",
      definition: "A specific, testable prediction or proposed explanation that can be evaluated using evidence.",
      example: "A researcher predicts that divided attention will reduce recall accuracy.",
      related: ["Scientific method", "Operational definition"]
    },
    {
      term: "Independent variable",
      category: "Research Methods",
      level: "Foundational",
      definition: "A variable manipulated by researchers or used to define groups in a study.",
      example: "A researcher varies the amount of time participants study material.",
      related: ["Dependent variable", "Experimental design"]
    },
    {
      term: "Dependent variable",
      category: "Research Methods",
      level: "Foundational",
      definition: "The measured outcome in a study, which researchers examine in relation to other variables.",
      example: "In a memory experiment, test performance may be the dependent variable.",
      related: ["Independent variable", "Experimental design"]
    },
    {
      term: "Informed consent",
      category: "Research Ethics",
      level: "Foundational",
      definition: "A process through which participants receive relevant study information and voluntarily agree to participate.",
      example: "Participants are informed about study procedures before agreeing to take part.",
      related: ["Research ethics", "Autonomy"]
    },
    {
      term: "Operational definition",
      category: "Research Methods",
      level: "Intermediate",
      definition: "A precise description of how a variable is measured or manipulated in a particular study.",
      example: "A study defines attention as the number of correct responses on a specified task.",
      related: ["Measurement", "Construct validity"]
    },
    {
      term: "Random assignment",
      category: "Research Methods",
      level: "Foundational",
      definition: "A procedure that uses chance to allocate participants to study conditions.",
      example: "A computer-generated sequence assigns participants to experimental groups.",
      related: ["Experimental design", "Control group"]
    },
    {
      term: "Placebo",
      category: "Research Methods",
      level: "Foundational",
      definition: "An inactive treatment or condition used as a comparison in some research designs.",
      example: "A placebo group can help researchers evaluate treatment-specific effects.",
      related: ["Control group", "Blinding"]
    },
    {
      term: "Replication",
      category: "Research Methods",
      level: "Intermediate",
      definition: "The process of repeating a study or analysis to evaluate the consistency and reliability of findings.",
      example: "An independent research team attempts to reproduce a published result.",
      related: ["Reproducibility", "Research integrity"]
    },
    {
      term: "Internal validity",
      category: "Research Methods",
      level: "Advanced",
      definition: "The degree to which a study supports a causal interpretation without plausible alternative explanations.",
      example: "Researchers evaluate whether an observed outcome was caused by the experimental manipulation.",
      related: ["Confounding variable", "Experimental design"]
    },

    // =========================================================
    // STATISTICS AND PSYCHOMETRICS
    // =========================================================

    {
      term: "Correlation",
      category: "Statistics",
      level: "Foundational",
      definition: "A statistical relationship describing how two variables vary together.",
      example: "Researchers may find that sleep duration and attention scores are associated.",
      related: ["Causation", "Pearson correlation"]
    },
    {
      term: "Psychometrics",
      category: "Psychometrics",
      level: "Intermediate",
      definition: "The field concerned with the theory and practice of psychological measurement.",
      example: "Psychometric researchers evaluate the reliability and validity of assessment instruments.",
      related: ["Reliability", "Validity"]
    },
    {
      term: "Reliability",
      category: "Psychometrics",
      level: "Foundational",
      definition: "The consistency or dependability of a measurement procedure.",
      example: "A reliable test produces sufficiently consistent scores under comparable conditions.",
      related: ["Validity", "Measurement"]
    },
    {
      term: "Validity",
      category: "Psychometrics",
      level: "Intermediate",
      definition: "The degree to which evidence and theory support the interpretation and use of measurement results.",
      example: "Researchers examine whether a test measures the construct it claims to measure.",
      related: ["Reliability", "Construct validity"]
    },
    {
      term: "Construct validity",
      category: "Psychometrics",
      level: "Advanced",
      definition: "The degree to which evidence supports the interpretation that a measurement instrument represents the theoretical construct it is intended to assess.",
      example: "Researchers examine whether an anxiety scale behaves as expected in relation to other psychological measures.",
      related: ["Psychometrics", "Convergent validity"]
    },
    {
      term: "Standard deviation",
      category: "Statistics",
      level: "Foundational",
      definition: "A statistical measure describing the dispersion of observations around their arithmetic mean.",
      example: "A larger standard deviation indicates greater spread in a set of scores.",
      related: ["Variance", "Mean"]
    },
    {
      term: "Statistical significance",
      category: "Statistics",
      level: "Intermediate",
      definition: "A statistical conclusion indicating that observed data would be relatively unlikely under a specified null hypothesis and statistical model.",
      example: "A researcher evaluates whether an observed difference is statistically significant at a prespecified threshold.",
      related: ["P-value", "Null hypothesis"]
    },

    // =========================================================
    // ADVANCED AND CROSS-DISCIPLINARY CONCEPTS
    // =========================================================

    {
      term: "Causation",
      category: "Research Methods",
      level: "Intermediate",
      definition: "A relationship in which a change in one factor produces a change in another factor.",
      example: "A carefully controlled experiment can provide evidence supporting a causal relationship.",
      related: ["Correlation", "Experimental design"]
    },
    {
      term: "Neuroethics",
      category: "Research Ethics",
      level: "Advanced",
      definition: "An interdisciplinary field examining ethical, legal, and social questions arising from neuroscience and its applications.",
      example: "Researchers consider ethical issues surrounding the use of neural data.",
      related: ["Research ethics", "Neuroscience"]
    },
    {
      term: "Evidence-based practice",
      category: "Clinical Psychology",
      level: "Intermediate",
      definition: "An approach to professional decision-making that integrates research evidence, clinical expertise, and relevant individual characteristics and circumstances.",
      example: "A clinician considers research findings alongside an individual's needs when evaluating intervention options.",
      related: ["Clinical psychology", "Systematic review"]
    },
    {
      term: "Etiology",
      category: "Clinical Psychology",
      level: "Advanced",
      definition: "The study of the causes, origins, and contributing factors associated with a condition or phenomenon.",
      example: "Researchers investigate biological, psychological, and environmental contributors to a disorder.",
      related: ["Risk factor", "Developmental psychopathology"]
    },
    {
      term: "Risk factor",
      category: "Prevention Science",
      level: "Intermediate",
      definition: "A characteristic, exposure, or circumstance associated with an increased probability of a particular outcome.",
      example: "Researchers examine whether certain environmental conditions predict later difficulties.",
      related: ["Protective factor", "Prevention science"]
    },
    {
      term: "Protective factor",
      category: "Prevention Science",
      level: "Intermediate",
      definition: "A characteristic, resource, or condition associated with a reduced probability of an adverse outcome or improved adaptation.",
      example: "Supportive relationships may function as protective factors in developmental research.",
      related: ["Risk factor", "Resilience"]
    },
    {
      term: "Resilience",
      category: "Developmental Psychology",
      level: "Intermediate",
      definition: "The dynamic process of adapting or maintaining functioning in the presence of significant adversity or challenge.",
      example: "Researchers study how social support and individual resources contribute to adaptation.",
      related: ["Protective factor", "Development"]
    },
    {
      term: "Longitudinal study",
      category: "Research Methods",
      level: "Intermediate",
      definition: "A research design that follows the same individuals, groups, or populations across multiple time points.",
      example: "Researchers follow participants over several years to examine developmental patterns.",
      related: ["Cross-sectional study", "Developmental psychology"]
    },
    {
      term: "Meta-analysis",
      category: "Research Methods",
      level: "Advanced",
      definition: "A statistical method that combines results from multiple studies addressing a related research question.",
      example: "Researchers combine effect estimates from several intervention studies.",
      related: ["Systematic review", "Effect size"]
    },
    {
      term: "Systematic review",
      category: "Research Methods",
      level: "Advanced",
      definition: "A structured review that uses explicit and reproducible methods to identify, evaluate, and synthesize relevant research.",
      example: "Researchers systematically evaluate the evidence for an intervention across published studies.",
      related: ["Meta-analysis", "Evidence synthesis"]
    }
  ];

  // =========================================================
  // DATABASE UTILITIES
  // =========================================================

  const normalize = value =>
    String(value || "").trim().toLowerCase();

  function getTerms(filters = {}) {
    let results = [...vocabulary];

    if (filters.category) {
      results = results.filter(item =>
        normalize(item.category) === normalize(filters.category)
      );
    }

    if (filters.level) {
      results = results.filter(item =>
        normalize(item.level) === normalize(filters.level)
      );
    }

    return results.map(item => ({
      ...item,
      related: [...item.related]
    }));
  }

  function getDefinition(term) {
    return vocabulary.find(
      item => normalize(item.term) === normalize(term)
    ) || null;
  }

  function addTerms(entries) {
    if (!Array.isArray(entries)) {
      throw new TypeError("Vocabulary additions must be an array.");
    }

    const existing = new Set(vocabulary.map(item => normalize(item.term)));
    const accepted = [];

    for (const entry of entries) {
      if (!entry || typeof entry !== "object") {
        throw new TypeError("Every vocabulary entry must be an object.");
      }

      const term = String(entry.term || "").trim();
      const category = String(entry.category || "").trim();
      const level = String(entry.level || "").trim();
      const definition = String(entry.definition || "").trim();
      const example = String(entry.example || "").trim();
      const related = Array.isArray(entry.related)
        ? entry.related.map(value => String(value).trim()).filter(Boolean)
        : [];

      if (!term || !category || !definition || !example || !related.length) {
        throw new Error("Incomplete vocabulary entry: " + (term || "(unnamed term)"));
      }

      if (!getLevels().includes(level)) {
        throw new Error("Unknown academic level for " + term + ": " + level);
      }

      const key = normalize(term);
      if (existing.has(key)) {
        throw new Error("Duplicate vocabulary term: " + term);
      }

      existing.add(key);
      accepted.push({ term, category, level, definition, example, related });
    }

    vocabulary.push(...accepted);
    return {
      added: accepted.length,
      total: vocabulary.length,
      categories: getCategories().length
    };
  }

  function getCategories() {
    return [...new Set(
      vocabulary.map(item => item.category)
    )].sort();
  }

  function getLevels() {
    return [
      "Foundational",
      "Intermediate",
      "Advanced",
      "Research-level"
    ];
  }

  function search(query) {
    const searchTerm = normalize(query);

    if (!searchTerm) return getTerms();

    return vocabulary
      .filter(item => {
        const searchableText = [
          item.term,
          item.category,
          item.level,
          item.definition,
          item.example,
          ...item.related
        ].join(" ");

        return normalize(searchableText).includes(searchTerm);
      })
      .map(item => ({
        ...item,
        related: [...item.related]
      }));
  }

  function getStatistics() {
    const categoryCounts = {};

    vocabulary.forEach(item => {
      categoryCounts[item.category] =
        (categoryCounts[item.category] || 0) + 1;
    });

    const levelCounts = {};

    vocabulary.forEach(item => {
      levelCounts[item.level] =
        (levelCounts[item.level] || 0) + 1;
    });

    return {
      totalTerms: vocabulary.length,
      totalCategories: Object.keys(categoryCounts).length,
      categoryCounts,
      levelCounts
    };
  }

  // =========================================================
  // STYLES
  // =========================================================

  function addStyles() {
    if (document.getElementById("academy-vocabulary-styles")) return;

    const style = document.createElement("style");
    style.id = "academy-vocabulary-styles";

    style.textContent = `
      .pnra-vocabulary-entry {
        display: inline-block;
        position: relative;
        margin: 3px 2px;
        vertical-align: middle;
      }

      .pnra-vocabulary-entry summary {
        display: inline;
        cursor: pointer;
        color: #4e0000;
        font-weight: 700;
        text-decoration: underline;
        text-decoration-style: dotted;
        text-underline-offset: 3px;
      }

      .pnra-vocabulary-entry[open] {
        display: block;
        margin: 9px 0;
        padding: 12px 14px;
        background: #f5f0e6;
        border-left: 3px solid #4e0000;
        border-radius: 5px;
      }

      .pnra-vocabulary-entry p {
        margin: 7px 0;
        line-height: 1.6;
      }

      .pnra-vocabulary-related {
        color: #766c63;
        font-size: 0.9em;
      }
    `;

    document.head.appendChild(style);
  }

  // =========================================================
  // INITIALIZATION
  // =========================================================

  function initialize() {
    addStyles();

    const statistics = getStatistics();

    console.info(
      "Academy vocabulary initialized successfully:",
      statistics.totalTerms,
      "terms across",
      statistics.totalCategories,
      "categories."
    );
  }

  // =========================================================
  // PUBLIC API
  // =========================================================

  window.AcademyVocabulary = {
    initialize,
    getTerms,
    getDefinition,
    addTerms,
    getCategories,
    getLevels,
    search,
    getStatistics
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialize, { once: true });
  } else {
    initialize();
  }
})();
