"use strict";

/*
 * Per-video checkpoint question banks.
 * Timestamps are anchored to published chapter markers or transcript
 * section headings for the individual recording. Times are seconds from
 * the beginning of the video. Each recording has independent question IDs.
 */
(() => {
  const mc = (id, time, title, question, answers, correct, explanation) => ({
    id, time, type: "multiple-choice", title, question, answers, correct, explanation
  });

  const wr = (id, time, title, question, instruction, explanation, minimumLength = 35) => ({
    id, time, type: "written-response", title, question, instruction, explanation, minimumLength
  });

  const banks = {

    "mUELAiHbCxc": [
      mc("personality-theory-01",173,"Psychoanalytic Theory","Which idea is central to the psychoanalytic perspective presented in the video?",["Unconscious processes can influence personality and behavior","Personality is determined only by current social roles","Traits cannot be measured","All behavior is fully conscious and deliberate"],0,"Psychoanalytic theory emphasizes unconscious processes and their possible influence on personality and behavior."),
      mc("personality-theory-02",227,"Id, Ego, and Superego","Which description best matches the roles of the id, ego, and superego in Freud's model?",["The id seeks immediate gratification, the ego responds to reality, and the superego represents internalized standards","The id stores memories, the ego controls reflexes, and the superego regulates sleep","The three terms are names for the Big Five dimensions","The ego seeks immediate gratification while the id follows social rules"],0,"In Freud's model, the id follows the pleasure principle, the ego mediates with reality, and the superego represents internalized standards."),
      mc("personality-theory-03",477,"Neo-Freudian Perspectives","What is one broad way later psychoanalytic thinkers expanded or challenged Freud's original account?",["They gave greater attention to social, cultural, and interpersonal influences","They rejected the idea that personality could be studied","They replaced every personality theory with the Big Five","They argued that development stops in early childhood"],0,"Neo-Freudian thinkers developed psychoanalytic ideas in different directions, including greater attention to social and cultural influences."),
      wr("personality-theory-04",624,"Humanistic Perspectives","Compare one idea associated with Maslow's humanistic approach and one idea associated with Rogers' person-centered perspective.","Explain how each approach understands growth, self-concept, or personal development.","Maslow emphasized needs and self-actualization; Rogers emphasized self-concept, acceptance, and conditions that support personal growth.")
    ],

    "P3FKHH2RzjI": [
      mc("yale1-01", 220, "Psychology's Scope",
        "Which description best captures psychology as presented in the course introduction?",
        ["The scientific study of thought, feeling, and behavior", "The study of the brain without considering behavior", "The study of mental illness alone", "The study of personality without research methods"],
        0, "Psychology investigates a broad range of mental processes and behavior using scientific approaches."),
      mc("yale1-02", 603, "Branches of Psychology",
        "Which subfield focuses on how people grow and change across development?",
        ["Social psychology", "Developmental psychology", "Clinical psychology", "Cognitive neuroscience"],
        1, "Developmental psychology examines change and continuity across the lifespan."),
      wr("yale1-03", 788, "Connecting Subfields",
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
      mc("yale20-02", 676, "Positive Psychology",
        "What is a central question in positive psychology?",
        ["Which factors contribute to well-being and meaningful functioning", "How to eliminate all negative emotions", "How to measure only intelligence", "How to classify neurons"],
        0, "Positive psychology investigates well-being, strengths, and factors associated with a fulfilling life."),
      wr("yale20-03", 1139, "Predicting Well-Being",
        "Why might people's predictions about what will make them happy differ from what they later experience?",
        "Use a concept such as adaptation, changing circumstances, or inaccurate forecasting.",
        "Predictions can be influenced by current feelings and incomplete expectations, while experiences and priorities can change over time.")
    ],

    "qPix_X-9t7E": [
      mc("ap8-01", 77, "Nervous System Organization",
        "Which sequence best represents the basic flow of information through the nervous system?",
        ["Sensory input, integration, motor output", "Motor output, digestion, sensory input", "Hormone release, filtration, integration", "Memory storage, muscle growth, sensory input"],
        0, "The nervous system receives sensory information, integrates it, and can produce motor responses."),
      mc("ap8-02", 222, "Glial Cells",
        "Which statement best describes the role of glial cells?",
        ["They support, protect, and help maintain neural function", "They are the only cells that generate behavior", "They carry oxygen through the bloodstream", "They replace every sensory receptor"],
        0, "Glial cells provide support, insulation, protection, and other functions important for neural activity."),
      wr("ap8-03", 380, "Neuron Structure and Function",
        "Explain how dendrites, the cell body, and the axon contribute to communication within a neuron.",
        "Describe the general direction in which information is received and transmitted.",
        "Dendrites receive many inputs, the cell body integrates information, and the axon carries signals toward target cells.")
    ],

    "OZG8M_ldA1M": [
      mc("ap9-01", 78, "The Body as a Battery",
        "What creates the electrical potential across a neuron's membrane?",
        ["Unequal distributions of ions across the membrane", "A continuous supply of oxygen inside the axon", "The physical movement of the skull", "The release of hormones from the pituitary gland"],
        0, "Neural electrical potential depends on ion concentration differences and selective membrane permeability."),
      mc("ap9-02", 345, "Action Potentials",
        "What is an action potential?",
        ["A brief, regenerative change in a neuron's membrane voltage", "A hormone released into the bloodstream", "A permanent change in a neuron's DNA", "A sensory receptor located in the skin"],
        0, "An action potential is a rapid electrical signal produced by changes in membrane ion conductance."),
      wr("ap9-03", 494, "The Refractory Period",
        "What is the refractory period, and why does it help an action potential travel in one direction along an axon?",
        "Explain what happens to a neuron's ability to respond immediately after an action potential.",
        "During the refractory period, recently activated membrane regions cannot immediately generate another action potential, helping prevent backward propagation.")
    ],

    "VitFvNvRIIY": [
      mc("ap10-01", 117, "Electrical Signaling",
        "What is the role of an electrical signal arriving at an axon terminal?",
        ["It can trigger processes that lead to neurotransmitter release", "It permanently joins two neurons together", "It converts the axon into a hormone-producing gland", "It blocks all communication with the next cell"],
        0, "An arriving action potential initiates events that can cause synaptic vesicles to release neurotransmitter."),
      mc("ap10-02", 241, "Chemical Synapses",
        "What happens when neurotransmitters bind to receptors on a postsynaptic cell?",
        ["They can change the activity of the receiving cell", "They become part of the receiving cell's chromosomes", "They stop all ion movement permanently", "They turn the synaptic cleft into a new neuron"],
        0, "Neurotransmitter binding changes receptor activity and can influence the postsynaptic cell's electrical state."),
      wr("ap10-03", 333, "Neurotransmitter Receptors",
        "Explain why the effect of a neurotransmitter depends partly on the receptors found on the receiving cell.",
        "Connect receptor activity to the way a postsynaptic cell responds.",
        "Different receptors can produce different effects, so neurotransmitter identity alone does not determine the full response of a target cell.")
    ],

    "q8NtmDrb_qo": [
      mc("ap11-01", 109, "Central Nervous System",
        "Which structures make up the central nervous system?",
        ["The brain and spinal cord", "The cranial nerves and spinal nerves only", "The endocrine glands and muscles", "The sensory organs and peripheral nerves"],
        0, "The central nervous system consists of the brain and spinal cord."),
      mc("ap11-02", 207, "Brain Development",
        "Which statement best describes the development of the human brain?",
        ["It develops through coordinated processes that shape neural structures and connections", "It is fully mature before birth", "It stops changing once a person begins school", "All brain regions develop at exactly the same rate"],
        0, "Brain development involves ongoing changes in neural structure and connectivity, with different systems following different developmental trajectories."),
      wr("ap11-03", 455, "Major Brain Regions",
        "Explain why different regions of the brain have specialized contributions but still work together as an integrated system.",
        "Use one example of a brain region or function discussed in the lecture.",
        "Brain regions have specialized roles, but behavior depends on communication among interconnected areas.")
    ],

    "0IDgBlCHVsA": [
      mc("ap14-01", 108, "Sympathetic Activation",
        "Which situation most clearly illustrates sympathetic nervous system activation?",
        ["A rapid adjustment that prepares the body to respond to a challenge", "The body gradually returning to a resting state after a meal", "The conscious recall of a vocabulary definition", "The formation of a long-term memory during sleep"],
        0, "The sympathetic division helps coordinate physiological changes that prepare the body to respond to demanding situations."),
      mc("ap14-02", 270, "Neural and Hormonal Signaling",
        "Which statement best distinguishes neurotransmitters from hormones?",
        ["Neurotransmitters act across synapses, while hormones travel through circulation to target tissues", "Neurotransmitters are always slower than hormones", "Hormones only act inside the brain", "The two terms describe exactly the same signaling process"],
        0, "Neurotransmitters typically signal across synapses, while hormones are released into circulation and can act on distant targets."),
      wr("ap14-03", 310, "Adrenal Hormone Release",
        "Explain how the adrenal glands contribute to the sympathetic response by releasing hormones into circulation.",
        "Distinguish the endocrine signal from the neural signals discussed in the lecture.",
        "Adrenal hormones enter circulation and extend the body's coordinated physiological response beyond the immediate neural signal.")
    ],

    "qqU-VjqjczE": [
      mc("ap15-01", 101, "Parasympathetic Function",
        "Which phrase best summarizes a common role of the parasympathetic division?",
        ["Rest and digest", "Fight or flight only", "Voluntary skeletal movement only", "Visual processing and recognition"],
        0, "The parasympathetic division supports restorative and maintenance functions, including digestion."),
      mc("ap15-02", 243, "Cranial Nerves",
        "Why are cranial nerves relevant to parasympathetic function?",
        ["Some carry parasympathetic signals to organs in the head, thorax, and abdomen", "They are the only nerves in the spinal cord", "They control only skeletal muscle movement", "They prevent communication between the brain and organs"],
        0, "Several cranial nerves carry parasympathetic outflow to target structures."),
      wr("ap15-03", 496, "Parasympathetic Regulation",
        "Explain how parasympathetic pathways help regulate internal organs during restorative states.",
        "Use the lecture's discussion of cranial parasympathetic pathways or the vagus nerve.",
        "Parasympathetic output helps regulate organ activity and supports restorative functions that maintain internal balance.")
    ],

    "mFm3yA1nslE": [
      mc("ap16-01", 133, "Olfaction",
        "Which type of receptor detects the chemical molecules involved in smell?",
        ["Chemoreceptors", "Photoreceptors", "Mechanoreceptors", "Thermoreceptors"],
        0, "Olfactory receptors detect chemical molecules and convert their presence into neural signals."),
      mc("ap16-02", 288, "Olfactory Processing",
        "What is the role of the olfactory bulb's glomeruli?",
        ["They organize incoming signals from olfactory sensory neurons", "They convert light into electrical signals", "They control voluntary muscle contraction", "They produce hormones for digestion"],
        0, "Glomeruli are sites where olfactory sensory neuron inputs are organized and relayed to subsequent neural circuits."),
      wr("ap16-03", 379, "Taste and Smell",
        "Explain one way taste and smell contribute together to flavor perception.",
        "Refer to the chemical nature of the senses and the brain's integration of sensory information.",
        "Flavor perception reflects the integration of gustatory and olfactory information, along with other sensory cues.")
    ],

    "Ie2j7GpC4JU": [
      mc("ap17-01", 78, "Sound Transmission",
        "What is the first step in the process of hearing?",
        ["Sound waves enter the outer ear and travel toward the tympanic membrane", "The cochlea sends signals directly to muscles", "The vestibular apparatus converts light into signals", "The auditory cortex produces sound waves"],
        0, "Sound waves are collected by the outer ear and transmitted through the ear canal to the eardrum."),
      mc("ap17-02", 393, "Cochlear Transduction",
        "What is the role of the organ of Corti?",
        ["It contains sensory hair cells involved in converting mechanical vibration into neural signals", "It maintains blood pressure during exercise", "It controls the release of digestive enzymes", "It connects the spinal cord to skeletal muscle"],
        0, "Hair cells in the organ of Corti transduce mechanical movement into signals carried by auditory pathways."),
      wr("ap17-03", 454, "Equilibrium",
        "Explain how the vestibular apparatus contributes to balance and the perception of head movement.",
        "Include the role of sensory structures in the inner ear.",
        "Vestibular organs detect head motion and orientation, providing information used by the brain to coordinate posture and balance.")
    ],

    "o0DYP-u1rNM": [
      mc("ap18-01", 151, "Eye Structure",
        "Which structure regulates how much light enters the eye?",
        ["The iris", "The optic nerve", "The sclera", "The vitreous humor"],
        0, "The iris changes pupil diameter to regulate incoming light."),
      mc("ap18-02", 296, "The Retina",
        "Where are the photoreceptors that begin visual transduction located?",
        ["The retina", "The cornea", "The lens", "The optic chiasm"],
        0, "Photoreceptors in the retina convert light into neural signals."),
      wr("ap18-03", 367, "Rods and Cones",
        "Compare the main contributions of rods and cones to vision.",
        "Mention light sensitivity, color, or visual detail.",
        "Rods are especially sensitive in dim light, while cones support color vision and high-acuity detail.")
    ],
"fxZWtc0mYpQ": [
      mc("psych6-01", 82, "The Sensory Homunculus",
        "What does the sensory homunculus represent?",
        ["A map of how much cortical tissue is devoted to processing input from different body regions", "A complete anatomical model of the body's internal organs", "A map showing that every body region receives equal cortical space", "A diagram of the sequence of sleep stages"],
        0, "The sensory homunculus illustrates the relative cortical representation of body regions, which is not proportional to their physical size."),
      mc("psych6-02", 264, "Sensory Receptors",
        "What is the primary role of a sensory receptor?",
        ["To detect a form of environmental or bodily energy and begin sensory transduction", "To store long-term memories of previous sensations", "To decide whether a stimulus is emotionally important", "To control voluntary movement directly"],
        0, "Sensory receptors respond to particular forms of energy and convert them into neural signals."),
      wr("psych6-03", 443, "Body Position and Movement",
        "Explain how information about body position or movement contributes to the way a person experiences the world.",
        "Use a concept such as kinesthesia or the vestibular sense.",
        "Kinesthetic and vestibular information help the nervous system monitor body position, movement, and balance.")
    ],

    "n46umYA_4dM": [
      mc("psych7-01", 66, "Perceptual Processing",
        "Which statement best describes perception?",
        ["The organization and interpretation of sensory information", "The detection of energy by sensory receptors only", "The storage of information in long-term memory", "The production of a motor response without sensory input"],
        0, "Perception involves organizing and interpreting sensory information rather than simply detecting it."),
      mc("psych7-02", 224, "Figure and Ground",
        "In perceptual organization, what is the figure-ground relationship?",
        ["The tendency to distinguish a focal object from its background", "The ability to detect the smallest difference between two sounds", "The process of converting light into neural activity", "The tendency to remember the first item in a list"],
        0, "Figure-ground organization separates the focal element of a scene from the surrounding background."),
      wr("psych7-03", 495, "Perceptual Constancy",
        "Describe an example of perceptual constancy and explain why it is useful when viewing objects under changing conditions.",
        "You may discuss size, shape, or color constancy.",
        "Perceptual constancy helps objects remain recognizable even when the sensory information reaching the eyes changes.")
    ],

    "jReX7qKU2yc": [
      mc("psych8-01", 111, "States of Consciousness",
        "Which statement best describes consciousness?",
        ["Awareness of internal experiences and aspects of the external environment", "The total amount of information stored in long-term memory", "The automatic activity of sensory receptors alone", "A process that occurs only while a person is asleep"],
        0, "Consciousness involves awareness, although the contents and level of awareness can vary."),
      mc("psych8-02", 263, "Selective Attention",
        "What is selective attention?",
        ["Focusing awareness on some information while other information receives less processing", "Processing every available stimulus equally", "Remembering every detail of an event", "Preventing unconscious processes from influencing behavior"],
        0, "Selective attention prioritizes some information for processing while other information may be missed."),
      wr("psych8-03", 373, "Inattentional Blindness",
        "Explain how a person can fail to notice a visible event even when their eyes are directed toward it.",
        "Use the idea of attentional focus and limited processing capacity.",
        "Inattentional blindness can occur when attention is engaged elsewhere, so an unexpected stimulus is not consciously noticed.")
    ],

    "rMHus-0wFSo": [
      mc("psych9-01", 80, "Why Sleep Matters",
        "Which statement best reflects the scientific study of why sleep is important?",
        ["Sleep supports multiple biological and cognitive functions", "Sleep is simply a period when the brain completely stops working", "Sleep has no relationship to learning or health", "Every person requires exactly the same amount of sleep"],
        0, "Sleep is an active biological process associated with a range of restorative and cognitive functions."),
      mc("psych9-02", 188, "Sleep Stages",
        "What is one important feature of REM sleep?",
        ["It is associated with rapid eye movements and vivid dreaming in many people", "It is the only stage in which the brain shows electrical activity", "It always occurs immediately after a person closes their eyes", "It is identical to deep slow-wave sleep"],
        0, "REM sleep is a distinct stage characterized by rapid eye movements, characteristic brain activity, and vivid dreaming in many cases."),
      wr("psych9-03", 446, "Dreaming",
        "Summarize one explanation researchers have proposed for why people dream, and identify one limitation of treating that explanation as settled fact.",
        "Distinguish a scientific hypothesis from a proven universal explanation.",
        "Dream research includes competing explanations, and evidence does not establish one simple explanation for every dream.")
    ],
    "qG2SwE_6uVM": [
      mc("psych11-01", 167, "Classical Conditioning",
        "What is the central learning process involved in classical conditioning?",
        ["Learning an association between two stimuli", "Learning a behavior only through punishment", "Learning by watching another person without consequences", "Learning to solve a problem through trial and error"],
        0, "Classical conditioning involves learning an association between stimuli."),
      mc("psych11-02", 342, "Reinforcement",
        "What is the effect of reinforcement on a behavior?",
        ["It increases the likelihood that the behavior will occur again", "It always decreases the behavior", "It changes a behavior into an involuntary reflex", "It removes the need for learning"],
        0, "Reinforcement increases the future likelihood of a behavior."),
      wr("psych11-03", 534, "Reinforcement Schedules",
        "Explain how a reinforcement schedule could influence the pattern or persistence of a learned behavior.",
        "Use a concept such as fixed-ratio, variable-ratio, fixed-interval, or variable-interval reinforcement.",
        "Different schedules arrange reinforcement in different ways and can produce different response patterns.")
    ],

    "128Ts5r9NRE": [
      mc("psych12-01", 65, "Social Cognitive Learning",
        "What does social cognitive theory emphasize about learning?",
        ["People can learn by observing others and considering consequences", "Learning occurs only through direct reinforcement", "Learning is independent of memory and attention", "All behavior is present at birth"],
        0, "Social cognitive approaches emphasize observational learning and the role of cognitive processes."),
      mc("psych12-02", 336, "Observational Learning",
        "Which process occurs when a person learns a behavior by watching someone else?",
        ["Observational learning", "Classical extinction", "Sensory adaptation", "Random assignment"],
        0, "Observational learning occurs when people acquire information or behaviors by observing models."),
      wr("psych12-03", 478, "Modeling and Behavior",
        "Describe one factor that could influence whether a person imitates a behavior they have observed.",
        "Consider attention, memory, perceived consequences, or characteristics of the model.",
        "Imitation can depend on attention, retention, ability to reproduce the behavior, and motivation.")
    ],

    "bSycdIx-C48": [
      mc("psych13-01", 264, "Working Memory",
        "What is a central function of working memory?",
        ["Keeping information active while it is being used", "Storing every experience permanently", "Detecting changes in light intensity", "Controlling hormone release"],
        0, "Working memory temporarily maintains and manipulates information during ongoing cognitive tasks."),
      mc("psych13-02", 319, "Explicit and Implicit Memory",
        "Which example best illustrates implicit memory?",
        ["Improving at a familiar motor skill without deliberately recalling when it was learned", "Recalling the date of a historical event", "Remembering a vocabulary definition", "Describing the details of yesterday's lecture"],
        0, "Implicit memory can influence performance without deliberate conscious recollection."),
      wr("psych13-03", 448, "Memory Systems",
        "Explain one difference between episodic and semantic memory.",
        "Give one example of each type of memory.",
        "Episodic memory involves personally experienced events, while semantic memory involves general knowledge and facts.")
    ],

    "HVWbrNls-Kw": [
      mc("psych14-01", 118, "Retrieval Cues",
        "What is a retrieval cue?",
        ["Information that helps a person access a stored memory", "A signal that permanently removes a memory", "A type of sensory receptor", "A schedule used to reinforce behavior"],
        0, "Retrieval cues can make stored information more accessible by providing a useful prompt."),
      mc("psych14-02", 283, "Forgetting",
        "Which explanation proposes that newly learned information can interfere with recall of older information?",
        ["Retroactive interference", "Sensory adaptation", "Perceptual constancy", "Spontaneous recovery"],
        0, "Retroactive interference occurs when newer learning disrupts access to previously learned information."),
      wr("psych14-03", 381, "Misinformation",
        "Explain how information encountered after an event could influence a person's later memory of that event.",
        "Refer to reconstructive memory or the misinformation effect.",
        "Memory is reconstructive, so post-event information can alter later reports or confidence about an experience.")
    ],

    "R-sVnmmw6WY": [
      mc("psych15-01", 209, "Algorithms and Heuristics",
        "What is one difference between an algorithm and a heuristic?",
        ["An algorithm is a step-by-step procedure; a heuristic is a mental shortcut", "A heuristic always guarantees a correct answer", "An algorithm is an emotion, while a heuristic is a memory", "They are two names for random guessing"],
        0, "Algorithms use systematic steps, while heuristics simplify decisions but do not guarantee correct outcomes."),
      mc("psych15-02", 346, "Confirmation Bias",
        "What is confirmation bias?",
        ["Favoring information that supports existing beliefs", "Changing a belief whenever new information appears", "Remembering only the last item in a list", "Learning a response through reinforcement"],
        0, "Confirmation bias is a tendency to seek or interpret information in ways that support existing beliefs."),
      wr("psych15-03", 541, "Framing Effects",
        "Explain how the wording or presentation of the same choice could influence a person's decision.",
        "Use the concept of framing and give a simple everyday example.",
        "Framing can alter judgments by changing which aspects of the same information are emphasized.")
    ]
,
"9hdSLiHaJz8": [
        {
            "id": "psych17-01",
            "time": 157,
            "type": "multiple-choice",
            "title": "Drive-Reduction Theory",
            "question": "What does drive-reduction theory propose about motivation?",
            "answers": [
                "People are motivated to reduce internal states of tension associated with unmet biological needs",
                "People act only when rewards are guaranteed",
                "Motivation is unrelated to bodily states",
                "All motivated behavior is explained by conscious planning"
            ],
            "correct": 0,
            "explanation": "Drive-reduction theory connects motivation with internal states that arise when biological needs require attention."
        },
        {
            "id": "psych17-02",
            "time": 289,
            "type": "multiple-choice",
            "title": "Maslow's Hierarchy",
            "question": "In Maslow's hierarchy, which broad category is generally placed near the foundation?",
            "answers": [
                "Physiological needs",
                "Self-actualization",
                "Aesthetic appreciation",
                "Cognitive curiosity"
            ],
            "correct": 0,
            "explanation": "Maslow's model places basic physiological needs near its foundation."
        },
        {
            "id": "psych17-03",
            "time": 573,
            "type": "written-response",
            "title": "Social Motivation",
            "question": "Explain how the need for social belonging can influence motivation and behavior.",
            "instruction": "Describe a general example of a person choosing an action partly because of social connection.",
            "explanation": "Social belonging can motivate people to seek relationships, maintain group membership, and participate in shared activities.",
            "minimumLength": 35
        }
    ],
    "8nz2dtv--ok": [
        {
            "id": "psych18-01",
            "time": 159,
            "type": "multiple-choice",
            "title": "Piaget's Theory",
            "question": "What did Piaget's theory propose about cognitive development?",
            "answers": [
                "Children's thinking changes in qualitatively different ways across developmental stages",
                "Children and adults use identical reasoning from birth",
                "Cognitive development is determined only by schooling",
                "Development ends when a child learns to speak"
            ],
            "correct": 0,
            "explanation": "Piaget proposed that children's reasoning changes through a sequence of developmental stages."
        },
        {
            "id": "psych18-02",
            "time": 183,
            "type": "multiple-choice",
            "title": "Schemas",
            "question": "What is a schema in cognitive development?",
            "answers": [
                "An organized framework for interpreting and understanding information",
                "A type of sensory receptor",
                "A schedule for reinforcing behavior",
                "A method for calculating a sample mean"
            ],
            "correct": 0,
            "explanation": "Schemas are organized knowledge structures that help people interpret new experiences."
        },
        {
            "id": "psych18-03",
            "time": 468,
            "type": "written-response",
            "title": "Scaffolding",
            "question": "Explain how scaffolding can help a learner perform a task they could not yet complete independently.",
            "instruction": "Describe the role of guidance and how support can change as the learner gains skill.",
            "explanation": "Scaffolding provides temporary, appropriately adjusted support that can be reduced as competence increases.",
            "minimumLength": 35
        }
    ],
    "PzyXGUCngoU": [
        {
            "id": "psych20-01",
            "time": 171,
            "type": "multiple-choice",
            "title": "Identity Development",
            "question": "In Erikson's psychosocial theory, which central issue is associated with adolescence?",
            "answers": [
                "Identity versus role confusion",
                "Trust versus mistrust",
                "Intimacy versus isolation",
                "Integrity versus despair"
            ],
            "correct": 0,
            "explanation": "Erikson associated adolescence with exploring identity and developing a more coherent sense of self."
        },
        {
            "id": "psych20-02",
            "time": 219,
            "type": "multiple-choice",
            "title": "Young Adulthood",
            "question": "Which psychosocial issue did Erikson associate with young adulthood?",
            "answers": [
                "Intimacy versus isolation",
                "Identity versus role confusion",
                "Initiative versus guilt",
                "Industry versus inferiority"
            ],
            "correct": 0,
            "explanation": "Erikson described young adulthood as involving the challenge of forming close relationships while maintaining a sense of self."
        },
        {
            "id": "psych20-03",
            "time": 357,
            "type": "written-response",
            "title": "Development Across Adulthood",
            "question": "Explain why developmental psychology studies change across the entire lifespan rather than ending its focus at adolescence.",
            "instruction": "Include one example of a developmental change or task in adulthood.",
            "explanation": "Development continues through adulthood, including changes in social roles, cognition, identity, and physical functioning.",
            "minimumLength": 35
        }
    ],
    "sUrV6oZ3zsk": [
        {
            "id": "psych22-01",
            "time": 195,
            "type": "multiple-choice",
            "title": "Trait Theory",
            "question": "What is the main idea behind a trait approach to personality?",
            "answers": [
                "People can be described by relatively enduring patterns of characteristics",
                "Personality changes randomly from moment to moment",
                "Personality is explained only by unconscious conflict",
                "Traits are the same as temporary emotional states"
            ],
            "correct": 0,
            "explanation": "Trait theories describe relatively enduring characteristics that help explain patterns of thought, feeling, and behavior."
        },
        {
            "id": "psych22-02",
            "time": 286,
            "type": "multiple-choice",
            "title": "The Big Five",
            "question": "Which of the following is one of the Big Five personality dimensions?",
            "answers": [
                "Conscientiousness",
                "Sensory adaptation",
                "Working memory",
                "Classical conditioning"
            ],
            "correct": 0,
            "explanation": "The Big Five model includes openness, conscientiousness, extraversion, agreeableness, and neuroticism."
        },
        {
            "id": "psych22-03",
            "time": 451,
            "type": "written-response",
            "title": "Personality Assessment",
            "question": "Why should psychologists consider reliability and validity when interpreting a personality assessment?",
            "instruction": "Explain what each term tells a researcher or practitioner about a measure.",
            "explanation": "Reliability concerns consistency, while validity concerns whether a measure supports the interpretation or use being made of its scores.",
            "minimumLength": 35
        }
    ]
,
"9xTz3QjcloI": [
        {
            "id": "psych23-01",
            "time": 153,
            "type": "multiple-choice",
            "title": "Psychometrics",
            "question": "What does psychometrics study?",
            "answers": [
                "The theory and practice of psychological measurement",
                "Only the anatomy of sensory organs",
                "How people learn through imitation",
                "How hormones travel through the bloodstream"
            ],
            "correct": 0,
            "explanation": "Psychometrics concerns the measurement of psychological attributes and the quality of those measures."
        },
        {
            "id": "psych23-02",
            "time": 191,
            "type": "multiple-choice",
            "title": "Multiple Intelligences",
            "question": "What is one reason psychologists compare different models of intelligence?",
            "answers": [
                "Different models emphasize different abilities and ways of explaining cognitive performance",
                "Every model measures exactly the same thing",
                "Intelligence cannot be studied with evidence",
                "A single score captures every human ability"
            ],
            "correct": 0,
            "explanation": "Theories differ in how they organize abilities and how they interpret evidence about cognitive performance."
        },
        {
            "id": "psych23-03",
            "time": 546,
            "type": "written-response",
            "title": "Interpreting Intelligence Tests",
            "question": "Why should an intelligence-test score be interpreted in context rather than treated as a complete description of a person?",
            "instruction": "Mention measurement limits, the abilities assessed, or environmental influences.",
            "explanation": "A test score provides limited information and should be interpreted in light of validity, context, and the specific abilities measured.",
            "minimumLength": 35
        }
    ],
    "4KbSRXP0wik": [
        {
            "id": "psych26-01",
            "time": 209,
            "type": "multiple-choice",
            "title": "Emotion Models",
            "question": "What does a dimensional approach to emotion attempt to describe?",
            "answers": [
                "Patterns of emotional experience using dimensions such as valence and arousal",
                "The exact location of every emotion in one isolated brain structure",
                "The number of memories a person can store",
                "The sequence of stages in language development"
            ],
            "correct": 0,
            "explanation": "Dimensional models describe emotional experience along broad dimensions such as pleasantness and activation."
        },
        {
            "id": "psych26-02",
            "time": 292,
            "type": "multiple-choice",
            "title": "Stress",
            "question": "Which statement best describes stress in psychological research?",
            "answers": [
                "A process involving how a person appraises and responds to demands",
                "A single emotion that is identical for everyone",
                "A process that occurs only during physical exercise",
                "A condition unrelated to the nervous system"
            ],
            "correct": 0,
            "explanation": "Stress involves interactions among demands, appraisal, and physiological and behavioral responses."
        },
        {
            "id": "psych26-03",
            "time": 396,
            "type": "written-response",
            "title": "Chronic Stress",
            "question": "Explain one way chronic stress can influence the autonomic nervous system and health.",
            "instruction": "Describe a general pathway rather than assuming every person has the same response.",
            "explanation": "Chronic stress can affect physiological regulation over time, and its effects depend on context and individual differences.",
            "minimumLength": 35
        }
    ],
    "aX7jnVXXG5o": [
        {
            "id": "psych29-01",
            "time": 115,
            "type": "multiple-choice",
            "title": "Anxiety Disorders",
            "question": "Why does clinical assessment consider distress, impairment, duration, and context when evaluating anxiety-related difficulties?",
            "answers": [
                "Because a diagnosis requires more than noticing ordinary worry or a single reaction",
                "Because all anxiety is automatically a disorder",
                "Because context is unrelated to psychological functioning",
                "Because one behavior is always sufficient for diagnosis"
            ],
            "correct": 0,
            "explanation": "Clinical assessment considers multiple aspects of a person's experience and functioning rather than relying on one isolated observation."
        },
        {
            "id": "psych29-02",
            "time": 366,
            "type": "multiple-choice",
            "title": "Phobias and Avoidance",
            "question": "In learning-based explanations, how can avoidance maintain a fear response?",
            "answers": [
                "Avoidance may prevent a person from learning that a feared situation can be manageable",
                "Avoidance always removes fear permanently",
                "Avoidance changes a person's genes",
                "Avoidance prevents any learning from occurring"
            ],
            "correct": 0,
            "explanation": "Avoidance can be negatively reinforced when it temporarily reduces distress, making the avoidance response more likely to recur."
        },
        {
            "id": "psych29-03",
            "time": 554,
            "type": "written-response",
            "title": "Multiple Explanatory Perspectives",
            "question": "Explain why psychologists use more than one perspective when studying anxiety-related disorders.",
            "instruction": "Compare learning-based and biological explanations at a broad level.",
            "explanation": "Different perspectives can illuminate different contributing processes, and no single explanation is sufficient for every person.",
            "minimumLength": 35
        }
    ],
    "ZwMlHkWKDwM": [
        {
            "id": "psych30-01",
            "time": 170,
            "type": "multiple-choice",
            "title": "Depressive Disorders",
            "question": "Why is it important to distinguish a temporary mood from a persistent pattern of symptoms that affects functioning?",
            "answers": [
                "Because assessment considers duration, pattern, context, and impairment",
                "Because every low mood is a disorder",
                "Because mood is unrelated to behavior",
                "Because a single feeling determines a diagnosis"
            ],
            "correct": 0,
            "explanation": "Clinical assessment looks at patterns over time and their effects on functioning, not one momentary emotion."
        },
        {
            "id": "psych30-02",
            "time": 348,
            "type": "multiple-choice",
            "title": "Biological and Genetic Factors",
            "question": "Which statement best reflects contemporary explanations of mood disorders?",
            "answers": [
                "Multiple biological, psychological, and environmental factors may interact",
                "One gene determines every person's experience",
                "Life experiences have no influence",
                "Mood disorders have only one universal cause"
            ],
            "correct": 0,
            "explanation": "Current models recognize interacting influences rather than one simple cause."
        },
        {
            "id": "psych30-03",
            "time": 478,
            "type": "written-response",
            "title": "Integrating Perspectives",
            "question": "Explain how biological and social-cognitive perspectives can contribute different information to the study of mood disorders.",
            "instruction": "Describe one kind of question each perspective might investigate.",
            "explanation": "Integrative explanations consider interacting biological processes, thought patterns, learning histories, and social contexts.",
            "minimumLength": 35
        }
    ],
    "uxktavpRdzU": [
        {
            "id": "psych32-01",
            "time": 91,
            "type": "multiple-choice",
            "title": "Classification and Spectrum",
            "question": "What does a spectrum approach to psychological classification recognize?",
            "answers": [
                "That experiences and presentations can vary across people and may not fit a single simple category",
                "That every person has exactly the same symptoms",
                "That classification never changes with new evidence",
                "That diagnosis can be made without assessment"
            ],
            "correct": 0,
            "explanation": "Spectrum approaches recognize variation and complexity within broad diagnostic groupings."
        },
        {
            "id": "psych32-02",
            "time": 409,
            "type": "multiple-choice",
            "title": "Diathesis-Stress Model",
            "question": "What does the diathesis-stress model propose?",
            "answers": [
                "A predisposition may interact with stressors or experiences in contributing to an outcome",
                "Stress alone explains every psychological condition",
                "A predisposition guarantees that a condition will develop",
                "Biological and environmental factors cannot interact"
            ],
            "correct": 0,
            "explanation": "The model describes how predispositions and environmental stressors may combine, without making outcomes inevitable."
        },
        {
            "id": "psych32-03",
            "time": 485,
            "type": "written-response",
            "title": "Differentiating Explanations",
            "question": "Why is it important for researchers and clinicians to distinguish different categories of psychological experience rather than assume they are interchangeable?",
            "instruction": "Refer to assessment, evidence, and the possibility of different contributing processes.",
            "explanation": "Careful distinctions support appropriate assessment and prevent broad labels from obscuring meaningful differences.",
            "minimumLength": 35
        }
    ],
    "4E1JiDFxFGk": [
        {
            "id": "psych34-01",
            "time": 123,
            "type": "multiple-choice",
            "title": "Classification Systems",
            "question": "What is one purpose of a classification system for personality disorders?",
            "answers": [
                "To organize recurring patterns in a way that supports communication and research",
                "To predict every action a person will take",
                "To describe a person's entire identity with one label",
                "To remove the need for individual assessment"
            ],
            "correct": 0,
            "explanation": "Classification can help organize evidence and communication, but it cannot capture every aspect of an individual."
        },
        {
            "id": "psych34-02",
            "time": 215,
            "type": "multiple-choice",
            "title": "Dimensional Models",
            "question": "What does a dimensional model of personality-related difficulties emphasize?",
            "answers": [
                "Traits can vary by degree rather than fitting only into separate all-or-none categories",
                "Every person belongs to one permanent category",
                "Personality traits never overlap",
                "Assessment should ignore patterns across time"
            ],
            "correct": 0,
            "explanation": "Dimensional approaches describe traits and difficulties along continua, which can better represent variation and overlap."
        },
        {
            "id": "psych34-03",
            "time": 478,
            "type": "written-response",
            "title": "Integrating Evidence",
            "question": "Why might researchers consider biological, psychological, and social information together when studying personality-related difficulties?",
            "instruction": "Explain how each level can add a different kind of evidence.",
            "explanation": "A broader account recognizes that complex patterns can involve interacting biological, psychological, and social influences.",
            "minimumLength": 35
        }
    ]
,
"YcQg1EshfIE": [
        {
            "id": "psych19-01",
            "time": 136,
            "type": "multiple-choice",
            "title": "Attachment and Familiarity",
            "question": "Which finding helped researchers understand that attachment involves more than simply receiving food?",
            "answers": [
                "The importance of comfort and familiarity in early relationships",
                "The idea that infants do not learn from experience",
                "The claim that attachment is unrelated to caregiving",
                "The idea that all attachment patterns are identical"
            ],
            "correct": 0,
            "explanation": "Attachment research considers comfort, familiarity, and the quality of early relationships, not only feeding."
        },
        {
            "id": "psych19-02",
            "time": 237,
            "type": "multiple-choice",
            "title": "Attachment Styles",
            "question": "What is one reason researchers study different attachment patterns?",
            "answers": [
                "They can help describe differences in how people respond to closeness and separation",
                "They determine every future relationship with certainty",
                "They show that early experiences cannot change",
                "They are identical to personality test scores"
            ],
            "correct": 0,
            "explanation": "Attachment patterns describe ways people may respond to relationships and are not fixed predictions of a person's future."
        },
        {
            "id": "psych19-03",
            "time": 498,
            "type": "written-response",
            "title": "Moral Development",
            "question": "Explain how Kohlberg's theory describes changes in moral reasoning across development.",
            "instruction": "Distinguish between reasoning based on consequences, social rules, and broader principles.",
            "explanation": "Kohlberg proposed that moral reasoning can become more complex, moving beyond immediate consequences toward social expectations and broader principles.",
            "minimumLength": 35
        }
    ],
    "h6HLDV0T5Q8": [
        {
            "id": "psych37-01",
            "time": 89,
            "type": "multiple-choice",
            "title": "Attribution Theory",
            "question": "What does attribution theory examine?",
            "answers": [
                "How people explain the causes of behavior",
                "How neurons transmit electrical signals",
                "How memories are stored over time",
                "How reinforcement schedules are arranged"
            ],
            "correct": 0,
            "explanation": "Attribution theory examines how people explain behavior, including whether they emphasize personal characteristics or situational factors."
        },
        {
            "id": "psych37-02",
            "time": 142,
            "type": "multiple-choice",
            "title": "Fundamental Attribution Error",
            "question": "What is the fundamental attribution error?",
            "answers": [
                "Overemphasizing personal traits and underestimating situational influences when explaining others' behavior",
                "Assuming behavior is always caused by biology",
                "Ignoring all information about a person's actions",
                "Remembering the first item in a list better than later items"
            ],
            "correct": 0,
            "explanation": "The fundamental attribution error involves giving too much weight to dispositional explanations for another person's behavior."
        },
        {
            "id": "psych37-03",
            "time": 488,
            "type": "written-response",
            "title": "Cognitive Dissonance",
            "question": "Explain how cognitive dissonance can arise when a person's behavior conflicts with their beliefs.",
            "instruction": "Describe one way a person might try to reduce the inconsistency.",
            "explanation": "Cognitive dissonance is tension from inconsistent beliefs or actions, and people may change an attitude or reinterpret a situation to reduce it.",
            "minimumLength": 35
        }
    ],
    "UGxGDdQnC1Y": [
        {
            "id": "psych38-01",
            "time": 202,
            "type": "multiple-choice",
            "title": "Conformity",
            "question": "What is conformity in social psychology?",
            "answers": [
                "Changing behavior or judgments in response to real or imagined group pressure",
                "Learning a behavior through direct reinforcement only",
                "Remembering information through rehearsal",
                "Changing a behavior because of a hormone"
            ],
            "correct": 0,
            "explanation": "Conformity involves adjusting behavior or judgments in response to group norms or pressure."
        },
        {
            "id": "psych38-02",
            "time": 248,
            "type": "multiple-choice",
            "title": "Asch's Research",
            "question": "What did Asch's conformity studies demonstrate?",
            "answers": [
                "Group pressure can influence people's judgments even when the answer is clear",
                "People always agree with a group regardless of the situation",
                "Conformity occurs only in childhood",
                "Social influence has no effect on perception"
            ],
            "correct": 0,
            "explanation": "Asch's studies showed that group pressure can influence responses to simple judgment tasks."
        },
        {
            "id": "psych38-03",
            "time": 478,
            "type": "written-response",
            "title": "Groupthink",
            "question": "Explain why groupthink can reduce the quality of a group's decisions.",
            "instruction": "Mention pressure to agree, limited consideration of alternatives, or reduced critical evaluation.",
            "explanation": "Groupthink can discourage dissent and careful evaluation, making a group more likely to overlook alternatives or risks.",
            "minimumLength": 35
        }
    ],
    "7P0iP2Zm6a4": [
        {
            "id": "psych39-01",
            "time": 71,
            "type": "multiple-choice",
            "title": "Implicit Bias",
            "question": "What is implicit bias?",
            "answers": [
                "An automatic association that can influence judgment without deliberate awareness",
                "A deliberate decision to ignore all evidence",
                "A measure of intelligence",
                "A type of long-term memory"
            ],
            "correct": 0,
            "explanation": "Implicit biases are automatic associations that can influence judgments and behavior, sometimes without conscious awareness."
        },
        {
            "id": "social-prejudice-02",
            "time": 123,
            "type": "multiple-choice",
            "title": "Prejudice, Stereotypes, and Discrimination",
            "question": "Which statement correctly distinguishes prejudice, stereotypes, and discrimination?",
            "answers": [
                "Prejudice is an attitude, a stereotype is a generalized belief, and discrimination is behavior or unequal treatment",
                "Prejudice is a memory process, a stereotype is a diagnosis, and discrimination is a personality trait",
                "All three terms describe the same kind of behavior",
                "Stereotypes are always deliberate, while prejudice is always unconscious"
            ],
            "correct": 0,
            "explanation": "The terms describe related but distinct concepts: attitudes, generalized beliefs, and actions or unequal treatment."
        },
        {
            "id": "psych39-02",
            "time": 239,
            "type": "multiple-choice",
            "title": "Dual-Process Theory",
            "question": "What does a dual-process account of judgment propose?",
            "answers": [
                "Judgments can involve both rapid automatic processing and slower deliberate processing",
                "All judgments are made consciously and slowly",
                "People use only one fixed reasoning process",
                "Automatic processing cannot influence social judgments"
            ],
            "correct": 0,
            "explanation": "Dual-process models distinguish rapid automatic processes from slower, more deliberate reasoning."
        },
        {
            "id": "psych39-03",
            "time": 449,
            "type": "written-response",
            "title": "In-Group and Out-Group Effects",
            "question": "Explain how categorizing people into in-groups and out-groups can influence social judgments.",
            "instruction": "Describe one possible effect on expectations or interpretation without assuming everyone responds the same way.",
            "explanation": "Group categorization can shape expectations and judgments, but its effects vary with context, learning, and individual differences.",
            "minimumLength": 35
        }
    ],
    "XoTx7Rt4dig": [
        {
            "id": "psych40-01",
            "time": 185,
            "type": "multiple-choice",
            "title": "Aggression and Context",
            "question": "Which statement best reflects a social-psychological approach to studying aggression?",
            "answers": [
                "Researchers examine how individual, social, and situational factors can interact",
                "Aggression has one universal cause",
                "Aggression is unrelated to context",
                "Aggression can be explained only by personality"
            ],
            "correct": 0,
            "explanation": "Social psychology considers multiple interacting influences rather than assuming one explanation fits every situation."
        },
        {
            "id": "psych40-02",
            "time": 348,
            "type": "multiple-choice",
            "title": "Bystander Effect",
            "question": "What does the bystander effect describe?",
            "answers": [
                "The tendency for an individual's likelihood of helping to decrease when other observers are present in some situations",
                "The tendency to remember information more accurately in groups",
                "The effect of reinforcement on learned behavior",
                "The process of changing an attitude after making a decision"
            ],
            "correct": 0,
            "explanation": "The bystander effect describes how the presence of other people can influence whether an individual intervenes."
        },
        {
            "id": "psych40-03",
            "time": 467,
            "type": "written-response",
            "title": "Helping Behavior",
            "question": "Explain how social responsibility or reciprocity norms can influence helping behavior.",
            "instruction": "Give a general example of how a social expectation could affect a decision to help.",
            "explanation": "Social norms can shape helping by creating expectations about responsibility, fairness, and mutual support.",
            "minimumLength": 35
        }
    ]
,
"s9shPouRWCs": [
        {
            "id": "psych16-01",
            "time": 108,
            "type": "multiple-choice",
            "title": "Language Structure",
            "question": "Which sequence correctly describes how basic language units can be organized?",
            "answers": [
                "Phonemes combine into morphemes, which are organized by grammatical rules",
                "Morphemes combine to create phonemes, which are organized by reflexes",
                "Sentences combine to create sensory receptors",
                "Grammar is formed only after a person learns to read"
            ],
            "correct": 0,
            "explanation": "Phonemes are sound units; morphemes are the smallest meaning-bearing units, and grammar organizes language structures."
        },
        {
            "id": "psych16-02",
            "time": 269,
            "type": "multiple-choice",
            "title": "Language Acquisition",
            "question": "What is one characteristic of early language development?",
            "answers": [
                "Children progress through patterns such as babbling and early words as language develops",
                "Children learn all grammar rules at once",
                "Language development requires formal reading instruction first",
                "Children cannot understand language before they can speak"
            ],
            "correct": 0,
            "explanation": "Language development includes early receptive skills and gradual growth in expressive language."
        },
        {
            "id": "psych16-03",
            "time": 443,
            "type": "written-response",
            "title": "Language and the Brain",
            "question": "Explain how damage to different language-related brain regions can affect language comprehension or production in different ways.",
            "instruction": "Use the broad distinction between producing speech and understanding language.",
            "explanation": "Different neural systems contribute to language production and comprehension, so disruptions can affect these abilities differently.",
            "minimumLength": 35
        }
    ],
    "6nEL44QkL9w": [
        {
            "id": "psych35-01",
            "time": 73,
            "type": "multiple-choice",
            "title": "Psychodynamic Therapy",
            "question": "Which broad idea is associated with psychodynamic approaches to therapy?",
            "answers": [
                "Exploring how earlier experiences and less conscious processes may influence current patterns",
                "Measuring only observable reflexes",
                "Focusing exclusively on sensory thresholds",
                "Assuming behavior cannot change"
            ],
            "correct": 0,
            "explanation": "Psychodynamic approaches consider how earlier experiences and less conscious processes may shape current patterns."
        },
        {
            "id": "psych35-02",
            "time": 226,
            "type": "multiple-choice",
            "title": "Humanistic Therapy",
            "question": "Which principle is central to humanistic therapy?",
            "answers": [
                "Supporting personal growth, self-acceptance, and the client's capacity for choice",
                "Explaining every difficulty through one biological mechanism",
                "Using reinforcement schedules as the only intervention",
                "Treating the therapist as the sole source of knowledge"
            ],
            "correct": 0,
            "explanation": "Humanistic approaches emphasize personal growth, self-acceptance, and the individual's capacity for meaningful choice."
        },
        {
            "id": "psych35-03",
            "time": 482,
            "type": "written-response",
            "title": "Cognitive Therapy",
            "question": "Explain how a cognitive approach to therapy connects thoughts with emotions and behavior.",
            "instruction": "Use a general example of how re-evaluating an interpretation may change a response.",
            "explanation": "Cognitive approaches examine how interpretations and beliefs can influence emotional and behavioral responses.",
            "minimumLength": 35
        }
    ],
    "w2efaHgJ93A": [
        {
            "id": "psych36-01",
            "time": 139,
            "type": "multiple-choice",
            "title": "Treatment Outcome Research",
            "question": "Why do researchers use controlled studies when evaluating psychological treatments?",
            "answers": [
                "To estimate whether an intervention contributes to observed outcomes while accounting for other factors",
                "To guarantee that every participant has the same experience",
                "To replace the need for follow-up research",
                "To prove a treatment works after one case example"
            ],
            "correct": 0,
            "explanation": "Controlled research designs help distinguish treatment effects from other influences and strengthen causal conclusions."
        },
        {
            "id": "psych36-02",
            "time": 190,
            "type": "multiple-choice",
            "title": "Efficacy and Effectiveness",
            "question": "What is the broad difference between efficacy and effectiveness?",
            "answers": [
                "Efficacy concerns outcomes under controlled conditions; effectiveness concerns outcomes in real-world settings",
                "Efficacy measures popularity; effectiveness measures cost",
                "Efficacy applies only to surveys; effectiveness applies only to experiments",
                "The terms mean exactly the same thing"
            ],
            "correct": 0,
            "explanation": "Efficacy and effectiveness address outcomes under different conditions of evaluation."
        },
        {
            "id": "psych36-03",
            "time": 565,
            "type": "written-response",
            "title": "Evidence-Informed Care",
            "question": "Why might researchers study how different forms of support work together rather than evaluating each in isolation?",
            "instruction": "Consider individual differences, treatment outcomes, and the context in which support is provided.",
            "explanation": "People and contexts differ, so research may examine combined approaches and identify which supports are useful under particular conditions.",
            "minimumLength": 35
        }
    ]
,
"GtV-VYdNt_g": [
        {
            "id": "stats8-01",
            "time": 37,
            "type": "multiple-choice",
            "title": "Reading a Scatterplot",
            "question": "What is the main purpose of a scatterplot?",
            "answers": [
                "To display the relationship between two variables",
                "To show the order of events in an experiment",
                "To display the parts of a single category",
                "To calculate the average of one variable"
            ],
            "correct": 0,
            "explanation": "A scatterplot places paired values on two axes so a researcher can inspect the relationship between two variables."
        },
        {
            "id": "stats8-02",
            "time": 222,
            "type": "multiple-choice",
            "title": "Direction of Correlation",
            "question": "What does a negative correlation indicate?",
            "answers": [
                "As one variable increases, the other tends to decrease",
                "Both variables always increase together",
                "The variables have no variation",
                "One variable has been proven to cause the other"
            ],
            "correct": 0,
            "explanation": "A negative correlation indicates that higher values of one variable tend to occur with lower values of the other."
        },
        {
            "id": "stats8-03",
            "time": 479,
            "type": "written-response",
            "title": "Correlation and Causation",
            "question": "A study finds that two variables are correlated. Explain why this result alone does not establish that one variable causes the other.",
            "instruction": "Mention reverse direction, a third variable, or coincidence.",
            "explanation": "An association may reflect reverse causation, a confounding variable, or chance, so correlation alone does not establish a causal relationship.",
            "minimumLength": 35
        }
    ],
    "Rf-fIpB4D50": [
        {
            "id": "stats10-01",
            "time": 127,
            "type": "multiple-choice",
            "title": "Survey Question Design",
            "question": "Why can a multiple-choice survey question with too few response options create a measurement problem?",
            "answers": [
                "Respondents may be unable to select an answer that accurately represents their experience",
                "It guarantees that the survey has a representative sample",
                "It automatically eliminates response bias",
                "It makes the question measure every possible variable"
            ],
            "correct": 0,
            "explanation": "Limited response options can force inaccurate answers or cause respondents to skip a question."
        },
        {
            "id": "stats10-02",
            "time": 278,
            "type": "multiple-choice",
            "title": "Nonresponse Bias",
            "question": "What is nonresponse bias?",
            "answers": [
                "A problem that occurs when people who respond differ systematically from those who do not",
                "A problem caused only by having too many questions",
                "A method for ensuring each subgroup has equal representation",
                "A technique for estimating the average of a sample"
            ],
            "correct": 0,
            "explanation": "Nonresponse bias can occur when the people who complete a survey are systematically different from those who do not respond."
        },
        {
            "id": "stats10-03",
            "time": 421,
            "type": "written-response",
            "title": "Stratified Random Sampling",
            "question": "Explain how stratified random sampling can help a researcher obtain representation from important subgroups in a population.",
            "instruction": "Describe dividing the population into groups and randomly selecting participants within each group.",
            "explanation": "Stratified random sampling separates a population into relevant strata and randomly samples within them to help ensure each group is represented.",
            "minimumLength": 35
        }
    ]
,
"OyddY7DlV58": [
        {
            "id": "stats13-01",
            "time": 120,
            "type": "multiple-choice",
            "title": "Empirical and Theoretical Probability",
            "question": "What is the difference between empirical and theoretical probability?",
            "answers": [
                "Empirical probability is estimated from observed data, while theoretical probability is derived from a model of possible outcomes",
                "Empirical probability is always exact, while theoretical probability is always uncertain",
                "Empirical probability applies only to experiments, while theoretical probability applies only to surveys",
                "The two terms mean the same thing"
            ],
            "correct": 0,
            "explanation": "Empirical probability uses observed outcomes, while theoretical probability follows from a model of the possible outcomes."
        },
        {
            "id": "stats13-02",
            "time": 240,
            "type": "multiple-choice",
            "title": "The Addition Rule",
            "question": "When two events are mutually exclusive, how can the probability that either event occurs be calculated?",
            "answers": [
                "Add the probabilities of the two events",
                "Multiply the probabilities and subtract their overlap",
                "Divide the larger probability by the smaller one",
                "Subtract both probabilities from one"
            ],
            "correct": 0,
            "explanation": "For mutually exclusive events, the probability of either event is the sum of their separate probabilities because the events cannot occur together."
        },
        {
            "id": "stats13-03",
            "time": 480,
            "type": "written-response",
            "title": "Conditional Probability",
            "question": "Explain what conditional probability represents and why the probability of A given B is not necessarily the same as the probability of B given A.",
            "instruction": "Use a general example involving two events and describe how the condition changes the group being considered.",
            "explanation": "Conditional probability recalculates a probability within a restricted group; changing which event is the condition can change the relevant denominator and result.",
            "minimumLength": 35
        }
    ]
,
"9PW1fwKjo-Y": [
        {
            "id": "psych10-01",
            "time": 120,
            "type": "multiple-choice",
            "title": "Hypnosis and Awareness",
            "question": "Which statement best reflects a scientific approach to hypnosis?",
            "answers": [
                "It is a topic studied through research on attention, expectation, and suggestibility",
                "It gives a hypnotist complete control over another person's mind",
                "It always causes a person to forget what happened",
                "It is the same as ordinary sleep"
            ],
            "correct": 0,
            "explanation": "Research on hypnosis examines changes in attention, expectation, and responsiveness rather than assuming total loss of control."
        },
        {
            "id": "psych10-02",
            "time": 185,
            "type": "multiple-choice",
            "title": "Hypnosis and Suggestibility",
            "question": "Why should claims about hypnosis be evaluated using controlled research?",
            "answers": [
                "Because popular portrayals can exaggerate what hypnosis can reliably do",
                "Because hypnosis is impossible to investigate scientifically",
                "Because every person responds identically",
                "Because anecdotes are always more reliable than experiments"
            ],
            "correct": 0,
            "explanation": "Controlled research helps distinguish reliable effects from expectations, performance, and popular myths."
        },
        {
            "id": "psych10-03",
            "time": 245,
            "type": "written-response",
            "title": "Altered States of Consciousness",
            "question": "Explain why hypnosis should be considered one topic within the broader scientific study of consciousness rather than treated as a mysterious loss of control.",
            "instruction": "Discuss attention, expectation, or suggestibility.",
            "explanation": "Hypnosis is investigated as a change in attention and responsiveness, and its effects vary across people and situations.",
            "minimumLength": 35
        }
    ],
    "75g4d5sF3xI": [
        {
            "id": "psych24-01",
            "time": 69,
            "type": "multiple-choice",
            "title": "Standardized Testing",
            "question": "What is one purpose of standardizing a psychological test?",
            "answers": [
                "To make administration and scoring more consistent across people",
                "To guarantee that the test measures every human ability",
                "To remove the need to evaluate validity",
                "To ensure every person receives the same score"
            ],
            "correct": 0,
            "explanation": "Standardized procedures make results more comparable by controlling how a test is administered and scored."
        },
        {
            "id": "psych24-02",
            "time": 226,
            "type": "multiple-choice",
            "title": "Reliability and Validity",
            "question": "Which statement correctly distinguishes reliability from validity?",
            "answers": [
                "Reliability concerns consistency; validity concerns whether the interpretation is supported",
                "Reliability means a test is fair, while validity means it is popular",
                "Reliability and validity are interchangeable terms",
                "Validity only concerns whether a test produces the same score twice"
            ],
            "correct": 0,
            "explanation": "A measure can be consistent without measuring the intended construct, so reliability and validity are different properties."
        },
        {
            "id": "psych24-03",
            "time": 485,
            "type": "written-response",
            "title": "Testing Bias",
            "question": "Describe one way cultural or environmental context could influence the interpretation of a standardized test result.",
            "instruction": "Explain why a test score should not be treated as a complete description of a person.",
            "explanation": "Scores need to be interpreted in the context of the test's design, the experiences of the person taking it, and the evidence supporting the measure.",
            "minimumLength": 35
        }
    ],
    "4mxJbgdiyIY": [
        {
            "id": "bio16-01",
            "time": 75,
            "type": "multiple-choice",
            "title": "Macroevolution",
            "question": "What does macroevolution describe?",
            "answers": [
                "Large-scale evolutionary patterns and changes across populations and lineages over long periods",
                "Only changes that occur during one individual's lifetime",
                "The process by which cells divide",
                "The inheritance of a single learned behavior"
            ],
            "correct": 0,
            "explanation": "Macroevolution describes large-scale evolutionary patterns, including diversification and changes across lineages."
        },
        {
            "id": "bio16-02",
            "time": 163,
            "type": "multiple-choice",
            "title": "Molecular Evidence",
            "question": "Why can comparisons of DNA and RNA-related evidence help scientists investigate evolutionary history?",
            "answers": [
                "Molecular similarities and differences can provide evidence about relationships among organisms",
                "Molecules remain identical across every species",
                "Molecular data eliminate the need for other evidence",
                "DNA comparisons reveal an organism's exact future traits"
            ],
            "correct": 0,
            "explanation": "Molecular evidence can help scientists infer relatedness and reconstruct aspects of evolutionary history."
        },
        {
            "id": "bio16-03",
            "time": 600,
            "type": "written-response",
            "title": "Drivers of Evolutionary Change",
            "question": "Explain how variation and environmental conditions can contribute to changes in populations across generations.",
            "instruction": "Use the general idea of differential survival or reproduction.",
            "explanation": "Heritable variation and differences in reproductive success can change the frequency of traits in populations over generations.",
            "minimumLength": 35
        }
    ],
    "YM6Ekb5De2o": [
        {
            "id": "bio17-01",
            "time": 93,
            "type": "multiple-choice",
            "title": "Taxonomy and Systematics",
            "question": "What is the main purpose of biological systematics?",
            "answers": [
                "To study and organize the diversity of life and the relationships among organisms",
                "To classify organisms only by where they live",
                "To describe the behavior of one individual animal",
                "To identify organisms using only their size"
            ],
            "correct": 0,
            "explanation": "Systematics investigates biological diversity and evolutionary relationships, informing how organisms are classified."
        },
        {
            "id": "bio17-02",
            "time": 272,
            "type": "multiple-choice",
            "title": "Phylogeny and Genetics",
            "question": "How can genetic evidence contribute to a phylogenetic hypothesis?",
            "answers": [
                "Shared molecular patterns can help infer common ancestry",
                "Genetic evidence always identifies the exact date a species appeared",
                "Genes are unrelated to evolutionary relationships",
                "Genetic evidence makes anatomical comparisons unnecessary"
            ],
            "correct": 0,
            "explanation": "Genetic similarities and differences provide evidence that can be used alongside other data to infer evolutionary relationships."
        },
        {
            "id": "bio17-03",
            "time": 416,
            "type": "written-response",
            "title": "Reading Phylogenetic Trees",
            "question": "Explain what a branch point on a phylogenetic tree represents.",
            "instruction": "Describe how branch points communicate hypotheses about common ancestry.",
            "explanation": "A branch point represents a hypothesized common ancestor from which lineages diverged.",
            "minimumLength": 35
        }
    ],
    "TmNHk7kIxr8": [
        {
            "id": "bio19-01",
            "time": 78,
            "type": "multiple-choice",
            "title": "Human Evolution",
            "question": "What is the central question in the scientific study of human evolution?",
            "answers": [
                "How the human lineage changed and diversified over evolutionary time",
                "How modern individuals acquire language during childhood",
                "How a single person changes across one school year",
                "How organisms learn through reinforcement"
            ],
            "correct": 0,
            "explanation": "Human-evolution research investigates changes and relationships across the human lineage over long periods."
        },
        {
            "id": "bio19-02",
            "time": 151,
            "type": "multiple-choice",
            "title": "Hominins",
            "question": "What does the term hominin refer to in evolutionary biology?",
            "answers": [
                "Members of the evolutionary group more closely related to modern humans than to chimpanzees",
                "Every primate that has ever lived",
                "Only modern human populations",
                "All mammals that walk on two legs"
            ],
            "correct": 0,
            "explanation": "Hominins are members of the human evolutionary lineage after its divergence from the lineage leading to chimpanzees."
        },
        {
            "id": "bio19-03",
            "time": 422,
            "type": "written-response",
            "title": "Evidence for Human Evolution",
            "question": "Explain why scientists use multiple kinds of evidence when reconstructing human evolutionary history.",
            "instruction": "You may refer to fossils, comparative anatomy, or molecular evidence.",
            "explanation": "Different sources of evidence have different strengths and limitations, and combining them can support a more robust reconstruction.",
            "minimumLength": 35
        }
    ]
,
"xOLcZMw0hd4": [
        {
            "id": "bio2-01",
            "time": 145,
            "type": "multiple-choice",
            "title": "The Scientific Method",
            "question": "Which sequence best reflects how a scientific investigation develops?",
            "answers": [
                "A question leads to a testable idea, evidence collection, and evaluation of the results",
                "A conclusion is chosen first and evidence is collected only to support it",
                "A theory is accepted without testing",
                "A hypothesis is the same thing as a final result"
            ],
            "correct": 0,
            "explanation": "Scientific investigations connect questions, hypotheses, methods, evidence, and revision of explanations."
        },
        {
            "id": "bio2-02",
            "time": 318,
            "type": "multiple-choice",
            "title": "Science as a Team Effort",
            "question": "Why is scientific progress often described as a collaborative process?",
            "answers": [
                "Researchers evaluate, replicate, and build on one another's findings",
                "Collaboration removes the need for evidence",
                "Only one researcher can contribute to a reliable theory",
                "Peer review guarantees that an idea is always correct"
            ],
            "correct": 0,
            "explanation": "Scientific knowledge develops through a community that shares methods, critiques evidence, and tests findings."
        },
        {
            "id": "bio2-03",
            "time": 590,
            "type": "written-response",
            "title": "Peer Review",
            "question": "Explain how peer review can improve scientific work and identify one limitation of the process.",
            "instruction": "Discuss evaluation by other researchers and why it cannot guarantee that every claim is correct.",
            "explanation": "Peer review can identify weaknesses and improve clarity, but it does not replace replication or later evaluation of evidence.",
            "minimumLength": 35
        }
    ],
    "CBezq1fFUEA": [
      {
        "id": "bio9-01",
        "time": 43,
        "type": "multiple-choice",
        "title": "Heredity",
        "question": "What does heredity describe?",
        "answers": [
          "The passing of genetic traits from parents to offspring",
          "The process by which organisms learn through observation",
          "The change in behavior caused by reinforcement",
          "The movement of a population from one habitat to another"
        ],
        "correct": 0,
        "explanation": "Heredity describes the transmission of genetic information and traits between generations."
      },
      {
        "id": "bio9-02",
        "time": 281,
        "type": "multiple-choice",
        "title": "Dominant and Recessive Alleles",
        "question": "In a simple dominant-recessive pattern, what does it mean for one allele to be dominant?",
        "answers": [
          "It can mask the expression of a recessive allele in a heterozygote",
          "It is always more common in every population",
          "It permanently changes the other allele",
          "It must be inherited from both parents"
        ],
        "correct": 0,
        "explanation": "Dominance describes how alleles influence a trait's expression. A dominant allele can determine the phenotype in a heterozygote, but dominance does not mean an allele is necessarily more common."
      },
      {
        "id": "bio9-03",
        "time": 413,
        "type": "written-response",
        "title": "Punnett Squares",
        "question": "Explain how a Punnett square can be used to represent the possible allele combinations in offspring.",
        "instruction": "Describe how parental alleles are arranged and what the resulting combinations represent.",
        "explanation": "A Punnett square organizes possible gamete combinations from two parents. It illustrates possible offspring genotypes and their expected proportions under the stated inheritance model.",
        "minimumLength": 35
      },
      {
        "id": "bio9-04",
        "time": 486,
        "type": "multiple-choice",
        "title": "Sex-Linked Inheritance",
        "question": "What makes a trait sex-linked?",
        "answers": [
          "The gene associated with the trait is located on a sex chromosome",
          "The trait is learned only through social interaction",
          "The trait is controlled by a gene found only in mitochondria",
          "The trait must be present in every member of one sex"
        ],
        "correct": 0,
        "explanation": "Sex-linked inheritance involves genes located on sex chromosomes. The pattern of inheritance can differ depending on which sex chromosome carries the allele."
      }
    ],
"fBOrzQP423A": [
        {
            "id": "bio12-01",
            "time": 97,
            "type": "multiple-choice",
            "title": "Genes and Alleles",
            "question": "What is an allele?",
            "answers": [
                "One of the different versions of a gene",
                "A complete chromosome pair",
                "A type of cell membrane",
                "A behavior learned from the environment"
            ],
            "correct": 0,
            "explanation": "Alleles are alternative versions of a gene that can contribute to variation in inherited characteristics."
        },
        {
            "id": "bio12-02",
            "time": 213,
            "type": "multiple-choice",
            "title": "Natural Selection and Populations",
            "question": "How can natural selection change a population over generations?",
            "answers": [
                "Alleles associated with differences in reproductive success can become more or less common",
                "Every individual changes its genes because it needs to adapt",
                "All genetic variation disappears in one generation",
                "The environment changes an individual's inherited DNA on demand"
            ],
            "correct": 0,
            "explanation": "Natural selection changes allele frequencies across generations when heritable variation is associated with differences in reproductive success."
        },
        {
            "id": "bio12-03",
            "time": 602,
            "type": "written-response",
            "title": "Hardy-Weinberg Model",
            "question": "Explain what the Hardy-Weinberg model helps biologists examine in a population.",
            "instruction": "Describe how expected allele or genotype frequencies can be compared with observed patterns.",
            "explanation": "The Hardy-Weinberg model provides a baseline for examining whether allele and genotype frequencies remain stable under specified assumptions.",
            "minimumLength": 35
        }
    ],
    "i-VeKZeyHZs": [
        {
            "id": "bio13-01",
            "time": 110,
            "type": "multiple-choice",
            "title": "Natural Selection",
            "question": "Which statement best describes natural selection?",
            "answers": [
                "Heritable traits that improve reproductive success can become more common over generations",
                "Individuals change inherited traits because they consciously choose to adapt",
                "Every trait in a population is equally likely to become more common",
                "Natural selection always produces the most complex organism"
            ],
            "correct": 0,
            "explanation": "Natural selection acts on heritable variation and can change trait frequencies when some variants contribute to greater reproductive success."
        },
        {
            "id": "bio13-02",
            "time": 221,
            "type": "multiple-choice",
            "title": "Requirements for Natural Selection",
            "question": "Which combination is necessary for natural selection to produce evolutionary change?",
            "answers": [
                "Heritable variation and differences in reproductive success",
                "Identical traits and identical reproductive outcomes",
                "Only environmental change, without inherited variation",
                "A deliberate goal shared by all individuals"
            ],
            "correct": 0,
            "explanation": "Natural selection requires variation that can be inherited and differences in reproductive success linked to that variation."
        },
        {
            "id": "bio13-03",
            "time": 340,
            "type": "written-response",
            "title": "Environmental Effects",
            "question": "Explain how a change in environmental conditions can alter which heritable traits are more common in a population over generations.",
            "instruction": "Use a general example involving an environmental pressure and variation within a species.",
            "explanation": "Environmental conditions can change which inherited variants confer a reproductive advantage, shifting trait and allele frequencies over generations.",
            "minimumLength": 35
        }
    ],
    "WAUX8dXu6aw": [
        {
            "id": "bio15-01",
            "time": 136,
            "type": "multiple-choice",
            "title": "Species Concepts",
            "question": "Why can defining a species sometimes be difficult?",
            "answers": [
                "Different species concepts rely on different kinds of evidence and do not fit every organism equally well",
                "Every species can be identified using one universal visible feature",
                "Species never change over evolutionary time",
                "All organisms reproduce in exactly the same way"
            ],
            "correct": 0,
            "explanation": "Species definitions may rely on reproductive, morphological, genetic, or evolutionary evidence, and no single criterion works in every case."
        },
        {
            "id": "bio15-02",
            "time": 340,
            "type": "multiple-choice",
            "title": "Reproductive Isolation",
            "question": "What is the role of reproductive isolation in speciation?",
            "answers": [
                "It reduces gene flow between populations and can allow them to diverge",
                "It makes two populations genetically identical",
                "It prevents all variation from occurring",
                "It guarantees that a new species appears immediately"
            ],
            "correct": 0,
            "explanation": "Reduced gene flow can allow populations to accumulate differences over generations."
        },
        {
            "id": "bio15-03",
            "time": 518,
            "type": "written-response",
            "title": "Allopatric and Sympatric Speciation",
            "question": "Compare allopatric and sympatric speciation.",
            "instruction": "Explain how geographic separation differs from divergence without geographic separation.",
            "explanation": "Allopatric speciation involves geographic separation, while sympatric speciation occurs without geographic separation, through mechanisms that reduce gene flow.",
            "minimumLength": 35
        }
    ]
,
"QY9NTVh-Awo": [
        {
            "id": "ap12-01",
            "time": 56,
            "type": "multiple-choice",
            "title": "Sensory Receptors",
            "question": "What is the role of a sensory receptor in the peripheral nervous system?",
            "answers": [
                "To detect a stimulus and begin converting it into a neural signal",
                "To interpret every sensory experience in the cerebral cortex",
                "To produce hormones for distant organs",
                "To store memories of previous sensations"
            ],
            "correct": 0,
            "explanation": "Sensory receptors detect forms of energy or chemical signals and begin sensory transduction."
        },
        {
            "id": "ap12-02",
            "time": 342,
            "type": "multiple-choice",
            "title": "Afferent and Efferent Pathways",
            "question": "Which statement correctly distinguishes afferent and efferent pathways?",
            "answers": [
                "Afferent pathways carry information toward the central nervous system; efferent pathways carry commands away from it",
                "Afferent pathways carry commands away from the brain; efferent pathways carry information toward it",
                "Both terms refer only to hormone transport",
                "The terms describe two kinds of memory"
            ],
            "correct": 0,
            "explanation": "Afferent pathways carry sensory information toward the central nervous system, while efferent pathways carry signals toward effectors."
        },
        {
            "id": "ap12-03",
            "time": 398,
            "type": "written-response",
            "title": "Reflex Arcs",
            "question": "Explain why a reflex arc can produce a rapid response without requiring a person to consciously plan the movement first.",
            "instruction": "Describe the role of sensory input, neural integration, and motor output.",
            "explanation": "A reflex arc uses a neural pathway that links sensory input to motor output, enabling a rapid response before conscious processing is complete.",
            "minimumLength": 35
        }
    ],
    "eWHH9je2zG4": [
        {
            "id": "ap23-01",
            "time": 108,
            "type": "multiple-choice",
            "title": "Endocrine Signaling",
            "question": "How do hormones typically travel from an endocrine gland to a target tissue?",
            "answers": [
                "They are released into the bloodstream and carried to cells with appropriate receptors",
                "They move only across the synaptic cleft between adjacent neurons",
                "They travel through the spinal cord as action potentials",
                "They diffuse through bone tissue without entering circulation"
            ],
            "correct": 0,
            "explanation": "Endocrine glands release hormones into circulation, where they can reach target cells that express matching receptors."
        },
        {
            "id": "ap23-02",
            "time": 213,
            "type": "multiple-choice",
            "title": "Target Cells",
            "question": "Why does a hormone affect some cells but not others?",
            "answers": [
                "Only cells with suitable receptors can respond to that hormone",
                "Every cell responds identically to every hormone",
                "Hormones act only on the cells that release them",
                "A hormone's effect depends only on the size of the target cell"
            ],
            "correct": 0,
            "explanation": "A target cell must have the appropriate receptor and signaling machinery to respond to a hormone."
        },
        {
            "id": "ap23-03",
            "time": 390,
            "type": "written-response",
            "title": "Hypothalamic-Pituitary-Adrenal Axis",
            "question": "Describe the general role of the hypothalamic-pituitary-adrenal axis in coordinating an endocrine response to stress.",
            "instruction": "Identify the sequence of major structures and explain that hormonal signaling can regulate activity across the pathway.",
            "explanation": "The HPA axis coordinates signaling among the hypothalamus, pituitary gland, and adrenal cortex, helping regulate the body's response to stress.",
            "minimumLength": 35
        }
    ],
    "SCV_m91mN-Q": [
        {
            "id": "ap24-01",
            "time": 155,
            "type": "multiple-choice",
            "title": "Hormone Cascades",
            "question": "What is a hormone cascade?",
            "answers": [
                "A sequence in which one hormonal signal stimulates further hormone release along a pathway",
                "A single hormone acting without receptors",
                "The electrical signal that travels along a motor neuron",
                "The process by which cells divide"
            ],
            "correct": 0,
            "explanation": "Hormone cascades involve sequential signaling among glands and target tissues."
        },
        {
            "id": "ap24-02",
            "time": 205,
            "type": "multiple-choice",
            "title": "Negative Feedback",
            "question": "What is the main role of negative feedback in endocrine regulation?",
            "answers": [
                "To reduce a signal when the regulated condition or hormone level has moved toward its target range",
                "To increase hormone release without limit",
                "To prevent endocrine glands from communicating",
                "To convert hormones into neurotransmitters"
            ],
            "correct": 0,
            "explanation": "Negative feedback helps regulate hormone levels by reducing further signaling as the system approaches its regulated range."
        },
        {
            "id": "ap24-03",
            "time": 397,
            "type": "written-response",
            "title": "Endocrine Regulation",
            "question": "Explain how feedback helps maintain relatively stable levels of hormones in the body.",
            "instruction": "Describe how a change in hormone level can influence later signaling in the same pathway.",
            "explanation": "Feedback allows endocrine pathways to adjust further hormone release in response to current conditions and target levels.",
            "minimumLength": 35
        }
    ],
    "uBGl2BujkPQ": [
        {
            "id": "ap1-01",
            "time": 154,
            "type": "multiple-choice",
            "title": "Anatomy and Physiology",
            "question": "Which statement best distinguishes anatomy from physiology?",
            "answers": [
                "Anatomy studies structure, while physiology studies function",
                "Anatomy studies only behavior, while physiology studies only genes",
                "Anatomy and physiology are unrelated fields",
                "Anatomy studies cells, while physiology studies only ecosystems"
            ],
            "correct": 0,
            "explanation": "Anatomy focuses on biological structures, while physiology examines how those structures function."
        },
        {
            "id": "ap1-02",
            "time": 228,
            "type": "multiple-choice",
            "title": "Structure and Function",
            "question": "What does the principle of structure-function complementarity mean?",
            "answers": [
                "A biological structure's form is related to the function it performs",
                "All structures have the same function",
                "Function is unrelated to physical organization",
                "Structures cannot change across development"
            ],
            "correct": 0,
            "explanation": "Biological form and function are closely related, so structural features often support particular roles."
        },
        {
            "id": "ap1-03",
            "time": 260,
            "type": "written-response",
            "title": "Levels of Organization",
            "question": "Describe how biological organization can be considered across several levels, from cells to organ systems.",
            "instruction": "Give one example of how a smaller level contributes to the function of a larger level.",
            "explanation": "Cells form tissues, tissues form organs, and organs work together in systems, with each level contributing to the organization and function of the whole organism.",
            "minimumLength": 35
        }
    ]
,
"rDGqkMHPDqE": [
        {
            "id": "ap19-01",
            "time": 153,
            "type": "multiple-choice",
            "title": "Axial and Appendicular Skeleton",
            "question": "Which structures belong to the axial skeleton?",
            "answers": [
                "The skull, vertebral column, and thoracic cage",
                "The arms, legs, and pelvic girdle only",
                "The muscles and tendons of the limbs",
                "The shoulder and hip joints only"
            ],
            "correct": 0,
            "explanation": "The axial skeleton includes the skull, vertebral column, and thoracic cage."
        },
        {
            "id": "ap19-02",
            "time": 227,
            "type": "multiple-choice",
            "title": "Bone Structure",
            "question": "What is one important function of compact bone?",
            "answers": [
                "It provides dense structural support and resistance to mechanical stress",
                "It produces all hormones in the body",
                "It transmits sensory information to the brain",
                "It contracts to move joints"
            ],
            "correct": 0,
            "explanation": "Compact bone is a dense tissue that contributes to the strength and support of the skeleton."
        },
        {
            "id": "ap19-03",
            "time": 354,
            "type": "written-response",
            "title": "Bone Remodeling",
            "question": "Explain how osteoblasts and osteoclasts contribute differently to bone remodeling.",
            "instruction": "Describe the contrasting roles of bone formation and bone resorption.",
            "explanation": "Osteoblasts contribute to bone formation, while osteoclasts break down bone tissue during remodeling.",
            "minimumLength": 35
        }
    ],
    "DLxYDoN634c": [
        {
            "id": "ap20-01",
            "time": 122,
            "type": "multiple-choice",
            "title": "Functional Joint Classification",
            "question": "Which functional category describes a joint that permits little or no movement?",
            "answers": [
                "Synarthrosis",
                "Diarthrosis",
                "Amphiarthrosis",
                "Synovial articulation"
            ],
            "correct": 0,
            "explanation": "Synarthroses are functionally classified as joints with little or no movement."
        },
        {
            "id": "ap20-02",
            "time": 272,
            "type": "multiple-choice",
            "title": "Structural Joint Classification",
            "question": "Which structural joint category contains a fluid-filled joint cavity?",
            "answers": [
                "Synovial",
                "Fibrous",
                "Cartilaginous",
                "Suture"
            ],
            "correct": 0,
            "explanation": "Synovial joints contain a joint cavity with synovial fluid that helps reduce friction."
        },
        {
            "id": "ap20-03",
            "time": 380,
            "type": "written-response",
            "title": "Types of Joint Movement",
            "question": "Explain how the structure of a hinge joint supports movements such as flexion and extension.",
            "instruction": "Describe how the joint surfaces constrain movement.",
            "explanation": "The structure of a hinge joint primarily permits movement in one plane, allowing flexion and extension.",
            "minimumLength": 35
        }
    ],
    "Ktv-CaOt6UQ": [
        {
            "id": "ap21-01",
            "time": 78,
            "type": "multiple-choice",
            "title": "Types of Muscle Tissue",
            "question": "Which three major types of muscle tissue are found in the human body?",
            "answers": [
                "Smooth, cardiac, and skeletal",
                "Compact, spongy, and connective",
                "Axial, appendicular, and autonomic",
                "Actin, myosin, and collagen"
            ],
            "correct": 0,
            "explanation": "The three major muscle tissue types are smooth, cardiac, and skeletal."
        },
        {
            "id": "ap21-02",
            "time": 160,
            "type": "multiple-choice",
            "title": "Skeletal Muscle Organization",
            "question": "Which sequence best describes the organization of skeletal muscle from smaller structures to larger structures?",
            "answers": [
                "Myofilaments form sarcomeres, which are organized into myofibrils and muscle fibers",
                "Muscle fibers form bones, which form tendons",
                "Sarcomeres form neurons, which form motor pathways",
                "Myofilaments form organs directly without intermediate structures"
            ],
            "correct": 0,
            "explanation": "Skeletal muscle is organized hierarchically, with myofilaments within sarcomeres and larger contractile structures."
        },
        {
            "id": "ap21-03",
            "time": 278,
            "type": "written-response",
            "title": "Sliding Filament Model",
            "question": "Explain how the interaction between actin and myosin contributes to muscle contraction.",
            "instruction": "Include the roles of calcium and ATP in regulating the interaction.",
            "explanation": "Calcium helps expose binding sites on actin, while ATP supports the myosin cross-bridge cycle that allows filaments to slide and sarcomeres to shorten.",
            "minimumLength": 35
        }
    ],
    "I80Xx7pA9hQ": [
        {
            "id": "ap22-01",
            "time": 73,
            "type": "multiple-choice",
            "title": "Muscle Groups",
            "question": "What is the role of an antagonist muscle in a coordinated movement?",
            "answers": [
                "It produces an action that opposes or reverses the action of the agonist",
                "It prevents all movement at a joint",
                "It stores calcium for muscle contraction",
                "It transmits sensory information from the skin"
            ],
            "correct": 0,
            "explanation": "Antagonist muscles oppose the action of agonist muscles and help coordinate controlled movement."
        },
        {
            "id": "ap22-02",
            "time": 229,
            "type": "multiple-choice",
            "title": "Motor Units",
            "question": "What is a motor unit?",
            "answers": [
                "A motor neuron and all the muscle fibers it innervates",
                "A single muscle fiber and its sarcomeres",
                "A group of bones forming one joint",
                "A sensory receptor and its afferent neuron"
            ],
            "correct": 0,
            "explanation": "A motor unit consists of one motor neuron and the muscle fibers it activates."
        },
        {
            "id": "ap22-03",
            "time": 530,
            "type": "written-response",
            "title": "Isotonic and Isometric Contractions",
            "question": "Describe the difference between isotonic and isometric muscle contractions.",
            "instruction": "Explain whether the muscle changes length and whether movement occurs.",
            "explanation": "In isotonic contractions the muscle changes length while producing movement, whereas isometric contractions generate tension without an overall change in muscle length.",
            "minimumLength": 35
        }
    ]
,
"i5tR3csCWYo": [
        {
            "id": "ap2-01",
            "time": 83,
            "type": "multiple-choice",
            "title": "Four Major Tissue Types",
            "question": "Which set lists the four major tissue types found in the human body?",
            "answers": [
                "Nervous, muscle, epithelial, and connective",
                "Skeletal, cardiac, smooth, and nervous",
                "Bone, cartilage, blood, and skin",
                "Axial, appendicular, central, and peripheral"
            ],
            "correct": 0,
            "explanation": "The four major tissue types are epithelial, connective, muscle, and nervous tissue."
        },
        {
            "id": "ap2-02",
            "time": 127,
            "type": "multiple-choice",
            "title": "Histology",
            "question": "What does histology study?",
            "answers": [
                "The microscopic structure of tissues",
                "The movement of bones at joints",
                "The chemical structure of hormones only",
                "The behavior of whole populations"
            ],
            "correct": 0,
            "explanation": "Histology examines tissues at the microscopic level, including their organization and function."
        },
        {
            "id": "ap2-03",
            "time": 317,
            "type": "written-response",
            "title": "Tissue Structure and Function",
            "question": "Explain how the structure of nervous tissue supports its role in communication within the body.",
            "instruction": "Refer to neurons and the role of supporting cells.",
            "explanation": "Nervous tissue contains neurons that transmit information and supporting cells that help maintain the conditions needed for neural function.",
            "minimumLength": 35
        }
    ],
    "Orumw-PyNjw": [
        {
            "id": "ap6-01",
            "time": 90,
            "type": "multiple-choice",
            "title": "Skin Layers",
            "question": "Which sequence lists the major layers of the skin from superficial to deeper?",
            "answers": [
                "Epidermis, dermis, hypodermis",
                "Dermis, epidermis, hypodermis",
                "Hypodermis, epidermis, dermis",
                "Epidermis, hypodermis, dermis"
            ],
            "correct": 0,
            "explanation": "The epidermis is the outer layer, the dermis lies beneath it, and the hypodermis is deeper."
        },
        {
            "id": "ap6-02",
            "time": 135,
            "type": "multiple-choice",
            "title": "Epidermal Cells",
            "question": "Which epidermal cell type produces keratin, a protein important for the skin barrier?",
            "answers": [
                "Keratinocytes",
                "Melanocytes",
                "Merkel cells",
                "Langerhans cells"
            ],
            "correct": 0,
            "explanation": "Keratinocytes are the main cells of the epidermis and produce keratin."
        },
        {
            "id": "ap6-03",
            "time": 419,
            "type": "written-response",
            "title": "Epidermal Organization",
            "question": "Explain how the organization of epidermal layers contributes to the protective function of the skin.",
            "instruction": "Describe how cells change as they move toward the skin surface.",
            "explanation": "As keratinocytes move toward the surface, they mature and contribute to a protective outer barrier that helps limit water loss and environmental damage.",
            "minimumLength": 35
        }
    ]
,
"lUe_RI_m-Vg": [
        {
            "id": "ap3-01",
            "time": 98,
            "type": "multiple-choice",
            "title": "Epithelial Tissue",
            "question": "Which statement best describes a major function of epithelial tissue?",
            "answers": [
                "It covers surfaces, lines cavities, and forms many glands",
                "It carries electrical signals between distant brain regions",
                "It contracts to move bones",
                "It stores genetic information for the whole organism"
            ],
            "correct": 0,
            "explanation": "Epithelial tissue covers and lines body surfaces and cavities and contributes to glandular structures."
        },
        {
            "id": "ap3-02",
            "time": 214,
            "type": "multiple-choice",
            "title": "Cell Shape and Function",
            "question": "Why can the shape of epithelial cells be important to their function?",
            "answers": [
                "Cell shape contributes to how a tissue performs roles such as protection, absorption, or secretion",
                "Cell shape determines the number of chromosomes in each cell",
                "All epithelial cells have the same shape and function",
                "Cell shape prevents cells from forming layers"
            ],
            "correct": 0,
            "explanation": "The form of epithelial cells and their arrangement are related to their functional roles."
        },
        {
            "id": "ap3-03",
            "time": 426,
            "type": "written-response",
            "title": "Simple and Stratified Epithelium",
            "question": "Explain one difference between simple and stratified epithelial tissue and describe how that difference relates to function.",
            "instruction": "Refer to the number of cell layers and a role such as exchange or protection.",
            "explanation": "Simple epithelium has one cell layer and can support exchange or absorption, while stratified epithelium has multiple layers and often provides protection.",
            "minimumLength": 35
        }
    ],
    "EN-x-zXXVwQ": [
        {
            "id": "ap7-01",
            "time": 83,
            "type": "multiple-choice",
            "title": "Protective and Sensory Functions",
            "question": "Which statement describes an important role of the integumentary system?",
            "answers": [
                "It provides a protective barrier and contains structures involved in sensation",
                "It produces all the body's red blood cells",
                "It controls conscious thought and memory",
                "It replaces the function of the kidneys"
            ],
            "correct": 0,
            "explanation": "The integumentary system provides protection and contains sensory structures that help detect information from the environment."
        },
        {
            "id": "ap7-02",
            "time": 136,
            "type": "multiple-choice",
            "title": "Skin and Homeostasis",
            "question": "How does the integumentary system contribute to homeostasis?",
            "answers": [
                "It helps regulate body temperature and participates in several protective and maintenance functions",
                "It prevents all heat exchange with the environment",
                "It maintains blood glucose without endocrine signaling",
                "It controls every movement of skeletal muscle"
            ],
            "correct": 0,
            "explanation": "The skin contributes to temperature regulation, protection, and other processes that help maintain internal stability."
        },
        {
            "id": "ap7-03",
            "time": 417,
            "type": "written-response",
            "title": "Skin Glands",
            "question": "Compare the general functions of sweat glands and sebaceous glands.",
            "instruction": "Describe what each gland releases and one role of that secretion.",
            "explanation": "Sweat glands release sweat, which contributes to cooling and other functions, while sebaceous glands release sebum that helps lubricate skin and hair.",
            "minimumLength": 35
        }
    ]
,
"D-SzmURNBH0": [
        {
            "id": "ap4-01",
            "time": 134,
            "type": "multiple-choice",
            "title": "Connective Tissue",
            "question": "Which statement best describes a common role of connective tissue?",
            "answers": [
                "It supports, connects, protects, or helps organize other tissues and organs",
                "It carries electrical signals only",
                "It contracts to create movement",
                "It forms the outer layer of every body surface"
            ],
            "correct": 0,
            "explanation": "Connective tissues support, connect, protect, and help organize structures throughout the body."
        },
        {
            "id": "ap4-02",
            "time": 247,
            "type": "multiple-choice",
            "title": "Extracellular Matrix",
            "question": "What is the extracellular matrix in connective tissue?",
            "answers": [
                "Material outside cells that includes ground substance and protein fibers",
                "The fluid inside the nucleus",
                "A layer of muscle surrounding a nerve",
                "The membrane that separates the epidermis from the dermis"
            ],
            "correct": 0,
            "explanation": "The extracellular matrix surrounds cells and includes ground substance and protein fibers."
        },
        {
            "id": "ap4-03",
            "time": 394,
            "type": "written-response",
            "title": "Connective Tissue Cells",
            "question": "Explain how the extracellular matrix contributes to the properties of a connective tissue.",
            "instruction": "Refer to how the matrix and its fibers can provide support or flexibility.",
            "explanation": "The extracellular matrix influences connective tissue properties through its ground substance and the amount and arrangement of fibers.",
            "minimumLength": 35
        }
    ],
    "Jvtb0a2RXaY": [
        {
            "id": "ap5-01",
            "time": 130,
            "type": "multiple-choice",
            "title": "Loose and Dense Connective Tissue",
            "question": "What is a general difference between loose and dense connective tissue?",
            "answers": [
                "They differ in the amount and arrangement of fibers within the extracellular matrix",
                "Loose tissue contains no cells while dense tissue contains only blood cells",
                "Dense tissue is always found in the epidermis",
                "Loose tissue is a type of nervous tissue"
            ],
            "correct": 0,
            "explanation": "Loose and dense connective tissues differ in fiber density and organization, which affects their mechanical properties."
        },
        {
            "id": "ap5-02",
            "time": 244,
            "type": "multiple-choice",
            "title": "Cartilage Types",
            "question": "Which statement best describes cartilage?",
            "answers": [
                "A supportive connective tissue with a firm but flexible extracellular matrix",
                "A type of epithelial tissue that lines the lungs",
                "A group of neurons that transmit pain signals",
                "A contractile tissue found only in the heart"
            ],
            "correct": 0,
            "explanation": "Cartilage is a connective tissue whose extracellular matrix provides support with some flexibility."
        },
        {
            "id": "ap5-03",
            "time": 434,
            "type": "written-response",
            "title": "Blood as Connective Tissue",
            "question": "Explain why blood is classified as a connective tissue even though it is fluid.",
            "instruction": "Describe the role of its cells and the surrounding extracellular matrix.",
            "explanation": "Blood is classified as connective tissue because its cells are suspended in an extracellular matrix called plasma, which supports transport throughout the body.",
            "minimumLength": 35
        }
    ]
,
"X9ZZ6tcxArI": [
        {
            "id": "ap25-01",
            "time": 101,
            "type": "multiple-choice",
            "title": "Heart Structure",
            "question": "Which chambers of the heart receive blood returning to the heart?",
            "answers": [
                "The atria",
                "The ventricles",
                "The aorta and vena cava",
                "The pulmonary arteries"
            ],
            "correct": 0,
            "explanation": "The right and left atria receive blood returning to the heart before it moves into the ventricles."
        },
        {
            "id": "ap25-02",
            "time": 205,
            "type": "multiple-choice",
            "title": "Heart Valves",
            "question": "What is an important function of the heart valves?",
            "answers": [
                "They help keep blood moving in the correct direction through the heart",
                "They produce the electrical impulse for every heartbeat",
                "They oxygenate the blood in the lungs",
                "They regulate the amount of glucose in the blood"
            ],
            "correct": 0,
            "explanation": "Heart valves open and close in response to pressure differences, helping prevent backward flow."
        },
        {
            "id": "ap25-03",
            "time": 478,
            "type": "written-response",
            "title": "Pulmonary and Systemic Circulation",
            "question": "Compare pulmonary circulation with systemic circulation.",
            "instruction": "Identify where blood travels in each loop and the broad purpose of each route.",
            "explanation": "Pulmonary circulation carries blood between the heart and lungs for gas exchange, while systemic circulation carries blood between the heart and the rest of the body.",
            "minimumLength": 35
        }
    ],
    "FLBMwcvOaEo": [
        {
            "id": "ap26-01",
            "time": 84,
            "type": "multiple-choice",
            "title": "Cardiac Muscle",
            "question": "Which feature distinguishes cardiac muscle tissue?",
            "answers": [
                "It is specialized muscle tissue in the heart that contracts rhythmically",
                "It is found only in the walls of the intestines",
                "It is controlled exclusively by conscious voluntary commands",
                "It does not contain specialized cell connections"
            ],
            "correct": 0,
            "explanation": "Cardiac muscle is specialized for coordinated, rhythmic contractions that support circulation."
        },
        {
            "id": "ap26-02",
            "time": 169,
            "type": "multiple-choice",
            "title": "Pacemaker Cells",
            "question": "What is a key role of pacemaker cells in the heart?",
            "answers": [
                "They generate rhythmic electrical activity that helps initiate each heartbeat",
                "They pump blood directly through the valves",
                "They carry oxygen from the lungs to the tissues",
                "They prevent the heart from responding to neural signals"
            ],
            "correct": 0,
            "explanation": "Pacemaker cells can generate spontaneous electrical activity that helps set the rhythm of the heart."
        },
        {
            "id": "ap26-03",
            "time": 236,
            "type": "written-response",
            "title": "Cardiac Conduction",
            "question": "Explain why coordinated electrical conduction is important for effective pumping by the heart.",
            "instruction": "Describe how the timing of atrial and ventricular contractions contributes to blood flow.",
            "explanation": "Coordinated conduction helps the atria contract before the ventricles, supporting efficient movement of blood through the chambers.",
            "minimumLength": 35
        }
    ],
    "v43ej5lCeBo": [
        {
            "id": "ap27-01",
            "time": 130,
            "type": "multiple-choice",
            "title": "Blood Vessel Structure",
            "question": "Which three layers are commonly described in the walls of many blood vessels?",
            "answers": [
                "Tunica intima, tunica media, and tunica externa",
                "Epidermis, dermis, and hypodermis",
                "Endocardium, myocardium, and pericardium",
                "Axon, myelin, and dendrite"
            ],
            "correct": 0,
            "explanation": "Many blood vessels have an inner tunica intima, a middle tunica media, and an outer tunica externa."
        },
        {
            "id": "ap27-02",
            "time": 224,
            "type": "multiple-choice",
            "title": "Types of Blood Vessels",
            "question": "Which type of blood vessel is specialized for exchange between blood and surrounding tissues?",
            "answers": [
                "Capillaries",
                "Large arteries",
                "Large veins",
                "The aorta"
            ],
            "correct": 0,
            "explanation": "Capillaries have thin walls that allow gases, nutrients, and waste products to move between blood and tissues."
        },
        {
            "id": "ap27-03",
            "time": 421,
            "type": "written-response",
            "title": "Circulatory Pathways",
            "question": "Describe the general route blood follows from the heart through arteries, capillaries, and veins before returning to the heart.",
            "instruction": "Explain the broad direction of flow through these vessel types.",
            "explanation": "Arteries carry blood away from the heart, capillaries support exchange with tissues, and veins return blood toward the heart.",
            "minimumLength": 35
        }
    ],
    "ZVklPwGALpI": [
        {
            "id": "ap28-01",
            "time": 96,
            "type": "multiple-choice",
            "title": "Cardiac Output",
            "question": "What does cardiac output describe?",
            "answers": [
                "The volume of blood the heart pumps in a given amount of time",
                "The amount of oxygen stored in a red blood cell",
                "The number of valves in the heart",
                "The volume of air remaining in the lungs"
            ],
            "correct": 0,
            "explanation": "Cardiac output is the volume of blood pumped by the heart per unit of time."
        },
        {
            "id": "ap28-02",
            "time": 234,
            "type": "multiple-choice",
            "title": "Short-Term Blood Pressure Regulation",
            "question": "Which type of system helps the body make rapid adjustments to blood pressure?",
            "answers": [
                "Neural reflexes that alter heart activity and blood vessel diameter",
                "The slow replacement of all red blood cells",
                "The digestion of carbohydrates",
                "The growth of new bone tissue"
            ],
            "correct": 0,
            "explanation": "Rapid regulation can involve neural reflexes that influence heart rate, cardiac output, and vessel diameter."
        },
        {
            "id": "ap28-03",
            "time": 344,
            "type": "written-response",
            "title": "Long-Term Blood Pressure Regulation",
            "question": "Explain how the kidneys contribute to longer-term regulation of blood pressure.",
            "instruction": "Refer to their role in regulating fluid volume and the balance of water and salts.",
            "explanation": "The kidneys influence blood volume by regulating water and electrolyte balance, which can affect blood pressure over time.",
            "minimumLength": 35
        }
    ],
    "yIoTRGfcMqM": [
        {
            "id": "ap33-01",
            "time": 138,
            "type": "multiple-choice",
            "title": "Digestive System Organization",
            "question": "What is the primary function of the digestive system?",
            "answers": [
                "To break food into absorbable molecules and make nutrients available to the body",
                "To transmit electrical signals between brain regions",
                "To filter blood and produce urine",
                "To coordinate voluntary movement"
            ],
            "correct": 0,
            "explanation": "The digestive system processes food mechanically and chemically so nutrients can be absorbed."
        },
        {
            "id": "ap33-02",
            "time": 258,
            "type": "multiple-choice",
            "title": "Alimentary Canal",
            "question": "Which statement best describes the alimentary canal?",
            "answers": [
                "A continuous passage through which food travels as it is processed",
                "A group of glands that release hormones into the blood",
                "A network of vessels that carries blood to the heart",
                "A collection of nerves that controls skeletal muscles"
            ],
            "correct": 0,
            "explanation": "The alimentary canal is the continuous pathway through which food moves during digestion."
        },
        {
            "id": "ap33-03",
            "time": 510,
            "type": "written-response",
            "title": "Absorption",
            "question": "Explain why digestion must be followed by absorption for nutrients to be used by the body.",
            "instruction": "Describe how smaller molecules move from the digestive tract into circulation or other transport pathways.",
            "explanation": "Digestion breaks food into smaller molecules, while absorption transfers those molecules across the digestive lining so they can be transported and used by cells.",
            "minimumLength": 35
        }
    ],
    "pqgcEIaXGME": [
        {
            "id": "ap34-01",
            "time": 165,
            "type": "multiple-choice",
            "title": "Digestion in the Mouth",
            "question": "Which two processes begin digestion in the mouth?",
            "answers": [
                "Mechanical breakdown by chewing and chemical digestion by saliva",
                "Absorption by the large intestine and filtration by the kidneys",
                "Hormone release by the pancreas and bile storage",
                "Gas exchange and blood circulation"
            ],
            "correct": 0,
            "explanation": "Chewing breaks food into smaller pieces, while saliva begins chemical digestion."
        },
        {
            "id": "ap34-02",
            "time": 277,
            "type": "multiple-choice",
            "title": "Stomach Function",
            "question": "What is one major function of the stomach during digestion?",
            "answers": [
                "It mechanically mixes food and combines it with gastric secretions",
                "It absorbs nearly all nutrients into the blood",
                "It produces bile for fat emulsification",
                "It stores urine before elimination"
            ],
            "correct": 0,
            "explanation": "The stomach mixes food and gastric secretions, helping prepare material for further digestion."
        },
        {
            "id": "ap34-03",
            "time": 437,
            "type": "written-response",
            "title": "Digestive Regulation",
            "question": "Explain how the cephalic, gastric, and intestinal phases help coordinate digestive activity.",
            "instruction": "Describe how signals associated with anticipation, food in the stomach, and material entering the intestine can influence digestive secretions.",
            "explanation": "The phases coordinate digestive responses to anticipated food, stomach contents, and the arrival of material in the intestine.",
            "minimumLength": 35
        }
    ]
,
"9-XoM2144tk": [
        {
            "id": "ap30-01",
            "time": 94,
            "type": "multiple-choice",
            "title": "Red Blood Cells",
            "question": "What is a major function of erythrocytes?",
            "answers": [
                "To transport oxygen through the blood",
                "To produce antibodies",
                "To initiate skeletal muscle contraction",
                "To form the lining of blood vessels"
            ],
            "correct": 0,
            "explanation": "Erythrocytes are red blood cells specialized for transporting oxygen, largely through hemoglobin."
        },
        {
            "id": "ap30-02",
            "time": 150,
            "type": "multiple-choice",
            "title": "Hemoglobin",
            "question": "What is the primary role of hemoglobin in red blood cells?",
            "answers": [
                "To bind and carry oxygen",
                "To digest nutrients in the bloodstream",
                "To produce electrical signals",
                "To form connective tissue fibers"
            ],
            "correct": 0,
            "explanation": "Hemoglobin is the oxygen-binding protein found in red blood cells."
        },
        {
            "id": "ap30-03",
            "time": 251,
            "type": "written-response",
            "title": "Hematopoiesis",
            "question": "Explain what hematopoiesis is and why the body needs to regulate the production of red blood cells.",
            "instruction": "Describe where blood cells are formed and connect production to the body's need for oxygen transport.",
            "explanation": "Hematopoiesis is the formation of blood cells, and regulation helps maintain an adequate number of red blood cells for oxygen transport.",
            "minimumLength": 35
        }
    ],
    "Cqt4LjHnMEA": [
        {
            "id": "ap32-01",
            "time": 129,
            "type": "multiple-choice",
            "title": "Gas Exchange",
            "question": "Where does oxygen move into the blood during normal pulmonary gas exchange?",
            "answers": [
                "Across the thin walls of the alveoli and surrounding capillaries",
                "Across the skin into systemic arteries",
                "Inside the stomach during digestion",
                "Through the valves between the heart chambers"
            ],
            "correct": 0,
            "explanation": "Gas exchange occurs across the respiratory membrane between alveolar air and pulmonary capillary blood."
        },
        {
            "id": "ap32-02",
            "time": 161,
            "type": "multiple-choice",
            "title": "Partial Pressure Gradients",
            "question": "Why does oxygen move from the alveoli into pulmonary capillary blood?",
            "answers": [
                "The difference in partial pressure creates a diffusion gradient",
                "The heart actively pumps oxygen molecules across the alveolar wall",
                "Hemoglobin creates oxygen inside the blood",
                "The lungs use muscle contraction to push oxygen into each red blood cell"
            ],
            "correct": 0,
            "explanation": "Gases diffuse down their partial-pressure gradients across the respiratory membrane."
        },
        {
            "id": "ap32-03",
            "time": 280,
            "type": "written-response",
            "title": "Hemoglobin and Gas Transport",
            "question": "Explain how hemoglobin helps transport oxygen and why conditions in body tissues can influence how readily it releases oxygen.",
            "instruction": "Refer generally to oxygen binding and the changing conditions between the lungs and tissues.",
            "explanation": "Hemoglobin binds oxygen where oxygen availability is high and can release more of it in tissues where conditions favor unloading.",
            "minimumLength": 35
        }
    ]
,
"ka0HFtUAxZg": [
        {
            "id": "mit901-08-01",
            "time": 25,
            "type": "multiple-choice",
            "title": "Endogenous Neural Activity",
            "question": "In the lecture, what does endogenous activity refer to in neural systems?",
            "answers": [
                "Activity generated within a cell or neural system rather than requiring a new external trigger each time",
                "A signal that can only occur when a muscle is voluntarily moved",
                "A chemical message released exclusively by endocrine glands",
                "A sensory response that occurs only after conscious recognition"
            ],
            "correct": 0,
            "explanation": "Endogenous activity is generated within neural cells or circuits and can contribute to rhythmic or patterned activity."
        },
        {
            "id": "mit901-08-02",
            "time": 772,
            "type": "multiple-choice",
            "title": "Central Nervous System",
            "question": "Which structures form the central nervous system?",
            "answers": [
                "The brain and spinal cord",
                "The cranial and spinal nerves only",
                "The sensory receptors and muscles",
                "The endocrine glands and blood vessels"
            ],
            "correct": 0,
            "explanation": "The central nervous system consists of the brain and spinal cord; peripheral nerves connect it with the rest of the body."
        },
        {
            "id": "mit901-08-03",
            "time": 1550,
            "type": "written-response",
            "title": "Goal Hierarchies",
            "question": "Explain what a goal hierarchy is and why an animal or person may prioritize one goal over another.",
            "instruction": "Use the lecture\u0027s distinction between immediate behavioral demands and broader planning or cognitive control.",
            "explanation": "A goal hierarchy organizes competing priorities so that more urgent or important needs can take precedence while still allowing flexible planning.",
            "minimumLength": 35
        }
    ]
,
"XS1SEINTLy0": [
        {
            "id": "mit901-01-01",
            "time": 607,
            "type": "multiple-choice",
            "title": "Reflexes and Neural Circuits",
            "question": "What is a reflex arc?",
            "answers": [
                "A neural pathway that links sensory input to a response",
                "A hormone pathway that regulates metabolism",
                "A memory system for storing events",
                "A muscle group that controls voluntary movement"
            ],
            "correct": 0,
            "explanation": "A reflex arc connects sensory input with neural processing and motor output, allowing a relatively rapid response."
        },
        {
            "id": "mit901-01-02",
            "time": 1207,
            "type": "multiple-choice",
            "title": "Spinal Nerve Roots",
            "question": "What is the general functional distinction between dorsal and ventral spinal nerve roots?",
            "answers": [
                "Dorsal roots carry sensory information toward the spinal cord; ventral roots carry motor output away",
                "Dorsal roots carry motor output; ventral roots carry sensory information",
                "Both roots carry only sensory information",
                "Both roots carry only motor output"
            ],
            "correct": 0,
            "explanation": "Dorsal roots carry afferent sensory information into the spinal cord, while ventral roots carry efferent motor output away."
        },
        {
            "id": "mit901-01-03",
            "time": 1850,
            "type": "written-response",
            "title": "Neurons in a Reflex Pathway",
            "question": "Explain how a sensory neuron and a motor neuron contribute different roles to a simple spinal reflex.",
            "instruction": "Describe the direction of information flow and the general role of the spinal cord in connecting input with output.",
            "explanation": "A sensory neuron carries information from a receptor toward the central nervous system, while a motor neuron's axon carries output toward an effector such as a muscle.",
            "minimumLength": 35
        }
    ]
,
"ZyDUHHfPBZI": [
        {
            "id": "mit901-02-01",
            "time": 354,
            "type": "multiple-choice",
            "title": "Stimulus-Response Models",
            "question": "What does a stimulus-response model attempt to explain?",
            "answers": [
                "How a stimulus can lead to a response through processes in the nervous system",
                "How the skull's shape determines personality",
                "How memories are stored permanently in one brain region",
                "How hormones are produced by sensory receptors"
            ],
            "correct": 0,
            "explanation": "Stimulus-response models describe relationships between events in the environment and behavioral responses, mediated by the nervous system."
        },
        {
            "id": "mit901-02-02",
            "time": 843,
            "type": "multiple-choice",
            "title": "Phrenology and Evidence",
            "question": "Why is phrenology considered an invalid scientific approach to explaining personality?",
            "answers": [
                "It relied on unsupported assumptions and anecdotal observations rather than reliable tests",
                "It used controlled experiments with modern imaging",
                "It demonstrated that all brain regions perform identical functions",
                "It showed that brain structure has no relationship to behavior"
            ],
            "correct": 0,
            "explanation": "Phrenology promoted claims about character from skull shape without adequate scientific evidence or reliable methods."
        },
        {
            "id": "mit901-02-03",
            "time": 1557,
            "type": "written-response",
            "title": "Somatotopic Maps",
            "question": "Explain what a motor homunculus represents and why some body regions receive a larger cortical representation than others.",
            "instruction": "Connect cortical representation with the amount and precision of motor control required.",
            "explanation": "A motor homunculus is a map of body regions across motor cortex, with larger representations for regions requiring more detailed or precise control.",
            "minimumLength": 35
        }
    ]
,
"jttAlg60TXw": [
        {
            "id": "mit901-04-01",
            "time": 94,
            "type": "multiple-choice",
            "title": "Reflex Models of Speech",
            "question": "How does the lecture use the Wernicke model to illustrate a stimulus-response account of speech?",
            "answers": [
                "It traces information from hearing or seeing a word through language-related regions toward speech output",
                "It explains speech as a reflex that does not involve the brain",
                "It proposes that language is stored entirely in the spinal cord",
                "It treats speech as a process unrelated to sensory input"
            ],
            "correct": 0,
            "explanation": "The model traces sensory information through association and language regions toward motor systems involved in speech production."
        },
        {
            "id": "mit901-04-02",
            "time": 388,
            "type": "multiple-choice",
            "title": "Golgi Staining",
            "question": "Why was the Golgi method useful for studying neurons?",
            "answers": [
                "It stained a small subset of neurons, making their structures and processes easier to see",
                "It stained every neuron uniformly so the whole tissue appeared identical",
                "It measured the speed of action potentials directly",
                "It identified every synapse in a living brain without preparation"
            ],
            "correct": 0,
            "explanation": "The Golgi method labels a relatively small subset of cells, allowing researchers to observe their shapes and processes."
        },
        {
            "id": "mit901-04-03",
            "time": 748,
            "type": "written-response",
            "title": "Gating and Attention",
            "question": "Explain how a gating mechanism could influence attention or motivation in a neural pathway.",
            "instruction": "Describe how a mechanism can increase or reduce the likelihood that information passes through a circuit.",
            "explanation": "A gating mechanism can alter the responsiveness or threshold of a pathway, enhancing some information while reducing other signals.",
            "minimumLength": 35
        }
    ]
,
"iTgy87R9yRE": [
        {
            "id": "mit901-03-01",
            "time": 1704,
            "type": "multiple-choice",
            "title": "Behavioral Analysis and Brain Function",
            "question": "Why must researchers understand the behavior being studied before drawing conclusions about its neural basis?",
            "answers": [
                "Because an incomplete description of behavior can lead to misleading claims about which brain systems support it",
                "Because anatomy is unrelated to behavior",
                "Because behavioral observations can replace all neurological evidence",
                "Because every behavior is controlled by one isolated brain region"
            ],
            "correct": 0,
            "explanation": "Neural explanations depend on accurate behavioral analysis; poorly defined behavior can make localization claims misleading."
        },
        {
            "id": "mit901-03-02",
            "time": 2118,
            "type": "written-response",
            "title": "Correlation and Causation",
            "question": "A study finds that activity in a brain region is correlated with a behavior. Explain why this result alone does not show that the activity causes the behavior.",
            "instruction": "Mention at least one alternative explanation, such as reverse direction, a third factor, or a broader network process.",
            "explanation": "Correlation establishes an association, but it does not establish direction or rule out third variables and broader interacting systems.",
            "minimumLength": 35
        }
    ]
,
"kn83BA7cRNM": [
        {
            "id": "stats3-01",
            "time": 56,
            "type": "multiple-choice",
            "title": "Mean",
            "question": "How is the arithmetic mean calculated?",
            "answers": [
                "Add all values and divide by the number of values",
                "Select the most frequent value",
                "Choose the middle value after ordering the data",
                "Subtract the smallest value from the largest value"
            ],
            "correct": 0,
            "explanation": "The mean is the sum of the observations divided by the number of observations."
        },
        {
            "id": "stats3-02",
            "time": 92,
            "type": "multiple-choice",
            "title": "Median",
            "question": "What is the median of an ordered dataset?",
            "answers": [
                "The middle value, or the average of the two middle values when there is an even number of observations",
                "The value that appears most often",
                "The sum of all values divided by their count",
                "The difference between the two extreme values"
            ],
            "correct": 0,
            "explanation": "The median is the central value of an ordered dataset and is less sensitive to extreme values than the mean."
        },
        {
            "id": "stats3-03",
            "time": 139,
            "type": "written-response",
            "title": "Choosing a Measure of Center",
            "question": "Explain why the median may describe the center of a strongly skewed dataset better than the mean.",
            "instruction": "Discuss how extreme values affect the two measures.",
            "explanation": "The mean is pulled toward extreme values, while the median depends on the middle position and is therefore more resistant to unusually large or small observations.",
            "minimumLength": 35
        }
    ],
    "hEWY6kkBdpo": [
        {
            "id": "stats5-01",
            "time": 37,
            "type": "multiple-choice",
            "title": "Types of Data",
            "question": "Which statement best distinguishes quantitative data from categorical data?",
            "answers": [
                "Quantitative data are numeric measurements with meaningful order and spacing; categorical data describe groups or labels",
                "Quantitative data always have labels, while categorical data always have units",
                "Categorical data can always be averaged, while quantitative data cannot",
                "The two types differ only in how many observations are collected"
            ],
            "correct": 0,
            "explanation": "Quantitative data support meaningful numerical comparisons, while categorical data identify groups or types."
        },
        {
            "id": "stats5-02",
            "time": 192,
            "type": "multiple-choice",
            "title": "Bar Charts and Pie Charts",
            "question": "Which visualization is designed to compare frequencies across categories using bar heights?",
            "answers": [
                "A bar chart",
                "A scatterplot",
                "A line graph of continuous measurements",
                "A box plot"
            ],
            "correct": 0,
            "explanation": "Bar charts compare categorical frequencies by representing each category with a bar."
        },
        {
            "id": "stats5-03",
            "time": 497,
            "type": "written-response",
            "title": "Histograms",
            "question": "Explain why the bars in a histogram touch, while the bars in a typical categorical bar chart are separated.",
            "instruction": "Refer to continuous numerical intervals compared with distinct categories.",
            "explanation": "Histogram bars represent adjacent intervals of a quantitative variable, while separated bars in a categorical chart represent distinct categories.",
            "minimumLength": 35
        }
    ],
    "HMkllhBI91Y": [
        {
            "id": "stats6-01",
            "time": 46,
            "type": "multiple-choice",
            "title": "Dot Plots",
            "question": "What does each dot in a basic dot plot represent?",
            "answers": [
                "An individual data value",
                "A category label only",
                "The mean of the entire dataset",
                "The distance between quartiles"
            ],
            "correct": 0,
            "explanation": "A dot plot uses one dot for each observation, making frequencies and individual values visible."
        },
        {
            "id": "stats6-02",
            "time": 91,
            "type": "multiple-choice",
            "title": "Stem-and-Leaf Plots",
            "question": "What is an advantage of a stem-and-leaf plot compared with a histogram?",
            "answers": [
                "It can display the shape of a distribution while preserving individual data values",
                "It always produces a perfectly symmetric distribution",
                "It removes the need to order data",
                "It identifies causation between two variables"
            ],
            "correct": 0,
            "explanation": "A stem-and-leaf plot organizes values into groups while retaining the original observations."
        },
        {
            "id": "stats6-03",
            "time": 217,
            "type": "written-response",
            "title": "Box Plots and Outliers",
            "question": "Explain how the interquartile range and the 1.5-IQR rule are used to identify potential outliers in a box plot.",
            "instruction": "Define Q1, Q3, and IQR, then describe how the rule establishes lower and upper fences.",
            "explanation": "The IQR is Q3 minus Q1; values below Q1 minus 1.5 IQR or above Q3 plus 1.5 IQR are flagged as potential outliers.",
            "minimumLength": 35
        }
    ],
    "bPFNxD3Yg6U": [
        {
            "id": "stats7-01",
            "time": 93,
            "type": "multiple-choice",
            "title": "Distributions",
            "question": "What does a distribution describe?",
            "answers": [
                "The possible values in a dataset and how frequently those values occur",
                "Only the largest and smallest values",
                "The order in which data were collected",
                "The causal relationship between two variables"
            ],
            "correct": 0,
            "explanation": "A distribution describes the values a variable can take and how often those values occur."
        },
        {
            "id": "stats7-02",
            "time": 135,
            "type": "multiple-choice",
            "title": "Continuous and Discrete Distributions",
            "question": "Which statement distinguishes a continuous variable from a discrete variable?",
            "answers": [
                "A continuous variable can take values across an interval, while a discrete variable takes distinct countable values",
                "A continuous variable can only be whole numbers",
                "A discrete variable must always be categorical",
                "There is no statistical difference between them"
            ],
            "correct": 0,
            "explanation": "Continuous variables can take values across an interval, whereas discrete variables have distinct countable possibilities."
        },
        {
            "id": "stats7-03",
            "time": 219,
            "type": "written-response",
            "title": "Sampling Distributions",
            "question": "Explain why researchers compare the shapes of samples when making inferences about a larger population.",
            "instruction": "Describe how a sample can provide information about a population without containing every member.",
            "explanation": "Samples provide partial evidence about a population; their patterns can help researchers estimate the shape and characteristics of the underlying distribution.",
            "minimumLength": 35
        }
    ]
,
"2fbrl6WoIyo": [
        {
            "id": "mit900-01-01",
            "time": 293,
            "type": "multiple-choice",
            "title": "Perception and Attention",
            "question": "What do visual illusions demonstrate about perception?",
            "answers": [
                "Perception involves interpretation by the brain, not just passive recording of sensory input",
                "The eyes always provide a complete and perfectly accurate representation",
                "Attention has no influence on what people notice",
                "Visual information is stored permanently in the retina"
            ],
            "correct": 0,
            "explanation": "Visual illusions demonstrate that perception is an active process shaped by how the brain organizes and interprets sensory information."
        },
        {
            "id": "mit900-01-02",
            "time": 1209,
            "type": "multiple-choice",
            "title": "Hearing and Memory",
            "question": "Why can a listener miss information even when the sound is physically present?",
            "answers": [
                "Attention is selective, so some information receives less processing than other information",
                "The auditory system records every sound with equal priority",
                "Memory is unrelated to attention",
                "Sound cannot be processed without visual input"
            ],
            "correct": 0,
            "explanation": "Selective attention prioritizes some information and can leave other information outside conscious awareness."
        },
        {
            "id": "mit900-01-03",
            "time": 2229,
            "type": "written-response",
            "title": "Automaticity",
            "question": "Explain how an automatic mental process can make behavior more efficient while also creating a risk of error.",
            "instruction": "Use an example of a process that can run with little deliberate attention.",
            "explanation": "Automatic processes can reduce the effort needed for familiar tasks, but they can also operate without sufficient checking when the context changes.",
            "minimumLength": 35
        }
    ],
    "syXplPKQb_o": [
        {
            "id": "mit900-02-01",
            "time": 821,
            "type": "multiple-choice",
            "title": "Scientific and Folk Psychology",
            "question": "What distinguishes scientific psychology from explanations based only on common sense?",
            "answers": [
                "Scientific psychology uses systematic evidence and testable methods to evaluate explanations",
                "Scientific psychology accepts an explanation when it sounds familiar",
                "Common-sense explanations are always more accurate than research",
                "Scientific psychology avoids testing ideas"
            ],
            "correct": 0,
            "explanation": "Scientific psychology evaluates explanations with systematic observation, evidence, and methods that can be examined by others."
        },
        {
            "id": "mit900-02-02",
            "time": 1608,
            "type": "multiple-choice",
            "title": "Experimental Research",
            "question": "Which feature allows a well-designed experiment to support a causal conclusion?",
            "answers": [
                "The researcher manipulates an independent variable and uses appropriate controls and assignment procedures",
                "The researcher only observes two naturally occurring variables",
                "The study uses the largest possible number of survey questions",
                "The result agrees with an existing belief"
            ],
            "correct": 0,
            "explanation": "Manipulation and control, including appropriate assignment procedures, help isolate the effect of the independent variable."
        },
        {
            "id": "mit900-02-03",
            "time": 2596,
            "type": "multiple-choice",
            "title": "Researcher and Participant Bias",
            "question": "Why can small procedural details influence the results of a behavioral study?",
            "answers": [
                "Participants or researchers may respond to expectations and subtle cues",
                "Small details always eliminate measurement error",
                "Procedures cannot affect human behavior",
                "Bias only occurs when a study has too few participants"
            ],
            "correct": 0,
            "explanation": "Expectations and subtle cues can influence behavior or measurement, so researchers use procedures that limit bias."
        },
        {
            "id": "mit900-02-04",
            "time": 3554,
            "type": "written-response",
            "title": "Scientific Evidence",
            "question": "Explain why a popular explanation of behavior should be tested rather than accepted because it is repeated often.",
            "instruction": "Mention testability, evidence, and the possibility of alternative explanations.",
            "explanation": "Repeated claims can feel familiar without being accurate; scientific evaluation tests predictions against evidence and considers alternative explanations.",
            "minimumLength": 35
        }
    ],
    "SjjGiqf96rI": [
        {
            "id": "mit900-03-01",
            "time": 387,
            "type": "multiple-choice",
            "title": "Brain Structure and Function",
            "question": "What is the central question in studying the relationship between brain and mind?",
            "answers": [
                "How physical brain systems support mental processes and behavior",
                "Whether the brain operates independently of the body",
                "How personality can be read from skull shape",
                "Why every mental function must occur in one isolated location"
            ],
            "correct": 0,
            "explanation": "The lecture examines how the brain's physical organization supports mental activity and behavior."
        },
        {
            "id": "mit900-03-02",
            "time": 1183,
            "type": "multiple-choice",
            "title": "Localization of Function",
            "question": "What does localization of function mean?",
            "answers": [
                "Some brain regions make specialized contributions to particular functions",
                "Every region of the brain performs exactly the same task",
                "A complex behavior is always controlled by one region alone",
                "Brain function cannot be investigated scientifically"
            ],
            "correct": 0,
            "explanation": "Localization describes specialized contributions of brain regions, although complex functions usually depend on networks."
        },
        {
            "id": "mit900-03-03",
            "time": 2187,
            "type": "written-response",
            "title": "Hemispheric Specialization",
            "question": "Explain what hemispheric specialization means and why it does not imply that the two hemispheres work independently in everyday behavior.",
            "instruction": "Use the idea of specialized contributions and communication between hemispheres.",
            "explanation": "The hemispheres can make specialized contributions, but communication between them supports integrated perception, thought, and action.",
            "minimumLength": 35
        }
    ],
    "-cK1og4ElKE": [
        {
            "id": "mit900-04-01",
            "time": 198,
            "type": "multiple-choice",
            "title": "Methods for Studying the Brain",
            "question": "Why do neuroscientists use multiple methods to study brain function?",
            "answers": [
                "Different methods reveal different aspects of structure, activity, and the relationship between brain systems and behavior",
                "One method can answer every possible question about the brain",
                "Brain research does not require behavioral evidence",
                "All methods measure the same biological signal"
            ],
            "correct": 0,
            "explanation": "Methods differ in what they measure, so combining evidence can provide a more complete account."
        },
        {
            "id": "mit900-04-02",
            "time": 764,
            "type": "multiple-choice",
            "title": "Lesion and Stimulation Studies",
            "question": "What can a lesion study help researchers investigate?",
            "answers": [
                "Whether damage to a brain area is associated with changes in a particular ability or behavior",
                "The exact thoughts of a person without asking or observing them",
                "The number of neurons in every brain region",
                "The chemical composition of every neurotransmitter"
            ],
            "correct": 0,
            "explanation": "Lesion studies can help link brain areas with functions by examining behavioral changes associated with damage."
        },
        {
            "id": "mit900-04-03",
            "time": 1705,
            "type": "multiple-choice",
            "title": "Structural Imaging",
            "question": "Which method is primarily used to examine detailed structural information about the brain?",
            "answers": [
                "Structural magnetic resonance imaging (MRI)",
                "Electroencephalography (EEG)",
                "A behavioral questionnaire",
                "A reaction-time task alone"
            ],
            "correct": 0,
            "explanation": "Structural MRI provides images of brain anatomy; other methods are designed to measure electrical or functional signals."
        },
        {
            "id": "mit900-04-04",
            "time": 3394,
            "type": "written-response",
            "title": "Functional Imaging",
            "question": "Compare one advantage and one limitation of using functional brain imaging to investigate cognition.",
            "instruction": "You may refer to measures of activity, spatial or temporal resolution, or the limits of causal inference.",
            "explanation": "Functional imaging can reveal patterns associated with a task, but activity correlations alone do not prove that a region causes the behavior.",
            "minimumLength": 35
        }
    ]
,
"MYMYXhR2Ppw": [
        {
            "id": "mit900-06-01",
            "time": 875,
            "type": "multiple-choice",
            "title": "Object Recognition",
            "question": "What does object agnosia demonstrate about visual processing?",
            "answers": [
                "A person can detect visual features but have difficulty recognizing or identifying an object",
                "Visual perception depends only on the sharpness of the image",
                "Every visual task is performed by the same single brain area",
                "Object recognition occurs without any interpretation of sensory information"
            ],
            "correct": 0,
            "explanation": "Agnosia illustrates that detecting visual information and recognizing what is seen are distinguishable processes."
        },
        {
            "id": "mit900-06-02",
            "time": 1930,
            "type": "multiple-choice",
            "title": "Prosopagnosia",
            "question": "What is prosopagnosia?",
            "answers": [
                "A difficulty recognizing familiar faces despite otherwise sufficient visual input",
                "A total loss of color vision",
                "An inability to detect sound frequencies",
                "A difficulty remembering motor sequences"
            ],
            "correct": 0,
            "explanation": "Prosopagnosia is a face-recognition impairment and provides evidence that face processing has specialized components."
        },
        {
            "id": "mit900-06-03",
            "time": 2669,
            "type": "written-response",
            "title": "Specialized Visual Processing",
            "question": "Explain how research on face recognition can help psychologists understand specialization within the visual system.",
            "instruction": "Connect the recognition of faces with the broader idea that different types of visual information may rely on partly distinct processes.",
            "explanation": "Face-recognition research suggests that some visual tasks use specialized processing, while still interacting with broader visual and cognitive networks.",
            "minimumLength": 35
        }
    ],
    "lBU64nfe8nM": [
        {
            "id": "mit900-07-01",
            "time": 171,
            "type": "multiple-choice",
            "title": "Selective Attention",
            "question": "What is selective attention?",
            "answers": [
                "Prioritizing some information for processing while other information receives less attention",
                "Processing every stimulus with equal depth",
                "Remembering all sensory information permanently",
                "Preventing expectations from influencing perception"
            ],
            "correct": 0,
            "explanation": "Selective attention prioritizes some information, which allows limited cognitive resources to be directed toward relevant stimuli."
        },
        {
            "id": "mit900-07-02",
            "time": 833,
            "type": "multiple-choice",
            "title": "Stroop Effect",
            "question": "What does the Stroop effect demonstrate?",
            "answers": [
                "Automatic processing can interfere with a task that requires deliberate attention",
                "A familiar response always becomes slower with practice",
                "Attention is unlimited when a task is visual",
                "People can consciously control every aspect of perception"
            ],
            "correct": 0,
            "explanation": "The Stroop effect demonstrates interference between highly practiced automatic processing and a task requiring controlled attention."
        },
        {
            "id": "mit900-07-03",
            "time": 1637,
            "type": "written-response",
            "title": "Attentional Blink",
            "question": "Explain what the attentional blink reveals about the limits of processing rapidly presented information.",
            "instruction": "Describe why detecting one target can temporarily make a second target harder to notice.",
            "explanation": "The attentional blink suggests that processing one target can temporarily limit access to a second target presented soon afterward.",
            "minimumLength": 35
        }
    ],
    "76O3rulk844": [
        {
            "id": "mit900-10-01",
            "time": 703,
            "type": "multiple-choice",
            "title": "Short-Term Memory",
            "question": "Which description best captures a common feature of short-term memory?",
            "answers": [
                "It maintains a limited amount of information for a relatively brief period",
                "It stores all learned information permanently",
                "It operates only during sleep",
                "It records sensory information without any capacity limits"
            ],
            "correct": 0,
            "explanation": "Short-term memory maintains a limited amount of information over a brief interval."
        },
        {
            "id": "mit900-10-02",
            "time": 1354,
            "type": "multiple-choice",
            "title": "Interference",
            "question": "What is proactive interference?",
            "answers": [
                "Earlier learning makes it harder to remember newer information",
                "Newer learning makes it harder to remember older information",
                "A sensory stimulus becomes less noticeable over time",
                "A person remembers an event more clearly after rehearsal"
            ],
            "correct": 0,
            "explanation": "Proactive interference occurs when previously learned information disrupts recall of newer information."
        },
        {
            "id": "mit900-10-03",
            "time": 2257,
            "type": "written-response",
            "title": "Flashbulb Memories",
            "question": "Explain why a vivid memory of an emotionally significant event can still contain inaccuracies.",
            "instruction": "Distinguish confidence or vividness from the objective accuracy of every remembered detail.",
            "explanation": "A memory can feel vivid and certain while still being reconstructive and influenced by later information, expectations, or repeated retelling.",
            "minimumLength": 35
        }
    ],
    "bihrpOS0qtY": [
        {
            "id": "mit900-14-01",
            "time": 343,
            "type": "multiple-choice",
            "title": "Defining Intelligence",
            "question": "Why do psychologists need to define intelligence carefully before trying to measure it?",
            "answers": [
                "A clear definition helps determine what a test is intended to measure and how scores should be interpreted",
                "A definition guarantees that every person will receive the same score",
                "Intelligence is measured without reference to any theory",
                "A definition eliminates all possible cultural or environmental influences"
            ],
            "correct": 0,
            "explanation": "Measurement depends on a clear construct; without one, it is difficult to evaluate what a score represents."
        },
        {
            "id": "mit900-14-02",
            "time": 1351,
            "type": "multiple-choice",
            "title": "Models of Intelligence",
            "question": "Why do psychologists compare different models of intelligence?",
            "answers": [
                "Models emphasize different abilities and can lead to different ways of measuring cognitive performance",
                "Every model is identical and uses the same test",
                "The existence of different models means intelligence cannot be studied",
                "Models are designed only to predict personality"
            ],
            "correct": 0,
            "explanation": "Different models organize cognitive abilities in different ways, so comparing them helps researchers evaluate their strengths and limits."
        },
        {
            "id": "mit900-14-03",
            "time": 3246,
            "type": "written-response",
            "title": "Nature and Nurture",
            "question": "Explain why differences in measured cognitive performance should not be attributed to genes or environment alone.",
            "instruction": "Discuss the possibility that inherited variation and experiences can interact.",
            "explanation": "Cognitive development reflects multiple interacting influences, including genetic variation, education, health, opportunity, and other environmental conditions.",
            "minimumLength": 35
        }
    ],
    "t73rjeOj0eY": [
        {
            "id": "mit900-15-01",
            "time": 442,
            "type": "multiple-choice",
            "title": "Theories of Emotion",
            "question": "What is one question that distinguishes major theories of emotion?",
            "answers": [
                "How physiological arousal, interpretation, and conscious feeling relate to one another",
                "Whether emotions require any brain activity",
                "Whether all emotions are identical across people",
                "Whether motivation is unrelated to the body"
            ],
            "correct": 0,
            "explanation": "Theories of emotion differ partly in how they explain the relationship among bodily responses, interpretation, and subjective feeling."
        },
        {
            "id": "mit900-15-02",
            "time": 1179,
            "type": "multiple-choice",
            "title": "Facial Feedback",
            "question": "What does the facial-feedback idea propose?",
            "answers": [
                "Feedback from facial expression can contribute to emotional experience",
                "Facial muscles are unrelated to emotion",
                "A facial expression determines every aspect of a person's mood",
                "Emotion is generated only by deliberate reasoning"
            ],
            "correct": 0,
            "explanation": "Facial-feedback accounts propose that information from facial muscles can contribute to emotional experience, without being its sole determinant."
        },
        {
            "id": "mit900-15-03",
            "time": 1984,
            "type": "written-response",
            "title": "Emotion and the Brain",
            "question": "Explain why emotional processing is better understood as a network of interacting systems than as the function of one isolated brain structure.",
            "instruction": "Refer to interacting processes involved in detecting relevance, bodily response, memory, or regulation.",
            "explanation": "Emotional experiences involve distributed and interacting systems that contribute to appraisal, bodily responses, memory, and regulation.",
            "minimumLength": 35
        }
    ],
    "yBYebcVw8Zk": [
        {
            "id": "mit900-17-01",
            "time": 193,
            "type": "multiple-choice",
            "title": "Infant Learning",
            "question": "Why do developmental researchers study how infants learn before they can communicate verbally?",
            "answers": [
                "Infant behavior can provide evidence about early perception, learning, and expectations",
                "Infants cannot display any measurable behavior",
                "Language is required for all learning to occur",
                "Infant learning is identical to adult learning in every respect"
            ],
            "correct": 0,
            "explanation": "Researchers use carefully designed behavioral measures to study abilities that infants cannot yet describe verbally."
        },
        {
            "id": "mit900-17-02",
            "time": 672,
            "type": "multiple-choice",
            "title": "Sensorimotor Development",
            "question": "What is a key feature of Piaget's sensorimotor stage?",
            "answers": [
                "Infants learn about the world through perception and action",
                "Children reason mainly with abstract hypothetical propositions",
                "Children rely primarily on formal logical proofs",
                "Language replaces all forms of exploration"
            ],
            "correct": 0,
            "explanation": "The sensorimotor stage emphasizes learning through sensory experience and physical interaction with the environment."
        },
        {
            "id": "mit900-17-03",
            "time": 1238,
            "type": "written-response",
            "title": "Theory of Mind",
            "question": "What does theory of mind refer to, and why is it important for social understanding?",
            "instruction": "Explain how understanding that another person can hold a different belief or perspective supports social interaction.",
            "explanation": "Theory of mind involves reasoning about other people's beliefs, desires, and knowledge, including the possibility that these differ from one's own.",
            "minimumLength": 35
        }
    ],
    "z9XQpjNgeBI": [
        {
            "id": "mit900-19-01",
            "time": 537,
            "type": "multiple-choice",
            "title": "Stress Response",
            "question": "Which statement best describes stress as a psychological and biological process?",
            "answers": [
                "It involves interactions among perceived demands, appraisal, and physiological responses",
                "It is a single hormone and nothing more",
                "It occurs only when a person is physically injured",
                "It is identical for every person and situation"
            ],
            "correct": 0,
            "explanation": "Stress involves multiple interacting processes, including appraisal, bodily responses, and the context of a demand."
        },
        {
            "id": "mit900-19-02",
            "time": 1724,
            "type": "multiple-choice",
            "title": "Physiological Stress",
            "question": "Why can the same external demand produce different physiological responses in different people?",
            "answers": [
                "Appraisal, prior experience, and individual differences can influence the response",
                "The body always responds identically to every demand",
                "Physiological responses are unrelated to the brain",
                "Only the length of the demand determines the response"
            ],
            "correct": 0,
            "explanation": "Stress responses are influenced by how a situation is interpreted as well as by biological and individual factors."
        },
        {
            "id": "mit900-19-03",
            "time": 2786,
            "type": "written-response",
            "title": "Psychological Modifiers",
            "question": "Explain how appraisal or perceived control can influence the way a person responds to a demanding situation.",
            "instruction": "Describe how interpreting a situation as manageable or uncontrollable might change the response.",
            "explanation": "Appraisal can affect perceived threat and available coping options, which can in turn influence emotional and physiological responses.",
            "minimumLength": 35
        }
    ],
    "SXzdOK_J-xE": [
        {
            "id": "mit900-20-01",
            "time": 541,
            "type": "multiple-choice",
            "title": "Defining Psychological Disorders",
            "question": "Why do psychologists consider distress, impairment, context, and patterns over time when evaluating psychological disorders?",
            "answers": [
                "Because a diagnosis requires more than a single unusual behavior or temporary feeling",
                "Because every difference from the average is automatically a disorder",
                "Because context is unrelated to clinical assessment",
                "Because one observation always provides enough evidence"
            ],
            "correct": 0,
            "explanation": "Assessment considers the broader pattern and its impact on functioning rather than relying on one isolated observation."
        },
        {
            "id": "mit900-20-02",
            "time": 1087,
            "type": "multiple-choice",
            "title": "Clinical Diagnosis",
            "question": "What is one purpose of using consistent diagnostic criteria?",
            "answers": [
                "To support clearer communication and more systematic assessment",
                "To guarantee that everyone with the same diagnosis has identical experiences",
                "To replace consideration of individual context",
                "To make further research unnecessary"
            ],
            "correct": 0,
            "explanation": "Consistent criteria can support communication and assessment while still requiring attention to the individual."
        },
        {
            "id": "mit900-20-03",
            "time": 1659,
            "type": "written-response",
            "title": "Psychological Assessment",
            "question": "Explain why a clinical assessment should consider several sources of information rather than relying on one test score or one observation.",
            "instruction": "Mention the value of history, context, observed patterns, or multiple measures.",
            "explanation": "Multiple sources help clinicians interpret findings in context, reduce overreliance on one measure, and consider alternative explanations.",
            "minimumLength": 35
        }
    ],
    "lanmHS0JwYI": [
        {
            "id": "mit900-22-01",
            "time": 321,
            "type": "multiple-choice",
            "title": "Social Psychology",
            "question": "What does social psychology study?",
            "answers": [
                "How people's thoughts, feelings, and behavior are influenced by other people and social situations",
                "Only the biological structure of the nervous system",
                "Only how individuals learn motor skills",
                "The measurement of individual intelligence alone"
            ],
            "correct": 0,
            "explanation": "Social psychology investigates how social contexts and other people influence individual thought, feeling, and behavior."
        },
        {
            "id": "mit900-22-02",
            "time": 940,
            "type": "multiple-choice",
            "title": "Fundamental Attribution Error",
            "question": "What is the fundamental attribution error?",
            "answers": [
                "Overemphasizing personal characteristics and underestimating situational influences when explaining another person's behavior",
                "Assuming that every behavior is determined by genetics",
                "Explaining one's own behavior only through personality traits",
                "Remembering events in the order they occurred"
            ],
            "correct": 0,
            "explanation": "The fundamental attribution error describes a common tendency to give too much weight to dispositional explanations of other people's behavior."
        },
        {
            "id": "mit900-22-03",
            "time": 2880,
            "type": "written-response",
            "title": "Bystander Effect",
            "question": "Explain how the presence of other observers can influence whether an individual offers help in an ambiguous situation.",
            "instruction": "Refer to diffusion of responsibility or uncertainty about how others interpret the situation.",
            "explanation": "When several observers are present, each person may feel less individual responsibility or look to others for cues, which can affect helping.",
            "minimumLength": 35
        }
    ]
,
"v4ur5mna060": [
        {
            "id": "mit900-05-01",
            "time": 560,
            "type": "multiple-choice",
            "title": "Vision as Interpretation",
            "question": "Why is vision described as an interpretive process rather than a simple recording of light?",
            "answers": [
                "The brain organizes and interprets signals from the visual system",
                "The eye stores a complete picture without neural processing",
                "Visual perception occurs only after language is learned",
                "The retina independently recognizes every object"
            ],
            "correct": 0,
            "explanation": "Visual perception depends on neural processing that organizes sensory input into meaningful information."
        },
        {
            "id": "mit900-05-02",
            "time": 1387,
            "type": "multiple-choice",
            "title": "Visual Pathways",
            "question": "What is one role of the primary visual cortex?",
            "answers": [
                "It processes visual information received through pathways from the retina",
                "It controls the release of hormones from the pituitary gland",
                "It stores all autobiographical memories",
                "It directly controls every eye movement"
            ],
            "correct": 0,
            "explanation": "The primary visual cortex is an important early cortical stage in processing visual information."
        },
        {
            "id": "mit900-05-03",
            "time": 2208,
            "type": "written-response",
            "title": "What and Where Systems",
            "question": "Explain the broad difference between the visual systems often called the 'what' and 'where' pathways.",
            "instruction": "Describe how identifying an object differs from processing its location or movement.",
            "explanation": "The ventral pathway contributes to identifying what an object is, while the dorsal pathway helps process spatial location and guide action.",
            "minimumLength": 35
        }
    ],
    "QvK6YdFKMY8": [
        {
            "id": "mit900-08-01",
            "time": 434,
            "type": "multiple-choice",
            "title": "Blindsight",
            "question": "What is blindsight?",
            "answers": [
                "A condition in which a person can respond to some visual information without consciously reporting seeing it",
                "A complete absence of all visual processing",
                "A condition in which visual memory is always stronger than normal",
                "A loss of color vision with no other visual changes"
            ],
            "correct": 0,
            "explanation": "Blindsight shows that some visual information can guide behavior even when conscious visual awareness is impaired."
        },
        {
            "id": "mit900-08-02",
            "time": 1273,
            "type": "multiple-choice",
            "title": "Spatial Neglect",
            "question": "What is a central feature of hemispatial neglect?",
            "answers": [
                "A person may fail to attend to or respond to information on one side of space",
                "A person loses the ability to recognize every familiar face",
                "A person cannot form any new memories",
                "A person becomes unable to distinguish colors"
            ],
            "correct": 0,
            "explanation": "Hemispatial neglect is an attentional disorder in which information from one side of space is underrepresented."
        },
        {
            "id": "mit900-08-03",
            "time": 2286,
            "type": "written-response",
            "title": "Attention and Extinction",
            "question": "Explain how the phenomenon of extinction can reveal limits in spatial attention.",
            "instruction": "Describe how a stimulus may be detected alone but missed when another stimulus competes for attention.",
            "explanation": "Extinction can occur when a person detects a stimulus on the affected side alone but misses it when a competing stimulus is presented elsewhere.",
            "minimumLength": 35
        }
    ],
    "SBrCPDC21f4": [
        {
            "id": "mit900-09-01",
            "time": 678,
            "type": "multiple-choice",
            "title": "Classical Conditioning",
            "question": "What is the central learning process in classical conditioning?",
            "answers": [
                "Learning an association between two stimuli",
                "Learning a behavior only through its consequences",
                "Learning by memorizing a list of facts",
                "Learning by comparing two visual objects"
            ],
            "correct": 0,
            "explanation": "Classical conditioning involves learning that one stimulus predicts another."
        },
        {
            "id": "mit900-09-02",
            "time": 1602,
            "type": "multiple-choice",
            "title": "Reinforcement",
            "question": "What is the effect of reinforcement on an operant behavior?",
            "answers": [
                "It increases the future likelihood of the behavior",
                "It always makes the behavior less frequent",
                "It prevents the behavior from being learned",
                "It changes the behavior into a reflex"
            ],
            "correct": 0,
            "explanation": "Reinforcement increases the probability that a behavior will occur again."
        },
        {
            "id": "mit900-09-03",
            "time": 2439,
            "type": "written-response",
            "title": "Delayed Gratification",
            "question": "Explain why a person's ability to delay a smaller immediate reward for a larger later reward may depend on context and perceived reliability.",
            "instruction": "Consider how expectations about the future can influence a decision.",
            "explanation": "Delayed-gratification decisions depend partly on how people value outcomes and whether they expect a later reward to be available.",
            "minimumLength": 35
        }
    ],
    "kD3CswjYb2E": [
        {
            "id": "mit900-11-01",
            "time": 457,
            "type": "multiple-choice",
            "title": "Anterograde Amnesia",
            "question": "What does anterograde amnesia generally involve?",
            "answers": [
                "Difficulty forming certain kinds of new long-term memories after the onset of the condition",
                "Loss of all memories from before an event",
                "A temporary loss of attention during a difficult task",
                "An inability to recognize visual colors"
            ],
            "correct": 0,
            "explanation": "Anterograde amnesia involves difficulty forming new long-term memories, although some forms of learning can remain possible."
        },
        {
            "id": "mit900-11-02",
            "time": 1280,
            "type": "multiple-choice",
            "title": "The Hippocampus",
            "question": "What has research on patient H.M. contributed to understanding?",
            "answers": [
                "The hippocampus is important for forming many kinds of new declarative memories",
                "The hippocampus controls every form of motor coordination",
                "All memory is stored in one small brain region",
                "Memory does not depend on biological systems"
            ],
            "correct": 0,
            "explanation": "Research on H.M. helped demonstrate the role of medial temporal structures, including the hippocampus, in forming new declarative memories."
        },
        {
            "id": "mit900-11-03",
            "time": 2601,
            "type": "written-response",
            "title": "Multiple Memory Systems",
            "question": "Explain why the distinction between declarative and procedural memory is important for understanding memory impairment.",
            "instruction": "Describe how someone might have difficulty remembering facts or events while retaining some learned skills.",
            "explanation": "Declarative and procedural memory rely on partly distinct systems, so impairment can affect one kind of memory more strongly than another.",
            "minimumLength": 35
        }
    ],
    "gRe7dy2HSTg": [
        {
            "id": "mit900-12-01",
            "time": 1036,
            "type": "multiple-choice",
            "title": "Phonology",
            "question": "What does phonology study?",
            "answers": [
                "The sound patterns and organization of sounds in a language",
                "The meaning of a sentence in a social context only",
                "The structure of the visual system",
                "The timing of muscle contractions"
            ],
            "correct": 0,
            "explanation": "Phonology concerns the sound patterns and organization of speech sounds in a language."
        },
        {
            "id": "mit900-12-02",
            "time": 1552,
            "type": "multiple-choice",
            "title": "Syntax and Semantics",
            "question": "Which statement correctly distinguishes syntax from semantics?",
            "answers": [
                "Syntax concerns rules for combining words; semantics concerns meaning",
                "Syntax concerns sound waves; semantics concerns motor output",
                "Syntax concerns memory duration; semantics concerns attention",
                "The terms describe the same language process"
            ],
            "correct": 0,
            "explanation": "Syntax involves the structure of phrases and sentences, while semantics concerns their meaning."
        },
        {
            "id": "mit900-12-03",
            "time": 2468,
            "type": "written-response",
            "title": "Aphasia and Language",
            "question": "Explain why damage to different language-related neural systems can affect language production and comprehension in different ways.",
            "instruction": "Describe the broad distinction between producing language and understanding it.",
            "explanation": "Language production and comprehension depend on interacting but partly distinct neural systems, so disruption can affect these abilities differently.",
            "minimumLength": 35
        }
    ]
,
"jL9en6NvQfk": [
        {
            "id": "stats17-01",
            "time": 145,
            "type": "multiple-choice",
            "title": "Expected Value",
            "question": "What does the expected value of a random variable represent?",
            "answers": [
                "Its long-run average value under the probability model",
                "The largest value the variable can take",
                "The value that must occur in the next observation",
                "The difference between its maximum and minimum values"
            ],
            "correct": 0,
            "explanation": "Expected value is the probability-weighted average of possible outcomes and describes the long-run center of a random process."
        },
        {
            "id": "stats17-02",
            "time": 306,
            "type": "multiple-choice",
            "title": "Variance",
            "question": "What does variance measure?",
            "answers": [
                "How spread out values are around the mean",
                "The most frequent value in a dataset",
                "The order in which data were collected",
                "The probability that a hypothesis is true"
            ],
            "correct": 0,
            "explanation": "Variance measures dispersion around the mean by considering squared deviations from the mean."
        },
        {
            "id": "stats17-03",
            "time": 477,
            "type": "written-response",
            "title": "Skewness and Kurtosis",
            "question": "Explain how skewness and kurtosis describe different features of a distribution.",
            "instruction": "Refer to asymmetry and the weight of the tails, respectively.",
            "explanation": "Skewness describes asymmetry around the center, while kurtosis describes aspects of tail heaviness and the frequency of extreme deviations.",
            "minimumLength": 35
        }
    ],
    "rBjft49MAO8": [
        {
            "id": "stats19-01",
            "time": 58,
            "type": "multiple-choice",
            "title": "Central Limit Theorem",
            "question": "What does the Central Limit Theorem describe?",
            "answers": [
                "The distribution of sample means tends toward a normal shape as sample size increases under suitable conditions",
                "Every population must have a normal distribution",
                "A larger sample always makes the population variance equal zero",
                "A sample mean is always identical to the population mean"
            ],
            "correct": 0,
            "explanation": "The Central Limit Theorem explains why the sampling distribution of the mean becomes approximately normal as sample size grows under suitable conditions."
        },
        {
            "id": "stats19-02",
            "time": 192,
            "type": "multiple-choice",
            "title": "Sample Size and Shape",
            "question": "How does increasing sample size generally affect the sampling distribution of sample means?",
            "answers": [
                "It tends to become more concentrated around the population mean and more nearly normal",
                "It becomes more spread out without limit",
                "It always becomes uniform",
                "It becomes identical to the original population distribution"
            ],
            "correct": 0,
            "explanation": "Larger samples generally produce a narrower sampling distribution of the mean and support the normal approximation."
        },
        {
            "id": "stats19-03",
            "time": 396,
            "type": "written-response",
            "title": "Standard Error",
            "question": "Explain how standard error differs from the standard deviation of individual observations.",
            "instruction": "Describe what each quantity measures and how sample size affects standard error.",
            "explanation": "Standard deviation describes variability among individual observations, while standard error describes variability of a statistic across repeated samples and generally decreases as sample size increases.",
            "minimumLength": 35
        }
    ],
    "bf3egy7TQ2Q": [
        {
            "id": "stats21-01",
            "time": 70,
            "type": "multiple-choice",
            "title": "Statistical Inference",
            "question": "What is the purpose of statistical inference?",
            "answers": [
                "To use sample data to make carefully qualified conclusions about a population or model",
                "To guarantee that every sample represents a population perfectly",
                "To remove uncertainty from all scientific conclusions",
                "To replace data collection with intuition"
            ],
            "correct": 0,
            "explanation": "Statistical inference uses sample evidence to draw conclusions while accounting for uncertainty and sampling variation."
        },
        {
            "id": "stats21-02",
            "time": 362,
            "type": "multiple-choice",
            "title": "P-Values",
            "question": "What does a p-value represent in null-hypothesis significance testing?",
            "answers": [
                "The probability, assuming the null hypothesis and model conditions, of observing data at least as extreme as those obtained",
                "The probability that the null hypothesis is true",
                "The size of the effect being measured",
                "The probability that a study will replicate exactly"
            ],
            "correct": 0,
            "explanation": "A p-value measures how unusual the observed result, or a more extreme result, would be if the null hypothesis and model assumptions held."
        },
        {
            "id": "stats21-03",
            "time": 549,
            "type": "written-response",
            "title": "One-Sided and Two-Sided Tests",
            "question": "Explain the difference between a one-sided and a two-sided hypothesis test and why the direction of the research question matters.",
            "instruction": "Describe whether the test considers an effect in one specified direction or deviations in either direction.",
            "explanation": "A one-sided test evaluates departures in one prespecified direction, while a two-sided test considers departures in either direction; the choice should follow the research question.",
            "minimumLength": 35
        }
    ],
    "9TDjifpGj-k": [
        {
            "id": "stats24-01",
            "time": 46,
            "type": "multiple-choice",
            "title": "Bayes' Theorem",
            "question": "What is the central purpose of Bayes' Theorem?",
            "answers": [
                "To update the probability of a hypothesis when new evidence becomes available",
                "To calculate a sample mean without collecting data",
                "To guarantee that a prior belief is correct",
                "To eliminate the need for a probability model"
            ],
            "correct": 0,
            "explanation": "Bayes' Theorem combines prior information with the likelihood of new evidence to produce an updated probability."
        },
        {
            "id": "stats24-02",
            "time": 91,
            "type": "multiple-choice",
            "title": "Prior and Posterior",
            "question": "What is a posterior probability?",
            "answers": [
                "A probability updated after considering evidence",
                "A probability chosen before any evidence is considered",
                "The probability of an event occurring by chance alone",
                "The difference between two sample means"
            ],
            "correct": 0,
            "explanation": "A posterior probability represents an updated belief after evidence is incorporated."
        },
        {
            "id": "stats24-03",
            "time": 335,
            "type": "written-response",
            "title": "Bayes Factors",
            "question": "Explain how a Bayes factor helps compare two competing models or hypotheses.",
            "instruction": "Describe what it means when the observed evidence is more likely under one model than the other.",
            "explanation": "A Bayes factor compares how well the observed evidence is predicted by two models and indicates how the evidence shifts their relative support.",
            "minimumLength": 35
        }
    ],
    "51bLRF02b4w": [
        {
            "id": "stats25-01",
            "time": 51,
            "type": "multiple-choice",
            "title": "Discrete and Continuous Variables",
            "question": "Which statement best distinguishes a discrete variable from a continuous variable?",
            "answers": [
                "A discrete variable has distinct countable outcomes, while a continuous variable can take values across an interval",
                "A discrete variable must be a category, while a continuous variable must be a date",
                "A continuous variable can take only whole-number values",
                "The two terms describe the same type of data"
            ],
            "correct": 0,
            "explanation": "Discrete variables have countable possible values, whereas continuous variables can take values across a continuum."
        },
        {
            "id": "stats25-02",
            "time": 98,
            "type": "multiple-choice",
            "title": "Prior and Likelihood",
            "question": "In Bayesian inference, what role does the likelihood play?",
            "answers": [
                "It describes how probable the observed data are under a particular parameter value or hypothesis",
                "It describes the researcher's belief before seeing data",
                "It is the probability that the data contain no measurement error",
                "It is the final updated belief after all evidence is considered"
            ],
            "correct": 0,
            "explanation": "The likelihood evaluates how well a proposed parameter value or hypothesis predicts the observed evidence."
        },
        {
            "id": "stats25-03",
            "time": 350,
            "type": "written-response",
            "title": "Bayesian Updating",
            "question": "Explain how prior beliefs can change when evidence is collected, while still allowing the evidence to constrain the final conclusion.",
            "instruction": "Use the terms prior, likelihood, and posterior in your explanation.",
            "explanation": "Bayesian updating combines a prior with the likelihood of observed data to produce a posterior, so initial beliefs matter but are updated in light of evidence.",
            "minimumLength": 35
        }
    ]
,
"tN9Xl1AcSv8": [
        {
            "id": "stats2-01",
            "time": 120,
            "type": "multiple-choice",
            "title": "Numeracy and Scale",
            "question": "Why is it important to translate a very large or very small number into a meaningful context?",
            "answers": [
                "A numerical scale can be difficult to interpret without a comparison or reference point",
                "A number becomes more accurate when it is written as a sentence",
                "Context removes all uncertainty from a measurement",
                "Large numbers cannot be represented scientifically"
            ],
            "correct": 0,
            "explanation": "Reference points and context help people interpret the magnitude of numbers rather than relying on intuition alone."
        },
        {
            "id": "stats2-02",
            "time": 362,
            "type": "multiple-choice",
            "title": "Law of Truly Large Numbers",
            "question": "What does the law of truly large numbers help explain?",
            "answers": [
                "Unusual coincidences can occur when there are enough opportunities for events to happen",
                "Every rare event must have a single identifiable cause",
                "A very large sample always contains no unusual observations",
                "The probability of an event changes whenever it is observed"
            ],
            "correct": 0,
            "explanation": "With a sufficiently large number of opportunities, events that are individually unlikely may occur somewhere."
        },
        {
            "id": "stats2-03",
            "time": 535,
            "type": "written-response",
            "title": "Survivorship Bias",
            "question": "Explain why analyzing only the observations that remain available can produce a misleading conclusion.",
            "instruction": "Describe how missing or unobserved cases may differ from the cases included in the analysis.",
            "explanation": "Survivorship bias occurs when excluded or missing cases differ systematically from the observed cases, so conclusions based only on survivors may be distorted.",
            "minimumLength": 35
        }
    ],
    "R4yfNi_8Kqw": [
        {
            "id": "stats4-01",
            "time": 16,
            "type": "multiple-choice",
            "title": "Range",
            "question": "How is the range of a dataset calculated?",
            "answers": [
                "Subtract the smallest value from the largest value",
                "Subtract the median from the mean",
                "Add the first and third quartiles",
                "Divide the largest value by the number of observations"
            ],
            "correct": 0,
            "explanation": "The range is the difference between the maximum and minimum values and describes the full span of the observations."
        },
        {
            "id": "stats4-02",
            "time": 354,
            "type": "multiple-choice",
            "title": "Interquartile Range",
            "question": "What portion of an ordered dataset is represented by the interquartile range?",
            "answers": [
                "The middle 50 percent of the observations",
                "The lowest 25 percent only",
                "The highest 25 percent only",
                "All values outside the median"
            ],
            "correct": 0,
            "explanation": "The IQR is Q3 minus Q1 and represents the spread of the middle half of the data."
        },
        {
            "id": "stats4-03",
            "time": 480,
            "type": "written-response",
            "title": "Variance and Standard Deviation",
            "question": "Explain how variance and standard deviation describe spread, and why standard deviation is often easier to interpret.",
            "instruction": "Mention squared deviations and the units used by each measure.",
            "explanation": "Variance summarizes squared deviations from the mean, while standard deviation is its square root and returns the measure to the original units.",
            "minimumLength": 35
        }
    ],

    "tZE_fQFK8EY": [
      mc("bio1-01", 134, "Characteristics of Life",
        "Which statement best describes a shared characteristic used to identify living systems?",
        ["Living systems use organized biological processes and exchange matter and energy with their surroundings", "Every living organism must move from place to place", "All living things reproduce in the same way", "A living system must be visible without magnification"],
        0, "Biologists identify life through a collection of shared characteristics and processes rather than one single feature."),
      mc("bio1-02", 378, "Are Viruses Alive?",
        "Why are viruses often discussed as being at the boundary of living and nonliving systems?",
        ["They depend on host cells to reproduce and do not carry out all life processes independently", "They are made of many specialized organs", "They reproduce through ordinary cell division", "They generate their own cellular energy"],
        0, "Viruses contain genetic material and evolve, but they depend on host-cell machinery to make new virus particles."),
      wr("bio1-03", 644, "Shared Ancestry",
        "Explain how the idea that all life is connected helps biologists understand similarities among organisms.",
        "Refer to shared ancestry, inherited information, or evolutionary relationships.",
        "Shared ancestry explains why organisms can share fundamental biological features while also evolving diverse adaptations.",
        35)
    ],
    "aO3Yp45zmw8": [
      mc("bio5-01", 73, "Biotic and Abiotic Factors",
        "Which example is an abiotic factor in an ecosystem?",
        ["The amount of sunlight reaching a habitat", "The number of insects in a meadow", "A population of grasses", "A group of competing birds"],
        0, "Abiotic factors are nonliving components of an environment, such as light, temperature, water, and soil chemistry."),
      mc("bio5-02", 424, "Trophic Levels",
        "What does a trophic level represent?",
        ["An organism's feeding position in a food chain or food web", "The number of species in a habitat", "The amount of rainfall in an ecosystem", "The age of an individual organism"],
        0, "Trophic levels organize organisms by how they obtain energy within food chains and food webs."),
      wr("bio5-03", 565, "Energy Flow",
        "Explain why energy moves through an ecosystem while matter is recycled.",
        "Describe how organisms obtain energy and how nutrients can move between organisms and the environment.",
        "Energy enters ecosystems, is transferred through organisms, and is eventually dissipated as heat; matter is continually reused through biogeochemical cycles.",
        35)
    ],
    "yGYnwMSflBU": [
      mc("bio6-01", 149, "Community Disturbance",
        "What is an ecological disturbance?",
        ["An event that changes community structure or resource availability", "A permanent absence of interactions among species", "The movement of energy out of all ecosystems", "A process that affects only one organism's genes"],
        0, "Disturbances alter ecological conditions and can change the composition and interactions of a community."),
      mc("bio6-02", 235, "Interspecies Interactions",
        "Which interaction benefits both species involved?",
        ["Mutualism", "Competition", "Predation", "Parasitism"],
        0, "Mutualism is an interaction in which both species receive a benefit."),
      wr("bio6-03", 455, "Competition and Resources",
        "Explain how competition can influence the distribution or abundance of species in an ecological community.",
        "Refer to limited resources and how species may affect one another's access to them.",
        "Competition occurs when organisms use the same limited resource, which can influence survival, reproduction, and patterns of coexistence.",
        35)
    ],
    "Y1mPWVzaGQY": [
      mc("bio8-01", 144, "The Greenhouse Effect",
        "What is the greenhouse effect?",
        ["The warming that occurs when certain atmospheric gases absorb and re-emit infrared radiation", "The reflection of all sunlight by clouds", "The process by which plants release oxygen during photosynthesis", "The seasonal movement of ocean currents"],
        0, "Greenhouse gases absorb and re-emit infrared radiation, reducing the rate at which heat escapes to space."),
      mc("bio8-02", 506, "Carbon Sinks",
        "What is a carbon sink?",
        ["A system that absorbs and stores more carbon than it releases over a given period", "A source that always releases more carbon than it absorbs", "A measurement of daily air temperature", "A type of greenhouse gas"],
        0, "Carbon sinks, including forests and oceans, take up and store carbon, helping regulate atmospheric carbon dioxide."),
      wr("bio8-03", 607, "Environmental Justice",
        "Explain why the effects of climate change may be experienced unequally by different communities.",
        "Consider differences in exposure, resources, infrastructure, and capacity to respond.",
        "Climate risks interact with social and economic conditions, so communities differ in exposure, vulnerability, and access to adaptation resources.",
        35)
    ],
    "HsAUGbUgx6Y": [
      mc("bio9climate-01", 141, "Ecosystem Effects",
        "How can climate change affect an ecological community?",
        ["It can alter conditions and shift interactions among populations and species", "It affects only nonliving parts of ecosystems", "It prevents all organisms from adapting or moving", "It has the same effect on every species"],
        0, "Changing environmental conditions can affect species differently and alter food webs, habitats, and population interactions."),
      mc("bio9climate-02", 278, "Ecosystem Responses",
        "Why can a change in one population affect other parts of an ecosystem?",
        ["Species are connected through food webs and other ecological interactions", "Every population is independent of all others", "Energy is not transferred between organisms", "Only predators influence ecological communities"],
        0, "Ecological communities are interconnected, so changes in one population can ripple through food webs and species interactions."),
      wr("bio9climate-03", 424, "Climate and Biological Systems",
        "Describe one way a change in climate conditions could affect a population and then influence other species in the same ecosystem.",
        "Build a cause-and-effect explanation that includes at least two connected ecological effects.",
        "Climate-related changes can alter habitat conditions or resource availability, which can then affect population size and interactions with other species.",
        35)
    ],
    "IALw687nswo": [
      mc("bio10conservation-01", 190, "Human Impacts",
        "Which set of factors can contribute to biodiversity loss?",
        ["Habitat destruction, pollution, overexploitation, and climate change", "Only ordinary seasonal weather variation", "Only competition among individuals of the same species", "Only changes in the age structure of one population"],
        0, "Multiple human activities can reduce biodiversity by changing habitats, resource availability, and ecological conditions."),
      mc("bio10conservation-02", 332, "Environmental Injustice",
        "Why is environmental justice relevant to conservation biology?",
        ["Environmental harms and conservation benefits can be distributed unequally among communities", "All communities experience identical environmental conditions", "Conservation decisions never affect people", "Environmental risks are unrelated to social conditions"],
        0, "Environmental justice considers how environmental burdens and benefits are distributed and how communities participate in decisions."),
      wr("bio10conservation-03", 561, "Conservation Biology",
        "Explain how conservation biology can combine ecological research and human decision-making to protect biodiversity.",
        "Mention habitat protection, restoration, sustainable practices, or community participation.",
        "Conservation biology uses evidence about species and ecosystems to guide protection, restoration, and sustainable management while considering human communities.",
        35)
    ],


    "V66WBvI7Ufw": [
      mc("bio22-01", 210, "Types of Microscopes",
        "What is a major difference between a light microscope and an electron microscope?",
        ["A light microscope uses visible light, while an electron microscope uses beams of electrons", "A light microscope can only examine dead tissue, while an electron microscope can only examine living tissue", "Both use the same wavelength of visible light", "An electron microscope works by magnifying sound waves"],
        0, "Light microscopes use visible light and lenses. Electron microscopes use electrons and can reveal much smaller structural details."),
      mc("bio22-02", 474, "Cryo-Electron Microscopy",
        "What is a central advantage of cryo-electron microscopy?",
        ["It can preserve biological samples in a frozen, hydrated state for structural imaging", "It allows researchers to observe organisms without any imaging equipment", "It uses only visible light to magnify whole organisms", "It measures the electrical activity of neurons"],
        0, "Cryo-electron microscopy can preserve biological material in a near-native frozen state, helping researchers study molecular structure."),
      wr("bio22-03", 518, "Light Microscope Operation",
        "Explain how lenses in a light microscope help produce a magnified image of a specimen.",
        "Refer to the path of light and the role of the ocular or objective lenses.",
        "A light microscope directs light from or through a specimen and uses lenses to bend that light so the image appears larger to the observer.",
        35)
    ],
    "jsDxw63QqK0": [
      mc("bio23-01", 132, "Classical Cell Theory",
        "Which statement is part of classical cell theory?",
        ["All organisms are made of cells, cells are the basic unit of life, and cells arise from pre-existing cells", "All cells contain a nucleus and chloroplasts", "Cells form spontaneously from nonliving matter", "Only animals are made of cells"],
        0, "Classical cell theory identifies cells as the basic unit of life, states that organisms are made of cells, and recognizes that cells come from pre-existing cells."),
      mc("bio23-02", 337, "Cellular Organization",
        "Which feature distinguishes a typical eukaryotic cell from a prokaryotic cell?",
        ["A membrane-bound nucleus that contains most of its genetic material", "The ability to reproduce only through meiosis", "The absence of cytoplasm", "The absence of genetic material"],
        0, "Eukaryotic cells have a membrane-bound nucleus and membrane-bound organelles; prokaryotic cells do not have a nucleus."),
      wr("bio23-03", 551, "Endosymbiosis",
        "Explain the endosymbiotic theory for the origin of mitochondria and chloroplasts.",
        "Describe the proposed relationship between an ancestral host cell and smaller bacteria.",
        "The endosymbiotic theory proposes that some organelles originated when ancestral cells incorporated bacteria that formed a mutually beneficial, lasting relationship.",
        35)
    ],
    "9Ia8zH-qMZw": [
      mc("bio24-01", 130, "Membrane Structure",
        "What is the basic structural arrangement of a cell membrane?",
        ["A phospholipid bilayer with hydrophilic heads facing watery environments and hydrophobic tails oriented inward", "A single layer of proteins with no lipids", "A rigid wall made only of carbohydrates", "A double layer of DNA strands"],
        0, "Phospholipids form a bilayer. Their hydrophilic heads interact with water, while their hydrophobic tails face inward away from water."),
      mc("bio24-02", 293, "Membrane Proteins",
        "What is one important role of proteins embedded in cell membranes?",
        ["They help transport substances and receive or relay signals", "They replace all phospholipids in the membrane", "They prevent every substance from crossing the membrane", "They store the cell's entire genome"],
        0, "Membrane proteins support transport, cell recognition, and communication, among other functions."),
      wr("bio24-03", 427, "Membrane Transport",
        "Compare one way a substance can cross a cell membrane without direct energy input with one way a cell can move material using energy.",
        "Use accurate terms such as diffusion, facilitated diffusion, active transport, endocytosis, or exocytosis.",
        "Passive transport moves substances down their concentration or electrochemical gradients without direct cellular energy input. Active transport or vesicle-mediated transport requires cellular energy.",
        40)
    ],
    "p15KSbNxb28": [
      mc("bio25-01", 120, "Cell Communication",
        "Why do cells need to communicate with one another?",
        ["Signals coordinate cellular activities and help tissues and organs function together", "Communication allows cells to avoid responding to their environment", "It removes the need for regulation within organisms", "Only nerve cells exchange information"],
        0, "Cell communication helps coordinate processes across cells, tissues, and organs."),
      mc("bio25-02", 259, "Cellular Responses to Signals",
        "What usually happens when a signaling molecule binds to its matching receptor?",
        ["The receptor initiates a specific cellular response or signaling pathway", "The cell immediately copies its entire genome", "The membrane dissolves", "All cellular processes stop"],
        0, "Receptor binding can initiate a signaling pathway that changes the activity of proteins, genes, or other cellular processes."),
      wr("bio25-03", 412, "Types of Signaling",
        "Explain one difference between signaling that acts on nearby cells and signaling that can affect distant target cells.",
        "Use terms such as paracrine or endocrine signaling and identify how the signal reaches its target.",
        "Paracrine signals act locally on nearby cells, whereas endocrine signals travel through circulation to reach more distant target cells.",
        35)
    ],
    "HeO3yagexTw": [
      mc("bio27-01", 149, "Cellular Respiration",
        "What is the central purpose of cellular respiration?",
        ["To transfer energy from fuel molecules into ATP that cells can use", "To convert ATP directly into sunlight", "To store all cellular energy as DNA", "To create glucose from carbon dioxide in mitochondria"],
        0, "Cellular respiration extracts energy from fuel molecules and captures much of it in ATP."),
      mc("bio27-02", 258, "Glycolysis",
        "What is a major outcome of glycolysis?",
        ["Glucose is broken down into pyruvate, producing a small amount of ATP and NADH", "Oxygen is split into carbon and hydrogen", "The citric acid cycle takes place inside the nucleus", "ATP synthase directly makes glucose"],
        0, "Glycolysis begins cellular respiration by breaking glucose into pyruvate and generating a small amount of ATP and NADH."),
      wr("bio27-03", 497, "Electron Transport and ATP",
        "Explain how the electron transport chain and ATP synthase contribute to ATP production.",
        "Include the role of electron transfers, proton pumping, and the proton gradient.",
        "Electron transfers release energy that powers proton pumping across the inner mitochondrial membrane. The resulting gradient drives protons through ATP synthase, which produces ATP.",
        40)
    ],


    "9sjwlxQ_6LI": [
      mc("evodevo17-01", 51, "Evolutionary Developmental Biology",
        "What does evolutionary developmental biology, or evo-devo, investigate?",
        ["How changes in development can contribute to evolutionary differences among organisms", "How individual organisms learn new behaviors during adulthood", "How fossils are dated using radioactive decay alone", "How every mutation immediately creates a new species"],
        0, "Evo-devo compares developmental processes and examines how changes in developmental regulation can shape evolutionary patterns."),
      mc("evodevo17-02", 120, "Developmental Regulatory Genes",
        "What is a major role of developmental regulatory genes?",
        ["They help control when and where other genes are activated during development", "They directly provide all the materials needed to build an organ", "They prevent embryos from changing as they develop", "They replace the need for inherited genetic information"],
        0, "Developmental regulatory genes coordinate the timing and location of gene activity during development."),
      wr("evodevo17-03", 376, "Hox Gene Experiment",
        "Why did activating a mouse eye-related Hox gene in a fruit fly not produce a mouse eye?",
        "Explain the difference between a regulatory instruction and the downstream developmental machinery of an organism.",
        "The regulatory gene triggered the fruit fly's own developmental program. The fly's downstream genes and cellular machinery built a fly eye rather than a mouse eye.",
        40),
      mc("evodevo17-04", 494, "Regulation and Evolution",
        "How can a relatively small change in a developmental regulatory gene have a large effect on body form?",
        ["It can change when or where many downstream developmental genes are activated", "It automatically replaces every gene in the organism", "It changes the number of chromosomes in every cell", "It prevents natural selection from acting"],
        0, "Changes high in a gene-regulatory hierarchy can alter the activity of many downstream genes and therefore affect larger developmental patterns.")
    ],
    "y7raEBOvLwU": [
      mc("bio20-01", 158, "Chemical Bonds and Carbon",
        "Why is carbon especially useful as a building block for biological molecules?",
        ["It can form multiple stable covalent bonds, allowing complex molecular structures", "It can form only one bond and therefore creates simple structures", "It is found only in proteins", "It cannot bond with hydrogen or oxygen"],
        0, "Carbon can form four covalent bonds, supporting a wide variety of stable molecular frameworks."),
      mc("bio20-02", 372, "Major Biological Molecules",
        "Which list contains the four major classes of biological molecules discussed in the video?",
        ["Carbohydrates, lipids, proteins, and nucleic acids", "Vitamins, minerals, water, and oxygen", "Cells, tissues, organs, and organ systems", "Glucose, ATP, DNA, and carbon dioxide"],
        0, "The four major biological molecule classes are carbohydrates, lipids, proteins, and nucleic acids."),
      mc("bio20-03", 567, "Polymerization",
        "What happens during a dehydration reaction that joins biological building blocks?",
        ["A water molecule is removed as a new bond forms between building blocks", "Water is added to break a bond between building blocks", "A chromosome is divided into two cells", "An enzyme is converted into a lipid"],
        0, "Dehydration reactions remove water as monomers are joined into larger molecules."),
      wr("bio20-04", 654, "Hydrolysis",
        "Explain how hydrolysis differs from a dehydration reaction when molecules are being built up or broken down.",
        "Describe the role of water in both reactions.",
        "Dehydration reactions remove water to form bonds between building blocks. Hydrolysis uses water to break bonds and separate larger molecules into smaller units.",
        35)
    ],


    "WhFKPaRnTdQ": [
      mc("bio18-01", 65, "Population Genetics",
        "What does population genetics study?",
        ["How genetic variation and allele frequencies are distributed and change within populations", "How one individual's learned behavior changes during a day", "How cells produce ATP in mitochondria", "How fossils are dated without genetic evidence"],
        0, "Population genetics examines genetic variation within populations and how evolutionary processes change that variation."),
      mc("bio18-02", 101, "Allele Frequencies",
        "What does an allele frequency describe?",
        ["The proportion of copies of a particular allele in a population's gene pool", "The number of different species in an ecosystem", "The total number of chromosomes in one cell", "The probability that an individual will learn a new behavior"],
        0, "An allele frequency describes how common a particular allele is among all copies of that gene in a population."),
      wr("bio18-03", 285, "Hardy-Weinberg Equilibrium",
        "Explain what the Hardy-Weinberg model predicts about allele frequencies when its assumptions are met.",
        "Refer to the idea of genetic equilibrium and at least two assumptions of the model.",
        "Under assumptions such as random mating, a very large population, and no mutation, migration, or natural selection, allele and genotype frequencies remain stable across generations.",
        40)
    ],
    "8kK2zwjRV0M": [
      mc("bio10dna-01", 90, "Nucleic Acids",
        "What are the basic building blocks of nucleic acids such as DNA?",
        ["Nucleotides", "Amino acids", "Fatty acids", "Monosaccharides"],
        0, "Nucleic acids are polymers made from nucleotide building blocks."),
      mc("bio10dna-02", 225, "Complementary Base Pairing",
        "Which DNA base-pairing pattern is correct?",
        ["Adenine pairs with thymine, and cytosine pairs with guanine", "Adenine pairs with cytosine, and thymine pairs with guanine", "All four bases pair equally with one another", "Uracil pairs with thymine in DNA"],
        0, "In DNA, adenine pairs with thymine and cytosine pairs with guanine through complementary base pairing."),
      wr("bio10dna-03", 529, "DNA Replication",
        "Explain why DNA replication is described as semiconservative.",
        "Describe the composition of each resulting DNA molecule after replication.",
        "Semiconservative replication produces DNA molecules that each contain one original parental strand and one newly synthesized strand.",
        35)
    ],


    "1r8hj72bfGo": [
      mc("harvard-resilience-01", 6, "Resilience as a Process",
        "According to the opening explanation, what contributes to resilience?",
        ["An interaction between individual characteristics and the environment", "A fixed trait that is unrelated to experience", "The complete absence of stressful experiences", "A single behavior that is learned in adulthood"],
        0, "The video describes resilience as a dynamic process shaped by both individual characteristics and the environment."),
      mc("harvard-resilience-02", 31, "The Fulcrum Analogy",
        "In the video's scale analogy, what does the fulcrum help represent?",
        ["How individual and environmental factors can influence the balance of risk and protective experiences", "The number of genes in a chromosome", "The amount of time a child spends sleeping", "The speed at which neurons conduct action potentials"],
        0, "The fulcrum analogy illustrates how personal characteristics and experiences can shift the balance of developmental outcomes."),
      mc("harvard-resilience-03", 75, "Experience and Development",
        "What point does the video make about the influence of experiences over time?",
        ["Experiences can move the balance toward more positive or more negative outcomes", "Experiences have no effect once genes are inherited", "Only negative experiences can shape development", "The environment changes every gene's DNA sequence"],
        0, "The video emphasizes that experiences can shift the balance in either direction and that genes and environments interact."),
      wr("harvard-resilience-04", 110, "Protective Experiences",
        "Explain how positive experiences and learned coping skills can support resilience.",
        "Refer to supportive relationships, family or community resources, and the ability to manage stress.",
        "Positive experiences and supportive relationships can help children build coping skills and strengthen their ability to manage stress, shifting the balance toward more positive outcomes.",
        40)
    ],


    "VNNsN9IJkws": [
      mc("harvard-brain-01", 7, "Experience and Brain Architecture",
        "What role do early experiences play in the developing brain?",
        ["They influence how neural connections are formed and strengthened", "They determine every future behavior in an unchangeable way", "They stop neurons from communicating", "They replace the need for inherited biological processes"],
        0, "The video explains that early experiences influence the architecture of the developing brain and its foundation for later learning and behavior."),
      mc("harvard-brain-02", 28, "Neurons and Circuits",
        "How do neurons contribute to the formation of brain circuits?",
        ["Neurons communicate through electrical signals, and their connections form circuits", "Neurons function independently and do not communicate", "Neurons create circuits only after adulthood", "Neurons communicate only through muscle movement"],
        0, "The transcript explains that neurons send electrical signals to communicate and that their connections form circuits."),
      mc("harvard-brain-03", 42, "Repeated Use",
        "What can happen to neural connections when they are used repeatedly?",
        ["They can be reinforced and become part of more established circuits", "They are always removed from the brain", "They stop transmitting signals", "They become unrelated to learning"],
        0, "The transcript describes circuits and connections as being reinforced through repeated use."),
      mc("harvard-brain-04", 80, "Circuits and Development",
        "Which statement best reflects the video's description of brain development?",
        ["Circuits supporting different functions develop and become interconnected", "Every skill is supported by one completely isolated circuit", "Brain circuits develop only for language", "Connections are unrelated to later behavior and learning"],
        0, "The transcript describes circuits supporting emotion, motor skills, behavioral control, logic, language, and memory, and emphasizes that these systems are interconnected."),
      wr("harvard-brain-05", 97, "Interconnected Development",
        "Explain why the video describes brain circuits as interconnected rather than as separate systems.",
        "Use one or more examples of developmental functions mentioned in the video.",
        "Circuits supporting functions such as language, memory, emotion, and behavioral control interact and support one another, so development in one area is connected to other areas.",
        35)
    ],


    "h6HLDV0T5Q8": [
      mc("social-thinking-01",89,"Attribution Theory","What does attribution theory examine?",["How people explain the causes of behavior","How neurons transmit electrical signals","How researchers calculate a confidence interval","How sleep cycles are regulated"],0,"Attribution theory examines how people explain behavior, including personal and situational causes."),
      mc("social-thinking-02",198,"Persuasion Routes","What characterizes the central route to persuasion?",["Careful consideration of the quality and relevance of arguments","Reliance only on a speaker's appearance","Avoidance of message content","Automatic agreement with a group"],0,"The central route involves thoughtful evaluation of the message and its arguments."),
      mc("social-thinking-03",313,"Situation and Behavior","Which conclusion best reflects a social-psychological approach to behavior?",["Behavior can be shaped by the situation as well as individual characteristics","Personality explains every behavior in every setting","Social context is irrelevant to behavior","One observation establishes a permanent trait"],0,"Social psychology examines how individual characteristics and social situations can jointly influence behavior."),
      wr("social-thinking-04",488,"Cognitive Dissonance","Explain cognitive dissonance and describe one way a person might respond when an important belief conflicts with an action.","Define the concept and describe a possible response without assuming that everyone responds in the same way.","Cognitive dissonance involves discomfort related to inconsistency. People may change an action, revise a belief, or reinterpret the situation.")
    ],
    "UGxGDdQnC1Y": [
      mc("social-influence-01",31,"Obedience and Authority","Which social-psychological concept concerns responding to a directive from an authority figure?",["Obedience","Social loafing","Self-handicapping","Habituation"],0,"Obedience concerns behavior in response to an authority figure's direction."),
      mc("social-influence-02",202,"Conformity","Normative social influence is most closely associated with which motivation?",["Seeking acceptance or avoiding social rejection","Finding the most accurate technical answer","Improving sensory detection","Increasing memory capacity"],0,"Normative influence involves adjusting behavior or expressed views to fit in or gain acceptance."),
      mc("social-influence-03",379,"Social Loafing","What does social loafing describe?",["Reduced individual effort when working in a group under some conditions","Improved recall after a nap","A change in personality traits over time","The tendency to overestimate one's own knowledge"],0,"Social loafing refers to reduced individual effort when contributions are less identifiable or personal responsibility is diffused."),
      wr("social-influence-04",478,"Groupthink","Describe groupthink and identify one practice that can help a group evaluate ideas more independently.","You may discuss inviting dissent, considering alternatives, or evaluating evidence before reaching agreement.","Groupthink occurs when the desire for agreement interferes with realistic evaluation. Independent review and structured dissent can help.")
    ],
    "sUrV6oZ3zsk": [
      mc("personality-measure-01",95,"Trait Theory","In trait approaches, what is a personality trait?",["A relatively consistent characteristic pattern used to describe individual differences","A temporary response that never varies","A diagnosis assigned from one behavior","A measure of intelligence only"],0,"Trait theories describe relatively enduring patterns of thinking, feeling, and behaving while recognizing that expression can vary by context."),
      mc("personality-measure-02",195,"The Big Five","Which set correctly identifies the five broad dimensions in the Big Five model?",["Openness, conscientiousness, extraversion, agreeableness, and neuroticism","Memory, attention, language, perception, and reasoning","Anxiety, mood, sleep, appetite, and stress","Reliability, validity, sampling, measurement, and bias"],0,"The Big Five model organizes personality variation into openness, conscientiousness, extraversion, agreeableness, and neuroticism."),
      mc("personality-measure-03",375,"Personality Assessment","What is an important principle when interpreting a personality assessment?",["Consider the measure's reliability, validity, purpose, and context","Treat one score as a complete description of a person","Assume every questionnaire is equally accurate","Ignore how the measure was developed"],0,"Assessment results require attention to measurement quality, intended use, and the context in which information was collected."),
      wr("personality-measure-04",541,"Evaluating Personality Measures","Explain why a personality measure should be evaluated for reliability and validity before its results are interpreted.","Distinguish consistency of measurement from whether the measure supports the interpretation being made.","Reliability concerns consistency, while validity concerns whether evidence supports the intended interpretation and use of scores.")
    ],
    "wuhJ-GkRRQc": [
      mc("clinical-foundations-01",149,"Classification","Why do clinical researchers use classification systems for psychological conditions?",["To support consistent communication and organize clinical information","To replace individualized assessment","To prove that every person with a label has the same experience","To remove the need for research evidence"],0,"Classification systems provide shared terminology and structure, but they do not replace individualized assessment or contextual understanding."),
      mc("clinical-foundations-02",293,"Distress and Dysfunction","Which statement best reflects the concepts of distress and dysfunction in discussions of psychological disorders?",["They concern meaningful suffering and interference with functioning, interpreted in context","They mean that any unusual behavior is automatically a disorder","They are identical to a personality trait","They can be determined from one isolated behavior"],0,"Clinical classification considers more than statistical unusualness. Distress, impairment, context, and other evidence matter."),
      mc("clinical-foundations-03",372,"Biopsychosocial Perspective","What does a biopsychosocial approach emphasize?",["Interactions among biological, psychological, and social influences","Biological explanations alone","Social influences without individual differences","A single cause for every condition"],0,"A biopsychosocial approach considers interacting biological, psychological, and social influences."),
      wr("clinical-foundations-04",429,"Diagnostic Systems","Identify one benefit and one limitation of using a diagnostic classification system in clinical psychology.","Consider communication, consistency, stigma, context, or the risk of overlooking individual differences.","Classification can support communication and research, but labels may oversimplify experience and must be interpreted carefully.")
    ],
  };

  window.PNRA_VIDEO_CHECKPOINT_SOURCES = {
    "mUELAiHbCxc": "https://nerdfighteria.info/v/mUELAiHbCxc/",
    "7P0iP2Zm6a4": "https://nerdfighteria.info/v/7P0iP2Zm6a4/",
    "h6HLDV0T5Q8": "https://nerdfighteria.info/v/h6HLDV0T5Q8/",
    "UGxGDdQnC1Y": "https://nerdfighteria.info/v/UGxGDdQnC1Y/",
    "sUrV6oZ3zsk": "https://nerdfighteria.info/v/sUrV6oZ3zsk/",
    "wuhJ-GkRRQc": "https://nerdfighteria.info/v/wuhJ-GkRRQc/",
    "VNNsN9IJkws": "https://www.coursehero.com/file/189567649/CHD1220-Observation-Assignment-Twoedited-Stephaniedocx/",
    "1r8hj72bfGo": "https://www.studocu.com/en-us/document/tufts-university/child-study-human-development/inbrief-understanding-resilience-science-its-growth-impact/143431885?origin=related-document",
    "tZE_fQFK8EY": "https://nerdfighteria.info/v/tZE_fQFK8EY/",
    "aO3Yp45zmw8": "https://nerdfighteria.info/v/aO3Yp45zmw8/",
    "yGYnwMSflBU": "https://nerdfighteria.info/v/yGYnwMSflBU/",
    "Y1mPWVzaGQY": "https://nerdfighteria.info/v/Y1mPWVzaGQY/",
    "HsAUGbUgx6Y": "https://nerdfighteria.info/v/HsAUGbUgx6Y/",
    "IALw687nswo": "https://nerdfighteria.info/v/IALw687nswo/",
    "V66WBvI7Ufw": "https://nerdfighteria.info/v/V66WBvI7Ufw/",
    "jsDxw63QqK0": "https://nerdfighteria.info/v/jsDxw63QqK0/",
    "9Ia8zH-qMZw": "https://nerdfighteria.info/v/9Ia8zH-qMZw/",
    "p15KSbNxb28": "https://nerdfighteria.info/v/p15KSbNxb28/",
    "HeO3yagexTw": "https://nerdfighteria.info/v/HeO3yagexTw/",
    "9sjwlxQ_6LI": "https://nerdfighteria.info/v/9sjwlxQ_6LI/",
    "y7raEBOvLwU": "https://nerdfighteria.info/v/y7raEBOvLwU/",
    "WhFKPaRnTdQ": "https://nerdfighteria.info/v/WhFKPaRnTdQ/",
    "8kK2zwjRV0M": "https://nerdfighteria.info/v/8kK2zwjRV0M/"
  };
  window.PNRA_VIDEO_CHECKPOINT_BANKS = banks;
  window.PNRA_VIDEO_CHECKPOINT_AUDIT = {
    bankCount: Object.keys(banks).length,
    checkpointCount: Object.values(banks).reduce((sum, checkpoints) => sum + checkpoints.length, 0),
    videosWithThreeCheckpoints: Object.values(banks).filter(checkpoints => checkpoints.length >= 3).length
  };

  console.info("[PNRA checkpoint banks]", window.PNRA_VIDEO_CHECKPOINT_AUDIT);
})();
