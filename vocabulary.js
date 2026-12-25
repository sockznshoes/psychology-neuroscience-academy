
"use strict";

/*
 * Psychology & Neuroscience Research Academy
 * Academic Vocabulary Module
 * Version: 1.0.0
 */

(() => {
  const vocabulary = [
    {
      term: "Abnormal psychology",
      definition: "The scientific study of patterns of thought, emotion, and behaviour associated with psychological disorders.",
      example: "Researchers investigate how anxiety affects cognition and daily functioning.",
      related: ["Clinical psychology", "Psychopathology"]
    },
    {
      term: "Action potential",
      definition: "A rapid electrical signal that travels along a neuron's axon when its membrane reaches threshold.",
      example: "An action potential carries information toward another neuron.",
      related: ["Neuron", "Depolarization", "Axon"]
    },
    {
      term: "Amygdala",
      definition: "A group of nuclei in the medial temporal lobe involved in emotional processing, learning, and memory.",
      example: "The amygdala contributes to learning associations between events and emotional significance.",
      related: ["Limbic system", "Emotion", "Hippocampus"]
    },
    {
      term: "Axon",
      definition: "The elongated neuronal projection that conducts electrical signals away from the cell body.",
      example: "An axon carries signals toward other neurons or target cells.",
      related: ["Dendrite", "Myelin", "Action potential"]
    },
    {
      term: "Behaviourism",
      definition: "A psychological approach emphasizing the scientific study of observable behaviour and learning.",
      example: "A researcher studies how reinforcement changes the frequency of a behaviour.",
      related: ["Classical conditioning", "Operant conditioning"]
    },
    {
      term: "Cognition",
      definition: "The mental processes involved in acquiring, processing, storing, and using information.",
      example: "Problem-solving, attention, and memory are cognitive processes.",
      related: ["Memory", "Attention", "Executive function"]
    },
    {
      term: "Confounding variable",
      definition: "An uncontrolled variable associated with both a proposed cause and an outcome, complicating interpretation.",
      example: "A study of sleep and grades must consider other factors that influence academic performance.",
      related: ["Research methods", "Internal validity"]
    },
    {
      term: "Correlation",
      definition: "A statistical relationship describing how two variables vary together.",
      example: "Researchers may find that sleep duration and attention scores are associated.",
      related: ["Causation", "Pearson correlation"]
    },
    {
      term: "Cortex",
      definition: "The outer layer of the cerebrum, containing regions involved in complex sensory, motor, and cognitive functions.",
      example: "The cerebral cortex contributes to language, planning, and perception.",
      related: ["Frontal lobe", "Neocortex"]
    },
    {
      term: "Dendrite",
      definition: "A branching neuronal structure that receives signals from other cells.",
      example: "Dendrites receive chemical signals at synapses.",
      related: ["Neuron", "Synapse", "Axon"]
    },
    {
      term: "Dependent variable",
      definition: "The measured outcome in a study, which researchers examine in relation to other variables.",
      example: "In a memory experiment, test performance may be the dependent variable.",
      related: ["Independent variable", "Experimental design"]
    },
    {
      term: "Developmental psychology",
      definition: "The scientific study of psychological change and continuity across the lifespan.",
      example: "Researchers examine how reasoning develops from childhood into adulthood.",
      related: ["Lifespan development", "Cognitive development"]
    },
    {
      term: "Dopamine",
      definition: "A neurotransmitter involved in movement, motivation, learning, and reward-related processes.",
      example: "Dopamine signalling contributes to reinforcement learning.",
      related: ["Neurotransmitter", "Reward system"]
    },
    {
      term: "Ethics",
      definition: "Principles and standards guiding responsible research and the treatment of research participants.",
      example: "Researchers must protect participant privacy and obtain informed consent.",
      related: ["Informed consent", "Research integrity"]
    },
    {
      term: "Experimental design",
      definition: "The planned structure of a study used to investigate relationships between variables.",
      example: "A randomized experiment assigns participants to conditions using chance.",
      related: ["Random assignment", "Control group"]
    },
    {
      term: "Frontal lobe",
      definition: "The anterior cerebral lobe involved in executive functions, voluntary movement, and aspects of language.",
      example: "Prefrontal regions contribute to planning and decision-making.",
      related: ["Prefrontal cortex", "Executive function"]
    },
    {
      term: "Hippocampus",
      definition: "A medial temporal brain structure essential for forming and organizing many types of new declarative memories.",
      example: "The hippocampus helps establish new memories of events.",
      related: ["Memory", "Medial temporal lobe"]
    },
    {
      term: "Hypothesis",
      definition: "A specific, testable prediction or proposed explanation that can be evaluated using evidence.",
      example: "A researcher predicts that divided attention will reduce recall accuracy.",
      related: ["Scientific method", "Operational definition"]
    },
    {
      term: "Independent variable",
      definition: "A variable manipulated by researchers or used to define groups in a study.",
      example: "A researcher varies the amount of time participants study material.",
      related: ["Dependent variable", "Experimental design"]
    },
    {
      term: "Informed consent",
      definition: "A process through which participants receive relevant study information and voluntarily agree to participate.",
      example: "Participants are informed about study procedures before agreeing to take part.",
      related: ["Research ethics", "Autonomy"]
    },
    {
      term: "Long-term potentiation",
      definition: "A persistent increase in synaptic strength following particular patterns of neural activity.",
      example: "Long-term potentiation is studied as one mechanism contributing to learning and memory.",
      related: ["Synaptic plasticity", "Learning"]
    },
    {
      term: "Memory",
      definition: "The processes through which information is encoded, stored, and later retrieved.",
      example: "Remembering a previously learned concept involves retrieval.",
      related: ["Encoding", "Storage", "Retrieval"]
    },
    {
      term: "Myelin",
      definition: "A lipid-rich insulating material surrounding many axons that increases the speed and efficiency of neural signalling.",
      example: "Myelinated axons can conduct action potentials through saltatory conduction.",
      related: ["Oligodendrocyte", "Schwann cell", "Axon"]
    },
    {
      term: "Neuron",
      definition: "A specialized cell that receives, processes, and transmits information through electrical and chemical signalling.",
      example: "Neurons communicate with other cells at synapses.",
      related: ["Dendrite", "Axon", "Synapse"]
    },
    {
      term: "Neuroplasticity",
      definition: "The nervous system's capacity to change its structure or function in response to experience, activity, or injury.",
      example: "Learning a new skill can be associated with changes in neural connections.",
      related: ["Synaptic plasticity", "Learning"]
    },
    {
      term: "Neurotransmitter",
      definition: "A chemical messenger released by a neuron that influences another cell through receptor interactions.",
      example: "Dopamine and serotonin are neurotransmitters.",
      related: ["Synapse", "Receptor"]
    },
    {
      term: "Operational definition",
      definition: "A precise description of how a variable is measured or manipulated in a particular study.",
      example: "A study defines attention as the number of correct responses on a specified task.",
      related: ["Measurement", "Construct validity"]
    },
    {
      term: "Placebo",
      definition: "An inactive treatment or condition used as a comparison in some research designs.",
      example: "A placebo group can help researchers evaluate treatment-specific effects.",
      related: ["Control group", "Blinding"]
    },
    {
      term: "Prefrontal cortex",
      definition: "The anterior portion of the frontal cortex involved in planning, decision-making, working memory, and cognitive control.",
      example: "Prefrontal networks contribute to goal-directed behaviour.",
      related: ["Executive function", "Frontal lobe"]
    },
    {
      term: "Psychometrics",
      definition: "The field concerned with the theory and practice of psychological measurement.",
      example: "Psychometric researchers evaluate the reliability and validity of assessment instruments.",
      related: ["Reliability", "Validity"]
    },
    {
      term: "Random assignment",
      definition: "A procedure that uses chance to allocate participants to study conditions.",
      example: "A computer-generated sequence assigns participants to experimental groups.",
      related: ["Experimental design", "Control group"]
    },
    {
      term: "Reliability",
      definition: "The consistency or dependability of a measurement procedure.",
      example: "A reliable test produces sufficiently consistent scores under comparable conditions.",
      related: ["Validity", "Measurement"]
    },
    {
      term: "Serotonin",
      definition: "A neurotransmitter involved in several functions, including mood regulation, sleep, and sensory processing.",
      example: "Serotonin signalling is studied across multiple brain systems.",
      related: ["Neurotransmitter", "Neurochemistry"]
    },
    {
      term: "Synapse",
      definition: "A specialized junction through which a neuron communicates with another cell.",
      example: "At a chemical synapse, neurotransmitters transmit signals across a small gap.",
      related: ["Neurotransmitter", "Receptor"]
    },
    {
      term: "Validity",
      definition: "The degree to which evidence and theory support the interpretation and use of measurement results.",
      example: "Researchers examine whether a test measures the construct it claims to measure.",
      related: ["Reliability", "Construct validity"]
    },
    {
      term: "Working memory",
      definition: "A limited-capacity cognitive system used to temporarily maintain and manipulate information.",
      example: "Holding intermediate steps in mind while solving a problem uses working memory.",
      related: ["Cognition", "Executive function"]
    }
  ];

  const normalize = value =>
    String(value || "").trim().toLowerCase();

  function getTerms() {
    return vocabulary.map(item => ({ ...item }));
  }

  function getDefinition(term) {
    return vocabulary.find(
      item => normalize(item.term) === normalize(term)
    ) || null;
  }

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

  function initialize() {
    addStyles();
    console.info(
      "Academy vocabulary initialized:",
      vocabulary.length,
      "terms available."
    );
  }

  window.AcademyVocabulary = {
    initialize,
    getTerms,
    getDefinition
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialize, { once: true });
  } else {
    initialize();
  }
})();
