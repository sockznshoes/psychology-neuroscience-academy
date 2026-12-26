"use strict";

/*
 * Per-video checkpoint question banks.
 * Chapter offsets are taken from the official Open Yale Courses lecture
 * pages/transcripts. Times are seconds from the beginning of each video.
 * Each video has an independent bank and independent answer IDs.
 */
(() => {
  const mc = (id, time, title, question, answers, correct, explanation) => ({
    id, time, type: "multiple-choice", title, question, answers, correct, explanation
  });

  const wr = (id, time, title, question, instruction, explanation, minimumLength = 35) => ({
    id, time, type: "written-response", title, question, instruction, explanation, minimumLength
  });

  const banks = {
    "P3FKHH2RzjI": [
      mc("yale1-01", 220, "Psychology's Scope",
        "Which description best captures psychology as presented in the course introduction?",
        ["The scientific study of thought, feeling, and behavior", "The study of the brain without considering behavior", "The study of mental illness alone", "The study of personality without research methods"],
        0, "Psychology investigates a broad range of mental processes and behavior using scientific approaches."),
      mc("yale1-02", 603, "Branches of Psychology",
        "Which subfield focuses on how people grow and change across development?",
        ["Social psychology", "Developmental psychology", "Clinical psychology", "Cognitive neuroscience"],
        1, "Developmental psychology examines change and continuity across the lifespan."),
      wr("yale1-03", 787, "Connecting Subfields",
        "Choose two branches of psychology introduced in the lecture. Explain how their research questions differ and where they might overlap.",
        "Name both branches and give one distinct question each could investigate.",
        "Psychological subfields focus on different levels or topics but can combine evidence to explain the same behavior.")
    ],

    "vg01Q1BI4WM": [
      mc("yale2-01", 726, "Mind and Body",
        "Which position argues that mental states are caused by physical states of the brain?",
        ["Dualism", "Materialism", "Introspectionism", "Behaviorism"],
        1, "Materialism treats mental activity as arising from physical processes in the brain."),
      mc("yale2-02", 1978, "Neurons and Thought",
        "What is the central role of neurons in the nervous system?",
        ["They provide structural support only", "They store hormones for later release", "They transmit and process information", "They prevent signals from crossing between cells"],
        2, "Neurons are specialized cells that communicate information through electrical and chemical signaling."),
      wr("yale2-03", 2687, "Brain-Based Explanations",
        "Explain one reason that studying brain structure and function can help psychologists investigate the mind.",
        "Connect a biological observation to a possible psychological process.",
        "A strong explanation connects neural activity or organization with mental processes while avoiding the claim that a single structure explains everything.")
    ],

    "7emS3ye3cVU": [
      mc("yale3-01", 411, "Freud in Context",
        "Which topic is most closely associated with Freud's psychoanalytic theory?",
        ["Unconscious motivation", "Random reinforcement schedules", "Visual sensory thresholds", "Sampling error"],
        0, "Freud emphasized the possible influence of unconscious processes on motivation and behavior."),
      mc("yale3-02", 1232, "Defense Mechanisms",
        "In a psychoanalytic framework, what is a defense mechanism?",
        ["A method for randomly assigning participants", "A mental process that can reduce awareness of distressing conflict", "A neural pathway that carries sensory input", "A technique for measuring reaction time"],
        1, "Defense mechanisms are proposed psychological processes that may protect a person from distressing thoughts or conflicts."),
      wr("yale3-03", 2530, "Evaluating a Historical Theory",
        "Identify one idea from Freud's work that influenced later psychological discussion and one reason scientific psychologists critically evaluate his broader theory.",
        "Distinguish historical influence from the quality of empirical support.",
        "A balanced response can recognize the historical importance of unconscious processes while noting limits in testability or evidence.")
    ],

    "rCKK6r15fro": [
      mc("yale4-01", 398, "Behaviorism",
        "What does a behaviorist approach emphasize when explaining learning?",
        ["Unobservable wishes alone", "Observable behavior and its relationship to the environment", "Brain imaging as the only valid evidence", "Inherited traits as the only cause of behavior"],
        1, "Behaviorism focuses on observable behavior and how environmental events influence learning."),
      mc("yale4-02", 865, "Classical Conditioning",
        "Classical conditioning occurs when an organism learns to:",
        ["Associate two stimuli", "Estimate a population mean", "Recall a visual scene", "Solve a syllogism"],
        0, "Classical conditioning involves learning an association between stimuli."),
      wr("yale4-03", 2712, "Limits of Behaviorism",
        "Describe one strength and one limitation of using behaviorist principles to explain human learning.",
        "Use a concrete learning example and explain what the approach captures or leaves out.",
        "Behaviorist principles explain many learned responses, while complex cognition and internal representations may require additional explanations.")
    ],

    "eznq75eBy2o": [
      mc("yale5-01", 770, "Piaget and Development",
        "What was a major goal of Piaget's research on children?",
        ["To study how knowledge and reasoning develop", "To measure adult workplace productivity", "To map the endocrine system", "To establish that development stops after infancy"],
        0, "Piaget investigated how children's understanding and reasoning change as they develop."),
      mc("yale5-02", 1514, "Infant Cognition",
        "What does modern infant-cognition research investigate?",
        ["Only children's vocabulary size", "How infants perceive, learn about, and reason about the world", "Only school achievement in adolescence", "The effects of aging on memory"],
        1, "Infant-cognition research examines early abilities and the processes through which knowledge develops."),
      wr("yale5-03", 2440, "Developmental Evidence",
        "Why is it important to use carefully designed experiments when studying what infants know?",
        "Explain how a research design can distinguish an infant's ability from alternative explanations.",
        "Infants cannot always report their thoughts verbally, so researchers need well-controlled behavioral measures and careful interpretation.")
    ],

    "Uf9tlbMckS0": [
      mc("yale6-01", 953, "Phonology",
        "What does phonology study?",
        ["The sound system of a language", "The meaning of a sentence in context", "The rules for combining phrases only", "The history of written alphabets"],
        0, "Phonology concerns the sound patterns and organization of sounds in a language."),
      mc("yale6-02", 1641, "Syntax",
        "What does syntax describe?",
        ["How words are physically heard", "Rules for combining words into structured expressions", "How emotions are recognized", "How memories are consolidated"],
        1, "Syntax concerns the structural rules that govern how words combine into phrases and sentences."),
      wr("yale6-03", 2827, "Language Acquisition",
        "Explain one question researchers investigate about how children acquire language.",
        "Use a concept from the lecture, such as sound patterns, word structure, sentence structure, or the timing of acquisition.",
        "A strong response identifies a specific language-learning question and explains how evidence could help answer it.")
    ],

    "DmWrOUK2zgA": [
      mc("yale7-01", 556, "Language and Thought",
        "Which question connects language research with cognitive psychology?",
        ["How language relates to thought and mental representation", "How blood vessels transport oxygen", "How samples are randomly selected", "How muscles produce movement"],
        0, "The lecture considers how language and thought may interact."),
      mc("yale7-02", 1086, "Perception and Expectation",
        "Why can expectations influence what a person perceives?",
        ["Perception is an entirely passive recording process", "The brain uses prior information and assumptions to interpret sensory input", "The eyes provide a complete description of the world without processing", "Expectations eliminate sensory information"],
        1, "Perception involves interpreting sensory signals, and prior knowledge can shape that interpretation."),
      wr("yale7-03", 2355, "Attention and Memory",
        "Explain how attention can influence what information is more likely to be remembered.",
        "Describe the relationship between selecting information and encoding it into memory.",
        "Attention helps prioritize some information for further processing, although it does not guarantee perfect memory.")
    ],

    "Yuwqr5o58Z0": [
      mc("yale8-01", 802, "Memory Systems",
        "Which distinction is commonly made between short-term and long-term memory?",
        ["They differ in capacity and duration", "One stores only sounds and the other only images", "They are identical systems with different names", "Long-term memory contains only motor skills"],
        0, "Short-term and long-term memory are distinguished by properties such as duration, capacity, and the processes supporting them."),
      mc("yale8-02", 1551, "Memory Retrieval",
        "What is a retrieval cue?",
        ["A signal that can help access stored information", "A method for increasing sample size", "A type of brain scan", "A rule for assigning participants to conditions"],
        0, "Retrieval cues provide information that can make stored memories easier to access."),
      wr("yale8-03", 2696, "Memory Reliability",
        "Explain why a person's confidence in a memory does not guarantee that every detail is accurate.",
        "Refer to retrieval, suggestion, reconstruction, or the influence of later information.",
        "Remembering is reconstructive, and later information or expectations can affect how an event is recalled.")
    ],

    "AMsQfgV07vU": [
      mc("yale10-01", 815, "Evolutionary Psychology",
        "What does an evolutionary perspective ask psychologists to consider?",
        ["How natural selection may have shaped psychological mechanisms", "How to eliminate biology from explanations", "How to replace experiments with opinions", "How all behaviors are learned through rewards"],
        0, "Evolutionary approaches examine how selection pressures may have shaped aspects of mind and behavior."),
      mc("yale10-02", 1602, "Evaluating Evolutionary Claims",
        "Why should evolutionary explanations of behavior be evaluated carefully?",
        ["They are automatically true if they sound plausible", "They require evidence and should avoid unsupported adaptation stories", "They do not make testable predictions", "They exclude environmental influences"],
        1, "Evolutionary explanations must be evaluated with evidence and testable predictions rather than plausibility alone."),
      wr("yale10-03", 2388, "Heuristics and Judgment",
        "Describe one way a mental shortcut can influence a decision and explain why that shortcut may sometimes produce an error.",
        "You may use availability, framing, base-rate neglect, or confirmation bias.",
        "Heuristics can make judgments efficient, but they can also bias judgments when a shortcut gives too much weight to incomplete or misleading information.")
    ],

    "8UySWKNjw5Y": [
      mc("yale11-01", 546, "Functions of Emotion",
        "Which statement best describes one possible function of emotions?",
        ["They can prepare responses and communicate information", "They prevent all learning", "They operate independently of the body", "They are identical to deliberate reasoning"],
        0, "Emotions can help organize responses and communicate information about events and relationships."),
      mc("yale11-02", 945, "Emotion and the Brain",
        "Why can changes in brain function affect emotional experience?",
        ["Emotions are unrelated to neural systems", "Emotional processes involve interacting brain and bodily systems", "Only language areas contribute to emotion", "Emotions are measured only through surveys"],
        1, "Emotion involves coordinated activity across neural and bodily systems."),
      wr("yale11-03", 2189, "Emotion in Social Context",
        "Explain one way an emotion can influence social behavior or communication.",
        "Use a general example such as fear, happiness, or altruistic behavior.",
        "A strong response links an emotional state with a possible behavioral or communicative function.")
    ],

    "i5IrSEIPdwk": [
      mc("yale12-01", 944, "Emotion and Kinship",
        "Which idea is examined when researchers study emotional responses toward relatives?",
        ["How kinship and social relationships may shape behavior", "How to calculate a standard deviation", "How the retina converts light into signals", "How language syntax is acquired"],
        0, "The lecture considers evolutionary and social explanations for emotional responses in relationships."),
      mc("yale12-02", 1520, "Cooperation",
        "What does the Prisoner's Dilemma help researchers study?",
        ["Choices involving cooperation and competing individual incentives", "The anatomy of the spinal cord", "The accuracy of visual perception", "The development of phonological awareness"],
        0, "The Prisoner's Dilemma models how people make choices when cooperation and self-interest can conflict."),
      wr("yale12-03", 2961, "Culture and Emotion",
        "Explain why cultural context may matter when psychologists study emotional responses to cooperation or fairness.",
        "Connect social expectations or shared norms with how people interpret situations.",
        "Emotional responses are shaped by social learning and cultural expectations as well as individual and biological processes.")
    ],

    "piDznzrNymE": [
      mc("yale13-01", 833, "Personality Measurement",
        "Which set of traits is commonly used in the Big Five model of personality?",
        ["Openness, conscientiousness, extraversion, agreeableness, and neuroticism", "Memory, attention, sensation, perception, and language", "Sleep, hunger, thirst, fatigue, and pain", "Sampling, validity, reliability, and regression"],
        0, "The Big Five model organizes personality variation into five broad trait dimensions."),
      mc("yale13-02", 1187, "Intelligence Assessment",
        "What is an important consideration when interpreting an intelligence measure?",
        ["A score captures every aspect of a person", "A measure must be interpreted with attention to reliability, validity, and context", "One score explains all life outcomes", "Test scores are unaffected by measurement conditions"],
        1, "Psychological measures provide limited information and must be interpreted in light of their reliability, validity, and context."),
      wr("yale13-03", 3076, "Genes and Environment",
        "Explain why individual differences in personality or cognitive abilities cannot be attributed to genes or environment alone.",
        "Discuss how inherited variation and experiences may interact.",
        "Complex traits reflect many influences, including genetic variation, environments, and interactions between them.")
    ],

    "xpmESnTeZP8": [
      mc("yale15-01", 163, "Moral Psychology",
        "What does moral psychology investigate?",
        ["How people make moral judgments and respond to social situations", "Only the structure of the visual system", "How to measure reaction time in isolation", "Only the effects of sleep"],
        0, "Moral psychology studies the psychological processes involved in moral emotions, judgments, and behavior."),
      mc("yale15-02", 1387, "Moral Judgment",
        "Which factor can influence a person's moral judgment?",
        ["Social context and the way a situation is interpreted", "Only the time of day", "The number of neurons in the retina", "The length of a questionnaire"],
        0, "Moral judgments can be influenced by context, emotions, social expectations, and reasoning."),
      wr("yale15-03", 2780, "Moral Behavior",
        "Explain why studying moral behavior requires attention to both individual decisions and social situations.",
        "Give a general example of how context could influence a decision.",
        "A complete explanation recognizes that personal beliefs and situational pressures can both shape behavior.")
    ],

    "jsrB5m3mL-A": [
      mc("yale16-01", 956, "Social Psychology",
        "What is a central focus of social psychology?",
        ["How people think about and interact with other people and groups", "How the kidneys regulate fluid balance", "How sound waves travel through the ear", "How to calculate a confidence interval"],
        0, "Social psychology examines how social contexts and other people influence thought, feeling, and behavior."),
      mc("yale16-02", 1621, "Cognitive Dissonance",
        "Cognitive dissonance refers to discomfort that can arise when:",
        ["A person's beliefs, attitudes, or actions conflict", "A neuron reaches its resting potential", "A sample is too small", "A visual stimulus is too dim"],
        0, "Cognitive dissonance involves tension from inconsistencies among beliefs, attitudes, or behavior."),
      wr("yale16-03", 3003, "Understanding Other People",
        "Describe one cognitive bias that can affect how people form impressions of others.",
        "Explain how the bias could shape an interpretation of another person's behavior.",
        "Social judgments can be influenced by limited information, expectations, and habitual patterns of attribution.")
    ],

    "S6OfFaBWtx4": [
      mc("yale17-01", 675, "Stereotypes and Impressions",
        "Why should psychologists distinguish between a quick impression and a reliable judgment about a person?",
        ["Quick impressions can rely on incomplete information or stereotypes", "Quick impressions are always accurate", "Impressions are unrelated to social learning", "Stereotypes affect only deliberate decisions"],
        0, "Rapid impressions can be efficient but may also reflect incomplete information and learned stereotypes."),
      mc("yale17-02", 2289, "Sleep",
        "Which question is central to the scientific study of sleep?",
        ["How sleep stages relate to brain and body processes", "How sleep eliminates the need for memory", "Why sleep is unrelated to health", "How people can avoid all dreams"],
        0, "Sleep research investigates stages, functions, and relationships with brain and body processes."),
      wr("yale17-03", 3091, "Explaining Psychological Mysteries",
        "Choose one topic from this lecture, such as social impressions, sleep, or laughter. Describe one question researchers could investigate and one type of evidence they might collect.",
        "State a clear research question and a suitable observable measure.",
        "A strong response translates an interesting phenomenon into a focused, measurable research question.")
    ],

    "rW79ZwDPKsY": [
      mc("yale18-01", 714, "Clinical Psychology",
        "What is one goal of clinical psychology?",
        ["To understand and help address psychological difficulties using evidence", "To classify people by personality alone", "To explain all behavior through one biological factor", "To replace assessment with intuition"],
        0, "Clinical psychology uses assessment, research, and evidence-based approaches to understand and address psychological difficulties."),
      mc("yale18-02", 1290, "Mood Disorders",
        "Why do clinicians use established diagnostic criteria?",
        ["To support consistent, evidence-informed assessment", "To guarantee identical experiences for everyone", "To replace individual context", "To make research unnecessary"],
        0, "Diagnostic criteria support more consistent assessment while still requiring attention to an individual's context and needs."),
      wr("yale18-03", 2044, "Evidence and Treatment",
        "Why should psychological treatments be evaluated using research evidence rather than reputation alone?",
        "Mention outcomes, comparison conditions, or the need to consider individual differences.",
        "Treatment evaluation asks whether an approach produces meaningful benefits under carefully studied conditions.")
    ],

    "4wtl3q87Rn8": [
      mc("yale19-01", 690, "Defining Psychological Disorders",
        "Why can defining a psychological disorder require more than noticing an unusual behavior?",
        ["Assessment considers patterns, distress or impairment, context, and established criteria", "Any uncommon behavior is automatically a disorder", "One observation is always sufficient", "Diagnosis is unrelated to functioning"],
        0, "Clinical assessment considers multiple factors and does not equate difference alone with disorder."),
      mc("yale19-02", 1491, "Clinical Classification",
        "What is one purpose of classifying psychological disorders?",
        ["To organize patterns of symptoms and guide further assessment", "To predict every detail of a person's future", "To remove the need for treatment evaluation", "To show that all people with a diagnosis are identical"],
        0, "Classification can help organize clinical information, but it does not capture every aspect of an individual's experience."),
      wr("yale19-03", 3273, "History of Therapy",
        "Explain why the effectiveness of a therapy should be studied rather than assumed from tradition or popularity.",
        "Include one possible outcome that researchers could measure.",
        "Research can compare outcomes and identify when, for whom, and under what conditions a treatment may be helpful.")
    ],

    "7dep9KPWp3g": [
      mc("yale20-01", 468, "Treatment Efficacy",
        "What does treatment efficacy refer to?",
        ["Whether an intervention produces beneficial outcomes under studied conditions", "Whether a treatment is popular", "Whether a treatment has an impressive name", "Whether a treatment is identical for every person"],
        0, "Efficacy is evaluated by studying outcomes under defined conditions."),
      mc("yale20-02", 1139, "Positive Psychology",
        "What is a central question in positive psychology?",
        ["Which factors contribute to well-being and meaningful functioning", "How to eliminate all negative emotions", "How to measure only intelligence", "How to classify neurons"],
        0, "Positive psychology investigates well-being, strengths, and factors associated with a fulfilling life."),
      wr("yale20-03", 2561, "Predicting Well-Being",
        "Why might people's predictions about what will make them happy differ from what they later experience?",
        "Use a concept such as adaptation, changing circumstances, or inaccurate forecasting.",
        "Predictions can be influenced by current feelings and incomplete expectations, while experiences and priorities can change over time.")
    ]
  };

  window.PNRA_VIDEO_CHECKPOINT_BANKS = banks;
  window.PNRA_VIDEO_CHECKPOINT_AUDIT = {
    bankCount: Object.keys(banks).length,
    checkpointCount: Object.values(banks).reduce((sum, checkpoints) => sum + checkpoints.length, 0),
    videosWithThreeCheckpoints: Object.values(banks).filter(checkpoints => checkpoints.length >= 3).length
  };

  console.info("[PNRA checkpoint banks]", window.PNRA_VIDEO_CHECKPOINT_AUDIT);
})();
