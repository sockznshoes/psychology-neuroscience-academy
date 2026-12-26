"use strict";

/*
 * PNRA Department Suite
 * Functional applications for the Academy's remaining departments.
 * Content is educational, concise, and expandable. User-created work is
 * stored locally in this browser and is not sent to a server.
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
      ["Elizabeth Gould","Neuroscience","Conducted influential research on adult hippocampal neurogenesis and experience-related neural plasticity.","Hippocampus; neurogenesis"]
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
    researchers: {title:"Researcher Database",subtitle:"A starting index of influential contributors and their scholarly work.",data:records.researchers,kind:"entry"},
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
    } else if (extra) {
      const rel = document.createElement("p"); rel.className = "pnra-suite-related"; rel.textContent = "Related: " + extra; article.append(rel);
    }
    return article;
  }

  function addStyles() {
    if ($("#pnra-suite-styles")) return;
    const style = document.createElement("style"); style.id = "pnra-suite-styles";
    style.textContent = `
      .pnra-suite-toolbar{display:flex;gap:10px;flex-wrap:wrap;margin:22px 0;padding:15px;border:1px solid var(--color-border);border-radius:8px;background:var(--color-surface)}
      .pnra-suite-toolbar input,.pnra-suite-toolbar select,.pnra-suite-form input,.pnra-suite-form textarea,.pnra-suite-form select{min-height:40px;padding:9px 11px;border:1px solid var(--color-border-dark);border-radius:5px;background:#fffdf8;color:#302820;font:13px Arial,sans-serif}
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
      .pnra-atlas-map{padding:15px;border:1px solid var(--color-border);border-radius:9px;background:#f4eee5}
      .pnra-atlas-map svg{width:100%;height:auto;display:block}
      .pnra-atlas-region{cursor:pointer;stroke:#6d5144;stroke-width:2;fill:#d8c4aa}
      .pnra-atlas-region:hover,.pnra-atlas-region:focus{fill:#b98c73;outline:none}
      .pnra-atlas-info{padding:18px;border:1px solid var(--color-border);border-radius:9px;background:var(--color-surface)}
      .pnra-atlas-buttons{display:flex;gap:7px;flex-wrap:wrap;margin-top:14px}
      .pnra-stat-result{font:600 25px var(--font-heading);color:var(--color-primary)}
      .pnra-suite-check{display:flex;gap:8px;align-items:center;font-size:12px}
      @media(max-width:850px){.pnra-suite-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.pnra-atlas-layout{grid-template-columns:1fr}}
      @media(max-width:580px){.pnra-suite-grid{grid-template-columns:1fr}.pnra-suite-toolbar{display:grid}.pnra-suite-toolbar input{min-width:0}}
    `;
    style.textContent += `
      body.pnra-dark-academia{--color-background:#211d1a;--color-surface:#2c2520;--color-surface-secondary:#382f28;--color-sidebar:#2b241f;--color-text:#eee5d8;--color-text-secondary:#c1b3a2;--color-heading:#e4c9a0;--color-border:#514338;--color-border-dark:#665646;--color-primary:#b98c73;--color-primary-hover:#a47761;--color-primary-light:#d0a58b;--shadow-subtle:0 2px 10px rgba(0,0,0,.18);--shadow-card:0 5px 18px rgba(0,0,0,.24)}
      body.pnra-dark-academia .pnra-suite-toolbar input,body.pnra-dark-academia .pnra-suite-toolbar select,body.pnra-dark-academia .pnra-suite-form input,body.pnra-dark-academia .pnra-suite-form textarea,body.pnra-dark-academia .pnra-suite-form select,body.pnra-dark-academia .pnra-suite-card textarea,body.pnra-dark-academia #academic-library-app textarea{background:#352d26;color:#eee5d8;border-color:#665646}
      body.pnra-dark-academia input:not([type=checkbox]),body.pnra-dark-academia select,body.pnra-dark-academia textarea{background:#352d26!important;color:#eee5d8!important;border-color:#665646!important}
      body.pnra-dark-academia .pnra-exam-field select,body.pnra-dark-academia .pnra-exam-option{background:#352d26;color:#eee5d8}
      body.pnra-dark-academia .pnra-atlas-map{background:#352d26}
      body.pnra-dark-academia .pnra-atlas-region{fill:#9b7966;stroke:#d0a58b}
      body.pnra-dark-academia .pnra-atlas-region:hover,body.pnra-dark-academia .pnra-atlas-region:focus{fill:#c39a7f}
      body.pnra-large-text{font-size:16px}
      body.pnra-large-text .pnra-suite-card p,body.pnra-large-text .pnra-suite-row p,body.pnra-large-text .pnra-suite-count,body.pnra-large-text .pnra-suite-form label{font-size:14px}
      body.pnra-reduced-motion *,body.pnra-reduced-motion *::before,body.pnra-reduced-motion *::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}
    `;
    document.head.appendChild(style);
  }

  function applyPreferences(prefs=load("preferences",{theme:"light",largeText:false,reducedMotion:false})){
    document.body.classList.toggle("pnra-dark-academia",prefs.theme==="dark");
    document.body.classList.toggle("pnra-large-text",!!prefs.largeText);
    document.body.classList.toggle("pnra-reduced-motion",!!prefs.reducedMotion);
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
    const eyebrow=document.createElement("p");
    eyebrow.className="pnra-suite-count";
    eyebrow.textContent="INTERACTIVE 3D NEUROANATOMY";
    const heading=document.createElement("h2");
    heading.textContent="Explore the human brain in three dimensions";
    const description=document.createElement("p");
    description.textContent="Rotate the brain, zoom, search for anatomical structures, isolate systems, and fade the cortical surface to explore deeper structures. Select individual meshes to view their anatomical names and pathways.";
    intro.append(eyebrow,heading,description);

    const controls=document.createElement("div");
    controls.className="pnra-suite-actions";
    controls.style.display="flex";
    controls.style.flexWrap="wrap";
    controls.style.gap="10px";
    controls.style.margin="14px 0";
    const open=document.createElement("a");
    open.href="https://itayinbarr.github.io/brainproject/";
    open.target="_blank";
    open.rel="noopener noreferrer";
    open.className="pnra-suite-button";
    open.textContent="Open full-screen 3D atlas";
    open.style.display="inline-flex";
    open.style.alignItems="center";
    open.style.textDecoration="none";
    const source=document.createElement("a");
    source.href="https://github.com/itayinbarr/brainproject";
    source.target="_blank";
    source.rel="noopener noreferrer";
    source.className="pnra-suite-button secondary";
    source.textContent="View open-source project";
    source.style.display="inline-flex";
    source.style.alignItems="center";
    controls.append(open,source);

    const frameWrap=document.createElement("div");
    frameWrap.style.position="relative";
    frameWrap.style.width="100%";
    frameWrap.style.height="min(78vh, 820px)";
    frameWrap.style.minHeight="560px";
    frameWrap.style.overflow="hidden";
    frameWrap.style.border="1px solid var(--border, #c8bba8)";
    frameWrap.style.borderRadius="14px";
    frameWrap.style.background="#0c1018";
    const frame=document.createElement("iframe");
    frame.src="https://itayinbarr.github.io/brainproject/";
    frame.title="Interactive three-dimensional human brain atlas";
    frame.loading="lazy";
    frame.referrerPolicy="strict-origin-when-cross-origin";
    frame.allow="fullscreen";
    frame.allowFullscreen=true;
    frame.style.width="100%";
    frame.style.height="100%";
    frame.style.border="0";
    frame.style.display="block";
    frameWrap.append(frame);

    const guide=document.createElement("section");
    guide.className="pnra-suite-panel";
    guide.style.marginTop="16px";
    const guideHeading=document.createElement("h3");
    guideHeading.textContent="How to explore";
    const guideList=document.createElement("ul");
    [
      "Drag with the left mouse button to rotate the brain.",
      "Scroll to zoom. Use the right mouse button or Ctrl/Cmd-drag to pan.",
      "Search for a structure or expand a system in the layer panel.",
      "Select a structure to inspect its name and anatomical pathway.",
      "Adjust cortex opacity to reveal deeper structures and pathways.",
      "Use the hemisphere controls to explore the left, right, or both sides."
    ].forEach(line=>{const item=document.createElement("li");item.textContent=line;guideList.append(item);});
    guide.append(guideHeading,guideList);

    const credit=document.createElement("p");
    credit.className="pnra-suite-count";
    credit.style.marginTop="14px";
    credit.textContent="External atlas: Brain Project by Itay Inbar. Viewer source code is licensed under Apache 2.0. The 3D anatomy assets and associated metadata are licensed CC BY-SA 4.0 and credited to Z-Anatomy contributors and BodyParts3D / DBCLS. This educational atlas is not intended for clinical diagnosis, measurement, or surgical planning.";
    const creditsLink=document.createElement("a");
    creditsLink.href="https://github.com/itayinbarr/brainproject#attribution--licence";
    creditsLink.target="_blank";
    creditsLink.rel="noopener noreferrer";
    creditsLink.textContent="Read the full attribution and licence";
    creditsLink.style.display="inline-block";
    creditsLink.style.marginTop="6px";

    root.append(intro,controls,frameWrap,guide,credit,creditsLink);
  }

  function renderStatistics(){
    const root=$("#statistics-app");if(!root)return;root.replaceChildren();
    const panel=document.createElement("div");panel.className="pnra-suite-panel";
    const p=document.createElement("p");p.textContent="Enter a small set of numeric observations separated by commas. The calculator reports descriptive statistics only; it does not infer causation or replace a planned statistical analysis.";
    const input=document.createElement("textarea");input.placeholder="Example: 4, 7, 7, 9, 12";input.setAttribute("aria-label","Numeric observations");
    const result=document.createElement("div");result.className="pnra-stat-result";result.setAttribute("aria-live","polite");
    const button=document.createElement("button");button.className="pnra-suite-button";button.textContent="Calculate descriptive statistics";
    button.addEventListener("click",()=>{
      const values=input.value.split(/[,s]+/).filter(Boolean).map(Number);
      if(values.length<2||values.some(x=>!Number.isFinite(x))){result.textContent="Enter at least two valid numbers.";return;}
      const sorted=values.slice().sort((a,b)=>a-b),mean=values.reduce((a,b)=>a+b,0)/values.length;
      const median=sorted.length%2?sorted[(sorted.length-1)/2]:(sorted[sorted.length/2-1]+sorted[sorted.length/2])/2;
      const variance=values.reduce((s,x)=>s+(x-mean)**2,0)/(values.length-1);
      const frequencies=new Map();values.forEach(x=>frequencies.set(x,(frequencies.get(x)||0)+1));
      const maxFreq=Math.max(...frequencies.values()),modes=[...frequencies].filter(x=>x[1]===maxFreq).map(x=>x[0]);
      const mid=Math.floor(sorted.length/2),lower=sorted.slice(0,mid),upper=sorted.slice(Math.ceil(sorted.length/2));
      const med=arr=>arr.length%2?arr[(arr.length-1)/2]:(arr.length?((arr[arr.length/2-1]+arr[arr.length/2])/2):median);
      const q1=med(lower),q3=med(upper),sd=Math.sqrt(variance);
      result.textContent="n = "+values.length+" | Mean = "+mean.toFixed(3)+" | Median = "+median+" | Mode = "+(maxFreq===1?"No repeated mode":modes.join(", "))+" | Sample variance = "+variance.toFixed(3)+" | Sample SD = "+sd.toFixed(3)+" | SEM = "+(sd/Math.sqrt(values.length)).toFixed(3)+" | Q1 = "+q1+" | Q3 = "+q3+" | IQR = "+(q3-q1)+" | Range = "+(sorted[sorted.length-1]-sorted[0]);
    });
    panel.append(p,input,button,result);root.append(panel);

    const advanced=document.createElement("section");advanced.className="pnra-suite-panel";advanced.style.marginTop="16px";
    const ah=document.createElement("h2");ah.textContent="Additional statistical tools";advanced.append(ah);
    const mode=document.createElement("select");mode.setAttribute("aria-label","Choose statistical tool");
    [["correlation","Pearson correlation"],["effect","Cohen's d effect size"]].forEach(([v,t])=>{const o=document.createElement("option");o.value=v;o.textContent=t;mode.append(o);});
    const help=document.createElement("p");help.className="pnra-suite-count";
    const a=document.createElement("textarea"),b=document.createElement("textarea");
    a.placeholder="Dataset A: 2, 4, 5, 7, 9";b.placeholder="Dataset B: 3, 5, 6, 8, 10";
    const calculate=document.createElement("button");calculate.className="pnra-suite-button";calculate.textContent="Calculate";
    const output=document.createElement("p");output.className="pnra-stat-result";output.setAttribute("aria-live","polite");
    function setMode(){const corr=mode.value==="correlation";b.hidden=!corr;a.placeholder=corr?"Dataset X: 2, 4, 5, 7, 9":"Group 1: 12, 14, 15, 16";help.textContent=corr?"Enter paired observations in matching order. Pearson r describes the strength and direction of a linear association.":"Enter two independent groups. Cohen's d expresses the difference between group means in pooled standard-deviation units.";output.textContent=""; }
    mode.addEventListener("change",setMode);
    const parse=field=>field.value.split(/[,;\s]+/).filter(Boolean).map(Number);
    calculate.addEventListener("click",()=>{
      const x=parse(a),y=parse(b);
      if(x.length<2||x.some(v=>!Number.isFinite(v))){output.textContent="Enter at least two valid numbers in the first dataset.";return;}
      if(mode.value==="correlation"){
        if(y.length!==x.length||y.length<3||y.some(v=>!Number.isFinite(v))){output.textContent="Enter two valid datasets with the same number of at least three paired observations.";return;}
        const mx=x.reduce((s,v)=>s+v,0)/x.length,my=y.reduce((s,v)=>s+v,0)/y.length;
        const numerator=x.reduce((s,v,i)=>s+(v-mx)*(y[i]-my),0);
        const dx=Math.sqrt(x.reduce((s,v)=>s+(v-mx)**2,0)),dy=Math.sqrt(y.reduce((s,v)=>s+(v-my)**2,0));
        if(!dx||!dy){output.textContent="Correlation is undefined when either dataset has no variation.";return;}
        const r=numerator/(dx*dy);output.textContent="Pearson r = "+r.toFixed(4)+" · n = "+x.length+" · "+(r>0?"Positive":r<0?"Negative":"No")+" linear association";
      }else{
        if(y.length<2||y.some(v=>!Number.isFinite(v))){output.textContent="Enter at least two valid numbers in the second group.";return;}
        const mean=arr=>arr.reduce((s,v)=>s+v,0)/arr.length;
        const variance=arr=>arr.reduce((s,v)=>s+(v-mean(arr))**2,0)/(arr.length-1);
        const pooled=Math.sqrt(((x.length-1)*variance(x)+(y.length-1)*variance(y))/(x.length+y.length-2));
        if(!pooled){output.textContent="Cohen's d is undefined when both groups have zero pooled variation.";return;}
        const d=(mean(x)-mean(y))/pooled;output.textContent="Cohen's d = "+d.toFixed(4)+" · Group 1 mean = "+mean(x).toFixed(3)+" · Group 2 mean = "+mean(y).toFixed(3);
      }
    });
    advanced.append(mode,help,a,b,calculate,output);
    const caveat=document.createElement("p");caveat.className="pnra-suite-count";caveat.textContent="These are exploratory calculations, not hypothesis tests. Interpret results in context, inspect assumptions and data quality, and do not infer causation from correlation.";
    advanced.append(caveat);root.append(advanced);
    const guide=document.createElement("section");guide.className="pnra-suite-panel";guide.style.marginTop="16px";
    const gh=document.createElement("h2");gh.textContent="Statistical interpretation guide";
    const concepts=[
      ["Mean","The arithmetic average. It can be influenced by extreme values."],
      ["Median","The middle ordered value. It is often more robust than the mean for skewed distributions."],
      ["Standard deviation","Describes spread around the mean in the original measurement units."],
      ["Standard error","Describes the estimated variability of a sample statistic across repeated samples under a model."],
      ["Pearson correlation","Describes the direction and strength of a linear association. It is sensitive to outliers and does not establish causation."],
      ["Cohen's d","A standardized mean difference. Its interpretation depends on context, measurement quality, and study design."],
      ["Confidence interval","A range produced by a method that, under its assumptions, has a stated long-run coverage rate. It is not a probability statement about a fixed parameter after observing the data."]
    ];
    const guideGrid=document.createElement("div");guideGrid.className="pnra-suite-grid";
    concepts.forEach(([name,desc])=>{const item=document.createElement("article");item.className="pnra-suite-card";const title=document.createElement("h3");title.textContent=name;const textNode=document.createElement("p");textNode.textContent=desc;item.append(title,textNode);guideGrid.append(item);});
    guide.append(gh,guideGrid);root.append(guide);setMode();
  }

  function renderCitationBuilder(){
    const root=$("#academic-library-app");if(!root)return;
    const panel=document.createElement("section");panel.className="pnra-suite-panel";panel.style.marginTop="18px";
    const h=document.createElement("h2");h.textContent="APA 7 reference builder";
    const intro=document.createElement("p");intro.textContent="Create a draft journal-article reference. Enter author names in APA order, separated by semicolons, for example: Smith, J. A.; Lee, R. B. Always verify the final reference against the source and current APA guidance.";
    const form=document.createElement("form");form.className="pnra-suite-form";
    const fields=[
      ["authors","Authors","Last, F. M.; Last, F. M."],
      ["year","Year","2025 or n.d."],
      ["title","Article title","Title of the article"],
      ["journal","Journal title","Name of Journal"],
      ["volume","Volume","12"],
      ["issue","Issue","3"],
      ["pages","Page range","100-118"],
      ["doi","DOI or URL","https://doi.org/..."]
    ];
    const inputs={};
    fields.forEach(([name,labelText,placeholder])=>{const label=document.createElement("label");label.textContent=labelText;const input=document.createElement("input");input.name=name;input.placeholder=placeholder;input.required=["authors","title","journal"].includes(name);inputs[name]=input;label.append(input);form.append(label);});
    const generate=document.createElement("button");generate.type="submit";generate.className="pnra-suite-button";generate.textContent="Generate reference";form.append(generate);
    const output=document.createElement("textarea");output.readOnly=true;output.rows=4;output.placeholder="Your formatted reference will appear here.";
    const copy=document.createElement("button");copy.type="button";copy.className="pnra-suite-button secondary";copy.textContent="Copy reference";copy.disabled=true;
    const saveButton=document.createElement("button");saveButton.type="button";saveButton.className="pnra-suite-button secondary";saveButton.textContent="Save reference";saveButton.disabled=true;
    const status=document.createElement("p");status.className="pnra-suite-count";status.setAttribute("aria-live","polite");
    let current="";
    form.addEventListener("submit",e=>{
      e.preventDefault();
      const authors=inputs.authors.value.split(";").map(x=>x.trim()).filter(Boolean);
      const authorText=authors.length>20?authors.slice(0,19).join(", ")+", … "+authors[authors.length-1]:authors.join(", ");
      const year=inputs.year.value.trim()||"n.d.";
      const journal=inputs.journal.value.trim();
      const volume=inputs.volume.value.trim(),issue=inputs.issue.value.trim(),pages=inputs.pages.value.trim();
      const doi=inputs.doi.value.trim();
      current=authorText+" ("+year+"). "+inputs.title.value.trim()+". "+journal+(volume?", "+volume:"")+(issue?"("+issue+")":"")+(pages?", "+pages:"")+"."+(doi?" "+(doi.startsWith("http")?doi:"https://doi.org/"+doi):"");
      output.value=current;copy.disabled=false;saveButton.disabled=false;status.textContent="Draft generated. Verify capitalization, author formatting, italics, and DOI against APA 7.";
    });
    copy.addEventListener("click",async()=>{
      try{await navigator.clipboard.writeText(current);status.textContent="Reference copied.";}
      catch(_){output.focus();output.select();status.textContent="Select the reference above and copy it manually.";}
    });
    saveButton.addEventListener("click",()=>{
      const saved=load("saved_citations",[]);if(!saved.some(x=>x.reference===current)){saved.push({id:Date.now(),reference:current,created:new Date().toISOString()});save("saved_citations",saved);}
      status.textContent="Reference saved in this browser.";drawSaved();
    });
    const savedPanel=document.createElement("div");savedPanel.className="pnra-suite-panel";savedPanel.style.marginTop="14px";
    function drawSaved(){
      savedPanel.replaceChildren();const sh=document.createElement("h3");sh.textContent="Saved references";savedPanel.append(sh);
      const saved=load("saved_citations",[]);
      if(!saved.length){const empty=document.createElement("p");empty.className="pnra-suite-empty";empty.textContent="No references saved yet.";savedPanel.append(empty);}
      saved.slice().reverse().forEach(item=>{const row=document.createElement("div");row.className="pnra-suite-row";const textNode=document.createElement("p");textNode.textContent=item.reference;const del=document.createElement("button");del.type="button";del.className="pnra-suite-button secondary";del.textContent="Delete";del.addEventListener("click",()=>{save("saved_citations",load("saved_citations",[]).filter(x=>x.id!==item.id));drawSaved();});row.append(textNode,del);savedPanel.append(row);});
    }
    panel.append(h,intro,form,output,copy,saveButton,status,savedPanel);root.append(panel);drawSaved();
  }

  function renderResearch(){
    renderWorkspace("research","research project","Plan a research project","research_projects",[
      {name:"title",label:"Project title",required:true,placeholder:"Working title"},
      {name:"question",label:"Research question",required:true,placeholder:"What relationship or process will you investigate?"},
      {name:"hypothesis",label:"Hypothesis",placeholder:"Your testable prediction"},
      {name:"method",label:"Design and methods",type:"textarea",placeholder:"Participants, variables, measures, procedure, and analysis"}
    ]);
    const root=$("#research-app");if(!root)return;
    const toolkit=document.createElement("section");toolkit.className="pnra-suite-panel";toolkit.style.marginTop="16px";
    const h=document.createElement("h2");h.textContent="Research design builder";
    const intro=document.createElement("p");intro.textContent="Turn an early idea into a structured study outline. This is a planning aid, not ethics approval or a substitute for supervision.";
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
    toolkit.append(h,intro,guide,ethics,designForm,designList,evidencePanel);root.append(toolkit);
  }

  function renderMaps(){
    const root=$("#concept-maps-app");if(!root)return;root.replaceChildren();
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

  function renderPlanner(){
    const root=$("#planner-app");if(!root)return;root.replaceChildren();
    root.append(makeForm([{name:"title",label:"Task or goal",required:true},{name:"date",label:"Target date",type:"date"},{name:"category",label:"Subject or project"},{name:"priority",label:"Priority",type:"select",options:[{value:"Normal",label:"Normal"},{value:"High",label:"High"},{value:"Low",label:"Low"}]},{name:"description",label:"Details",type:"textarea"}],"Add to planner",data=>{
      const tasks=load("planner_tasks",[]);tasks.push({id:Date.now(),...data,done:false});save("planner_tasks",tasks);renderPlanner();
    }));
    const tasks=load("planner_tasks",[]);const panel=document.createElement("div");panel.className="pnra-suite-panel";panel.append(Object.assign(document.createElement("h2"),{textContent:"Your tasks"}));
    const doneCount=tasks.filter(x=>x.done).length;
    const summary=document.createElement("p");summary.className="pnra-suite-count";summary.textContent=tasks.length+" total · "+doneCount+" completed · "+(tasks.length-doneCount)+" remaining";panel.append(summary);
    const filter=document.createElement("select");filter.setAttribute("aria-label","Filter planner tasks");
    [["all","All tasks"],["open","Incomplete"],["done","Completed"]].forEach(([v,t])=>{const o=document.createElement("option");o.value=v;o.textContent=t;filter.append(o);});
    panel.append(filter);
    if(!tasks.length){const p=document.createElement("p");p.className="pnra-suite-empty";p.textContent="Your study tasks and goals will appear here.";panel.append(p);}
    const taskList=document.createElement("div");panel.append(taskList);
    function drawTasks(){
      taskList.replaceChildren();
      const visible=tasks.filter(t=>filter.value==="all"||(filter.value==="done"?t.done:!t.done)).slice().sort((a,b)=>(a.date||"9999").localeCompare(b.date||"9999"));
      if(!visible.length){const empty=document.createElement("p");empty.className="pnra-suite-empty";empty.textContent="No tasks in this view.";taskList.append(empty);}
      visible.forEach(task=>{
      const row=document.createElement("div");row.className="pnra-suite-row";const label=document.createElement("label");label.className="pnra-suite-check";const check=document.createElement("input");check.type="checkbox";check.checked=task.done;check.addEventListener("change",()=>{const all=load("planner_tasks",[]);const item=all.find(x=>x.id===task.id);if(item)item.done=check.checked;save("planner_tasks",all);renderPlanner();});const span=document.createElement("span");span.textContent=task.title+(task.date?" · "+task.date:"");label.append(check,span);
      const del=document.createElement("button");del.className="pnra-suite-button secondary";del.textContent="Delete";del.addEventListener("click",()=>{save("planner_tasks",load("planner_tasks",[]).filter(x=>x.id!==task.id));renderPlanner();});row.append(label,del);
      const meta=document.createElement("p");meta.textContent=[task.priority||"Normal priority",task.category,task.description].filter(Boolean).join(" · ");meta.className="pnra-suite-count";row.append(meta);taskList.append(row);
      });
    }
    filter.addEventListener("change",drawTasks);drawTasks();
    root.append(panel);
  }

  function renderAnalytics(){
    const root=$("#analytics-app");if(!root)return;root.replaceChildren();
    const videos=window.AcademyLearningLibrary?.getCount?.()||Object.values(window.PNRA_UNIQUE_VIDEO_LIBRARY||{}).reduce((n,a)=>n+a.length,0);
    const watchlist=window.AcademyLearningLibrary?.getWatchlist?.().length||0;
    const exams=window.AcademyExaminationCenter?.getHistory?.().length||0;
    const tasks=load("planner_tasks",[]),done=tasks.filter(x=>x.done).length;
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
      ["Practice exams",exams],
      ["Study time recorded",dashboard.totalStudyMinutes+" minutes"],
      ["Planner tasks completed",done+" / "+tasks.length],
      ["Notebook entries",notes],
      ["Research projects",projects],
      ["Literature review sources",load("research_evidence",[]).length],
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
     ["Vocabulary mastery",masteryPercent,flashcards.mastered.length+" of "+vocabTotal+" terms marked mastered"],
     ["Planner completion",plannerPercent,done+" of "+tasks.length+" tasks completed"]].forEach(([label,value,detail])=>{
      const row=document.createElement("div");row.style.margin="14px 0";
      const top=document.createElement("div");top.className="pnra-suite-row";const name=document.createElement("strong");name.textContent=label;const percent=document.createElement("span");percent.textContent=value+"%";top.append(name,percent);
      const bar=document.createElement("progress");bar.max=100;bar.value=value;bar.style.width="100%";bar.style.height="12px";bar.setAttribute("aria-label",label+" progress");
      const description=document.createElement("p");description.className="pnra-suite-count";description.textContent=detail;row.append(top,bar,description);progressPanel.append(row);
    });
    const note=document.createElement("p");note.className="pnra-suite-count";note.textContent="These figures are read from this browser's saved Academy activity. Some counts update when you revisit this page; they do not represent activity on other devices.";
    const refresh=document.createElement("button");refresh.type="button";refresh.className="pnra-suite-button secondary";refresh.textContent="Refresh activity totals";refresh.addEventListener("click",renderAnalytics);
    root.append(heading,grid,progressPanel,note,refresh);
  }

  function renderSettings(){
    const root=$("#settings-app");if(!root)return;root.replaceChildren();
    const panel=document.createElement("div");panel.className="pnra-suite-panel";const h=document.createElement("h2");h.textContent="Appearance and accessibility";
    const prefs=load("preferences",{theme:"light",largeText:false,reducedMotion:false});
    const themeLabel=document.createElement("label");themeLabel.className="pnra-suite-form";themeLabel.textContent="Academy appearance";
    const theme=document.createElement("select");[["light","Light academia"],["dark","Dark academia"]].forEach(([v,t])=>{const o=document.createElement("option");o.value=v;o.textContent=t;theme.append(o);});theme.value=prefs.theme||"light";themeLabel.append(theme);
    const largeLabel=document.createElement("label");largeLabel.className="pnra-suite-check";const large=document.createElement("input");large.type="checkbox";large.checked=!!prefs.largeText;largeLabel.append(large,document.createTextNode("Use larger text"));
    const motionLabel=document.createElement("label");motionLabel.className="pnra-suite-check";const motion=document.createElement("input");motion.type="checkbox";motion.checked=!!prefs.reducedMotion;motionLabel.append(motion,document.createTextNode("Reduce animations and transitions"));
    const updatePrefs=()=>{const next={theme:theme.value,largeText:large.checked,reducedMotion:motion.checked};save("preferences",next);applyPreferences(next);};
    theme.addEventListener("change",updatePrefs);large.addEventListener("change",updatePrefs);motion.addEventListener("change",updatePrefs);
    const prefNote=document.createElement("p");prefNote.className="pnra-suite-count";prefNote.textContent="Appearance and accessibility preferences are saved in this browser.";
    panel.append(h,themeLabel,largeLabel,motionLabel,prefNote);
    const dataPanel=document.createElement("div");dataPanel.className="pnra-suite-panel";dataPanel.style.marginTop="16px";
    const dh=document.createElement("h2");dh.textContent="Workspace data management";
    const p=document.createElement("p");p.textContent="Your notes, planner tasks, projects, maps, case analyses, references, and research outlines are stored in this browser. Export backups regularly if you want to move your work to another device.";
    const exportButton=document.createElement("button");exportButton.className="pnra-suite-button";exportButton.textContent="Export Academy workspace";
    const status=document.createElement("p");status.className="pnra-suite-count";status.setAttribute("aria-live","polite");
    exportButton.addEventListener("click",()=>{
      const keys=["research_projects","research_designs","research_evidence","concept_maps","planner_tasks","notebook_entries","saved_citations","preferences"];
      const data=Object.fromEntries(keys.map(k=>[k,load(k,[])]));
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
        const allowed=["research_projects","research_designs","research_evidence","concept_maps","planner_tasks","notebook_entries","saved_citations","preferences"];
        allowed.forEach(key=>{if(data[key]!==undefined&&(Array.isArray(data[key])||key==="preferences"))save(key,data[key]);});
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
    const clear=document.createElement("button");clear.className="pnra-suite-button secondary";clear.textContent="Clear locally saved Academy workspace";
    clear.addEventListener("click",()=>{
      if(!confirm("Delete all locally saved Academy work and learning progress from this browser, including notes, projects, maps, planner tasks, references, video checkpoints, curriculum progress, flashcard progress, and exam history? This cannot be undone."))return;
      ["research_projects","research_designs","research_evidence","concept_maps","planner_tasks","notebook_entries","saved_citations","preferences"].forEach(k=>localStorage.removeItem("pnra_suite_"+k));
      Object.keys(localStorage).filter(k=>k.startsWith("pnra_suite_case_response_")).forEach(k=>localStorage.removeItem(k));
      ["pnra_examination_center_history_v1","pnra_curriculum_v1","pnra_lesson_video_progress_v1","pnra_lesson_video_notes_v1","pnra_video_checkpoint_answers_v1","pnra_vocabulary_practice_v1","pnra_dashboard_data","pnra_library_watchlist_v1","pnra_lesson_applications_v1"].forEach(key=>localStorage.removeItem(key));
      applyPreferences({theme:"light",largeText:false,reducedMotion:false});
      status.textContent="Local workspace data cleared.";
    });
    dataPanel.append(dh,p,exportButton,importLabel,clear,status);root.append(panel,dataPanel);
  }

  function initialize(){
    addStyles();
    applyPreferences();
    Object.entries(configs).forEach(([id,config])=>renderCatalogue(id,config));
    renderCitationBuilder();
    renderAtlas();renderStatistics();renderResearch();renderMaps();renderPlanner();renderAnalytics();renderSettings();
    renderWorkspace("notebook","notebook entry","Save a note","notebook_entries",[
      {name:"title",label:"Note title",required:true},{name:"category",label:"Course or topic"},{name:"notes",label:"Your notes",type:"textarea",required:true}
    ]);
    window.AcademyDepartmentSuite={
      refresh:initialize,
      getCounts:()=>Object.fromEntries(Object.entries(configs).map(([k,v])=>[k,v.data.length]))
    };
    console.info("[PNRA Department Suite] All remaining departments initialized.");
  }

  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",initialize,{once:true});
  else initialize();
})();
