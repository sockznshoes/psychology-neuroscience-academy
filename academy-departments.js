"use strict";

/*
 * PNRA Department Suite
 * Functional applications for the Academy's remaining departments.
 * Content is educational, concise, and expandable. User-created work is
 * stored in the browser and synchronized to the signed-in account through the private account bridge.
 */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const esc = value => String(value ?? "").replace(/[&<>"']/g, c =>
    ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const load = (key, fallback = []) => {
    try { const v = JSON.parse(localStorage.getItem("pnra_suite_" + key)); return v ?? fallback; }
    catch (_) { return fallback; }
  };
  const save = (key, value) => {
    try { localStorage.setItem("pnra_suite_" + key, JSON.stringify(value)); return true; }
    catch (_) { return false; }
  };

  function downloadText(filename, content, type = "text/plain;charset=utf-8") {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  const THEMES =   [
    {
      "id": "academia-light",
      "name": "Light Academia",
      "mode": "light",
      "description": "Parchment · walnut · antique burgundy",
      "swatches": [
        "#f5f0e6",
        "#fffdf8",
        "#ded3c5",
        "#4e0000"
      ],
      "tokens": {
        "--color-primary": "#4e0000",
        "--color-primary-hover": "#390000",
        "--color-primary-light": "#6d2525",
        "--color-background": "#f5f0e6",
        "--color-surface": "#fffdf8",
        "--color-surface-secondary": "#eee6d9",
        "--color-sidebar": "#eee7da",
        "--color-text": "#29231f",
        "--color-text-secondary": "#766c63",
        "--color-heading": "#4e0000",
        "--color-border": "#ded3c5",
        "--color-border-dark": "#c8b9a6",
        "--color-form-bg": "#fffdf8",
        "--color-atlas-surface": "#f4eee5",
        "--color-atlas-region": "#d8c4aa",
        "--color-atlas-region-stroke": "#6d5144",
        "--color-atlas-region-hover": "#b98c73"
      }
    },
    {
      "id": "academia-dark",
      "name": "Dark Academia",
      "mode": "dark",
      "description": "Espresso · tobacco · aged gold",
      "swatches": [
        "#211d1a",
        "#2c2520",
        "#a47d5a",
        "#e4c9a0"
      ],
      "tokens": {
        "--color-primary": "#b98c73",
        "--color-primary-hover": "#a47761",
        "--color-primary-light": "#d0a58b",
        "--color-background": "#211d1a",
        "--color-surface": "#2c2520",
        "--color-surface-secondary": "#382f28",
        "--color-sidebar": "#2b241f",
        "--color-text": "#eee5d8",
        "--color-text-secondary": "#c1b3a2",
        "--color-heading": "#e4c9a0",
        "--color-border": "#514338",
        "--color-border-dark": "#665646",
        "--color-form-bg": "#352d26",
        "--color-atlas-surface": "#352d26",
        "--color-atlas-region": "#9b7966",
        "--color-atlas-region-stroke": "#d0a58b",
        "--color-atlas-region-hover": "#c39a7f"
      }
    },
    {
      "id": "botanical-light",
      "name": "Botanical Study",
      "mode": "light",
      "description": "Sage · forest · natural ivory",
      "swatches": [
        "#e9e6d9",
        "#b8bca1",
        "#75866d",
        "#34483b"
      ],
      "tokens": {
        "--color-primary": "#48634d",
        "--color-primary-hover": "#344a39",
        "--color-primary-light": "#718a73",
        "--color-background": "#f0f1e9",
        "--color-surface": "#fafbf5",
        "--color-surface-secondary": "#e5e8dc",
        "--color-sidebar": "#e1e6d8",
        "--color-text": "#29352e",
        "--color-text-secondary": "#647266",
        "--color-heading": "#354d3d",
        "--color-border": "#d1d9ca",
        "--color-border-dark": "#b8c5b5",
        "--color-form-bg": "#fafbf5",
        "--color-atlas-surface": "#e7eadf",
        "--color-atlas-region": "#bdc9b2",
        "--color-atlas-region-stroke": "#526b57",
        "--color-atlas-region-hover": "#93a88e"
      }
    },
    {
      "id": "botanical-dark",
      "name": "Botanical Night",
      "mode": "dark",
      "description": "Deep forest · eucalyptus · soft moss",
      "swatches": [
        "#1d2923",
        "#26352d",
        "#769078",
        "#d1dfc8"
      ],
      "tokens": {
        "--color-primary": "#96b08e",
        "--color-primary-hover": "#aac49f",
        "--color-primary-light": "#c3d4bb",
        "--color-background": "#1d2923",
        "--color-surface": "#26352d",
        "--color-surface-secondary": "#314238",
        "--color-sidebar": "#233129",
        "--color-text": "#e8eee5",
        "--color-text-secondary": "#b0c1ae",
        "--color-heading": "#d1dfc8",
        "--color-border": "#44584b",
        "--color-border-dark": "#5b705f",
        "--color-form-bg": "#304238",
        "--color-atlas-surface": "#304238",
        "--color-atlas-region": "#607b66",
        "--color-atlas-region-stroke": "#b4c9ad",
        "--color-atlas-region-hover": "#819d83"
      }
    },
    {
      "id": "oxblood-light",
      "name": "Oxblood Library",
      "mode": "light",
      "description": "Burgundy · parchment · muted rose",
      "swatches": [
        "#f4ece7",
        "#dfcecb",
        "#ad8179",
        "#642f3b"
      ],
      "tokens": {
        "--color-primary": "#743747",
        "--color-primary-hover": "#5d2938",
        "--color-primary-light": "#a66c78",
        "--color-background": "#f4ece7",
        "--color-surface": "#fffaf7",
        "--color-surface-secondary": "#ede0dc",
        "--color-sidebar": "#eee2de",
        "--color-text": "#38272a",
        "--color-text-secondary": "#79666a",
        "--color-heading": "#642f3b",
        "--color-border": "#dfcecb",
        "--color-border-dark": "#cdb9b7",
        "--color-form-bg": "#fffaf7",
        "--color-atlas-surface": "#eee1dc",
        "--color-atlas-region": "#d5b7ad",
        "--color-atlas-region-stroke": "#794956",
        "--color-atlas-region-hover": "#b47c80"
      }
    },
    {
      "id": "oxblood-dark",
      "name": "Oxblood After Hours",
      "mode": "dark",
      "description": "Black cherry · wine · aged rose",
      "swatches": [
        "#24191d",
        "#302126",
        "#a66c78",
        "#e3bec2"
      ],
      "tokens": {
        "--color-primary": "#cc8c96",
        "--color-primary-hover": "#dd9da7",
        "--color-primary-light": "#e7b8bd",
        "--color-background": "#24191d",
        "--color-surface": "#302126",
        "--color-surface-secondary": "#3b292f",
        "--color-sidebar": "#2e2025",
        "--color-text": "#f1e5e2",
        "--color-text-secondary": "#c6b0b2",
        "--color-heading": "#e3bec2",
        "--color-border": "#584047",
        "--color-border-dark": "#73535b",
        "--color-form-bg": "#3b292f",
        "--color-atlas-surface": "#3b292f",
        "--color-atlas-region": "#80515b",
        "--color-atlas-region-stroke": "#e7b8bd",
        "--color-atlas-region-hover": "#a96d79"
      }
    },
    {
      "id": "slate-light",
      "name": "Slate & Silver",
      "mode": "light",
      "description": "Cool grey · graphite · blue slate",
      "swatches": [
        "#edf0f2",
        "#cfd9de",
        "#839ba5",
        "#344b58"
      ],
      "tokens": {
        "--color-primary": "#526b78",
        "--color-primary-hover": "#405966",
        "--color-primary-light": "#839ba5",
        "--color-background": "#edf0f2",
        "--color-surface": "#fafbfc",
        "--color-surface-secondary": "#e0e6e9",
        "--color-sidebar": "#e5e9eb",
        "--color-text": "#28343b",
        "--color-text-secondary": "#64737b",
        "--color-heading": "#344b58",
        "--color-border": "#cfd9de",
        "--color-border-dark": "#b2c1c8",
        "--color-form-bg": "#fafbfc",
        "--color-atlas-surface": "#e2e8eb",
        "--color-atlas-region": "#b7c6cc",
        "--color-atlas-region-stroke": "#526b78",
        "--color-atlas-region-hover": "#8ea6af"
      }
    },
    {
      "id": "slate-dark",
      "name": "Slate After Dark",
      "mode": "dark",
      "description": "Graphite · steel · pale silver",
      "swatches": [
        "#1d252b",
        "#27323a",
        "#91abb6",
        "#d2e0e5"
      ],
      "tokens": {
        "--color-primary": "#91abb6",
        "--color-primary-hover": "#a6c0ca",
        "--color-primary-light": "#bfd1d8",
        "--color-background": "#1d252b",
        "--color-surface": "#27323a",
        "--color-surface-secondary": "#303e47",
        "--color-sidebar": "#243039",
        "--color-text": "#e6edf0",
        "--color-text-secondary": "#b0bdc3",
        "--color-heading": "#d2e0e5",
        "--color-border": "#43545e",
        "--color-border-dark": "#5a6f7b",
        "--color-form-bg": "#303e47",
        "--color-atlas-surface": "#303e47",
        "--color-atlas-region": "#5e7783",
        "--color-atlas-region-stroke": "#bfd1d8",
        "--color-atlas-region-hover": "#819eaa"
      }
    },
    {
      "id": "violet-light",
      "name": "Lilac Archive",
      "mode": "light",
      "description": "Lavender paper · ink · muted violet",
      "swatches": [
        "#efedf4",
        "#d6d0e1",
        "#a399bd",
        "#4c4563"
      ],
      "tokens": {
        "--color-primary": "#74688d",
        "--color-primary-hover": "#5c5272",
        "--color-primary-light": "#a399bd",
        "--color-background": "#efedf4",
        "--color-surface": "#fbfaff",
        "--color-surface-secondary": "#e6e1ef",
        "--color-sidebar": "#e4e0eb",
        "--color-text": "#302d3a",
        "--color-text-secondary": "#706a80",
        "--color-heading": "#4c4563",
        "--color-border": "#d6d0e1",
        "--color-border-dark": "#bcb4ce",
        "--color-form-bg": "#fbfaff",
        "--color-atlas-surface": "#e8e4ef",
        "--color-atlas-region": "#c7bdd9",
        "--color-atlas-region-stroke": "#625978",
        "--color-atlas-region-hover": "#a89bbb"
      }
    },
    {
      "id": "violet-dark",
      "name": "Midnight Violet",
      "mode": "dark",
      "description": "Ink · muted violet · quiet lavender",
      "swatches": [
        "#20202b",
        "#2b2b3a",
        "#8980a8",
        "#d7d1e9"
      ],
      "tokens": {
        "--color-primary": "#a79ac9",
        "--color-primary-hover": "#b9add9",
        "--color-primary-light": "#cbc2e4",
        "--color-background": "#20202b",
        "--color-surface": "#2b2b3a",
        "--color-surface-secondary": "#363548",
        "--color-sidebar": "#292938",
        "--color-text": "#eceaf2",
        "--color-text-secondary": "#bcb8cd",
        "--color-heading": "#d7d1e9",
        "--color-border": "#4c4a60",
        "--color-border-dark": "#626078",
        "--color-form-bg": "#363548",
        "--color-atlas-surface": "#363548",
        "--color-atlas-region": "#6e678b",
        "--color-atlas-region-stroke": "#cbc2e4",
        "--color-atlas-region-hover": "#9289b0"
      }
    }
  ];

  const records = {
    encyclopedia: [
      ["Classical conditioning","Learning","Learning through associations between stimuli. A previously neutral cue can come to elicit a learned response after repeated pairing.","Pavlovian learning; conditioned stimulus; extinction"],
      ["Operant conditioning","Learning","Learning in which consequences influence the future probability of a behaviour. Reinforcement increases behaviour; punishment decreases it.","Reinforcement; punishment; shaping"],
      ["Working memory","Cognition","A limited-capacity system for temporarily maintaining and manipulating information during ongoing tasks.","Executive function; attention; cognitive load"],
      ["Cognitive dissonance","Social psychology","Discomfort that can arise when beliefs, attitudes, or actions conflict, sometimes motivating attempts to reduce inconsistency.","Attitudes; self-justification; consistency"],
      ["Attachment theory","Development","A framework describing how early relationships with caregivers contribute to expectations about safety and relationships.","Caregiving; internal working models; development"],
      ["Bandura's social cognitive theory","Theory","An account of learning that emphasizes observational learning, reciprocal influences, and beliefs about one's capability.","Modelling; self-efficacy; reciprocal determinism"],
      ["Piaget's cognitive-developmental theory","Theory","A theory proposing that children's reasoning changes through qualitatively different forms of thinking as they develop.","Schemas; assimilation; accommodation"],
      ["Vygotsky's sociocultural theory","Theory","An approach emphasizing the role of social interaction, language, and cultural tools in cognitive development.","Scaffolding; zone of proximal development"],
      ["Stress appraisal","Clinical and health","The process of evaluating whether a situation is relevant to well-being and whether resources are available to manage it.","Coping; stress response; resilience"],
      ["Neuroplasticity","Biopsychology","The nervous system's capacity to change its structure or function in response to experience, learning, or injury.","Synaptic plasticity; learning; development"],
      ["Signal detection theory","Cognition","A framework for understanding decisions under uncertainty by separating sensitivity from response criterion.","Hits; false alarms; decision threshold"],
      ["Classical test theory","Psychometrics","A measurement framework representing an observed score as a true-score component plus measurement error.","Reliability; validity; standard error"],
      ["Attachment-informed intervention","Intervention","An intervention approach that considers relationship patterns, caregiver responsiveness, and the development of felt security.","Caregiver sensitivity; prevention; relational support"],
      ["Ecological systems theory","Development","A framework describing development through interacting environmental systems, from close relationships to broader social structures.","Microsystem; mesosystem; macrosystem"],
      ["Theory of mind","Cognition","The ability to reason about other people's beliefs, knowledge, intentions, and perspectives.","Perspective-taking; social cognition"],
      ["General adaptation syndrome","Health psychology","A historical model describing patterned physiological responses to prolonged stress; contemporary stress science uses more differentiated models.","Stress; HPA axis; allostasis"],
      ["Self-efficacy","Social cognitive psychology","A person's belief about their capability to organize and carry out actions needed for a particular task or goal.","Bandura; motivation; persistence"],
      ["Observational learning","Learning","Learning that occurs by watching the actions of others and the consequences those actions receive.","Modelling; social cognitive theory"],
      ["Cognitive reappraisal","Emotion","Changing how a situation is interpreted in order to influence its emotional impact.","Emotion regulation; appraisal"],
      ["Confirmation bias","Cognition","A tendency to seek, interpret, or remember information in ways that favour existing expectations.","Reasoning; decision-making"],
      ["Fundamental attribution error","Social psychology","A tendency to overemphasize personal dispositions and underweight situational influences when explaining other people's behaviour.","Attribution; social cognition"],
      ["Implicit memory","Memory","Memory expressed through performance or influence without requiring conscious recollection of the learning episode.","Procedural memory; priming"],
      ["Episodic memory","Memory","Memory for personally experienced events situated in a particular time and place.","Autobiographical memory; hippocampus"],
      ["Semantic memory","Memory","General knowledge of facts, meanings, and concepts that is not tied to a specific personal episode.","Declarative memory; concepts"],
      ["Extinction","Learning","A reduction in a learned response when the predictive relationship or reinforcement that maintained it changes; it does not necessarily erase the original learning.","Conditioning; inhibitory learning"],
      ["Metacognition","Cognition","Monitoring and regulating one's own thinking, knowledge, and learning strategies.","Self-regulated learning; monitoring"],
      ["Placebo effect","Health psychology","A change in an outcome associated with the context and expectations surrounding an intervention rather than its specific active component alone.","Expectancy; control condition"],
      ["Measurement validity","Research methods","The degree to which evidence supports the intended interpretation and use of a measure.","Construct validity; reliability"]
    ],
    neuroscience: [
      ["Prefrontal cortex","Frontal lobe","Supports aspects of planning, working memory, flexible control, decision-making, and goal-directed behaviour.","Executive function; frontal lobe"],
      ["Hippocampus","Medial temporal lobe","A structure important for forming and organizing many new declarative memories and spatial representations.","Memory; medial temporal lobe"],
      ["Amygdala","Medial temporal lobe","A group of nuclei involved in learning and processing the emotional significance of events, among other functions.","Emotion; learning; salience"],
      ["Thalamus","Diencephalon","A major relay and processing hub for many sensory and motor signals, with important roles in attention and arousal.","Sensory systems; cortex"],
      ["Hypothalamus","Diencephalon","Coordinates homeostatic processes including temperature, hunger, endocrine regulation, and aspects of stress response.","Homeostasis; pituitary; autonomic nervous system"],
      ["Cerebellum","Hindbrain","Contributes to movement coordination, timing, motor learning, and a range of cognitive processes.","Motor learning; coordination"],
      ["Basal ganglia","Subcortical nuclei","A set of interconnected nuclei involved in action selection, movement, habit learning, and reward-related processes.","Striatum; dopamine; motor control"],
      ["Corpus callosum","White matter","A large bundle of axons connecting the cerebral hemispheres and supporting interhemispheric communication.","Hemispheres; white matter"],
      ["Occipital lobe","Cerebral cortex","Contains primary and associative visual-processing regions.","Vision; visual cortex"],
      ["Temporal lobe","Cerebral cortex","Contains regions involved in auditory processing, language, memory, and object recognition.","Hearing; language; hippocampus"],
      ["Parietal lobe","Cerebral cortex","Contributes to somatosensory processing, spatial attention, and integration of sensory information.","Touch; spatial cognition"],
      ["Insula","Cerebral cortex","Participates in interoception, taste, salience processing, and integration of bodily and emotional information.","Interoception; salience network"],
      ["Dopamine","Neurotransmitter","A neuromodulator involved in movement, motivation, reinforcement learning, and several cognitive functions.","Reward learning; basal ganglia"],
      ["Serotonin","Neurotransmitter","A neuromodulator involved in mood, sleep, appetite, and other functions; effects depend on receptor and circuit.","Raphe nuclei; receptor"],
      ["GABA","Neurotransmitter","The principal inhibitory neurotransmitter in much of the adult mammalian brain.","Inhibition; synapse"],
      ["Glutamate","Neurotransmitter","The principal excitatory neurotransmitter in much of the brain and central to many forms of synaptic plasticity.","Excitation; NMDA receptor"],
      ["Action potential","Cellular neuroscience","A brief regenerative change in membrane voltage that propagates along an excitable cell.","Axon; ion channels"],
      ["Synapse","Cellular neuroscience","A specialized junction through which neurons communicate chemically or electrically.","Neurotransmission; plasticity"],
      ["Myelin","Cellular neuroscience","An insulating sheath around many axons that supports rapid and efficient electrical conduction.","Oligodendrocyte; Schwann cell"],
      ["Nucleus accumbens","Basal forebrain","A ventral striatal region involved in reward-related learning, motivation, and action selection.","Ventral striatum; dopamine"],
      ["Substantia nigra","Midbrain","A midbrain structure containing dopamine-producing neurons important to movement and other functions.","Basal ganglia; dopamine"],
      ["Locus coeruleus","Brainstem","A brainstem nucleus that provides much of the brain's noradrenaline and contributes to arousal and attention.","Noradrenaline; vigilance"],
      ["Reticular formation","Brainstem","A distributed network of brainstem nuclei involved in arousal, sleep-wake regulation, and other functions.","Arousal; brainstem"],
      ["Primary motor cortex","Frontal lobe","A cortical region contributing to the execution of voluntary movements through descending motor pathways.","Motor system; corticospinal tract"],
      ["Primary somatosensory cortex","Parietal lobe","A cortical region that processes aspects of bodily touch, proprioception, and related somatic signals.","Somatosensation; parietal lobe"],
      ["Broca's area","Frontal language network","A region in the dominant frontal language network associated with speech production and aspects of language processing.","Language; inferior frontal gyrus"],
      ["Wernicke's area","Temporal language network","A historically named region associated with language comprehension; modern language science describes a distributed network.","Language; auditory processing"],
      ["Default mode network","Large-scale brain network","A set of interacting regions often more active during internally directed thought, autobiographical memory, and spontaneous cognition.","Resting-state networks; medial prefrontal cortex"],
      ["Salience network","Large-scale brain network","A network involving the anterior insula and dorsal anterior cingulate that helps detect and prioritize behaviourally relevant information.","Insula; attention"],
      ["HPA axis","Neuroendocrine system","The hypothalamic-pituitary-adrenal system coordinates hormonal aspects of the stress response.","Cortisol; hypothalamus; pituitary"],
      ["Blood-brain barrier","Neurobiology","A selective interface formed largely by brain endothelial cells that regulates exchange between blood and central nervous system tissue.","Endothelium; neurovascular unit"]
    ],
    researchers: [
      ["Mary Ainsworth","Developmental psychology","Developed influential observational research on infant-caregiver attachment, including the Strange Situation procedure.","Attachment; observational research"],
      ["Albert Bandura","Social cognitive psychology","Advanced social learning research and developed social cognitive theory, including self-efficacy.","Modelling; self-efficacy"],
      ["Elizabeth Loftus","Cognitive psychology","Conducted influential research on reconstructive memory and the malleability of eyewitness reports.","Memory; misinformation effect"],
      ["Urie Bronfenbrenner","Developmental psychology","Developed an ecological systems account of development within nested environmental contexts.","Ecological systems; lifespan development"],
      ["Donald Hebb","Neuropsychology","Proposed influential ideas about cell assemblies and activity-dependent changes in neural connections.","Learning; synaptic plasticity"],
      ["Brenda Milner","Neuropsychology","Made foundational contributions to understanding memory systems through careful neuropsychological research.","Hippocampus; memory"],
      ["William James","Psychology","A foundational figure in American psychology whose work addressed consciousness, habit, emotion, and functionalism.","Functionalism; habit"],
      ["Lev Vygotsky","Developmental psychology","Emphasized social interaction, language, and cultural tools in cognitive development.","Sociocultural theory; scaffolding"],
      ["B. F. Skinner","Behaviour analysis","Developed experimental analyses of operant behaviour and the role of consequences in learning.","Operant conditioning; reinforcement"],
      ["Anna Freud","Psychoanalytic and developmental work","Contributed to child psychoanalysis and the study of psychological development and defensive processes.","Child development; defense mechanisms"],
      ["Michael Seto","Clinical and forensic psychology","Researches sexual interests, risk assessment, treatment, and prevention related to sexual offending and child sexual abuse.","Forensic psychology; prevention science"],
      ["Eleanor Gibson","Developmental psychology","Conducted influential research on perceptual development and learning, including visual cliff studies.","Perception; development"],
      ["Ivan Pavlov","Physiology and learning","His work on conditioned reflexes became foundational to experimental research on classical conditioning.","Conditioning; associative learning"],
      ["Edward Thorndike","Learning and educational psychology","Developed the law of effect from experimental work on learning and consequences.","Law of effect; operant learning"],
      ["Hermann Ebbinghaus","Memory research","Pioneered experimental studies of memory, including forgetting and savings in relearning.","Forgetting curve; memory"],
      ["Jean Piaget","Developmental psychology","Developed an influential theory of cognitive development based on observations of children's reasoning.","Schemas; cognitive development"],
      ["Mary Whiton Calkins","Psychology","Conducted research on memory and self-psychology and became an early woman president of the American Psychological Association.","Memory; history of psychology"],
      ["Mamie Phipps Clark","Developmental and social psychology","Conducted influential research on children's racial identity and the psychological effects of segregation with Kenneth Clark.","Social development; identity"],
      ["Kenneth Clark","Social psychology","Conducted influential research on the psychological effects of racial segregation with Mamie Phipps Clark.","Social development; segregation research"],
      ["Roger Sperry","Neuropsychology","Conducted split-brain research that advanced understanding of hemispheric specialization and interhemispheric communication.","Corpus callosum; lateralization"],
      ["Endel Tulving","Cognitive psychology","Advanced influential distinctions among episodic, semantic, and other memory systems.","Episodic memory; semantic memory"],
      ["Ulric Neisser","Cognitive psychology","Helped establish cognitive psychology and emphasized the study of cognition in everyday contexts.","Cognition; ecological validity"],
      ["Elizabeth Gould","Neuroscience","Conducted influential research on adult hippocampal neurogenesis and experience-related neural plasticity.","Hippocampus; neurogenesis"],
      ["John Bowlby","Developmental psychology","Developed attachment theory as an account of how early relationships and caregiving environments relate to development.","Attachment theory; developmental relationships"],
      ["Mary Main","Developmental and clinical psychology","Contributed to research on attachment organization and the Adult Attachment Interview, extending the study of attachment beyond infancy.","Adult Attachment Interview; attachment classification"],
      ["Carol Dweck","Motivation and social psychology","Researches beliefs about ability, motivation, achievement goals, and how people interpret challenge and feedback.","Implicit theories; motivation; achievement"],
      ["Daniel Kahneman","Cognitive psychology and decision science","Studied judgment and decision-making, including heuristics, biases, and prospect theory with Amos Tversky.","Heuristics; decision science; prospect theory"],
      ["Amos Tversky","Cognitive psychology and decision science","Conducted foundational research on judgment under uncertainty, heuristics, biases, and prospect theory with Daniel Kahneman.","Judgment; uncertainty; prospect theory"],
      ["Susan Fiske","Social psychology","Researches social cognition, stereotyping, prejudice, interpersonal perception, and the role of power in social relationships.","Social cognition; stereotyping; prejudice"],
      ["Anne Treisman","Cognitive psychology","Developed influential work on selective attention and feature integration in visual perception.","Selective attention; feature integration"],
      ["George A. Miller","Cognitive psychology","Helped establish information-processing approaches to cognition and made influential contributions to memory, language, and psycholinguistics.","Information processing; memory; language"],
      ["Aaron T. Beck","Clinical psychology","Developed the cognitive model of depression and helped establish cognitive therapy as an evidence-based psychotherapy approach.","Cognitive model; cognitive therapy"],
      ["Albert Ellis","Clinical psychology","Developed rational emotive behavior therapy and emphasized the role of beliefs in emotional and behavioral responses.","Rational emotive behavior therapy; beliefs"],
      ["Eric Kandel","Neuroscience","Conducted influential research on the cellular and molecular mechanisms of learning and memory.","Synaptic plasticity; learning; memory"],
      ["Patricia Goldman-Rakic","Neuroscience","Advanced understanding of prefrontal cortex organization and neural systems supporting working memory.","Prefrontal cortex; working memory"],
      ["Michael Gazzaniga","Cognitive neuroscience","Helped develop cognitive neuroscience through split-brain research and studies of hemispheric specialization.","Split-brain research; hemispheric specialization"],
      ["Elizabeth Phelps","Cognitive neuroscience","Researches emotion and memory, including learning, fear, extinction, and the neural systems involved in emotional processes.","Emotion; memory; fear learning"],
      ["Antonio Damasio","Neuroscience","Studies the relationships among emotion, decision-making, consciousness, and bodily processes.","Emotion; decision-making; somatic marker hypothesis"],
      ["Hazel Markus","Social and cultural psychology","Researches how culture and social context shape the self, identity, motivation, and psychological processes.","Culture; self; identity"],
      ["Claude Steele","Social psychology","Conducted influential research on stereotype threat, identity, and the effects of social context on performance and belonging.","Stereotype threat; identity; belonging"],
      ["Lisa Feldman Barrett","Psychology and affective science","Researches emotion, affect, concepts, and the ways predictive processes and context shape emotional experience.","Affective science; emotion; prediction"],
      ["Nancy Kanwisher","Cognitive neuroscience","Studies the organization of human visual and cognitive systems, including specialized cortical responses to faces and other categories.","Visual cognition; face perception; functional neuroimaging"],
      ["Anil Seth","Cognitive neuroscience","Researches consciousness, perception, and interoception, including predictive approaches to understanding conscious experience.","Consciousness; interoception; predictive processing"],
      ["Patricia S. Churchland","Philosophy and neuroscience","Works at the intersection of philosophy, neuroscience, and the study of the biological foundations of mind and behavior.","Neurophilosophy; neuroethics; mind-brain relations"] 
    ],
    cases: [
      ["Memory and the misinformation effect","Cognitive psychology","A classroom research vignette: participants see a brief event and later receive differently worded descriptions. Discuss how post-event information may influence recall.","Identify independent and dependent variables; consider demand characteristics; distinguish confidence from accuracy.","Do not infer that every memory is unreliable. Explain limits and alternative explanations."],
      ["Attention and divided-task performance","Cognitive psychology","A student alternates between a reading task and message notifications. Examine how task switching may affect speed and accuracy.","Define operational measures; identify confounds; propose a within-subject design.","Avoid treating a single classroom demonstration as a clinical assessment."],
      ["Stress, sleep, and learning","Health psychology","A fictional student reports difficulty concentrating during a demanding academic period with irregular sleep.","Map possible bidirectional relationships; identify confounds; propose ethical observational measures.","Do not diagnose from a vignette or assume one cause."],
      ["Neuropsychological memory profile","Neuropsychology","A fictional adult shows a selective difficulty learning new episodic information after a neurological event, while other abilities vary.","Discuss memory systems; consider assessment validity; distinguish localization from simplistic one-region explanations.","Real clinical interpretation requires qualified assessment and full history."],
      ["Group influence and decision-making","Social psychology","A fictional research team changes its public answer after hearing a confident majority opinion.","Distinguish conformity from informational influence; design an ethical replication.","Protect participants from coercion and debrief deception where applicable."],
      ["Intervention evaluation","Prevention science","A school evaluates a voluntary skills programme using baseline and follow-up measures, with a comparison group where feasible.","Specify outcomes; consider selection effects; plan transparent reporting.","Do not make causal claims beyond the design's evidence."],
      ["Longitudinal development","Developmental psychology","A research team follows a fictional cohort over several years to study changes in attention and learning.","Distinguish age, cohort, and period effects; plan retention and missing-data procedures.","Protect privacy over time and obtain appropriate consent or assent."],
      ["Cross-cultural measurement","Psychometrics","Researchers want to compare survey scores across language groups using a translated instrument.","Discuss translation, measurement invariance, sampling, and cultural context.","Avoid assuming a measure has identical meaning across groups without evidence."],
      ["Sleep and memory consolidation","Cognitive neuroscience","A fictional study compares memory performance after different sleep opportunities using a carefully controlled learning task.","Identify confounds; define delayed recall; distinguish association from mechanism.","Do not impose sleep deprivation or unsafe procedures on participants."],
      ["Researcher degrees of freedom","Research integrity","A team makes many analytic choices and reports only the analysis that supports its preferred prediction.","Discuss preregistration, transparent reporting, exploratory versus confirmatory analyses.","Report all relevant analyses and do not conceal inconvenient findings."],
      ["Selection bias in programme evaluation","Research methods","Participants who volunteer for an academic support programme differ at baseline from students who do not volunteer.","Identify selection effects; consider matching or adjusted analyses; state causal limits.","Do not deny access to support merely to create a control group."],
      ["Neurotransmission and medication claims","Neuroscience literacy","A media article claims that one neurotransmitter alone explains a complex behaviour.","Evaluate reductionism, circuit-level interactions, receptor diversity, and evidence quality.","Avoid translating a simplified model into individual diagnosis or treatment advice."],
      ["Publication bias and evidence synthesis","Research methods","A review finds many small studies with positive findings and few null results.","Discuss publication bias, preregistration, heterogeneity, and certainty of evidence.","Represent uncertainty and avoid overstating pooled conclusions."]
    ],
    library: [
      ["APA Style","Writing and citation guide","Official guidance for formatting academic papers, citations, references, and research reporting.","https://apastyle.apa.org/"],
      ["PubMed","Biomedical literature database","Search biomedical and life-sciences literature, including neuroscience and health research.","https://pubmed.ncbi.nlm.nih.gov/"],
      ["PubMed Central","Open full-text archive","A free archive of full-text biomedical and life-sciences journal literature.","https://pmc.ncbi.nlm.nih.gov/"],
      ["PsyArXiv","Psychology preprint repository","A repository for sharing preprints and other scholarly works in psychological science. Preprints may not be peer reviewed.","https://psyarxiv.com/"],
      ["OSF","Open science platform","Tools for managing projects, preregistrations, materials, and research outputs.","https://osf.io/"],
      ["Google Scholar","Scholarly search engine","Discover scholarly literature and follow citation trails. Check publication quality and version carefully.","https://scholar.google.com/"],
      ["National Institute of Mental Health","Research and public information","Research summaries and educational information about mental health and neuroscience.","https://www.nimh.nih.gov/"],
      ["National Institute of Neurological Disorders and Stroke","Neuroscience resource","Research and educational material on neurological conditions and nervous-system science.","https://www.ninds.nih.gov/"],
      ["Cochrane Library","Evidence synthesis","Systematic reviews and evidence resources for health interventions.","https://www.cochranelibrary.com/"],
      ["APA","Professional association","Professional resources, research publications, ethical guidance, and psychology information.","https://www.apa.org/"],
      ["APA Ethics Code","Research ethics and professional standards","The American Psychological Association's ethical principles and standards for psychologists. Use the current official version and relevant institutional policies.","https://www.apa.org/ethics/code"],
      ["APA Journal Article Reporting Standards","Research reporting guidance","Guidance for transparent reporting of quantitative, qualitative, and mixed-methods psychological research.","https://apastyle.apa.org/jars"],
      ["EQUATOR Network","Research reporting guidelines","A resource for reporting guidelines across health research designs, including CONSORT, STROBE, and PRISMA.","https://www.equator-network.org/"],
      ["ERIC","Education research database","A searchable database of education research, reports, and related resources.","https://eric.ed.gov/"],
      ["Directory of Open Access Journals","Open access journal directory","Discover open access scholarly journals. Evaluate each journal's scope, editorial practices, and quality.","https://doaj.org/"],
      ["Crossref","Scholarly metadata and DOI search","Find publication metadata and DOI records to help verify bibliographic details.","https://search.crossref.org/"],
      ["OpenStax Psychology","Open educational textbook","A free introductory psychology textbook for foundational learning and review.","https://openstax.org/details/books/psychology-2e"],
      ["National Library of Medicine","Medical information resources","Access biomedical databases and research information from the U.S. National Library of Medicine.","https://www.nlm.nih.gov/"],
      ["Center for Open Science","Open research practices","Resources supporting transparency, reproducibility, preregistration, and open research workflows.","https://www.cos.io/"],
      ["APA PsycNet","Psychology literature platform","Search psychology books, journals, and scholarly resources. Some materials require institutional access.","https://psycnet.apa.org/"]
    ]
  };

  const configs = {
    encyclopedia: {title:"Psychology Encyclopedia",subtitle:"Long-form explanations of psychological concepts, theories, and mechanisms.",data:records.encyclopedia,kind:"entry"},
    neuroscience: {title:"Neuroscience Center",subtitle:"Explore brain structures, neural systems, cells, and chemical signalling.",data:records.neuroscience,kind:"entry"},
    researchers: {title:"Researcher Database",subtitle:"Explore influential contributors across psychology, neuroscience, developmental science, research methods, and prevention science. Use the linked scholarly search to locate original publications and verify author identity.",data:records.researchers,kind:"researcher"},
    "case-studies": {title:"Case Study Library",subtitle:"Fictional educational vignettes for research reasoning. These are not clinical cases.",data:records.cases,kind:"case"},
    "academic-library": {title:"Academic Library",subtitle:"A curated gateway to scholarly databases, open repositories, and research guidance.",data:records.library,kind:"resource"},
    "knowledge-base": {title:"Knowledge Base",subtitle:"A cross-disciplinary reference index connecting concepts and related ideas.",data:records.encyclopedia.concat(records.neuroscience),kind:"entry"}
  };

  function card(item, kind) {
    const [title, category, description, extra, caution] = item;
    const article = document.createElement("article");
    article.className = "pnra-suite-card";
    const h = document.createElement("h3"); h.textContent = title;
    const tag = document.createElement("p"); tag.className = "pnra-suite-tag"; tag.textContent = category;
    const p = document.createElement("p"); p.textContent = description;
    article.append(tag,h,p);
    if (kind === "case") {
      const prompt = document.createElement("details");
      const summary = document.createElement("summary"); summary.textContent = "Analysis prompts and ethical considerations";
      const body = document.createElement("div"); body.className = "pnra-suite-detail";
      body.textContent = "Consider: " + extra + " Ethical note: " + caution;
      prompt.append(summary,body); article.append(prompt);
      const response=document.createElement("textarea");response.rows=4;response.placeholder="Write your research analysis here...";response.setAttribute("aria-label","Your analysis for "+title);
      const responseKey="case_response_"+title.toLowerCase().replace(/[^a-z0-9]+/g,"_");
      response.value=load(responseKey,"");
      const saveResponse=document.createElement("button");saveResponse.type="button";saveResponse.className="pnra-suite-button secondary";saveResponse.textContent="Save analysis";
      const saved=document.createElement("span");saved.className="pnra-suite-count";saved.setAttribute("aria-live","polite");
      saveResponse.addEventListener("click",()=>{save(responseKey,response.value);saved.textContent="Saved in this browser.";});
      article.append(response,saveResponse,saved);
    } else if (kind === "resource") {
      const a = document.createElement("a"); a.href = extra; a.target = "_blank"; a.rel = "noopener noreferrer"; a.textContent = "Visit resource";
      article.append(a);
    } else if (kind === "researcher") {
      if (extra) {
        const rel = document.createElement("p"); rel.className = "pnra-suite-related"; rel.textContent = "Research themes: " + extra; article.append(rel);
      }
      const a = document.createElement("a");
      a.href = "https://scholar.google.com/scholar?q=" + encodeURIComponent(title);
      a.target = "_blank"; a.rel = "noopener noreferrer";
      a.textContent = "Find scholarly publications";
      article.append(a);
    } else if (extra) {
      const rel = document.createElement("p"); rel.className = "pnra-suite-related"; rel.textContent = "Related: " + extra; article.append(rel);
    }
    return article;
  }

  function addStyles() {
    if ($("#pnra-suite-styles")) return;
    const style = document.createElement("style"); style.id = "pnra-suite-styles";
    style.textContent = `
      .pnra-workbench{margin:18px 0;padding:22px;border:1px solid var(--color-border);border-radius:12px;background:linear-gradient(135deg,var(--color-surface),var(--color-atlas-surface));box-shadow:var(--shadow-subtle)}
      .pnra-workbench-head{padding:4px 0 18px}.pnra-workbench-head h2{font-size:clamp(23px,3vw,34px);margin:5px 0 8px}.pnra-workbench-head p:last-child{max-width:78ch;color:var(--color-text-secondary)}
      .pnra-workbench-metrics{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin:12px 0 20px}
      .pnra-workbench-metric{padding:14px;border:1px solid var(--color-border);border-radius:9px;background:var(--color-surface);display:grid;gap:5px}.pnra-workbench-metric strong{font:700 25px var(--font-heading);color:var(--color-primary)}.pnra-workbench-metric span{font-size:11px;color:var(--color-text-secondary)}
      .pnra-planner-week{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:8px;margin:12px 0 20px}
      .pnra-planner-day{min-height:112px;padding:10px;border:1px solid var(--color-border);border-radius:9px;background:var(--color-surface);display:flex;flex-direction:column;gap:6px}.pnra-planner-day.is-today{border:2px solid var(--color-primary);background:var(--color-atlas-surface)}.pnra-planner-day strong{font:700 22px var(--font-heading)}.pnra-planner-day small{color:var(--color-text-secondary);font-size:10px}.pnra-planner-day-task{font-size:10px;padding:4px 5px;border-radius:4px;background:var(--color-atlas-surface);overflow-wrap:anywhere}
      .pnra-planner-focus,.pnra-stat-samples,.pnra-stat-explainer,.pnra-concept-canvas,.pnra-notebook-sidebar,.pnra-notebook-list,.pnra-notebook-editor,.pnra-research-launch{padding:18px;border:1px solid var(--color-border);border-radius:10px;background:var(--color-surface);margin:12px 0}.pnra-planner-focus select,.pnra-concept-canvas select,.pnra-notebook-list input{width:100%;max-width:560px;padding:10px;border:1px solid var(--color-border-dark);border-radius:6px;background:var(--color-form-bg);color:var(--color-text)}
      .pnra-workspace-tabs{display:flex;gap:8px;flex-wrap:wrap;padding:12px 0;border-bottom:1px solid var(--color-border);margin:10px 0 16px}.pnra-workspace-tab,.pnra-notebook-category{border:1px solid var(--color-border);border-radius:7px;padding:10px 13px;background:var(--color-surface);color:var(--color-text);cursor:pointer;font-weight:700;font-size:12px}.pnra-workspace-tab.is-active,.pnra-notebook-category.is-active{background:var(--color-primary);border-color:var(--color-primary);color:white}.pnra-workspace-view{min-width:0}.pnra-workspace-view[hidden]{display:none!important}
      .pnra-evidence-matrix{margin:16px 0;padding:16px;border:1px solid var(--color-border);border-radius:10px;background:var(--color-atlas-surface)}.pnra-evidence-matrix input{width:100%;padding:10px;border:1px solid var(--color-border-dark);border-radius:6px;background:var(--color-form-bg);color:var(--color-text)}.pnra-evidence-table{width:100%;border-collapse:collapse;margin-top:12px;font-size:12px;display:block;overflow-x:auto}.pnra-evidence-table th,.pnra-evidence-table td{padding:11px;text-align:left;vertical-align:top;border-bottom:1px solid var(--color-border);min-width:145px;max-width:290px}.pnra-evidence-table th{color:var(--color-primary);font-size:10px;text-transform:uppercase;letter-spacing:.06em}
      .pnra-concept-graph{margin:14px 0;padding:12px;border:1px solid var(--color-border);border-radius:10px;background:var(--color-atlas-surface);overflow-x:auto}.pnra-concept-graph svg{width:100%;min-width:580px;height:auto;display:block}.pnra-concept-node{fill:var(--color-surface);stroke:var(--color-primary);stroke-width:2}.pnra-concept-graph g{cursor:pointer}.pnra-concept-graph g:hover .pnra-concept-node,.pnra-concept-graph g:focus .pnra-concept-node{fill:var(--color-primary);stroke-width:3}.pnra-concept-graph g:hover text,.pnra-concept-graph g:focus text{fill:white}.pnra-concept-graph text{font:600 12px Arial,sans-serif;fill:var(--color-text)}
      .pnra-notebook-layout{display:grid;grid-template-columns:minmax(170px,.65fr) minmax(220px,1fr) minmax(260px,1.45fr);gap:12px;align-items:start}.pnra-notebook-sidebar,.pnra-notebook-list,.pnra-notebook-editor{margin:0;min-width:0}.pnra-notebook-categories{display:grid;gap:6px;margin-top:12px}.pnra-notebook-category{text-align:left}.pnra-notebook-entry{width:100%;display:grid;gap:7px;text-align:left;padding:13px;margin:7px 0;border:1px solid var(--color-border);border-radius:8px;background:var(--color-surface);color:var(--color-text);cursor:pointer}.pnra-notebook-entry:hover{border-color:var(--color-primary);transform:translateY(-1px)}.pnra-notebook-preview,.pnra-notebook-reading{font-size:12px;line-height:1.7;color:var(--color-text-secondary);white-space:pre-wrap;overflow-wrap:anywhere}.pnra-notebook-form{display:grid;gap:12px}.pnra-notebook-form label{display:grid;gap:6px;font-size:12px;font-weight:700}.pnra-notebook-form input,.pnra-notebook-form select,.pnra-notebook-form textarea{width:100%;padding:11px;border:1px solid var(--color-border-dark);border-radius:6px;background:var(--color-form-bg);color:var(--color-text);font:inherit}.pnra-notebook-form textarea{min-height:250px;resize:vertical}.pnra-notebook-welcome{margin-top:16px;padding:15px;border-left:3px solid var(--color-primary);background:var(--color-atlas-surface);color:var(--color-text-secondary);font-size:12px;line-height:1.8}
      @media(max-width:900px){.pnra-notebook-layout{grid-template-columns:1fr 1fr}.pnra-notebook-editor{grid-column:1/-1}.pnra-planner-week{grid-template-columns:repeat(4,minmax(0,1fr))}}
      @media(max-width:580px){.pnra-workbench-metrics{grid-template-columns:1fr 1fr}.pnra-planner-week{grid-template-columns:repeat(2,minmax(0,1fr))}.pnra-notebook-layout{grid-template-columns:1fr}.pnra-notebook-editor{grid-column:auto}.pnra-workspace-tabs{display:grid;grid-template-columns:1fr 1fr}}
      .pnra-suite-toolbar{display:flex;gap:10px;flex-wrap:wrap;margin:22px 0;padding:15px;border:1px solid var(--color-border);border-radius:8px;background:var(--color-surface)}
      .pnra-suite-toolbar input,.pnra-suite-toolbar select,.pnra-suite-form input,.pnra-suite-form textarea,.pnra-suite-form select{min-height:40px;padding:9px 11px;border:1px solid var(--color-border-dark);border-radius:5px;background:var(--color-form-bg);color:var(--color-text);font:13px Arial,sans-serif}
      .pnra-suite-toolbar input{flex:1;min-width:220px}
      .pnra-suite-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}
      .pnra-suite-card,.pnra-suite-panel{padding:17px;border:1px solid var(--color-border);border-radius:8px;background:var(--color-surface);box-shadow:var(--shadow-subtle)}
      .pnra-suite-card h3{font-size:17px;margin:5px 0 9px}.pnra-suite-card p{font-size:12px;line-height:1.7;color:var(--color-text-secondary)}
      .pnra-suite-tag{font:700 10px Arial,sans-serif;text-transform:uppercase;letter-spacing:.08em;color:var(--color-primary)!important}
      .pnra-suite-related{padding-top:9px;border-top:1px solid var(--color-border)}
      .pnra-suite-card a,.pnra-suite-panel a{color:var(--color-primary);font-weight:700;font-size:12px}
      .pnra-suite-card details{font-size:12px;line-height:1.65}.pnra-suite-card summary{cursor:pointer;font-weight:700}
      .pnra-suite-detail{padding:10px 0;color:var(--color-text-secondary)}
      .pnra-suite-count{margin:12px 0;color:var(--color-text-secondary);font-size:12px}
      .pnra-suite-form{display:grid;gap:10px;margin:18px 0;padding:18px;border:1px solid var(--color-border);border-radius:8px;background:var(--color-surface)}
      .pnra-suite-form label{display:grid;gap:5px;font-size:11px;font-weight:700;color:var(--color-text-secondary)}
      .pnra-suite-form textarea{min-height:100px;resize:vertical}
      .pnra-suite-button{width:max-content;padding:10px 15px;border:1px solid var(--color-primary);border-radius:5px;background:var(--color-primary);color:white;font:12px Arial,sans-serif;cursor:pointer}
      .pnra-suite-button.secondary{background:transparent;color:var(--color-primary)}
      .pnra-suite-row{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:12px 0;border-bottom:1px solid var(--color-border)}
      .pnra-suite-row p{margin:4px 0;font-size:12px;color:var(--color-text-secondary)}
      .pnra-suite-empty{padding:22px;border:1px dashed var(--color-border);border-radius:8px;color:var(--color-text-secondary)}
      .pnra-atlas-layout{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(230px,.7fr);gap:18px}
      .pnra-atlas-map{padding:15px;border:1px solid var(--color-border);border-radius:9px;background:var(--color-atlas-surface)}
      .pnra-atlas-map svg{width:100%;height:auto;display:block}
      .pnra-atlas-region{cursor:pointer;stroke:var(--color-atlas-region-stroke);stroke-width:2;fill:var(--color-atlas-region)}
      .pnra-atlas-region:hover,.pnra-atlas-region:focus{fill:var(--color-atlas-region-hover);outline:none}
      .pnra-atlas-info{padding:18px;border:1px solid var(--color-border);border-radius:9px;background:var(--color-surface)}
      .pnra-atlas-buttons{display:flex;gap:7px;flex-wrap:wrap;margin-top:14px}
      .pnra-stat-result{font:600 25px var(--font-heading);color:var(--color-primary)}
      .pnra-suite-check{display:flex;gap:8px;align-items:center;font-size:12px}
      @media(max-width:850px){.pnra-suite-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.pnra-atlas-layout{grid-template-columns:1fr}}
      @media(max-width:580px){.pnra-suite-grid{grid-template-columns:1fr}.pnra-suite-toolbar{display:grid}.pnra-suite-toolbar input{min-width:0}}
    `;
    style.textContent += `
      body.pnra-dark-academia .pnra-suite-toolbar input,body.pnra-dark-academia .pnra-suite-toolbar select,body.pnra-dark-academia .pnra-suite-form input,body.pnra-dark-academia .pnra-suite-form textarea,body.pnra-dark-academia .pnra-suite-form select,body.pnra-dark-academia .pnra-suite-card textarea,body.pnra-dark-academia #academic-library-app textarea{background:var(--color-form-bg);color:var(--color-text);border-color:var(--color-border-dark)}
      body.pnra-dark-academia input:not([type=checkbox]),body.pnra-dark-academia select,body.pnra-dark-academia textarea{background:var(--color-form-bg)!important;color:var(--color-text)!important;border-color:var(--color-border-dark)!important}
      body.pnra-dark-academia .pnra-exam-field select,body.pnra-dark-academia .pnra-exam-option{background:var(--color-form-bg);color:var(--color-text)}
      body.pnra-large-text{font-size:16px}
      body.pnra-large-text .pnra-suite-card p,body.pnra-large-text .pnra-suite-row p,body.pnra-large-text .pnra-suite-count,body.pnra-large-text .pnra-suite-form label{font-size:14px}
      body.pnra-reduced-motion *,body.pnra-reduced-motion *::before,body.pnra-reduced-motion *::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}
      body.pnra-reading-mode .page-section>p,body.pnra-reading-mode .page-section li,body.pnra-reading-mode .pnra-suite-panel p,body.pnra-reading-mode .cci-panel p{line-height:1.9!important}
      body.pnra-reading-mode .page-section>p,body.pnra-reading-mode .pnra-suite-panel p,body.pnra-reading-mode .cci-hero-intro{max-width:78ch}
      body[data-reading-width="narrow"] .page-section>.pnra-suite-panel,body[data-reading-width="narrow"] .page-section>#corcon-institute-app{max-width:920px;margin-left:auto;margin-right:auto}
      body[data-reading-width="standard"] .page-section>.pnra-suite-panel,body[data-reading-width="standard"] .page-section>#corcon-institute-app{max-width:1160px;margin-left:auto;margin-right:auto}
      body[data-reading-width="wide"] .page-section>.pnra-suite-panel,body[data-reading-width="wide"] .page-section>#corcon-institute-app{max-width:none}
      body.pnra-high-contrast :is(button,a,input,select,textarea,[tabindex]):focus-visible{outline:3px solid var(--color-primary)!important;outline-offset:3px!important}
      body.pnra-high-contrast .pnra-suite-panel,body.pnra-high-contrast .cci-panel,body.pnra-high-contrast .cci-project-card,body.pnra-high-contrast .cci-evidence-card{border-width:2px}
      body.pnra-high-contrast a:not(.corcon-institute-cta){text-decoration:underline;text-decoration-thickness:1.5px;text-underline-offset:2px}

    `;    document.head.appendChild(style);
  }

  function applyPreferences(prefs=load("preferences",{theme:"academia-light",largeText:false,reducedMotion:false,readingMode:false,readingWidth:"standard",highContrast:false})){
    const requested=prefs.theme==="dark"?"academia-dark":prefs.theme==="light"?"academia-light":prefs.theme;
    const selected=THEMES.find(theme=>theme.id===requested)||THEMES[0];
    document.body.dataset.theme=selected.id;
    document.body.classList.toggle("pnra-dark-academia",selected.mode==="dark");
    document.body.classList.toggle("pnra-large-text",!!prefs.largeText);
    document.body.classList.toggle("pnra-reduced-motion",!!prefs.reducedMotion);
    document.body.classList.toggle("pnra-reading-mode",!!prefs.readingMode);
    document.body.classList.toggle("pnra-high-contrast",!!prefs.highContrast);
    document.body.dataset.readingWidth=["narrow","standard","wide"].includes(prefs.readingWidth)?prefs.readingWidth:"standard";
    const themeColor=document.querySelector('meta[name="theme-color"]');
    if(themeColor)themeColor.setAttribute("content",selected.tokens["--color-primary"]);
  }

  function renderCatalogue(id, config) {
    const root = $("#" + id + "-app"); if (!root) return;
    root.replaceChildren();
    const toolbar = document.createElement("div"); toolbar.className = "pnra-suite-toolbar";
    const search = document.createElement("input"); search.type = "search"; search.placeholder = "Search " + config.title.toLowerCase() + "..."; search.setAttribute("aria-label", "Search " + config.title);
    const select = document.createElement("select");
    const categories = [...new Set(config.data.map(x=>x[1]))].sort();
    [["all","All categories"],...categories.map(x=>[x,x])].forEach(([v,t])=>{const o=document.createElement("option");o.value=v;o.textContent=t;select.append(o);});
    toolbar.append(search,select);
    const count = document.createElement("p"); count.className="pnra-suite-count";
    const grid = document.createElement("div"); grid.className="pnra-suite-grid";
    function update(){
      const q=search.value.toLowerCase(), cat=select.value;
      const found=config.data.filter(x=>(cat==="all"||x[1]===cat)&&x.slice(0,4).join(" ").toLowerCase().includes(q));
      count.textContent=found.length+" resources";
      grid.replaceChildren();
      if(!found.length){const p=document.createElement("p");p.className="pnra-suite-empty";p.textContent="No matches. Try a broader search or another category.";grid.append(p);}
      found.forEach(item=>grid.append(card(item,config.kind)));
    }
    search.addEventListener("input",update);select.addEventListener("change",update);
    root.append(toolbar,count,grid);update();
  }

  function makeForm(fields, submitLabel, onSubmit, initial = {}) {
    const form=document.createElement("form");form.className="pnra-suite-form";
    fields.forEach(field=>{
      const label=document.createElement("label");label.textContent=field.label;
      let input;
      if(field.type==="textarea"){input=document.createElement("textarea");}
      else if(field.type==="select"){input=document.createElement("select");(field.options||[]).forEach(option=>{const item=document.createElement("option");item.value=option.value;item.textContent=option.label;input.append(item);});}
      else {input=document.createElement("input");input.type=field.type||"text";}
      input.name=field.name;input.required=!!field.required;input.placeholder=field.placeholder||"";
      if(initial[field.name]!==undefined)input.value=initial[field.name];
      else if(field.type==="date")input.value=field.value||"";
      label.append(input);form.append(label);
    });
    const button=document.createElement("button");button.className="pnra-suite-button";button.type="submit";button.textContent=submitLabel;form.append(button);
    form.addEventListener("submit",e=>{e.preventDefault();const data=Object.fromEntries(new FormData(form).entries());onSubmit(data);form.reset();});
    return form;
  }

  function renderWorkspace(id, title, description, key, fields) {
    const root=$("#"+id+"-app");if(!root)return;root.replaceChildren();
    const form=makeForm(fields,"Save "+title.toLowerCase(),data=>{
      const list=load(key,[]);list.push({id:Date.now()+"-"+Math.random().toString(36).slice(2),...data,created:new Date().toISOString(),done:false});save(key,list);renderWorkspace(id,title,description,key,fields);
    });
    const listWrap=document.createElement("div");listWrap.className="pnra-suite-panel";
    const heading=document.createElement("h2");heading.textContent="Saved "+title.toLowerCase();
    const list=load(key,[]),search=document.createElement("input");search.type="search";search.placeholder="Search saved "+title.toLowerCase()+"...";search.setAttribute("aria-label","Search saved "+title);
    const count=document.createElement("p");count.className="pnra-suite-count";
    const listItems=document.createElement("div");
    listWrap.append(heading);
    if(!list.length){const p=document.createElement("p");p.className="pnra-suite-empty";p.textContent="Nothing saved yet. Use the form above to create your first item.";listWrap.append(p);}
    else listWrap.append(search,count,listItems);
    function draw(){
      const query=search.value.trim().toLowerCase();
      const visible=list.slice().reverse().filter(item=>Object.values(item).some(value=>String(value??"").toLowerCase().includes(query)));
      count.textContent=visible.length+" of "+list.length+" saved entries";
      listItems.replaceChildren();
      if(!visible.length){const empty=document.createElement("p");empty.className="pnra-suite-empty";empty.textContent="No saved entries match this search.";listItems.append(empty);}
      visible.forEach(item=>{
        const row=document.createElement("div");row.className="pnra-suite-row";
        const body=document.createElement("div");const h=document.createElement("strong");h.textContent=item.title||item.name||item.goal||"Untitled";const p=document.createElement("p");p.textContent=[item.category,item.date,item.description,item.notes,item.question,item.hypothesis,item.method].filter(Boolean).join(" · ");body.append(h,p);
        const actions=document.createElement("div");actions.className="pnra-suite-atlas-buttons";
        const edit=document.createElement("button");edit.className="pnra-suite-button secondary";edit.type="button";edit.textContent="Edit";
        const remove=document.createElement("button");remove.className="pnra-suite-button secondary";remove.type="button";remove.textContent="Delete";
        remove.addEventListener("click",()=>{save(key,load(key,[]).filter(x=>x.id!==item.id));renderWorkspace(id,title,description,key,fields);});
        let editor=null;
        edit.addEventListener("click",()=>{
          if(editor){editor.remove();editor=null;edit.textContent="Edit";return;}
          editor=makeForm(fields,"Save changes",data=>{
            const all=load(key,[]),index=all.findIndex(x=>x.id===item.id);
            if(index>=0)all[index]={...all[index],...data,updated:new Date().toISOString()};
            save(key,all);renderWorkspace(id,title,description,key,fields);
          },item);
          const cancel=document.createElement("button");cancel.type="button";cancel.className="pnra-suite-button secondary";cancel.textContent="Cancel";
          cancel.addEventListener("click",()=>{editor.remove();editor=null;edit.textContent="Edit";});
          editor.append(cancel);row.after(editor);edit.textContent="Close editor";
        });
        actions.append(edit,remove);row.append(body,actions);listItems.append(row);
      });
    }
    search.addEventListener("input",draw);if(list.length)draw();
    root.append(form,listWrap);
  }

  function renderAtlas(){
    const root=$("#brain-atlas-app");
    if(!root)return;
    root.replaceChildren();
    const intro=document.createElement("section");
    intro.className="pnra-suite-panel";
    const eyebrow=document.createElement("p");eyebrow.className="pnra-suite-count";eyebrow.textContent="INTERACTIVE 3D NEUROANATOMY";
    const heading=document.createElement("h2");heading.textContent="Explore the human brain with Hip";
    const description=document.createElement("p");description.textContent="Rotate the detailed 3D brain and select an individual structure. Hip O. Campus is CorCon's neuroscience guide, presenting each structure through a visual-novel dialogue with approachable explanations and deeper anatomical detail.";
    intro.append(eyebrow,heading,description);
    const viewer=document.createElement("div");viewer.id="pnra-brain-3d-viewer";
    const guide=document.createElement("section");guide.className="pnra-suite-panel";guide.style.marginTop="14px";
    const gh=document.createElement("h3");gh.textContent="How to explore";const ul=document.createElement("ul");
    ["Drag on the brain to rotate it.","Scroll to zoom in and out.","Click a visible anatomical structure to open Hip's visual-novel dialogue.","Use Next to move through Hip's explanation.","Choose Tell me more to open additional anatomical detail.","Use Reset view to return to the starting orientation.","The model is for learning anatomy, not clinical diagnosis or surgical planning."].forEach(t=>{const li=document.createElement("li");li.textContent=t;ul.append(li);});
    guide.append(gh,ul);
    root.append(intro,viewer,guide);
    if(window.PNRA3DBrain)window.PNRA3DBrain.mount(viewer);
    else{const note=document.createElement("p");note.textContent="The interactive 3D viewer is still loading. Refresh the page if it does not appear.";viewer.append(note);}
  }

  function renderStatistics(){
    const root=$("#statistics-app");if(!root)return;delete root.dataset.pnraEnhanced;root.replaceChildren();
    const panel=document.createElement("section");panel.className="pnra-suite-panel";
    const heading=document.createElement("h2");heading.textContent="Descriptive statistics workbench";
    const intro=document.createElement("p");intro.textContent="Enter numeric observations separated by commas, semicolons, spaces, or line breaks. Choose whether the data represent a sample or a complete population. Quartiles use the median-of-halves method.";
    const inputLabel=document.createElement("label");inputLabel.textContent="Numeric observations";
    const input=document.createElement("textarea");input.rows=5;input.placeholder="Example:\n4, 7, 7, 9, 12";input.setAttribute("aria-label","Numeric observations");inputLabel.append(input);
    const options=document.createElement("div");options.className="pnra-suite-form";
    const varianceLabel=document.createElement("label");varianceLabel.textContent="Variance and standard deviation";
    const varianceMode=document.createElement("select");varianceMode.setAttribute("aria-label","Choose sample or population statistics");
    [["sample","Sample statistics (n − 1)"],["population","Population statistics (N)"]].forEach(([value,label])=>{const option=document.createElement("option");option.value=value;option.textContent=label;varianceMode.append(option);});
    varianceLabel.append(varianceMode);options.append(varianceLabel);
    const calculateButton=document.createElement("button");calculateButton.type="button";calculateButton.className="pnra-suite-button";calculateButton.textContent="Calculate descriptive statistics";
    const results=document.createElement("div");results.className="pnra-stat-result";results.setAttribute("aria-live","polite");results.setAttribute("aria-atomic","true");
    const format=value=>Number.isFinite(value)?(Math.abs(value)>=100000||Math.abs(value)>0&&Math.abs(value)<0.0001?value.toExponential(3):Number(value.toFixed(4)).toString()):"Not defined";
    const parse=raw=>raw.trim()?raw.trim().split(/[,;\s]+/).filter(Boolean).map(Number):[];
    const median=values=>{if(!values.length)return null;const middle=Math.floor(values.length/2);return values.length%2?values[middle]:(values[middle-1]+values[middle])/2;};
    function metric(label,value){const card=document.createElement("article");card.className="pnra-suite-card";const name=document.createElement("p");name.className="pnra-suite-count";name.textContent=label;const number=document.createElement("strong");number.textContent=value;number.style.display="block";number.style.fontSize="20px";number.style.color="var(--color-heading)";card.append(name,number);return card;}
    function showError(message){results.replaceChildren();const note=document.createElement("p");note.textContent=message;note.setAttribute("role","alert");results.append(note);}
    function calculateDescriptives(){
      const values=parse(input.value);
      if(values.length<2){showError("Enter at least two numeric observations.");return;}
      if(values.length>5000){showError("For this browser-based workbench, use 5,000 observations or fewer at a time.");return;}
      if(values.some(value=>!Number.isFinite(value))){showError("Every entry must be a valid number. Check for stray words or separators.");return;}
      const sorted=values.slice().sort((a,b)=>a-b),n=values.length,mean=values.reduce((sum,value)=>sum+value,0)/n;
      const medianValue=median(sorted),lower=sorted.slice(0,Math.floor(n/2)),upper=sorted.slice(Math.ceil(n/2));
      const min=sorted[0],max=sorted[n-1],q1=lower.length?median(lower):min,q3=upper.length?median(upper):max,iqr=q3-q1,range=max-min;
      const squared=values.reduce((sum,value)=>sum+(value-mean)**2,0),denominator=varianceMode.value==="sample"?n-1:n;
      const variance=squared/denominator,sd=Math.sqrt(variance),sem=varianceMode.value==="sample"?sd/Math.sqrt(n):null;
      const tCritical95=[12.706,4.303,3.182,2.776,2.571,2.447,2.365,2.306,2.262,2.228,2.201,2.179,2.160,2.145,2.131,2.120,2.110,2.101,2.093,2.086,2.080,2.074,2.069,2.064,2.060,2.056,2.052,2.048,2.045,2.042];
      const critical=varianceMode.value==="sample"?(n-1<=30?tCritical95[n-2]:1.96):null;
      const ciMargin=sem===null?null:critical*sem;
      const ciText=ciMargin===null?"Not available in population mode":format(mean-ciMargin)+" to "+format(mean+ciMargin);
      const frequencies=new Map();values.forEach(value=>frequencies.set(value,(frequencies.get(value)||0)+1));
      const maxFrequency=Math.max(...frequencies.values()),modes=[...frequencies.entries()].filter(([,count])=>count===maxFrequency).map(([value])=>value);
      const modeText=maxFrequency===1?"No repeated mode":modes.map(format).join(", ");
      const lowerFence=q1-1.5*iqr,upperFence=q3+1.5*iqr,outliers=sorted.filter(value=>value<lowerFence||value>upperFence);
      const cv=mean>0?(sd/mean)*100:null;
      results.replaceChildren();
      const summary=document.createElement("p");summary.textContent="n = "+n+" · "+(varianceMode.value==="sample"?"Sample":"Population")+" variance convention";results.append(summary);
      const grid=document.createElement("div");grid.className="pnra-suite-grid";
      [
        ["Mean",format(mean)],["Median",format(medianValue)],["Mode",modeText],["Minimum",format(min)],["Maximum",format(max)],["Range",format(range)],
        ["First quartile (Q1)",format(q1)],["Third quartile (Q3)",format(q3)],["Interquartile range",format(iqr)],
        [varianceMode.value==="sample"?"Sample variance":"Population variance",format(variance)],
        [varianceMode.value==="sample"?"Sample standard deviation":"Population standard deviation",format(sd)],
        ["Standard error of the mean",sem===null?"Not shown in population mode":format(sem)],
        ["95% confidence interval for the mean",ciText],
        ["Coefficient of variation",cv===null?"Not meaningful here":format(cv)+"%"]
      ].forEach(([label,value])=>grid.append(metric(label,value)));
      results.append(grid);
      const outlierPanel=document.createElement("div");outlierPanel.className="pnra-suite-card";outlierPanel.style.marginTop="12px";
      const outlierHeading=document.createElement("strong");outlierHeading.textContent="1.5 × IQR screening";
      const outlierText=document.createElement("p");outlierText.textContent="Lower fence: "+format(lowerFence)+" · Upper fence: "+format(upperFence)+" · Observations outside the fences: "+(outliers.length?outliers.map(format).join(", "):"None");
      const outlierCaveat=document.createElement("p");outlierCaveat.textContent="This rule flags values for investigation; it does not prove that an observation is erroneous or should be removed.";
      outlierPanel.append(outlierHeading,outlierText,outlierCaveat);results.append(outlierPanel);
      const distribution=document.createElement("div");distribution.className="pnra-suite-card";distribution.style.marginTop="12px";
      const distributionHeading=document.createElement("h3");distributionHeading.textContent="Frequency distribution";
      const frequencyTable=document.createElement("table");frequencyTable.className="pnra-stat-frequency";
      const head=document.createElement("thead"),headerRow=document.createElement("tr");
      ["Interval","Frequency","Relative frequency"].forEach(label=>{const th=document.createElement("th");th.textContent=label;headerRow.append(th);});head.append(headerRow);frequencyTable.append(head);
      const body=document.createElement("tbody");
      const binCount=min===max?1:Math.min(10,Math.max(3,Math.ceil(Math.log2(n)+1)));
      const width=min===max?1:(max-min)/binCount,counts=Array(binCount).fill(0);
      sorted.forEach(value=>{const index=min===max?0:Math.min(binCount-1,Math.floor((value-min)/width));counts[index]++;});
      counts.forEach((count,index)=>{
        if(!count)return;
        const lowerBound=min+index*width,upperBound=min===max?max:min+(index+1)*width;
        const row=document.createElement("tr"),interval=document.createElement("td"),frequency=document.createElement("td"),relative=document.createElement("td");
        interval.textContent=min===max?format(min):format(lowerBound)+" to "+format(upperBound)+(index===binCount-1?" (inclusive)":"");
        frequency.textContent=String(count);relative.textContent=(count/n*100).toFixed(1)+"%";
        row.append(interval,frequency,relative);body.append(row);
      });
      frequencyTable.append(body);distribution.append(distributionHeading,frequencyTable);results.append(distribution);
      const method=document.createElement("p");method.className="pnra-suite-count";method.textContent="Quartiles use the median-of-halves convention. The sample 95% confidence interval uses two-sided t critical values through 30 degrees of freedom and a 1.96 large-sample approximation above that. Interpret intervals only when the sampling design and model assumptions are reasonable; an interval is not a probability statement about a fixed parameter.";
      results.append(method);
    }
    calculateButton.addEventListener("click",calculateDescriptives);
    panel.append(heading,intro,inputLabel,options,calculateButton,results);root.append(panel);

    const advanced=document.createElement("section");advanced.className="pnra-suite-panel";advanced.style.marginTop="16px";
    const advancedHeading=document.createElement("h2");advancedHeading.textContent="Association and group-difference tools";
    const mode=document.createElement("select");mode.setAttribute("aria-label","Choose statistical tool");
    [["correlation","Pearson correlation"],["effect","Cohen's d effect size"]].forEach(([value,label])=>{const option=document.createElement("option");option.value=value;option.textContent=label;mode.append(option);});
    const help=document.createElement("p");help.className="pnra-suite-count";
    const firstLabel=document.createElement("label");firstLabel.textContent="Dataset X or Group 1";
    const first=document.createElement("textarea");first.rows=3;first.placeholder="2, 4, 5, 7, 9";firstLabel.append(first);
    const secondLabel=document.createElement("label");secondLabel.textContent="Dataset Y or Group 2";
    const second=document.createElement("textarea");second.rows=3;second.placeholder="3, 5, 6, 8, 10";secondLabel.append(second);
    const advancedButton=document.createElement("button");advancedButton.type="button";advancedButton.className="pnra-suite-button";advancedButton.textContent="Calculate";
    const output=document.createElement("p");output.className="pnra-stat-result";output.setAttribute("aria-live","polite");
    const parseField=field=>parse(field.value);
    function setMode(){const correlation=mode.value==="correlation";secondLabel.hidden=!correlation;first.placeholder=correlation?"Dataset X: 2, 4, 5, 7, 9":"Group 1: 12, 14, 15, 16";help.textContent=correlation?"Enter paired observations in matching order, with at least three pairs. Pearson r describes linear association, not causation.":"Enter two independent groups with at least two observations each. Cohen's d expresses the mean difference in pooled-standard-deviation units.";output.textContent="";}
    mode.addEventListener("change",setMode);
    advancedButton.addEventListener("click",()=>{
      const x=parseField(first),y=parseField(second);
      if(x.length<2||x.length>5000||x.some(value=>!Number.isFinite(value))){output.textContent="Enter between 2 and 5,000 valid observations in the first dataset.";return;}
      if(mode.value==="correlation"){
        if(y.length!==x.length||y.length<3||y.some(value=>!Number.isFinite(value))){output.textContent="Enter two valid datasets with the same number of at least three paired observations.";return;}
        const mx=x.reduce((sum,value)=>sum+value,0)/x.length,my=y.reduce((sum,value)=>sum+value,0)/y.length;
        const numerator=x.reduce((sum,value,index)=>sum+(value-mx)*(y[index]-my),0);
        const dx=Math.sqrt(x.reduce((sum,value)=>sum+(value-mx)**2,0)),dy=Math.sqrt(y.reduce((sum,value)=>sum+(value-my)**2,0));
        if(!dx||!dy){output.textContent="Pearson correlation is undefined when either dataset has no variation.";return;}
        const r=Math.max(-1,Math.min(1,numerator/(dx*dy)));
        output.textContent="Pearson r = "+r.toFixed(4)+" · paired n = "+x.length+" · "+(r>0?"Positive":r<0?"Negative":"No")+" linear association.";
      }else{
        if(y.length<2||y.length>5000||y.some(value=>!Number.isFinite(value))){output.textContent="Enter between 2 and 5,000 valid observations in the second group.";return;}
        const mean=values=>values.reduce((sum,value)=>sum+value,0)/values.length;
        const sampleVariance=values=>values.reduce((sum,value)=>sum+(value-mean(values))**2,0)/(values.length-1);
        const pooled=Math.sqrt(((x.length-1)*sampleVariance(x)+(y.length-1)*sampleVariance(y))/(x.length+y.length-2));
        if(!pooled){output.textContent="Cohen's d is undefined when both groups have zero pooled variation.";return;}
        const d=(mean(x)-mean(y))/pooled;
        output.textContent="Cohen's d = "+d.toFixed(4)+" · Group 1 mean = "+mean(x).toFixed(3)+" · Group 2 mean = "+mean(y).toFixed(3)+". Positive values indicate a higher Group 1 mean.";
      }
    });
    const caution=document.createElement("p");caution.className="pnra-suite-count";caution.textContent="These tools do not perform hypothesis tests or establish causation. Check measurement quality, independence, distributional assumptions, outliers, and study design before interpreting a result.";
    advanced.append(advancedHeading,mode,help,firstLabel,secondLabel,advancedButton,output,caution);root.append(advanced);

    const guide=document.createElement("section");guide.className="pnra-suite-panel";guide.style.marginTop="16px";
    const guideHeading=document.createElement("h2");guideHeading.textContent="Statistical interpretation guide";
    const concepts=[
      ["Mean and median","The mean is the arithmetic average. The median is the middle ordered value and is less affected by extreme observations."],
      ["Variance and standard deviation","Variance measures squared dispersion. Standard deviation expresses spread in the original measurement units."],
      ["Standard error","The standard error describes the estimated sampling variability of a statistic under a sampling model. It is not the same as the standard deviation of individual observations."],
      ["Quartiles and IQR","Quartiles divide ordered data into sections. The interquartile range measures the spread of the middle half of observations."],
      ["Pearson correlation","Pearson r summarizes linear association. It can be sensitive to outliers and does not establish causation."],
      ["Cohen's d","Cohen's d is a standardized mean difference. Its practical meaning depends on context, measurement, and study design."],
      ["Confidence intervals","A confidence interval procedure has a stated long-run coverage rate under its assumptions. It is not a probability statement about a fixed parameter after observing one interval."]
    ];
    const guideGrid=document.createElement("div");guideGrid.className="pnra-suite-grid";
    concepts.forEach(([name,description])=>{const card=document.createElement("article");card.className="pnra-suite-card";const title=document.createElement("h3");title.textContent=name;const detail=document.createElement("p");detail.textContent=description;card.append(title,detail);guideGrid.append(card);});
    guide.append(guideHeading,guideGrid);root.append(guide);setMode();
  }

  function renderCitationBuilder(){
    const root=$("#academic-library-app");if(!root)return;
    const panel=document.createElement("section");panel.className="pnra-suite-panel corcon-reference-builder";panel.style.marginTop="18px";
    const h=document.createElement("h2");h.textContent="APA 7 reference builder";
    const intro=document.createElement("p");intro.textContent="Build draft references for common scholarly source types. Enter author names in APA order, separated by semicolons (for example: Smith, J. A.; Lee, R. B.). The preview formats the source title and container title where APA 7 requires italics. Always verify the final reference against the source and current APA guidance.";
    const form=document.createElement("form");form.className="pnra-suite-form";
    const typeLabel=document.createElement("label");typeLabel.textContent="Source type";
    const type=document.createElement("select");type.name="sourceType";
    const types=[
      ["journal","Journal article"],
      ["book","Book"],
      ["chapter","Chapter in an edited book"],
      ["webpage","Webpage"],
      ["report","Report"],
      ["dataset","Research dataset"],
      ["conference","Conference paper or presentation"]
    ];
    types.forEach(([value,labelText])=>{const option=document.createElement("option");option.value=value;option.textContent=labelText;type.append(option);});
    typeLabel.append(type);
    const fields={
      authors:{label:"Authors",placeholder:"Last, F. M.; Last, F. M.",required:true},
      year:{label:"Year or full date",placeholder:"2025 or 2025, March 14"},
      title:{label:"Work title (use sentence case)",placeholder:"Title of the work",required:true},
      journal:{label:"Journal title",placeholder:"Name of Journal"},
      volume:{label:"Volume",placeholder:"12"},
      issue:{label:"Issue",placeholder:"3"},
      pages:{label:"Page range or article number",placeholder:"100-118 or Article 123456"},
      bookTitle:{label:"Book title",placeholder:"Title of edited book"},
      editors:{label:"Editor(s)",placeholder:"Last, F. M.; Last, F. M."},
      edition:{label:"Edition",placeholder:"2nd ed."},
      publisher:{label:"Publisher or repository",placeholder:"Publisher name"},
      site:{label:"Website or conference name",placeholder:"Organization or conference"},
      reportNo:{label:"Report number",placeholder:"Report No. 24-001"},
      location:{label:"Conference location (optional)",placeholder:"City, State or online"},
      doi:{label:"DOI or URL",placeholder:"https://doi.org/..."}
    };
    const inputs={};
    const inputArea=document.createElement("div");inputArea.className="corcon-citation-fields";
    function makeField(name){
      const config=fields[name],label=document.createElement("label");label.textContent=config.label;
      const input=document.createElement("input");input.name=name;input.placeholder=config.placeholder;input.required=!!config.required;
      inputs[name]=input;label.append(input);return label;
    }
    const groups={
      journal:["authors","year","title","journal","volume","issue","pages","doi"],
      book:["authors","year","title","edition","publisher","doi"],
      chapter:["authors","year","title","editors","bookTitle","pages","publisher","doi"],
      webpage:["authors","year","title","site","doi"],
      report:["authors","year","title","reportNo","publisher","doi"],
      dataset:["authors","year","title","publisher","doi"],
      conference:["authors","year","title","site","location","doi"]
    };
    function drawFields(){
      inputArea.replaceChildren();
      Object.keys(inputs).forEach(key=>delete inputs[key]);
      const selected=groups[type.value]||groups.journal;
      selected.forEach(name=>inputArea.append(makeField(name)));
      const required=inputs.authors; if(required)required.required=true;
      if(inputs.title)inputs.title.required=true;
      const journalOnly=type.value==="journal";
      if(journalOnly&&inputs.journal)inputs.journal.required=true;
      if(type.value==="chapter"&&inputs.bookTitle)inputs.bookTitle.required=true;
      if(type.value==="book"&&inputs.publisher)inputs.publisher.required=true;
      if(type.value==="dataset"&&inputs.publisher)inputs.publisher.required=true;
      if(type.value==="webpage"&&inputs.site)inputs.site.required=false;
      if(type.value==="report"&&inputs.publisher)inputs.publisher.required=true;
    }
    type.addEventListener("change",drawFields);drawFields();
    const generate=document.createElement("button");generate.type="submit";generate.className="pnra-suite-button";generate.textContent="Generate reference";form.append(typeLabel,inputArea,generate);
    const previewHeading=document.createElement("h3");previewHeading.textContent="Formatted reference preview";
    const preview=document.createElement("div");preview.className="corcon-reference-preview";preview.setAttribute("aria-live","polite");
    const output=document.createElement("textarea");output.readOnly=true;output.rows=4;output.placeholder="Your formatted reference will appear here.";
    const copy=document.createElement("button");copy.type="button";copy.className="pnra-suite-button secondary";copy.textContent="Copy reference";copy.disabled=true;
    const saveButton=document.createElement("button");saveButton.type="button";saveButton.className="pnra-suite-button secondary";saveButton.textContent="Save reference";saveButton.disabled=true;
    const status=document.createElement("p");status.className="pnra-suite-count";status.setAttribute("aria-live","polite");
    let current="",currentType="";
    const value=name=>String(inputs[name]?.value||"").trim();
    function formatAuthors(raw){
      const authors=raw.split(";").map(part=>part.trim()).filter(Boolean);
      if(!authors.length)return "";
      if(authors.length===1)return authors[0];
      if(authors.length<=20)return authors.length===2?authors[0]+", & "+authors[1]:authors.slice(0,-1).join(", ")+", & "+authors[authors.length-1];
      return authors.slice(0,19).join(", ")+", … "+authors[authors.length-1];
    }
    function doiUrl(raw){
      const item=raw.trim();if(!item)return "";
      if(/^https?:\/\//i.test(item))return item;
      return "https://doi.org/"+item.replace(/^doi:\s*/i,"").replace(/^https?:\/\/doi\.org\//i,"");
    }
    function buildReference(){
      const author=formatAuthors(value("authors"));
      const year=value("year")||"n.d.";
      const title=value("title");
      const doi=doiUrl(value("doi"));
      const link=doi?" "+doi:"";
      const selected=type.value;
      if(selected==="journal"){
        const volume=value("volume"),issue=value("issue"),pages=value("pages");
        return author+" ("+year+"). "+title+". "+value("journal")+(volume?", "+volume:"")+(issue?"("+issue+")":"")+(pages?", "+pages:"")+"."+link;
      }
      if(selected==="book"){
        return author+" ("+year+"). "+title+(value("edition")?" ("+value("edition")+")":"")+". "+value("publisher")+"."+link;
      }
      if(selected==="chapter"){
        const editors=formatAuthors(value("editors"));
        const editorPart=editors?" In "+editors+" (Ed"+(editors.includes(";")?"s":"") +".), ":" In ";
        const book=value("bookTitle"),pages=value("pages");
        return author+" ("+year+"). "+title+"."+editorPart+book+(pages?" (pp. "+pages+")":"")+". "+value("publisher")+"."+link;
      }
      if(selected==="webpage"){
        const site=value("site");
        return author+" ("+year+"). "+title+"."+(site&&site.toLowerCase()!==author.toLowerCase()?" "+site+".":"")+(link?" "+doi:"");
      }
      if(selected==="report"){
        return author+" ("+year+"). "+title+(value("reportNo")?" ("+value("reportNo")+")":"")+". "+value("publisher")+"."+link;
      }
      if(selected==="dataset"){
        return author+" ("+year+"). "+title+" [Data set]. "+value("publisher")+"."+link;
      }
      if(selected==="conference"){
        return author+" ("+year+"). "+title+" [Conference presentation]. "+value("site")+(value("location")?", "+value("location"):"")+"."+link;
      }
      return "";
    }
    let currentHtml="";
    function renderPreview(){
      preview.replaceChildren();
      const p=document.createElement("p");
      const text=value=>p.append(document.createTextNode(value));
      const italic=value=>{const node=document.createElement("em");node.textContent=value;p.append(node);};
      const author=formatAuthors(value("authors"));
      const year=value("year")||"n.d.";
      const title=value("title");
      const doi=doiUrl(value("doi"));
      const selected=currentType;
      text(author+" ("+year+"). ");
      if(selected==="journal"){
        text(title+". ");italic(value("journal"));
        if(value("volume")){text(", ");italic(value("volume"));}
        if(value("issue"))text("("+value("issue")+")");
        if(value("pages"))text(", "+value("pages").replace(/(\\d)\\s*-\\s*(\\d)/g,"$1–$2"));
        text(".");
      }else if(selected==="book"){
        italic(title);
        if(value("edition"))text(" ("+value("edition")+")");
        text(". "+value("publisher")+".");
      }else if(selected==="chapter"){
        text(title+". In ");
        const editorCount=value("editors").split(";").map(item=>item.trim()).filter(Boolean).length;
        text(formatAuthors(value("editors"))+" (Ed"+(editorCount===1?"":"s")+".), ");
        italic(value("bookTitle"));
        if(value("pages"))text(" (pp. "+value("pages").replace(/(\\d)\\s*-\\s*(\\d)/g,"$1–$2")+")");
        text(". "+value("publisher")+".");
      }else if(selected==="webpage"){
        italic(title);text(".");
        if(value("site")&&value("site").toLowerCase()!==author.toLowerCase())text(" "+value("site")+".");
      }else if(selected==="report"){
        italic(title);
        if(value("reportNo"))text(" ("+value("reportNo")+")");
        text(". "+value("publisher")+".");
      }else if(selected==="dataset"){
        italic(title);text(" [Data set]. "+value("publisher")+".");
      }else if(selected==="conference"){
        italic(title);text(" [Conference presentation]. "+value("site"));
        if(value("location"))text(", "+value("location"));
        text(".");
      }
      if(doi){
        text(" ");
        const link=document.createElement("a");link.href=doi;link.textContent=doi;link.target="_blank";link.rel="noopener noreferrer";p.append(link);
      }
      currentHtml=p.innerHTML;
      preview.append(p);
      const note=document.createElement("p");note.className="corcon-reference-note";
      note.textContent="Italics are shown in the preview. The copy field contains plain text; verify source metadata, sentence case, DOI, and reference-list punctuation against APA 7.";
      preview.append(note);
    }
    form.addEventListener("submit",event=>{
      event.preventDefault();
      if(!form.reportValidity())return;
      current=buildReference();currentType=type.value;
      if(!current){status.textContent="Complete the required source fields first.";return;}
      output.value=current;renderPreview();copy.disabled=false;saveButton.disabled=false;
      status.textContent="Draft "+type.options[type.selectedIndex].text.toLowerCase()+" reference generated. Verify all source details and formatting against APA 7.";
    });
    copy.addEventListener("click",async()=>{
      try{
        if(navigator.clipboard?.write&&typeof ClipboardItem!=="undefined"){
          const item=new ClipboardItem({
            "text/html":new Blob([currentHtml],{type:"text/html"}),
            "text/plain":new Blob([current],{type:"text/plain"})
          });
          await navigator.clipboard.write([item]);
        }else{
          await navigator.clipboard.writeText(current);
        }
        status.textContent="Reference copied. Rich-text editors can preserve the italic formatting from the preview.";
      }catch(_){output.focus();output.select();status.textContent="Select the reference above and copy it manually.";}
    });
    saveButton.addEventListener("click",()=>{
      const saved=load("saved_citations",[]);
      if(!saved.some(item=>item.reference===current)){
        saved.push({id:Date.now(),reference:current,sourceType:currentType,created:new Date().toISOString()});
        save("saved_citations",saved);
      }
      status.textContent="Reference saved in this browser and signed-in workspace when account synchronization is enabled.";
      drawSaved();
    });
    const savedPanel=document.createElement("div");savedPanel.className="pnra-suite-panel";savedPanel.style.marginTop="14px";
    function drawSaved(){
      savedPanel.replaceChildren();const sh=document.createElement("h3");sh.textContent="Saved references";savedPanel.append(sh);
      const saved=load("saved_citations",[]);
      if(!saved.length){const empty=document.createElement("p");empty.className="pnra-suite-empty";empty.textContent="No references saved yet.";savedPanel.append(empty);}
      saved.slice().reverse().forEach(item=>{
        const row=document.createElement("div");row.className="pnra-suite-row";
        const textNode=document.createElement("p");textNode.textContent=item.reference;
        const del=document.createElement("button");del.type="button";del.className="pnra-suite-button secondary";del.textContent="Delete";
        del.addEventListener("click",()=>{save("saved_citations",load("saved_citations",[]).filter(x=>x.id!==item.id));drawSaved();});
        row.append(textNode,del);savedPanel.append(row);
      });
    }
    panel.append(h,intro,form,previewHeading,preview,output,copy,saveButton,status,savedPanel);root.append(panel);drawSaved();
  }

  function renderResearch(){
    renderWorkspace("research","research project","Plan a research project","research_projects",[
      {name:"title",label:"Project title",required:true,placeholder:"Working title"},
      {name:"question",label:"Research question",required:true,placeholder:"What relationship or process will you investigate?"},
      {name:"hypothesis",label:"Hypothesis",placeholder:"Your testable prediction"},
      {name:"method",label:"Design and methods",type:"textarea",placeholder:"Participants, variables, measures, procedure, and analysis"}
    ]);
    const root=$("#research-app");if(!root)return;delete root.dataset.pnraEnhanced;
    const toolkit=document.createElement("section");toolkit.className="pnra-suite-panel";toolkit.style.marginTop="16px";
    const h=document.createElement("h2");h.textContent="Research design builder";
    const intro=document.createElement("p");intro.textContent="Turn an early idea into a structured study outline. This is a planning aid, not ethics approval or a substitute for supervision.";
    const exportPanel=document.createElement("div");exportPanel.className="pnra-suite-panel";exportPanel.style.margin="14px 0";
    const exportHeading=document.createElement("h3");exportHeading.textContent="Research workspace backup";
    const exportDescription=document.createElement("p");exportDescription.className="pnra-suite-count";exportDescription.textContent="Export your research projects, designs, literature matrix, journal, milestones, data summaries, reading shelf, and symposium drafts as one JSON backup. The file may contain private notes and should be stored securely.";
    const exportButton=document.createElement("button");exportButton.type="button";exportButton.className="pnra-suite-button secondary";exportButton.textContent="Export research workspace backup";
    const exportStatus=document.createElement("p");exportStatus.className="pnra-suite-count";exportStatus.setAttribute("role","status");exportStatus.setAttribute("aria-live","polite");
    exportButton.addEventListener("click",()=>{
      const backup={
        schemaVersion:1,
        academy:"Cortex over Context (CorCon)",
        exportedAt:new Date().toISOString(),
        researchProjects:load("research_projects",[]),
        researchDesigns:load("research_designs",[]),
        literatureEvidence:load("research_evidence",[]),
        researchJournal:load("research_journal",[]),
        milestones:load("research_milestones",[]),
        dataAnalyses:load("research_data_analyses",[]),
        scholarlyResources:load("scholarly_resources",[]),
        symposiumDrafts:load("research_symposium_submissions",[])
      };
      downloadText("corcon-research-workspace-backup.json",JSON.stringify(backup,null,2),"application/json;charset=utf-8");
      exportStatus.textContent="Research workspace backup prepared. Keep the exported file somewhere private and secure.";
    });
    exportPanel.append(exportHeading,exportDescription,exportButton,exportStatus);
    const guide=document.createElement("div");guide.className="pnra-suite-grid";
    const guides=[
      ["Experimental","The researcher manipulates an independent variable and measures an outcome, with random assignment where feasible. Strong designs can support causal inference when well controlled."],
      ["Quasi-experimental","Compares conditions without full random assignment. Selection effects and pre-existing group differences must be considered."],
      ["Correlational","Measures variables as they naturally occur. Estimates association, not whether one variable causes another."],
      ["Cross-sectional","Collects data at one time point. Useful for describing a population or associations, but limited for studying change over time."],
      ["Longitudinal","Follows the same participants or units across multiple time points. Can study trajectories but must plan for attrition and repeated-measure effects."],
      ["Qualitative","Uses interviews, observations, documents, or other non-numeric material to examine meaning and context through systematic analysis."],
      ["Mixed methods","Integrates quantitative and qualitative evidence. The rationale for combining methods should be explicit."]
    ];
    guides.forEach(([name,desc])=>{const item=document.createElement("article");item.className="pnra-suite-card";const title=document.createElement("h3");title.textContent=name;const textNode=document.createElement("p");textNode.textContent=desc;item.append(title,textNode);guide.append(item);});
    const ethics=document.createElement("details");ethics.className="pnra-suite-panel";ethics.style.margin="14px 0";
    const ethicsTitle=document.createElement("summary");ethicsTitle.textContent="Research ethics and participant protection checklist";
    const ethicsText=document.createElement("p");ethicsText.textContent="Before collecting data, consider voluntary informed consent; age-appropriate assent and required guardian permission for minors; privacy and secure data handling; minimizing foreseeable risks; fair recruitment; the right to withdraw; careful use of deception and debriefing; accessibility; and independent ethics review when required. Do not recruit or collect sensitive information from people without appropriate oversight and approval.";
    ethics.append(ethicsTitle,ethicsText);
    const designForm=makeForm([
      {name:"title",label:"Study idea",required:true,placeholder:"A concise working title"},
      {name:"question",label:"Research question",required:true,placeholder:"What do you want to find out?"},
      {name:"population",label:"Population of interest",placeholder:"Who or what is being studied?"},
      {name:"predictor",label:"Predictor or independent variable",placeholder:"What factor or condition is being examined?"},
      {name:"outcome",label:"Outcome or dependent variable",placeholder:"What will be measured?"},
      {name:"design",label:"Proposed design",placeholder:"Experimental, correlational, longitudinal, qualitative, etc."},
      {name:"ethics",label:"Ethical considerations",type:"textarea",placeholder:"Consent, privacy, risk minimization, inclusion, data security, and review"}
    ],"Save study outline",data=>{
      const items=load("research_designs",[]);items.push({id:Date.now(),...data});save("research_designs",items);renderResearch();
    });
    const designList=document.createElement("div");designList.className="pnra-suite-panel";
    const lh=document.createElement("h3");lh.textContent="Saved study outlines";designList.append(lh);
    const designs=load("research_designs",[]);
    if(!designs.length){const empty=document.createElement("p");empty.className="pnra-suite-empty";empty.textContent="Your saved study outlines will appear here.";designList.append(empty);}
    designs.slice().reverse().forEach(item=>{
      const article=document.createElement("article");article.className="pnra-suite-row";
      const body=document.createElement("div");const title=document.createElement("strong");title.textContent=item.title;
      const summary=document.createElement("p");summary.textContent=[item.design,item.population,item.question].filter(Boolean).join(" · ");
      const details=document.createElement("details");const summaryLabel=document.createElement("summary");summaryLabel.textContent="View full design";
      const detail=document.createElement("p");detail.textContent=["Hypothesis variables: "+[item.predictor,item.outcome].filter(Boolean).join(" → "),"Ethics: "+(item.ethics||"Not yet specified")].join(" | ");
      details.append(summaryLabel,detail);body.append(title,summary,details);
      const del=document.createElement("button");del.type="button";del.className="pnra-suite-button secondary";del.textContent="Delete";
      del.addEventListener("click",()=>{save("research_designs",load("research_designs",[]).filter(x=>x.id!==item.id));renderResearch();});
      article.append(body,del);designList.append(article);
    });
    const evidencePanel=document.createElement("section");evidencePanel.className="pnra-suite-panel";evidencePanel.style.marginTop="16px";
    const evidenceHeading=document.createElement("h2");evidenceHeading.textContent="Literature review evidence matrix";
    const evidenceIntro=document.createElement("p");evidenceIntro.textContent="Record what a source actually reports before deciding how it informs your project. Separate the authors' findings from your interpretation, and never fill gaps by guessing.";
    const evidenceForm=makeForm([
      {name:"citation",label:"Author(s), year, and citation",required:true,placeholder:"Author, A. A. (Year). Article title. Journal..."},
      {name:"title",label:"Source title",required:true,placeholder:"Full article or chapter title"},
      {name:"question",label:"Research question or purpose",required:true,placeholder:"What did the researchers investigate?"},
      {name:"design",label:"Design, sample, and measures",type:"textarea",placeholder:"Study design, participant/sample characteristics, measures, and context"},
      {name:"findings",label:"Main findings",type:"textarea",required:true,placeholder:"Summarize only what the source reports. Include relevant statistics when appropriate."},
      {name:"limitations",label:"Limitations and cautions",type:"textarea",placeholder:"Limitations acknowledged by the authors and any additional methodological cautions"},
      {name:"relevance",label:"Relevance to your project",type:"textarea",placeholder:"How does this source support, challenge, or refine your question or hypothesis?"},
      {name:"identifier",label:"DOI or source URL",placeholder:"https://doi.org/..."}
    ],"Add source to evidence matrix",data=>{
      const items=load("research_evidence",[]);
      items.push({id:Date.now(),...data,addedAt:new Date().toISOString()});
      save("research_evidence",items);
      renderResearch();
    });
    const evidenceList=document.createElement("div");evidenceList.className="pnra-suite-grid";
    const evidenceItems=load("research_evidence",[]);
    if(!evidenceItems.length){
      const empty=document.createElement("p");empty.className="pnra-suite-empty";empty.textContent="Your reviewed sources will appear here as you build your literature review.";
      evidenceList.append(empty);
    }
    evidenceItems.slice().reverse().forEach(item=>{
      const card=document.createElement("article");card.className="pnra-suite-card";
      const title=document.createElement("h3");title.textContent=item.title;
      const citation=document.createElement("p");citation.className="pnra-suite-count";citation.textContent=item.citation;
      const question=document.createElement("p");question.textContent="Research purpose: "+(item.question||"Not recorded");
      const findings=document.createElement("p");findings.textContent="Findings: "+(item.findings||"Not recorded");
      const details=document.createElement("details");
      const summary=document.createElement("summary");summary.textContent="Methods, limitations, and relevance";
      const detail=document.createElement("div");
      [["Design and sample",item.design],["Limitations",item.limitations],["Project relevance",item.relevance],["DOI or URL",item.identifier]].forEach(([label,value])=>{
        const p=document.createElement("p");p.textContent=label+": "+(value||"Not recorded");detail.append(p);
      });
      details.append(summary,detail);
      const remove=document.createElement("button");remove.type="button";remove.className="pnra-suite-button secondary";remove.textContent="Remove source";
      remove.addEventListener("click",()=>{save("research_evidence",load("research_evidence",[]).filter(x=>x.id!==item.id));renderResearch();});
      card.append(title,citation,question,findings,details,remove);evidenceList.append(card);
    });
    evidencePanel.append(evidenceHeading,evidenceIntro,evidenceForm,evidenceList);
    const projects=load("research_projects",[]);
    const journalPanel=document.createElement("section");journalPanel.className="pnra-suite-panel";journalPanel.style.marginTop="16px";
    const journalHeading=document.createElement("h2");journalHeading.textContent="Research journal";
    const journalIntro=document.createElement("p");journalIntro.className="pnra-suite-count";journalIntro.textContent="Keep a dated record of decisions, questions, literature insights, methodological changes, and reflections. Entries remain part of your private workspace.";
    const journalForm=makeForm([
      {name:"projectId",label:"Related research project",type:"select",options:[{value:"",label:"General research note"},...projects.map(p=>({value:String(p.id),label:p.title||"Untitled project"}))]},
      {name:"date",label:"Entry date",type:"date",value:new Date().toISOString().slice(0,10)},
      {name:"kind",label:"Entry type",type:"select",options:[{value:"Research question",label:"Research question"},{value:"Literature insight",label:"Literature insight"},{value:"Method decision",label:"Method decision"},{value:"Reflection",label:"Reflection"},{value:"Next step",label:"Next step"}]},
      {name:"entry",label:"Journal entry",type:"textarea",required:true,placeholder:"What did you learn, decide, question, or change? Record the reasoning and any sources."}
    ],"Save journal entry",data=>{
      const items=load("research_journal",[]);items.push({id:Date.now()+"-"+Math.random().toString(36).slice(2),...data,createdAt:new Date().toISOString()});save("research_journal",items);renderResearch();
    });
    const journalList=document.createElement("div");journalList.className="pnra-suite-grid";
    const journalItems=load("research_journal",[]);
    if(!journalItems.length){const empty=document.createElement("p");empty.className="pnra-suite-empty";empty.textContent="Your research journal is ready for its first entry.";journalList.append(empty);}
    journalItems.slice().reverse().forEach(item=>{
      const card=document.createElement("article");card.className="pnra-suite-card";
      const meta=document.createElement("p");meta.className="pnra-suite-tag";meta.textContent=[item.date,item.kind].filter(Boolean).join(" · ");
      const project=projects.find(p=>String(p.id)===String(item.projectId));
      const title=document.createElement("h3");title.textContent=project?.title||"General research note";
      const body=document.createElement("p");body.textContent=item.entry;
      const remove=document.createElement("button");remove.type="button";remove.className="pnra-suite-button secondary";remove.textContent="Delete entry";
      remove.addEventListener("click",()=>{save("research_journal",load("research_journal",[]).filter(x=>x.id!==item.id));renderResearch();});
      card.append(meta,title,body,remove);journalList.append(card);
    });
    journalPanel.append(journalHeading,journalIntro,journalForm,journalList);
    const milestonePanel=document.createElement("section");milestonePanel.className="pnra-suite-panel";milestonePanel.style.marginTop="16px";
    const milestoneHeading=document.createElement("h2");milestoneHeading.textContent="Research milestones";
    const milestoneIntro=document.createElement("p");milestoneIntro.className="pnra-suite-count";milestoneIntro.textContent="Break a project into manageable checkpoints. Dates are planning targets, not deadlines imposed by the Academy.";
    const milestoneForm=makeForm([
      {name:"projectId",label:"Related research project",type:"select",options:[{value:"",label:"General milestone"},...projects.map(p=>({value:String(p.id),label:p.title||"Untitled project"}))]},
      {name:"title",label:"Milestone",required:true,placeholder:"e.g., Complete preliminary literature search"},
      {name:"dueDate",label:"Target date",type:"date"},
      {name:"status",label:"Status",type:"select",options:[{value:"Planned",label:"Planned"},{value:"In progress",label:"In progress"},{value:"Completed",label:"Completed"}]}
    ],"Add milestone",data=>{
      const items=load("research_milestones",[]);items.push({id:Date.now()+"-"+Math.random().toString(36).slice(2),...data,createdAt:new Date().toISOString()});save("research_milestones",items);renderResearch();
    });
    const milestoneList=document.createElement("div");milestoneList.className="pnra-suite-panel";
    const milestones=load("research_milestones",[]);
    if(!milestones.length){const empty=document.createElement("p");empty.className="pnra-suite-empty";empty.textContent="No milestones yet. Add a first checkpoint above.";milestoneList.append(empty);}
    milestones.slice().sort((a,b)=>(a.dueDate||"9999").localeCompare(b.dueDate||"9999")).forEach(item=>{
      const row=document.createElement("div");row.className="pnra-suite-row";
      const body=document.createElement("div");const title=document.createElement("strong");title.textContent=item.title;
      const project=projects.find(p=>String(p.id)===String(item.projectId));
      const meta=document.createElement("p");meta.textContent=[project?.title||"General",item.dueDate||"No target date",item.status||"Planned"].join(" · ");
      body.append(title,meta);
      const controls=document.createElement("div");controls.style.display="flex";controls.style.gap="6px";controls.style.flexWrap="wrap";
      const status=document.createElement("select");status.setAttribute("aria-label","Milestone status for "+item.title);
      ["Planned","In progress","Completed"].forEach(value=>{const option=document.createElement("option");option.value=value;option.textContent=value;option.selected=(item.status||"Planned")===value;status.append(option);});
      status.addEventListener("change",()=>{const all=load("research_milestones",[]),target=all.find(x=>x.id===item.id);if(target)target.status=status.value;save("research_milestones",all);renderResearch();});
      const remove=document.createElement("button");remove.type="button";remove.className="pnra-suite-button secondary";remove.textContent="Delete";
      remove.addEventListener("click",()=>{save("research_milestones",load("research_milestones",[]).filter(x=>x.id!==item.id));renderResearch();});
      controls.append(status,remove);row.append(body,controls);milestoneList.append(row);
    });
    milestonePanel.append(milestoneHeading,milestoneIntro,milestoneForm,milestoneList);

    const dataLab=document.createElement("section");dataLab.className="pnra-suite-panel";dataLab.style.marginTop="16px";
    const dataTitle=document.createElement("h2");dataTitle.textContent="Research Data Lab";
    const dataIntro=document.createElement("p");dataIntro.textContent="Calculate descriptive statistics and Pearson correlation for practice datasets. Use fictional, public, or properly de-identified data only. Correlation describes association, not causation; this tool does not replace a planned statistical analysis.";
    const dataForm=document.createElement("form");dataForm.className="pnra-suite-form";
    const dataInputs={};
    [["name","Dataset name","input","Practice dataset"],["x","Variable X values","textarea","Numbers separated by commas, spaces, semicolons, or new lines."],["y","Variable Y values (optional)","textarea","For correlation, enter the same number of paired observations as X."]].forEach(([key,label,tag,placeholder])=>{
      const wrap=document.createElement("label");wrap.textContent=label;
      const input=document.createElement(tag);if(tag==="input")input.type="text";input.placeholder=placeholder;input.name=key;input.required=key==="x";if(tag==="textarea")input.rows=3;dataInputs[key]=input;wrap.append(input);dataForm.append(wrap);
    });
    const dataSubmit=document.createElement("button");dataSubmit.type="submit";dataSubmit.className="pnra-suite-button";dataSubmit.textContent="Analyze dataset";dataForm.append(dataSubmit);
    const dataStatus=document.createElement("p");dataStatus.className="pnra-suite-count";dataStatus.setAttribute("aria-live","polite");
    const dataList=document.createElement("div");dataList.className="pnra-suite-grid";
    const parseSeries=raw=>{const parts=String(raw||"").trim().split(/[\s,;]+/).filter(Boolean);if(parts.length<2||parts.length>500)return {error:"Enter 2 to 500 numeric observations."};const values=parts.map(Number);if(values.some(value=>!Number.isFinite(value)))return {error:"Every observation must be a valid number."};return {values};};
    const summarize=values=>{const sorted=values.slice().sort((a,b)=>a-b),mean=values.reduce((a,b)=>a+b,0)/values.length,median=sorted.length%2?sorted[(sorted.length-1)/2]:(sorted[sorted.length/2-1]+sorted[sorted.length/2])/2,variance=values.reduce((sum,v)=>sum+(v-mean)**2,0)/(values.length-1);return {n:values.length,mean,median,min:sorted[0],max:sorted[sorted.length-1],sampleSD:Math.sqrt(variance)};};
    const number=value=>Number.isFinite(value)?value.toFixed(3):"N/A";
    const drawData=()=>{dataList.replaceChildren();const saved=load("research_data_analyses",[]);if(!saved.length){const empty=document.createElement("p");empty.className="pnra-suite-empty";empty.textContent="Saved dataset summaries will appear here.";dataList.append(empty);}saved.slice().reverse().forEach(item=>{const card=document.createElement("article");card.className="pnra-suite-card";const title=document.createElement("h3");title.textContent=item.name;const stats=document.createElement("p");stats.textContent="n = "+item.summary.n+" · Mean "+number(item.summary.mean)+" · Median "+number(item.summary.median)+" · Sample SD "+number(item.summary.sampleSD);const corr=document.createElement("p");corr.textContent=item.correlation===null?"Descriptive statistics only.":"Pearson r = "+number(item.correlation)+" · Association does not establish causation.";const remove=document.createElement("button");remove.type="button";remove.className="pnra-suite-button secondary";remove.textContent="Delete summary";remove.addEventListener("click",()=>{save("research_data_analyses",load("research_data_analyses",[]).filter(x=>x.id!==item.id));drawData();});card.append(title,stats,corr,remove);dataList.append(card);});};
    dataForm.addEventListener("submit",event=>{event.preventDefault();const x=parseSeries(dataInputs.x.value);if(x.error){dataStatus.textContent=x.error;return;}const summary=summarize(x.values);let correlation=null;if(dataInputs.y.value.trim()){const y=parseSeries(dataInputs.y.value);if(y.error){dataStatus.textContent="Variable Y: "+y.error;return;}if(y.values.length!==x.values.length){dataStatus.textContent="X and Y must have the same number of paired observations.";return;}if(x.values.length<3){dataStatus.textContent="At least three paired observations are required for correlation.";return;}const meanY=y.values.reduce((a,b)=>a+b,0)/y.values.length,numerator=x.values.reduce((sum,value,index)=>sum+(value-summary.mean)*(y.values[index]-meanY),0),dx=Math.sqrt(x.values.reduce((sum,value)=>sum+(value-summary.mean)**2,0)),dy=Math.sqrt(y.values.reduce((sum,value)=>sum+(value-meanY)**2,0));if(!dx||!dy){dataStatus.textContent="Correlation is undefined when either variable has no variation.";return;}correlation=numerator/(dx*dy);}const saved=load("research_data_analyses",[]);saved.push({id:Date.now()+"-"+Math.random().toString(36).slice(2),name:dataInputs.name.value.trim()||"Practice dataset",summary,correlation,createdAt:new Date().toISOString()});save("research_data_analyses",saved);dataStatus.textContent="Summary saved. Raw observations are not stored.";dataForm.reset();drawData();});
    dataLab.append(dataTitle,dataIntro,dataForm,dataStatus,dataList);drawData();

    const resourcePanel=document.createElement("section");resourcePanel.className="pnra-suite-panel";resourcePanel.style.marginTop="16px";
    const resourceTitle=document.createElement("h2");resourceTitle.textContent="Scholarly Resource Shelf";
    const resourceIntro=document.createElement("p");resourceIntro.textContent="Maintain a curated reading list of journal articles, books, reports, datasets, and lectures. Check publication details, research quality, and relevance before citing a source.";
    const resourceForm=makeForm([{name:"type",label:"Resource type",type:"select",options:[{value:"Journal article",label:"Journal article"},{value:"Book or chapter",label:"Book or chapter"},{value:"Research report",label:"Research report"},{value:"Dataset",label:"Dataset"},{value:"Lecture or video",label:"Lecture or video"},{value:"Other",label:"Other"}]},{name:"title",label:"Title",required:true},{name:"author",label:"Author or organization"},{name:"year",label:"Publication year"},{name:"url",label:"DOI or source URL"},{name:"note",label:"Research note",type:"textarea"}],"Save scholarly resource",data=>{const saved=load("scholarly_resources",[]);saved.push({id:Date.now()+"-"+Math.random().toString(36).slice(2),...data,createdAt:new Date().toISOString()});save("scholarly_resources",saved);renderResearch();});
    const resourceList=document.createElement("div");resourceList.className="pnra-suite-grid";const resources=load("scholarly_resources",[]);
    if(!resources.length){const empty=document.createElement("p");empty.className="pnra-suite-empty";empty.textContent="Your reading list is empty.";resourceList.append(empty);}
    resources.slice().reverse().forEach(item=>{const card=document.createElement("article");card.className="pnra-suite-card";const type=document.createElement("p");type.className="pnra-suite-tag";type.textContent=item.type||"Resource";const title=document.createElement("h3");title.textContent=item.title;const meta=document.createElement("p");meta.textContent=[item.author,item.year].filter(Boolean).join(" · ");const note=document.createElement("p");note.textContent=item.note||"No note added.";card.append(type,title,meta,note);if(item.url){let value=String(item.url).trim();if(/^10\./.test(value))value="https://doi.org/"+value;try{const parsed=new URL(value);if(["http:","https:"].includes(parsed.protocol)){const link=document.createElement("a");link.href=parsed.href;link.target="_blank";link.rel="noopener noreferrer";link.textContent="Open source";card.append(link);}}catch(_){}}const remove=document.createElement("button");remove.type="button";remove.className="pnra-suite-button secondary";remove.textContent="Remove resource";remove.addEventListener("click",()=>{save("scholarly_resources",load("scholarly_resources",[]).filter(x=>x.id!==item.id));renderResearch();});card.append(remove);resourceList.append(card);});
    resourcePanel.append(resourceTitle,resourceIntro,resourceForm,resourceList);

    const symposiumPanel=document.createElement("section");symposiumPanel.className="pnra-suite-panel";symposiumPanel.style.marginTop="16px";
    const symposiumTitle=document.createElement("h2");symposiumTitle.textContent="Research Symposium";
    const symposiumIntro=document.createElement("p");symposiumIntro.textContent="Prepare a research abstract or presentation outline. Label proposed methods and anticipated results clearly, and never present uncollected data as findings.";
    const symposiumForm=makeForm([{name:"title",label:"Presentation title",required:true},{name:"track",label:"Academic track",type:"select",options:[{value:"Psychology",label:"Psychology"},{value:"Neuroscience",label:"Neuroscience"},{value:"Research Methods",label:"Research Methods"},{value:"Clinical Science",label:"Clinical Science"},{value:"Forensic Psychology",label:"Forensic Psychology"},{value:"Interdisciplinary",label:"Interdisciplinary"}]},{name:"question",label:"Research question or purpose",type:"textarea",required:true},{name:"method",label:"Methodology or proposed approach",type:"textarea",required:true},{name:"findings",label:"Findings or anticipated results (label which)",type:"textarea",required:true},{name:"limitations",label:"Limitations and next steps",type:"textarea"},{name:"ethics",label:"Ethical considerations",type:"textarea"},{name:"status",label:"Status",type:"select",options:[{value:"Proposal",label:"Proposal"},{value:"In progress",label:"In progress"},{value:"Ready to present",label:"Ready to present"},{value:"Presented",label:"Presented"}]}],"Save symposium draft",data=>{const saved=load("research_symposium_submissions",[]);saved.push({id:Date.now()+"-"+Math.random().toString(36).slice(2),...data,createdAt:new Date().toISOString()});save("research_symposium_submissions",saved);renderResearch();});
    const symposiumList=document.createElement("div");symposiumList.className="pnra-suite-grid";const submissions=load("research_symposium_submissions",[]);
    if(!submissions.length){const empty=document.createElement("p");empty.className="pnra-suite-empty";empty.textContent="No symposium drafts yet.";symposiumList.append(empty);}
    submissions.slice().reverse().forEach(item=>{const card=document.createElement("article");card.className="pnra-suite-card";const meta=document.createElement("p");meta.className="pnra-suite-tag";meta.textContent=[item.track,item.status].filter(Boolean).join(" · ");const title=document.createElement("h3");title.textContent=item.title;const detail=document.createElement("p");detail.textContent="Question: "+item.question+" | Method: "+item.method+" | Findings / anticipated results: "+item.findings;const exportButton=document.createElement("button");exportButton.type="button";exportButton.className="pnra-suite-button secondary";exportButton.textContent="Export outline";exportButton.addEventListener("click",()=>{const markdown="# "+item.title+"\n\n**Track:** "+item.track+"\n**Status:** "+item.status+"\n\n## Research question\n"+item.question+"\n\n## Methodology\n"+item.method+"\n\n## Findings or anticipated results\n"+item.findings+"\n\n## Limitations and next steps\n"+(item.limitations||"Not specified")+"\n\n## Ethical considerations\n"+(item.ethics||"Not specified")+"\n";const blob=new Blob([markdown],{type:"text/markdown;charset=utf-8"});const url=URL.createObjectURL(blob);const link=document.createElement("a");link.href=url;link.download="corcon-symposium-outline.md";link.click();URL.revokeObjectURL(url);});const remove=document.createElement("button");remove.type="button";remove.className="pnra-suite-button secondary";remove.textContent="Delete draft";remove.addEventListener("click",()=>{save("research_symposium_submissions",load("research_symposium_submissions",[]).filter(x=>x.id!==item.id));renderResearch();});card.append(meta,title,detail,exportButton,remove);symposiumList.append(card);});
    symposiumPanel.append(symposiumTitle,symposiumIntro,symposiumForm,symposiumList);
    toolkit.append(h,intro,exportPanel,guide,ethics,designForm,designList,evidencePanel,journalPanel,milestonePanel,dataLab,resourcePanel,symposiumPanel);root.append(toolkit);
  }

  function renderMaps(){
    const root=$("#concept-maps-app");if(!root)return;delete root.dataset.pnraEnhanced;root.replaceChildren();
    root.append(makeForm([{name:"title",label:"Map title",required:true},{name:"concepts",label:"Concepts (separate with commas)",required:true},{name:"relationship",label:"How are they connected?",type:"textarea",required:true}], "Create concept map",data=>{
      const maps=load("concept_maps",[]);maps.push({id:Date.now(),...data});save("concept_maps",maps);renderMaps();
    }));
    const maps=load("concept_maps",[]);const grid=document.createElement("div");grid.className="pnra-suite-grid";
    maps.slice().reverse().forEach(map=>{
      const box=document.createElement("article");box.className="pnra-suite-card";const h=document.createElement("h3");h.textContent=map.title;const p=document.createElement("p");p.textContent=map.relationship;const nodes=document.createElement("div");nodes.className="pnra-suite-atlas-buttons";
      const terms=map.concepts.split(",").map(x=>x.trim()).filter(Boolean);
      terms.forEach((term,index)=>{const chip=document.createElement("span");chip.className="pnra-suite-tag";chip.textContent=term;nodes.append(chip);if(index<terms.length-1){const arrow=document.createElement("span");arrow.textContent="→";arrow.setAttribute("aria-hidden","true");nodes.append(arrow);}});
      const remove=document.createElement("button");remove.type="button";remove.className="pnra-suite-button secondary";remove.textContent="Delete map";remove.addEventListener("click",()=>{save("concept_maps",load("concept_maps",[]).filter(x=>x.id!==map.id));renderMaps();});
      box.append(h,p,nodes,remove);grid.append(box);
    });
    if(!maps.length){const p=document.createElement("p");p.className="pnra-suite-empty";p.textContent="Create your first concept map above.";grid.append(p);}
    root.append(grid);
  }

  function normalizeAcademicTask(task) {
    return {
      id: String(task.id || ("task-" + Date.now() + "-" + Math.random().toString(36).slice(2))),
      title: String(task.title || "Untitled task"),
      date: String(task.date || ""),
      category: String(task.category || ""),
      priority: ["High", "Normal", "Low"].includes(task.priority) ? task.priority : "Normal",
      description: String(task.description || ""),
      done: Boolean(task.done ?? task.completed),
      completed: Boolean(task.done ?? task.completed),
      createdAt: task.createdAt || new Date().toISOString(),
      updatedAt: task.updatedAt || task.createdAt || new Date().toISOString()
    };
  }

  function readDashboardTaskData() {
    try {
      const parsed = JSON.parse(localStorage.getItem("pnra_dashboard_data") || "null");
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch (_) { return {}; }
  }

  function mergePlannerTaskStores() {
    const merged = new Map();
    load("planner_tasks", []).forEach(task => {
      const normalized = normalizeAcademicTask(task);
      merged.set(normalized.id, normalized);
    });
    (Array.isArray(readDashboardTaskData().tasks) ? readDashboardTaskData().tasks : []).forEach(task => {
      const normalized = normalizeAcademicTask(task);
      if (!merged.has(normalized.id)) merged.set(normalized.id, normalized);
    });
    const tasks = [...merged.values()];
    save("planner_tasks", tasks);
    const dashboard = readDashboardTaskData();
    dashboard.tasks = tasks.map(task => ({
      ...task, done: Boolean(task.done), completed: Boolean(task.done)
    }));
    try { localStorage.setItem("pnra_dashboard_data", JSON.stringify(dashboard)); }
    catch (error) { console.error("Dashboard task synchronization failed:", error); }
    return tasks;
  }

  function persistPlannerTaskStores(tasks) {
    const normalized = tasks.map(normalizeAcademicTask);
    save("planner_tasks", normalized);
    const dashboard = readDashboardTaskData();
    dashboard.tasks = normalized.map(task => ({
      ...task, done: Boolean(task.done), completed: Boolean(task.done)
    }));
    try { localStorage.setItem("pnra_dashboard_data", JSON.stringify(dashboard)); }
    catch (error) { console.error("Dashboard task synchronization failed:", error); }
    window.dispatchEvent(new Event("corcon:tasks-updated"));
  }

  function renderPlanner(){
    const root=$("#planner-app");if(!root)return;delete root.dataset.pnraEnhanced;root.replaceChildren();
    root.append(makeForm([{name:"title",label:"Task or goal",required:true},{name:"date",label:"Target date",type:"date"},{name:"category",label:"Subject or project"},{name:"priority",label:"Priority",type:"select",options:[{value:"Normal",label:"Normal"},{value:"High",label:"High"},{value:"Low",label:"Low"}]},{name:"description",label:"Details",type:"textarea"}],"Add to planner",data=>{
      const tasks=mergePlannerTaskStores();tasks.push(normalizeAcademicTask({id:Date.now()+"-"+Math.random().toString(36).slice(2),...data,done:false,completed:false,createdAt:new Date().toISOString(),updatedAt:new Date().toISOString()}));persistPlannerTaskStores(tasks);renderPlanner();
    }));
    const tasks=mergePlannerTaskStores();const panel=document.createElement("section");panel.className="pnra-suite-panel";
    const heading=document.createElement("h2");heading.textContent="Your academic tasks";
    const today=new Date();today.setHours(0,0,0,0);
    const todayKey=[today.getFullYear(),String(today.getMonth()+1).padStart(2,"0"),String(today.getDate()).padStart(2,"0")].join("-");
    const soon=new Date(today);soon.setDate(soon.getDate()+7);
    const soonKey=[soon.getFullYear(),String(soon.getMonth()+1).padStart(2,"0"),String(soon.getDate()).padStart(2,"0")].join("-");
    const overdue=tasks.filter(task=>!task.done&&task.date&&task.date<todayKey).length;
    const dueSoon=tasks.filter(task=>!task.done&&task.date&&task.date>=todayKey&&task.date<=soonKey).length;
    const doneCount=tasks.filter(task=>task.done).length;
    const metrics=document.createElement("div");metrics.className="pnra-suite-grid";
    [[tasks.length,"Total tasks"],[doneCount,"Completed"],[overdue,"Overdue"],[dueSoon,"Due in 7 days"]].forEach(([value,label])=>{const card=document.createElement("article");card.className="pnra-suite-card";const number=document.createElement("strong");number.textContent=value;const caption=document.createElement("p");caption.textContent=label;card.append(number,caption);metrics.append(card);});
    const toolbar=document.createElement("div");toolbar.className="pnra-suite-form";
    const searchLabel=document.createElement("label");searchLabel.textContent="Search tasks";
    const search=document.createElement("input");search.type="search";search.placeholder="Search title, subject, or details";search.setAttribute("aria-label","Search academic tasks");searchLabel.append(search);
    const filterLabel=document.createElement("label");filterLabel.textContent="Task view";
    const filter=document.createElement("select");filter.setAttribute("aria-label","Filter planner tasks");
    [["all","All tasks"],["open","Incomplete"],["done","Completed"],["overdue","Overdue"],["soon","Due in 7 days"],["high","High priority"]].forEach(([value,label])=>{const option=document.createElement("option");option.value=value;option.textContent=label;filter.append(option);});
    filterLabel.append(filter);toolbar.append(searchLabel,filterLabel);
    const list=document.createElement("div");list.className="pnra-suite-panel";
    const resultCount=document.createElement("p");resultCount.className="pnra-suite-count";resultCount.setAttribute("aria-live","polite");
    function drawTasks(){
      list.replaceChildren();const query=search.value.trim().toLowerCase();
      const visible=tasks.filter(task=>{
        const matchesQuery=!query||[task.title,task.category,task.description].filter(Boolean).join(" ").toLowerCase().includes(query);
        const isOverdue=!task.done&&task.date&&task.date<todayKey;
        const isSoon=!task.done&&task.date&&task.date>=todayKey&&task.date<=soonKey;
        const matchesFilter=filter.value==="all"||(filter.value==="done"?task.done:filter.value==="open"?!task.done:filter.value==="overdue"?isOverdue:filter.value==="soon"?isSoon:filter.value==="high"?task.priority==="High":true);
        return matchesQuery&&matchesFilter;
      }).slice().sort((a,b)=>{
        if(a.done!==b.done)return a.done?1:-1;
        const dateA=a.date||"9999-12-31",dateB=b.date||"9999-12-31";
        if(dateA!==dateB)return dateA.localeCompare(dateB);
        const rank={High:0,Normal:1,Low:2};return (rank[a.priority]??1)-(rank[b.priority]??1);
      });
      resultCount.textContent=visible.length+" of "+tasks.length+" tasks shown.";
      if(!visible.length){const empty=document.createElement("p");empty.className="pnra-suite-empty";empty.textContent=tasks.length?"No tasks match this search and filter.":"Your study tasks and goals will appear here.";list.append(empty);}
      visible.forEach(task=>{
        const row=document.createElement("article");row.className="pnra-suite-row";
        const main=document.createElement("div");main.style.flex="1";
        const label=document.createElement("label");label.className="pnra-suite-check";
        const check=document.createElement("input");check.type="checkbox";check.checked=Boolean(task.done);check.setAttribute("aria-label","Mark "+task.title+" complete");
        check.addEventListener("change",()=>{const all=mergePlannerTaskStores();const item=all.find(x=>x.id===task.id);if(item){item.done=check.checked;item.completed=check.checked;item.updatedAt=new Date().toISOString();}persistPlannerTaskStores(all);renderPlanner();});
        const title=document.createElement("span");title.textContent=task.title;label.append(check,title);main.append(label);
        const dateText=task.date?(task.done?"Due "+task.date:task.date<todayKey?"Overdue · "+task.date:task.date<=soonKey?"Due soon · "+task.date:"Due "+task.date):"No target date";
        const meta=document.createElement("p");meta.className="pnra-suite-count";meta.textContent=[dateText,task.priority||"Normal",task.category,task.description].filter(Boolean).join(" · ");main.append(meta);
        const del=document.createElement("button");del.type="button";del.className="pnra-suite-button secondary";del.textContent="Delete";del.addEventListener("click",()=>{persistPlannerTaskStores(mergePlannerTaskStores().filter(x=>x.id!==task.id));renderPlanner();});
        row.append(main,del);list.append(row);
      });
    }
    search.addEventListener("input",drawTasks);filter.addEventListener("change",drawTasks);
    panel.append(heading,metrics,toolbar,resultCount,list);root.append(panel);drawTasks();
  }

  function renderAnalytics(){
    const root=$("#analytics-app");if(!root)return;root.replaceChildren();
    const videos=window.AcademyLearningLibrary?.getCount?.()||Object.values(window.PNRA_UNIQUE_VIDEO_LIBRARY||{}).reduce((n,a)=>n+a.length,0);
    const watchlist=window.AcademyLearningLibrary?.getWatchlist?.().length||0;
    const exams=window.AcademyExaminationCenter?.getHistory?.().length||0;
    const tasks=mergePlannerTaskStores(),done=tasks.filter(x=>x.done).length;
    const localToday=new Date();localToday.setHours(0,0,0,0);
    const todayKey=[localToday.getFullYear(),String(localToday.getMonth()+1).padStart(2,"0"),String(localToday.getDate()).padStart(2,"0")].join("-");
    const nextWeek=new Date(localToday);nextWeek.setDate(nextWeek.getDate()+7);
    const nextWeekKey=[nextWeek.getFullYear(),String(nextWeek.getMonth()+1).padStart(2,"0"),String(nextWeek.getDate()).padStart(2,"0")].join("-");
    const overdueTasks=tasks.filter(task=>!task.done&&task.date&&task.date<todayKey).length;
    const upcomingTasks=tasks.filter(task=>!task.done&&task.date&&task.date>=todayKey&&task.date<=nextWeekKey).length;
    const notes=load("notebook_entries",[]).length,projects=load("research_projects",[]).length;
    const designs=load("research_designs",[]).length,maps=load("concept_maps",[]).length,citations=load("saved_citations",[]).length;
    const caseNotes=Object.keys(localStorage).filter(k=>k.startsWith("pnra_suite_case_response_")&&localStorage.getItem(k)).length;
    const curriculum=window.CurriculumModule?.getProgress?.()||{completedLessons:0,totalLessons:0,percent:0};
    const flashcards=window.AcademyVocabularyPractice?.getProgress?.()||{mastered:[],review:[],reviewed:0};
    const videoProgress=window.AcademyLessonVideos?.getProgress?.()||{};
    const applicationProgress=window.AcademyLessonApplications?.getProgress?.()||{lessonsWithWork:0,savedResponses:0};
    const videoEntries=Object.values(videoProgress);
    const videosCompleted=videoEntries.filter(x=>x.completed).length;
    const checkpointAnswers=window.AcademyLessonVideos?.getAnswers?.()||{};
    const checkpointCount=Object.values(checkpointAnswers).reduce((n,bank)=>n+Object.keys(bank||{}).length,0);
    const dashboard=typeof DashboardModule!=="undefined"?DashboardModule.getData():{totalStudyMinutes:0};
    const stats=[
      ["Structured lessons",curriculum.completedLessons+" / "+curriculum.totalLessons],
      ["Curriculum progress",curriculum.percent+"%"],
      ["Video catalogue",videos+" unique videos"],
      ["Videos saved to watchlist",watchlist],
      ["Videos completed",videosCompleted],
      ["Checkpoint responses",checkpointCount],
      ["Lessons with application work",applicationProgress.lessonsWithWork],
      ["Application responses saved",applicationProgress.savedResponses],
      ["Flashcards mastered",flashcards.mastered.length],
      ["Flashcards for review",flashcards.review.length],
      ["Vocabulary terms due for review",flashcards.dueTerms?.length||0],
      ["Practice exams",exams],
      ["Study time recorded",dashboard.totalStudyMinutes+" minutes"],
      ["Planner tasks completed",done+" / "+tasks.length],
      ["Planner tasks overdue",overdueTasks],
      ["Planner tasks due in 7 days",upcomingTasks],
      ["Notebook entries",notes],
      ["Research projects",projects],
      ["Literature review sources",load("research_evidence",[]).length],
      ["Scholarly resources",load("scholarly_resources",[]).length],
      ["Research data summaries",load("research_data_analyses",[]).length],
      ["Symposium drafts",load("research_symposium_submissions",[]).length],
      ["Study outlines",designs],
      ["Concept maps",maps],
      ["Case analyses saved",caseNotes],
      ["References saved",citations]
    ];
    const heading=document.createElement("h2");heading.textContent="Your learning activity";
    const grid=document.createElement("div");grid.className="pnra-suite-grid";
    stats.forEach(([label,value])=>{const c=document.createElement("article");c.className="pnra-suite-card";const h=document.createElement("h3");h.textContent=value;const p=document.createElement("p");p.textContent=label;c.append(h,p);grid.append(c);});
    const progressPanel=document.createElement("section");progressPanel.className="pnra-suite-panel";progressPanel.style.marginTop="16px";
    const progressHeading=document.createElement("h2");progressHeading.textContent="Progress at a glance";progressPanel.append(progressHeading);
    const vocabTotal=window.AcademyVocabulary?.getTerms?.().length||0;
    const plannerPercent=tasks.length?Math.round(done/tasks.length*100):0;
    const videoPercent=videos?Math.round(videosCompleted/videos*100):0;
    const masteryPercent=vocabTotal?Math.min(100,Math.round(flashcards.mastered.length/vocabTotal*100)):0;
    [[ "Curriculum",curriculum.percent||0,curriculum.completedLessons+" of "+curriculum.totalLessons+" lessons"],
     ["Video completion",videoPercent,videosCompleted+" of "+videos+" catalogue videos"],
     ["Vocabulary terms marked mastered",masteryPercent,flashcards.mastered.length+" of "+vocabTotal+" terms self-marked as mastered"],
     ["Planner completion",plannerPercent,done+" of "+tasks.length+" tasks completed"]].forEach(([label,value,detail])=>{
      const row=document.createElement("div");row.style.margin="14px 0";
      const top=document.createElement("div");top.className="pnra-suite-row";const name=document.createElement("strong");name.textContent=label;const percent=document.createElement("span");percent.textContent=value+"%";top.append(name,percent);
      const bar=document.createElement("progress");bar.max=100;bar.value=value;bar.style.width="100%";bar.style.height="12px";bar.setAttribute("aria-label",label+" progress");
      const description=document.createElement("p");description.className="pnra-suite-count";description.textContent=detail;row.append(top,bar,description);progressPanel.append(row);
    });
    const note=document.createElement("p");note.className="pnra-suite-count";note.textContent="These figures are based on saved Academy account activity and may refresh when you revisit a department. Completion counts describe recorded activity, not demonstrated mastery.";
    const refresh=document.createElement("button");refresh.type="button";refresh.className="pnra-suite-button secondary";refresh.textContent="Refresh activity totals";refresh.addEventListener("click",renderAnalytics);
    root.append(heading,grid,progressPanel,note,refresh);
  }


  function renderPortfolio(){
    const root=$("#portfolio-app");if(!root)return;root.replaceChildren();
    const profile=load("portfolio_profile",{displayName:"",academicFocus:"",interests:"",statement:""});
    const profilePanel=document.createElement("section");profilePanel.className="pnra-suite-panel";
    const profileHeading=document.createElement("h2");profileHeading.textContent="Academic profile";
    const profileIntro=document.createElement("p");profileIntro.className="pnra-suite-count";profileIntro.textContent="Build a concise academic identity. Every field is optional and remains under your control.";
    const profileForm=makeForm([
      {name:"displayName",label:"Display name",placeholder:"Name to display in your portfolio"},
      {name:"academicFocus",label:"Academic focus",placeholder:"Psychology, neuroscience, research methods..."},
      {name:"interests",label:"Research interests",type:"textarea",placeholder:"Topics, questions, and areas you want to explore"},
      {name:"statement",label:"Academic statement",type:"textarea",placeholder:"Describe your learning goals, approach to research, and academic interests"}
    ],"Save academic profile",data=>{save("portfolio_profile",data);renderPortfolio();},profile);
    profilePanel.append(profileHeading,profileIntro,profileForm);root.append(profilePanel);

    const entryPanel=document.createElement("section");entryPanel.className="pnra-suite-panel";entryPanel.style.marginTop="16px";
    const entryHeading=document.createElement("h2");entryHeading.textContent="Portfolio work";
    const entryIntro=document.createElement("p");entryIntro.className="pnra-suite-count";entryIntro.textContent="Add research proposals, literature reviews, data exercises, case analyses, presentations, or other academic work.";
    const entryForm=makeForm([
      {name:"title",label:"Project or work title",required:true,placeholder:"A clear academic title"},
      {name:"type",label:"Work type",type:"select",options:[{value:"Research proposal",label:"Research proposal"},{value:"Literature review",label:"Literature review"},{value:"Data analysis",label:"Data analysis"},{value:"Case analysis",label:"Case analysis"},{value:"Academic presentation",label:"Academic presentation"},{value:"Other academic work",label:"Other academic work"}]},
      {name:"summary",label:"Description and contribution",type:"textarea",required:true,placeholder:"What did you investigate, create, analyze, or learn?"},
      {name:"role",label:"Your contribution",placeholder:"Independent project, collaborative role, methods used..."},
      {name:"source",label:"Source or project link",placeholder:"Optional DOI, citation, or URL"},
      {name:"date",label:"Completion date",type:"date"}
    ],"Add portfolio entry",data=>{
      const entries=load("portfolio_entries",[]);
      entries.unshift({id:Date.now().toString(36)+Math.random().toString(36).slice(2,7),...data,createdAt:new Date().toISOString()});
      save("portfolio_entries",entries);renderPortfolio();
    });
    entryPanel.append(entryHeading,entryIntro,entryForm);root.append(entryPanel);

    const entries=load("portfolio_entries",[]);
    const entryList=document.createElement("div");entryList.className="pnra-suite-grid";entryList.style.marginTop="16px";
    if(!entries.length){const empty=document.createElement("p");empty.className="pnra-suite-empty";empty.textContent="Your saved portfolio entries will appear here.";entryList.append(empty);}
    entries.forEach(entry=>{
      const card=document.createElement("article");card.className="pnra-suite-card";
      const type=document.createElement("p");type.className="pnra-suite-count";type.textContent=entry.type||"Academic work";
      const title=document.createElement("h3");title.textContent=entry.title;
      const summary=document.createElement("p");summary.textContent=entry.summary;
      const meta=document.createElement("p");meta.className="pnra-suite-count";meta.textContent=[entry.role,entry.date].filter(Boolean).join(" · ");
      card.append(type,title,summary,meta);
      if(entry.source){const source=document.createElement("p");source.className="pnra-suite-count";source.textContent=entry.source;card.append(source);}
      const remove=document.createElement("button");remove.type="button";remove.className="pnra-suite-button secondary";remove.textContent="Remove entry";
      remove.addEventListener("click",()=>{save("portfolio_entries",load("portfolio_entries",[]).filter(item=>item.id!==entry.id));renderPortfolio();});
      card.append(remove);entryList.append(card);
    });
    root.append(entryList);

    const curriculum=window.CurriculumModule;
    const courses=curriculum?.getCourses?.()||[];
    const completed=new Set(curriculum?.getCompletedLessons?.()||[]);
    const courseRows=courses.map(course=>{
      const lessons=course.modules.flatMap(module=>module.lessons);
      const count=lessons.filter(lesson=>completed.has(lesson.id)).length;
      return {title:course.title,count,total:lessons.length,percent:lessons.length?Math.round(count/lessons.length*100):0};
    });
    const projects=load("research_projects",[]);
    const evidence=load("research_evidence",[]);
    const overview=document.createElement("section");overview.className="pnra-suite-panel";overview.style.marginTop="16px";
    const overviewHeading=document.createElement("h2");overviewHeading.textContent="Academic activity";
    const overviewSummary=document.createElement("p");overviewSummary.className="pnra-suite-count";overviewSummary.textContent=completed.size+" lesson completions · "+projects.length+" research projects · "+evidence.length+" literature sources · "+entries.length+" portfolio entries";
    const progressList=document.createElement("div");
    courseRows.forEach(course=>{
      const row=document.createElement("div");row.style.margin="12px 0";
      const label=document.createElement("div");label.className="pnra-suite-row";
      const name=document.createElement("strong");name.textContent=course.title;
      const count=document.createElement("span");count.textContent=course.count+" / "+course.total;
      label.append(name,count);
      const bar=document.createElement("progress");bar.max=100;bar.value=course.percent;bar.style.width="100%";bar.style.height="10px";bar.setAttribute("aria-label",course.title+" lesson completion");
      row.append(label,bar);progressList.append(row);
    });
    const note=document.createElement("p");note.className="pnra-suite-count";note.textContent="Course progress reflects lessons marked complete. It is not a grade, mastery certification, or official transcript.";
    overview.append(overviewHeading,overviewSummary,progressList,note);root.append(overview);

    const exportButton=document.createElement("button");exportButton.type="button";exportButton.className="pnra-suite-button";exportButton.textContent="Export portfolio as HTML";
    exportButton.addEventListener("click",()=>{
      const entryMarkup=entries.map(entry=>"<article><p class='kicker'>"+esc(entry.type||"Academic work")+"</p><h2>"+esc(entry.title)+"</h2><p>"+esc(entry.summary)+"</p><p class='meta'>"+esc([entry.role,entry.date,entry.source].filter(Boolean).join(" · "))+"</p></article>").join("");
      const courseMarkup=courseRows.map(course=>"<li>"+esc(course.title)+": "+course.count+" of "+course.total+" lessons completed ("+course.percent+"%)</li>").join("");
      const projectMarkup=projects.map(project=>"<li>"+esc(project.title||"Research project")+": "+esc(project.question||project.description||"")+"</li>").join("");
      const output="<!doctype html><html lang='en'><head><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'><title>CorCon Academic Portfolio</title><style>body{max-width:900px;margin:50px auto;padding:0 24px;background:#f5f0e6;color:#29231f;font:16px/1.7 Georgia,serif}header,article,section{padding:22px 0;border-bottom:1px solid #ded3c5}.kicker{display:flex;align-items:center;gap:14px;color:#987344;font:700 11px system-ui;letter-spacing:.15em;text-transform:uppercase}.corcon-export-wordmark{display:inline-flex;flex-direction:column;gap:1px;color:#581b24;font:700 9px/.95 system-ui;letter-spacing:.16em}.corcon-export-wordmark strong{font-weight:700}.corcon-export-academy{font-size:9px}h1,h2{color:#581b24}h1{font-size:38px}.meta{color:#766c63;font:13px system-ui}li{margin:7px 0}footer{margin-top:35px;color:#766c63;font:12px system-ui}</style></head><body><header><p class='kicker'><span class='corcon-export-wordmark'><strong>CORTEX</strong><strong>CONTEXT</strong></span><span class='corcon-export-academy'>CORCON ACADEMY</span></p><h1>"+esc(profile.displayName||"Academic Portfolio")+"</h1><h2>"+esc(profile.academicFocus||"Academic learning and research")+"</h2><p>"+esc(profile.interests||"")+"</p><p>"+esc(profile.statement||"")+"</p></header><section><h2>Selected academic work</h2>"+(entryMarkup||"<p>No portfolio entries have been added yet.</p>")+"</section><section><h2>Research workspace</h2><ul>"+(projectMarkup||"<li>No research projects have been added yet.</li>")+"</ul></section><section><h2>Curriculum progress</h2><ul>"+courseMarkup+"</ul><p>Completion reflects lessons marked complete and is not an official grade or credential.</p></section><footer>Prepared with Cortex over Context (CorCon) Academic Research Academy.</footer></body></html>";
      const blob=new Blob([output],{type:"text/html;charset=utf-8"});
      const url=URL.createObjectURL(blob);const link=document.createElement("a");link.href=url;link.download="corcon-academic-portfolio.html";link.click();URL.revokeObjectURL(url);
    });
    const markdownButton=document.createElement("button");markdownButton.type="button";markdownButton.className="pnra-suite-button secondary";markdownButton.textContent="Export portfolio as Markdown";
    markdownButton.addEventListener("click",()=>{
      const lines=[
        "# "+(profile.displayName||"Academic Portfolio"),
        "",
        "**Academic focus:** "+(profile.academicFocus||"Not specified"),
        "",
        "## Research interests",
        profile.interests||"Not specified",
        "",
        "## Academic statement",
        profile.statement||"Not specified",
        "",
        "## Selected academic work"
      ];
      entries.forEach(entry=>{
        lines.push("", "### "+(entry.title||"Untitled work"), "", "**Type:** "+(entry.type||"Academic work"), "", entry.summary||"", "");
        if(entry.role)lines.push("**Contribution:** "+entry.role,"");
        if(entry.date)lines.push("**Date:** "+entry.date,"");
        if(entry.source)lines.push("**Source:** "+entry.source,"");
      });
      lines.push("","## Research projects");
      if(projects.length)projects.forEach(project=>lines.push("- **"+(project.title||"Research project")+"**: "+(project.question||project.description||"")));
      else lines.push("- No research projects recorded.");
      lines.push("","## Literature sources");
      if(evidence.length)evidence.forEach(source=>lines.push("- "+(source.citation||source.title||"Untitled source")+" "+(source.identifier||"")));
      else lines.push("- No literature sources recorded.");
      lines.push("","## Curriculum progress");
      courseRows.forEach(course=>lines.push("- "+course.title+": "+course.count+" of "+course.total+" lessons completed ("+course.percent+"%)."));
      lines.push("","_Completion reflects lessons marked complete. It is not an official grade, transcript, or credential._");
      downloadText("corcon-academic-portfolio.md",lines.join("\n"),"text/markdown;charset=utf-8");
    });
    const jsonButton=document.createElement("button");jsonButton.type="button";jsonButton.className="pnra-suite-button secondary";jsonButton.textContent="Export portfolio data as JSON";
    jsonButton.addEventListener("click",()=>{
      const bundle={
        schemaVersion:1,
        academy:"Cortex over Context (CorCon)",
        exportedAt:new Date().toISOString(),
        profile,
        entries,
        courseProgress:courseRows,
        researchProjects:projects,
        literatureEvidence:evidence
      };
      downloadText("corcon-academic-portfolio-data.json",JSON.stringify(bundle,null,2),"application/json;charset=utf-8");
    });
    root.append(exportButton,markdownButton,jsonButton);
  }

  function renderSettings(){
    const root=$("#settings-app");if(!root)return;root.replaceChildren();
    const prefs=load("preferences",{theme:"academia-light",largeText:false,reducedMotion:false,readingMode:false,readingWidth:"standard",highContrast:false});
    const panel=document.createElement("div");panel.className="pnra-suite-panel";
    const h=document.createElement("h2");h.textContent="Appearance and accessibility";
    const intro=document.createElement("p");intro.className="pnra-suite-count";intro.textContent="Choose a complete colour system for the Academy. Each palette is designed as a coordinated light or dark environment.";
    const galleryHeading=document.createElement("h3");galleryHeading.className="pnra-theme-heading";galleryHeading.textContent="Theme gallery";
    const grid=document.createElement("div");grid.className="pnra-theme-grid";
    const currentTheme=()=>THEMES.find(item=>item.id===(prefs.theme==="dark"?"academia-dark":prefs.theme==="light"?"academia-light":prefs.theme))||THEMES[0];
    const themeStatus=document.createElement("p");themeStatus.className="pnra-suite-count pnra-theme-status";themeStatus.setAttribute("aria-live","polite");
    function syncThemeButtons(){
      const active=currentTheme();
      grid.querySelectorAll(".pnra-theme-choice").forEach(button=>{
        const selected=button.dataset.theme===active.id;
        button.classList.toggle("is-active",selected);
        button.setAttribute("aria-pressed",String(selected));
        const state=button.querySelector(".pnra-theme-state");
        if(state)state.textContent=selected?"Currently selected":"Select palette";
      });
      themeStatus.textContent="Current palette: "+active.name;
    }
    THEMES.forEach(theme=>{
      const button=document.createElement("button");button.type="button";button.className="pnra-theme-choice";button.dataset.theme=theme.id;
      button.setAttribute("aria-label","Use "+theme.name+" theme");
      const swatches=document.createElement("span");swatches.className="pnra-theme-swatches";
      theme.swatches.forEach(colour=>{const chip=document.createElement("i");chip.style.backgroundColor=colour;chip.setAttribute("aria-hidden","true");swatches.append(chip);});
      const name=document.createElement("strong");name.className="pnra-theme-name";name.textContent=theme.name;
      const description=document.createElement("span");description.className="pnra-theme-description";description.textContent=theme.description;
      const state=document.createElement("span");state.className="pnra-theme-state";
      button.append(swatches,name,description,state);
      button.addEventListener("click",()=>{
        prefs.theme=theme.id;
        save("preferences",{...prefs,theme:theme.id});
        applyPreferences(prefs);
        syncThemeButtons();
      });
      grid.append(button);
    });
    const accessHeading=document.createElement("h3");accessHeading.className="pnra-theme-heading";accessHeading.textContent="Accessibility";
    const largeLabel=document.createElement("label");largeLabel.className="pnra-suite-check";const large=document.createElement("input");large.type="checkbox";large.checked=!!prefs.largeText;largeLabel.append(large,document.createTextNode("Use larger text"));
    const motionLabel=document.createElement("label");motionLabel.className="pnra-suite-check";const motion=document.createElement("input");motion.type="checkbox";motion.checked=!!prefs.reducedMotion;motionLabel.append(motion,document.createTextNode("Reduce animations and transitions"));
    const readingLabel=document.createElement("label");readingLabel.className="pnra-suite-check";const reading=document.createElement("input");reading.type="checkbox";reading.checked=!!prefs.readingMode;readingLabel.append(reading,document.createTextNode("Use comfortable reading mode with relaxed line spacing"));
    const contrastLabel=document.createElement("label");contrastLabel.className="pnra-suite-check";const contrast=document.createElement("input");contrast.type="checkbox";contrast.checked=!!prefs.highContrast;contrastLabel.append(contrast,document.createTextNode("Strengthen focus indicators and content borders"));
    const widthLabel=document.createElement("label");widthLabel.className="pnra-suite-check";widthLabel.append(document.createTextNode("Reading content width"));
    const widthSelect=document.createElement("select");widthSelect.className="pnra-reading-width-select";
    [["narrow","Narrow"],["standard","Standard"],["wide","Wide"]].forEach(([value,label])=>{const option=document.createElement("option");option.value=value;option.textContent=label;widthSelect.append(option);});
    widthSelect.value=["narrow","standard","wide"].includes(prefs.readingWidth)?prefs.readingWidth:"standard";widthLabel.append(widthSelect);
    const updateAccessibility=()=>{
      const next={...prefs,theme:currentTheme().id,largeText:large.checked,reducedMotion:motion.checked,readingMode:reading.checked,readingWidth:widthSelect.value,highContrast:contrast.checked};
      Object.assign(prefs,next);save("preferences",next);applyPreferences(next);
    };
    large.addEventListener("change",updateAccessibility);motion.addEventListener("change",updateAccessibility);
    reading.addEventListener("change",updateAccessibility);widthSelect.addEventListener("change",updateAccessibility);contrast.addEventListener("change",updateAccessibility);
    const prefNote=document.createElement("p");prefNote.className="pnra-suite-count";prefNote.textContent="Your selected palette and accessibility preferences are saved to your CorCon account and restored when you sign in.";
    panel.append(h,intro,galleryHeading,grid,themeStatus,accessHeading,largeLabel,motionLabel,readingLabel,widthLabel,contrastLabel,prefNote);
    const dataPanel=document.createElement("div");dataPanel.className="pnra-suite-panel";dataPanel.style.marginTop="16px";
    const dh=document.createElement("h2");dh.textContent="Workspace data management";
    const p=document.createElement("p");p.textContent="Your notes, planner tasks, projects, maps, case analyses, references, research journals, data summaries, scholarly resources, symposium drafts, and learning progress are saved to your CorCon account and synchronized across signed-in devices when online. Export a backup for additional protection or transfer.";
    const exportButton=document.createElement("button");exportButton.className="pnra-suite-button";exportButton.textContent="Export Academy workspace";
    const status=document.createElement("p");status.className="pnra-suite-count";status.setAttribute("aria-live","polite");
    exportButton.addEventListener("click",()=>{
      const keys=["research_projects","research_designs","research_evidence","research_journal","research_milestones","research_data_analyses","scholarly_resources","research_symposium_submissions","concept_maps","planner_tasks","notebook_entries","saved_citations","preferences","portfolio_profile","portfolio_entries"];
      const data=Object.fromEntries(keys.map(k=>[k,load(k,k==="portfolio_profile"?{}:[])]));
      try { data.corcon_institute = JSON.parse(localStorage.getItem("pnra_corcon_institute_v1") || "null"); }
      catch (_) { data.corcon_institute = null; }
      data.examination_center_history=(()=>{try{return JSON.parse(localStorage.getItem("pnra_examination_center_history_v1")||"[]");}catch(_){return [];}})();
      const progressKeys=["pnra_curriculum_v1","pnra_lesson_video_progress_v1","pnra_lesson_video_notes_v1","pnra_video_checkpoint_answers_v1","pnra_vocabulary_practice_v1","pnra_dashboard_data","pnra_library_watchlist_v1","pnra_lesson_applications_v1"];
      data.academy_progress=Object.fromEntries(progressKeys.map(key=>[key,localStorage.getItem(key)]));
      data.case_analyses=Object.keys(localStorage).filter(k=>k.startsWith("pnra_suite_case_response_")).map(k=>({key:k,value:localStorage.getItem(k)}));
      const blob=new Blob([JSON.stringify({exportedAt:new Date().toISOString(),data},null,2)],{type:"application/json"});
      const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download="pnra-workspace-backup.json";a.click();URL.revokeObjectURL(url);
      status.textContent="Workspace backup exported.";
    });
    const importLabel=document.createElement("label");importLabel.className="pnra-suite-form";importLabel.textContent="Import workspace backup (JSON)";
    const file=document.createElement("input");file.type="file";file.accept=".json,application/json";
    file.addEventListener("change",async()=>{
      const f=file.files&&file.files[0];if(!f)return;
      try{
        const parsed=JSON.parse(await f.text()),data=parsed.data||parsed;
        if(data.corcon_institute&&typeof data.corcon_institute==="object"&&!Array.isArray(data.corcon_institute))localStorage.setItem("pnra_corcon_institute_v1",JSON.stringify(data.corcon_institute));
        const allowed=["research_projects","research_designs","research_evidence","research_journal","research_milestones","research_data_analyses","scholarly_resources","research_symposium_submissions","concept_maps","planner_tasks","notebook_entries","saved_citations","preferences","portfolio_profile","portfolio_entries"];
        allowed.forEach(key=>{if(data[key]!==undefined&&(Array.isArray(data[key])||key==="preferences"||key==="portfolio_profile"))save(key,data[key]);});
        if(Array.isArray(data.examination_center_history))localStorage.setItem("pnra_examination_center_history_v1",JSON.stringify(data.examination_center_history));
        if(data.academy_progress&&typeof data.academy_progress==="object"){
          const allowedProgress=["pnra_curriculum_v1","pnra_lesson_video_progress_v1","pnra_lesson_video_notes_v1","pnra_video_checkpoint_answers_v1","pnra_vocabulary_practice_v1","pnra_dashboard_data","pnra_library_watchlist_v1","pnra_lesson_applications_v1"];
          allowedProgress.forEach(key=>{if(typeof data.academy_progress[key]==="string"){try{JSON.parse(data.academy_progress[key]);localStorage.setItem(key,data.academy_progress[key]);}catch(_){}}});
        }
        if(Array.isArray(data.case_analyses))data.case_analyses.forEach(item=>{if(item&&typeof item.key==="string"&&item.key.startsWith("pnra_suite_case_response_")&&typeof item.value==="string")localStorage.setItem(item.key,item.value);});
        applyPreferences();status.textContent="Workspace backup imported. Reload the relevant department to refresh its display.";
      }catch(_){status.textContent="That file could not be read as a valid Academy backup.";}
    });
    importLabel.append(file);
    const clear=document.createElement("button");clear.className="pnra-suite-button secondary";clear.textContent="Clear all saved Academy workspace data";
    clear.addEventListener("click",async()=>{
      if(!confirm("Delete all saved Academy workspace data from this CorCon account and this browser? This includes notes, projects, maps, planner tasks, references, video checkpoints, curriculum progress, flashcard progress, and exam history. This cannot be undone."))return;
      clear.disabled=true;
      clear.textContent="Clearing saved data…";
      window.dispatchEvent(new CustomEvent("corcon:progress-cleared"));
      const account=window.CorConAccount;
      const db=account?.getSupabase?.();
      const user=account?.getUser?.();
      if(db&&user?.id){
        for(const table of ["corcon_learner_progress","corcon_learner_notes"]){
          const {error}=await db.from(table).delete().eq("user_id",user.id);
          if(error&&!["42P01","PGRST205"].includes(error.code)){
            status.textContent="Account data could not be fully cleared: "+error.message;
            clear.disabled=false;
            clear.textContent="Clear all saved Academy workspace data";
            return;
          }
        }
      }
      Object.keys(localStorage).filter(key=>key.startsWith("pnra_")).forEach(key=>localStorage.removeItem(key));
      if(db&&user?.id){
        const {error}=await db.from("user_app_data").delete().eq("user_id",user.id);
        if(error){
          status.textContent="This browser was cleared, but the account backup could not be fully removed: "+error.message;
          clear.disabled=false;
          clear.textContent="Clear all saved Academy workspace data";
          return;
        }
      }
      applyPreferences({theme:"academia-light",largeText:false,reducedMotion:false});
      status.textContent="Saved Academy workspace data was cleared from this account and browser.";
      clear.disabled=false;
      clear.textContent="Clear all saved Academy workspace data";
    });
    dataPanel.append(dh,p,exportButton,importLabel,clear,status);root.append(panel,dataPanel);
  }


  function workspaceElement(tag,className,text){
    const node=document.createElement(tag);
    if(className)node.className=className;
    if(text!==undefined)node.textContent=text;
    return node;
  }

  function renderNotebook(){
    const root=$("#notebook-app");if(!root)return;root.replaceChildren();
    const entries=load("notebook_entries",[]);
    const shell=workspaceElement("section","pnra-workbench pnra-notebook");
    const head=workspaceElement("div","pnra-workbench-head");
    head.append(workspaceElement("p","pnra-suite-tag","FIELD NOTES / PRIVATE ACADEMIC RECORD"),
      workspaceElement("h2","","The Research Notebook"),
      workspaceElement("p","","Capture questions, annotate readings, and keep the thinking behind your work in one organized place."));
    const layout=workspaceElement("div","pnra-notebook-layout");
    const sidebar=workspaceElement("aside","pnra-notebook-sidebar");
    const listArea=workspaceElement("section","pnra-notebook-list");
    const editor=workspaceElement("section","pnra-notebook-editor");
    const categories=["All notes","Research questions","Literature notes","Lecture notes","Methods","Reflections","Ideas"];
    let activeCategory="All notes";
    const count=workspaceElement("p","pnra-suite-count",entries.length+" saved entries");
    const categoryButtons=workspaceElement("div","pnra-notebook-categories");
    const search=workspaceElement("input","");search.type="search";search.placeholder="Search your notebook";search.setAttribute("aria-label","Search notebook");
    const newButton=workspaceElement("button","pnra-suite-button","＋ New entry");newButton.type="button";
    function drawList(){
      categoryButtons.replaceChildren();
      categories.forEach(category=>{
        const button=workspaceElement("button","pnra-notebook-category"+(activeCategory===category?" is-active":""),category);
        button.type="button";button.setAttribute("aria-pressed",String(activeCategory===category));
        button.addEventListener("click",()=>{activeCategory=category;drawList();});
        categoryButtons.append(button);
      });
      listArea.replaceChildren(count,search);
      const q=search.value.trim().toLowerCase();
      const visible=entries.slice().reverse().filter(item=>{
        const category=item.category||"";
        const matches=activeCategory==="All notes"||category.toLowerCase()===activeCategory.toLowerCase();
        return matches&&(!q||[item.title,item.category,item.notes].join(" ").toLowerCase().includes(q));
      });
      count.textContent=visible.length+" visible / "+entries.length+" saved entries";
      if(!visible.length)listArea.append(workspaceElement("p","pnra-suite-empty",entries.length?"No entries match this view.":"Your notebook is ready. Start with a question, an observation, or a reading note."));
      visible.forEach(item=>{
        const card=workspaceElement("button","pnra-notebook-entry");
        card.type="button";
        card.append(workspaceElement("span","pnra-suite-tag",item.category||"Uncategorized"),
          workspaceElement("strong","",item.title||"Untitled entry"),
          workspaceElement("span","pnra-notebook-preview",(item.notes||"").slice(0,130)));
        card.addEventListener("click",()=>openEntry(item));
        listArea.append(card);
      });
    }
    function openEntry(item){
      editor.replaceChildren();
      editor.append(workspaceElement("p","pnra-suite-tag",item.category||"NOTE"),
        workspaceElement("h3","",item.title||"Untitled entry"),
        workspaceElement("p","pnra-suite-count","Created "+(item.created?new Date(item.created).toLocaleDateString():"previously")));
      const body=workspaceElement("div","pnra-notebook-reading",item.notes||"");
      editor.append(body);
      const actions=workspaceElement("div","pnra-suite-toolbar");
      const edit=workspaceElement("button","pnra-suite-button secondary","Edit entry");edit.type="button";
      edit.addEventListener("click",()=>showComposer(item));
      const remove=workspaceElement("button","pnra-suite-button secondary","Delete entry");remove.type="button";
      remove.addEventListener("click",()=>{save("notebook_entries",load("notebook_entries",[]).filter(x=>x.id!==item.id));renderNotebook();});
      actions.append(edit,remove);editor.append(actions);
    }
    function showComposer(existing){
      editor.replaceChildren();
      editor.append(workspaceElement("p","pnra-suite-tag",existing?"EDIT FIELD NOTE":"NEW FIELD NOTE"),
        workspaceElement("h3","",existing?"Revise your entry":"What are you thinking through?"));
      const form=workspaceElement("form","pnra-notebook-form");
      const title=workspaceElement("input","");title.required=true;title.placeholder="Give this entry a useful title";title.value=existing?.title||"";
      const category=workspaceElement("select","");
      ["Research questions","Literature notes","Lecture notes","Methods","Reflections","Ideas","Other"].forEach(value=>{const option=workspaceElement("option","",value);option.value=value;category.append(option);});
      category.value=existing?.category||"Research questions";
      const notes=workspaceElement("textarea","");notes.required=true;notes.rows=13;notes.placeholder="Record the idea, evidence, questions, connections, and next steps...";notes.value=existing?.notes||"";
      const titleLabel=workspaceElement("label","","Entry title");titleLabel.append(title);
      const categoryLabel=workspaceElement("label","","Notebook section");categoryLabel.append(category);
      const notesLabel=workspaceElement("label","","Your notes");notesLabel.append(notes);
      const saveButton=workspaceElement("button","pnra-suite-button","Save entry");saveButton.type="submit";
      const cancel=workspaceElement("button","pnra-suite-button secondary","Cancel");cancel.type="button";cancel.addEventListener("click",()=>{if(existing)openEntry(existing);else editor.replaceChildren(workspaceElement("p","pnra-suite-empty","Choose an entry or start a new field note."));});
      form.append(titleLabel,categoryLabel,notesLabel,saveButton,cancel);
      form.addEventListener("submit",event=>{
        event.preventDefault();
        const all=load("notebook_entries",[]);
        const data={title:title.value.trim(),category:category.value,notes:notes.value.trim()};
        if(existing){const index=all.findIndex(x=>x.id===existing.id);if(index>=0)all[index]={...all[index],...data,updated:new Date().toISOString()};}
        else all.push({id:Date.now()+"-"+Math.random().toString(36).slice(2),...data,created:new Date().toISOString(),done:false});
        save("notebook_entries",all);renderNotebook();
      });
      editor.append(form);
      title.focus();
    }
    newButton.addEventListener("click",()=>showComposer(null));
    search.addEventListener("input",drawList);
    sidebar.append(workspaceElement("p","pnra-suite-tag","NOTEBOOKS"),newButton,workspaceElement("h3","","Your sections"),categoryButtons);
    layout.append(sidebar,listArea,editor);
    shell.append(head,layout);root.append(shell);
    drawList();
    editor.append(workspaceElement("div","pnra-notebook-welcome",
      "A good research notebook records more than conclusions. Capture uncertainty, competing explanations, methodological choices, and the next question worth investigating."));
  }

  function enhancePlannerWorkspace(){
    const root=$("#planner-app");if(!root||root.dataset.pnraEnhanced==="true")return;root.dataset.pnraEnhanced="true";
    const tasks=mergePlannerTaskStores();
    const panel=workspaceElement("section","pnra-workbench pnra-planner-workbench");
    const today=new Date();today.setHours(0,0,0,0);
    const start=new Date(today);const dayNames=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
    const head=workspaceElement("div","pnra-workbench-head");
    head.append(workspaceElement("p","pnra-suite-tag","WEEKLY FIELD PLAN"),
      workspaceElement("h2","","Your week, in view"),
      workspaceElement("p","","A visual snapshot of upcoming work. Your existing tasks remain synchronized with the Academy planner."));
    const metrics=workspaceElement("div","pnra-workbench-metrics");
    const open=tasks.filter(t=>!t.done).length,done=tasks.filter(t=>t.done).length;
    [[open,"Open tasks"],[done,"Completed"],[tasks.filter(t=>!t.done&&t.priority==="High").length,"High priority"]].forEach(([v,l])=>{
      const item=workspaceElement("article","pnra-workbench-metric");item.append(workspaceElement("strong","",String(v)),workspaceElement("span","",l));metrics.append(item);
    });
    const week=workspaceElement("div","pnra-planner-week");
    for(let i=0;i<7;i++){
      const date=new Date(start);date.setDate(start.getDate()+i);
      const key=[date.getFullYear(),String(date.getMonth()+1).padStart(2,"0"),String(date.getDate()).padStart(2,"0")].join("-");
      const dayTasks=tasks.filter(t=>!t.done&&t.date===key);
      const cell=workspaceElement("div","pnra-planner-day"+(i===0?" is-today":""));
      cell.append(workspaceElement("span","pnra-suite-tag",dayNames[date.getDay()]),
        workspaceElement("strong","",String(date.getDate())),
        workspaceElement("small","",dayTasks.length+" scheduled"));
      dayTasks.slice(0,3).forEach(t=>cell.append(workspaceElement("span","pnra-planner-day-task",t.title)));
      week.append(cell);
    }
    const focus=workspaceElement("section","pnra-planner-focus");
    focus.append(workspaceElement("div","", ""));
    const focusTitle=workspaceElement("h3","","Choose a focus task");
    const select=workspaceElement("select","");select.setAttribute("aria-label","Choose a focus task");
    const placeholder=workspaceElement("option","","Select an open task");placeholder.value="";select.append(placeholder);
    tasks.filter(t=>!t.done).forEach(t=>{const option=workspaceElement("option","",t.title);option.value=t.id;select.append(option);});
    const focusNote=workspaceElement("p","pnra-suite-count","Pick one task to bring it into focus. This does not change its status.");
    const focusDetail=workspaceElement("div","pnra-planner-focus-detail","Your selected task will appear here.");
    select.addEventListener("change",()=>{const task=tasks.find(t=>String(t.id)===select.value);focusDetail.textContent=task?[task.category||"Independent study",task.date?"Target: "+task.date:"No target date",task.description||"No additional details"].join(" · "):"Your selected task will appear here.";});
    focus.append(focusTitle,select,focusNote,focusDetail);
    const sectionHeading=workspaceElement("h3","","Seven-day schedule");
    const existing=Array.from(root.children);
    root.prepend(panel);panel.append(head,metrics,sectionHeading,week,focus);
  }

  function enhanceStatisticsWorkspace(){
    const root=$("#statistics-app");if(!root||root.dataset.pnraEnhanced==="true")return;root.dataset.pnraEnhanced="true";
    const firstPanel=root.querySelector(".pnra-suite-panel");if(!firstPanel)return;
    const sample=workspaceElement("section","pnra-stat-samples");
    sample.append(workspaceElement("p","pnra-suite-tag","START WITH A PRACTICE DATASET"),
      workspaceElement("h3","","Explore the workbench"));
    const description=workspaceElement("p","pnra-suite-count","These clearly labeled synthetic datasets let you test the tools without entering personal or participant data.");
    const samples=[
      ["Reaction-time practice","312, 298, 305, 341, 287, 319, 301, 330, 294, 315"],
      ["Memory recall practice","6, 8, 7, 9, 5, 8, 10, 7, 6, 9"],
      ["Study-session observations","22, 25, 18, 30, 27, 24, 21, 35, 26, 23"]
    ];
    const buttons=workspaceElement("div","pnra-suite-toolbar");
    const input=firstPanel.querySelector("textarea");
    const calculate=Array.from(firstPanel.querySelectorAll("button")).find(b=>/calculate descriptive/i.test(b.textContent));
    samples.forEach(([label,data])=>{
      const button=workspaceElement("button","pnra-suite-button secondary",label);button.type="button";
      button.addEventListener("click",()=>{if(input){input.value=data;input.dispatchEvent(new Event("input",{bubbles:true}));}if(calculate)calculate.click();});
      buttons.append(button);
    });
    sample.append(description,buttons);
    firstPanel.insertBefore(sample,firstPanel.querySelector("label"));
    const explainer=workspaceElement("section","pnra-stat-explainer");
    explainer.append(workspaceElement("h3","","Interpretation prompts"),
      workspaceElement("p","","After calculating, ask: What does the centre tell you? How spread out are the observations? Could an extreme value change the mean? What does this dataset not tell you about its population or how it was collected?"));
    root.append(explainer);
  }

  function enhanceResearchWorkspace(){
    const root=$("#research-app");if(!root||root.dataset.pnraEnhanced==="true")return;root.dataset.pnraEnhanced="true";
    const toolkit=root.querySelector(":scope > .pnra-suite-panel:last-child");if(!toolkit)return;
    const children=Array.from(toolkit.children);
    const title=children[0],intro=children[1];
    const find=(text)=>children.find(node=>node.textContent.toLowerCase().includes(text.toLowerCase()));
    const exportPanel=children.find(node=>node.querySelector("button")&&node.textContent.includes("Research workspace backup"));
    const guide=children.find(node=>node.classList.contains("pnra-suite-grid"));
    const ethics=children.find(node=>node.tagName==="DETAILS");
    const designForm=children.find(node=>node.classList.contains("pnra-suite-form")&&node.querySelector('[name="population"]'));
    const designList=find("Saved study outlines");
    const evidence=find("Literature review evidence matrix");
    const journal=find("Research journal");
    const milestones=find("Research milestones");
    const dataLab=find("Research data lab");
    const resources=find("Scholarly Resource Shelf");
    const symposium=find("Research Symposium");
    const tabs=[
      ["Overview",[title,intro,exportPanel,guide,ethics]],
      ["Study design",[designForm,designList]],
      ["Literature review",[evidence]],
      ["Research journal",[journal]],
      ["Milestones",[milestones]],
      ["Data lab",[dataLab]],
      ["Resources & symposium",[resources,symposium]]
    ].map(([name,nodes])=>({name,nodes:nodes.filter(Boolean)})).filter(tab=>tab.nodes.length);
    const nav=workspaceElement("div","pnra-workspace-tabs");const stage=workspaceElement("div","pnra-workspace-stage");
    tabs.forEach((tab,index)=>{
      const button=workspaceElement("button","pnra-workspace-tab"+(index===0?" is-active":""),tab.name);button.type="button";button.setAttribute("aria-pressed",String(index===0));
      const section=workspaceElement("section","pnra-workspace-view");section.hidden=index!==0;
      tab.nodes.forEach(node=>section.append(node));
      button.addEventListener("click",()=>{Array.from(nav.children).forEach((b,i)=>{b.classList.toggle("is-active",i===index);b.setAttribute("aria-pressed",String(i===index));});Array.from(stage.children).forEach((view,i)=>view.hidden=i!==index);});
      nav.append(button);stage.append(section);
    });
    toolkit.replaceChildren(workspaceElement("div","pnra-workbench-head",
      "RESEARCH WORKBENCH"),nav,stage);
    const projectIntro=root.querySelector(":scope > .pnra-suite-form");
    if(projectIntro){
      const welcome=workspaceElement("section","pnra-research-launch");
      welcome.append(workspaceElement("p","pnra-suite-tag","PROJECT DESK"),
        workspaceElement("h2","","Build a study from question to evidence"),
        workspaceElement("p","","Start with a research question, then move through design, literature appraisal, milestones, analysis, and communication. Each workspace below keeps its own saved material."));
      root.insertBefore(welcome,projectIntro);
    }
    if(evidence&&!evidence.querySelector(".pnra-evidence-table")){
      const items=load("research_evidence",[]);
      const matrix=workspaceElement("section","pnra-evidence-matrix");
      matrix.append(workspaceElement("h3","","Evidence comparison matrix"),
        workspaceElement("p","pnra-suite-count","Compare what each source investigated, how it was studied, what it found, and where caution is needed."));
      const search=workspaceElement("input","");search.type="search";search.placeholder="Filter sources by author, method, finding, or limitation";search.setAttribute("aria-label","Filter evidence matrix");
      const table=workspaceElement("table","pnra-evidence-table");
      const thead=workspaceElement("thead","");const tr=workspaceElement("tr","");
      ["Source","Design / sample","Reported findings","Limitations","Project relevance"].forEach(label=>tr.append(workspaceElement("th","",label)));
      thead.append(tr);const tbody=workspaceElement("tbody","");table.append(thead,tbody);
      function drawMatrix(){
        tbody.replaceChildren();
        const q=search.value.toLowerCase();
        const visible=items.filter(item=>[item.citation,item.title,item.design,item.findings,item.limitations,item.relevance].join(" ").toLowerCase().includes(q));
        visible.forEach(item=>{
          const row=workspaceElement("tr","");
          [item.citation||item.title,item.design,item.findings,item.limitations,item.relevance].forEach(value=>row.append(workspaceElement("td","",value||"Not recorded")));
          tbody.append(row);
        });
        if(!visible.length){const row=workspaceElement("tr","");const cell=workspaceElement("td","","No saved sources match this filter. Add sources using the entry form below.");cell.colSpan=5;row.append(cell);tbody.append(row);}
      }
      search.addEventListener("input",drawMatrix);drawMatrix();matrix.append(search,table);
      evidence.insertBefore(matrix,evidence.querySelector(".pnra-suite-form"));
    }
  }

  function enhanceConceptMaps(){
    const root=$("#concept-maps-app");if(!root||root.dataset.pnraEnhanced==="true")return;root.dataset.pnraEnhanced="true";
    const maps=load("concept_maps",[]);
    const panel=workspaceElement("section","pnra-concept-canvas");
    panel.append(workspaceElement("p","pnra-suite-tag","VISUAL KNOWLEDGE GRAPH"),
      workspaceElement("h2","","See how ideas connect"),
      workspaceElement("p","","Select a node to inspect its role. Your saved maps appear below; the example is a demonstration and is not saved to your account."));
    const mapSelect=workspaceElement("select","");mapSelect.setAttribute("aria-label","Choose a concept map");
    const options=[{id:"demo",title:"Demonstration: memory systems"}].concat(maps.map(m=>({id:String(m.id),title:m.title||"Untitled map"})));
    options.forEach(item=>{const option=workspaceElement("option","",item.title);option.value=item.id;mapSelect.append(option);});
    const canvas=workspaceElement("div","pnra-concept-graph");
    const detail=workspaceElement("aside","pnra-concept-detail","Select a concept to see its connection.");
    const svgNS="http://www.w3.org/2000/svg";
    function draw(){
      canvas.replaceChildren();
      const chosen=maps.find(m=>String(m.id)===mapSelect.value);
      const terms=chosen?(chosen.concepts||"").split(",").map(x=>x.trim()).filter(Boolean):["Working memory","Attention","Encoding","Long-term memory","Retrieval"];
      const relation=chosen?.relationship||"Attention influences what is encoded; encoding supports storage; retrieval brings stored information back into active use.";
      const svg=document.createElementNS(svgNS,"svg");svg.setAttribute("viewBox","0 0 760 330");svg.setAttribute("role","group");svg.setAttribute("aria-label","Interactive concept map");
      const positions=terms.slice(0,8).map((term,i)=>({term,x:90+(i%4)*190,y:i<4?90:240}));
      for(let i=0;i<positions.length-1;i++){const a=positions[i],b=positions[i+1];const line=document.createElementNS(svgNS,"line");line.setAttribute("x1",a.x);line.setAttribute("y1",a.y);line.setAttribute("x2",b.x);line.setAttribute("y2",b.y);line.setAttribute("stroke","currentColor");line.setAttribute("stroke-opacity",".45");line.setAttribute("stroke-width","2");svg.append(line);}
      positions.forEach((point,index)=>{
        const group=document.createElementNS(svgNS,"g");group.setAttribute("tabindex","0");group.setAttribute("role","button");group.setAttribute("aria-label","Inspect "+point.term);
        const circle=document.createElementNS(svgNS,"rect");circle.setAttribute("x",point.x-72);circle.setAttribute("y",point.y-25);circle.setAttribute("width","144");circle.setAttribute("height","50");circle.setAttribute("rx","12");circle.setAttribute("class","pnra-concept-node");
        const label=document.createElementNS(svgNS,"text");label.setAttribute("x",point.x);label.setAttribute("y",point.y+5);label.setAttribute("text-anchor","middle");label.textContent=point.term.length>19?point.term.slice(0,17)+"…":point.term;
        const activate=()=>{detail.replaceChildren(workspaceElement("p","pnra-suite-tag","CONCEPT "+(index+1)),workspaceElement("h3","",point.term),workspaceElement("p","",relation),workspaceElement("p","pnra-suite-count","Use this connection to ask what mechanism links the concepts and what evidence could support that relationship."));};
        group.addEventListener("click",activate);group.addEventListener("keydown",event=>{if(event.key==="Enter"||event.key===" "){event.preventDefault();activate();}});
        group.append(circle,label);svg.append(group);
      });
      canvas.append(svg);
      detail.textContent="Select a concept node to inspect its role in the map.";
    }
    mapSelect.addEventListener("change",draw);draw();
    panel.append(mapSelect,canvas,detail);root.prepend(panel);
  }

  function initialize(){
    addStyles();
    applyPreferences();
    Object.entries(configs).forEach(([id,config])=>renderCatalogue(id,config));
    renderCitationBuilder();
    renderAtlas();renderStatistics();renderResearch();renderMaps();renderPlanner();renderAnalytics();renderPortfolio();renderSettings();
    renderNotebook();
    enhanceStatisticsWorkspace();enhanceResearchWorkspace();enhanceConceptMaps();enhancePlannerWorkspace();
    window.AcademyDepartmentSuite={
      refresh:initialize,
      getCounts:()=>Object.fromEntries(Object.entries(configs).map(([k,v])=>[k,v.data.length]))
    };
    console.info("[PNRA Department Suite] All remaining departments initialized.");
  }

  document.addEventListener("corcon:academy-ready", initialize, { once: true });
})();
