"use strict";

/*
 * Psychology & Neuroscience Research Academy
 * Comprehensive Curriculum Module
 * Version: 3.5.0
 *
 * EXPANSION
 * - Preserves the original ten Foundations of Psychology lesson IDs.
 * - Adds 24 structured lessons across four additional courses.
 * - Adds six lessons across three Biological Psychology modules.
 * - Adds advanced research methods, quantitative modeling, and prevention science curricula.
 * - Adds 12 structured lessons across Social Psychology and Personality Psychology.
 * - Adds six structured lessons in Clinical Psychology and Psychopathology.
 * - Adds six structured lessons in Forensic Psychology and Psychology & Law.
 * - Expands the curriculum with three research-level courses and 27 lessons.
 * - Structured departments, courses, modules, and lessons.
 * - Individual learning objectives and vocabulary.
 * - Instructional content, applied examples, and key takeaways.
 * - Interactive knowledge checks with explanations.
 * - Persistent completion, notes, and quiz results.
 * - Dynamic lesson identification for the lesson experience.
 * - Course-level and academy-level progress calculations.
 */

(() => {
  const STORAGE_KEY = "pnra_curriculum_v1";

  /*
   * LESSON BUILDER
   *
   * Every lesson uses the same structured format so that
   * the curriculum can grow without changing the renderer.
   */

  function makeLesson(
    id,
    title,
    description,
    objectives,
    vocabulary,
    introduction,
    sections,
    example,
    keyTakeaways,
    question
  ) {
    return {
      id,
      title,
      description,
      objectives,
      vocabulary,
      content: {
        introduction,
        sections: sections.map((section, index) => ({
          title: `${index + 1}. ${section.title}`,
          paragraphs: section.paragraphs
        })),
        example,
        keyTakeaways,
        question
      }
    };
  }

  function makeModule(id, title, description, objectives, lessons) {
    return { id, title, description, objectives, lessons };
  }

  function makeCourse(id, title, department, level, description, modules) {
    return {
      id,
      title,
      department,
      level,
      credits: "Core course",
      description,
      status: modules.length ? "Available" : "Catalogue entry",
      modules
    };
  }

  /*
   * FOUNDATIONS OF PSYCHOLOGY
   *
   * The original course ID, module IDs, and lesson IDs
   * are retained so existing progress remains recognizable.
   */

  const foundationsPsychology = makeCourse(
    "foundations-psychology",
    "Foundations of Psychology",
    "Psychology",
    "Foundational",
    "Explore the history, philosophical foundations, major schools of thought, and scientific development of modern psychology.",
    [
      makeModule(
        "history",
        "Module 1: History and Philosophy of Psychology",
        "Understand how psychology developed into an empirical scientific discipline.",
        [
          "Explain the distinction between philosophical inquiry and empirical psychology.",
          "Describe the influence of early physiological research.",
          "Compare major historical schools of psychological thought."
        ],
        [
          makeLesson(
            "origins",
            "The Origins of Psychological Inquiry",
            "Examine early philosophical questions about the mind, behavior, knowledge, and human nature.",
            [
              "Identify major philosophical questions that shaped psychology.",
              "Explain the distinction between rationalism and empiricism.",
              "Explain why introspection alone cannot establish scientific conclusions."
            ],
            ["Empiricism", "Rationalism", "Introspection", "Epistemology"],
            "Psychology did not begin as a laboratory science. Questions about thought, emotion, memory, knowledge, and human behavior were investigated for centuries through philosophy. Modern psychology developed as researchers transformed these broad questions into questions that could be examined through systematic observation and evidence.",
            [
              {
                title: "Philosophical foundations",
                paragraphs: [
                  "Rationalism emphasizes reason and logical thought as sources of knowledge. Empiricism emphasizes experience and observation. Both traditions influenced later debates about learning, perception, development, and the origins of knowledge."
                ]
              },
              {
                title: "From philosophy to scientific inquiry",
                paragraphs: [
                  "A scientific approach turns broad questions into testable investigations. Researchers define concepts, develop hypotheses, select appropriate methods, and collect evidence that can support or challenge an explanation."
                ]
              },
              {
                title: "Introspection and its limitations",
                paragraphs: [
                  "Introspection involves examining one's own conscious experience. It can provide useful subjective information, but personal reports may be incomplete or inconsistent. Scientific conclusions therefore require systematic methods and evidence that others can evaluate."
                ]
              }
            ],
            "A researcher investigating concentration could begin with a philosophical question about attention, then define concentration through a specific task and measure performance under different conditions.",
            [
              "Philosophy helped establish many of psychology's central questions.",
              "Rationalism emphasizes reason; empiricism emphasizes experience and observation.",
              "Introspection can provide information but has methodological limitations.",
              "Modern psychology uses systematic evidence to evaluate explanations."
            ],
            {
              prompt: "Which statement best describes empiricism?",
              options: [
                "Knowledge is acquired primarily through reason alone.",
                "Knowledge is developed through experience and observation.",
                "Personal opinions are sufficient to establish scientific facts.",
                "Mental processes cannot be studied scientifically."
              ],
              answer: 1,
              explanation: "Empiricism emphasizes experience and observation as important sources of knowledge."
            }
          ),

          makeLesson(
            "physiology",
            "The Development of Experimental Psychology",
            "Study the influence of physiology, psychophysics, and laboratory experimentation.",
            [
              "Explain how physiological research influenced psychology.",
              "Describe psychophysics and its research questions.",
              "Explain the importance of controlled observation and measurement."
            ],
            ["Psychophysics", "Reaction time", "Experimental method", "Measurement"],
            "The development of experimental psychology was closely connected to advances in physiology. Researchers began investigating sensation, perception, reaction time, and relationships between physical stimulation and experience. These developments helped establish that psychological processes could be investigated through controlled procedures.",
            [
              {
                title: "Physiology and the nervous system",
                paragraphs: [
                  "Physiology is the scientific study of how living organisms and their parts function. Research on sensory systems and nervous-system activity helped connect physical processes with psychological experience."
                ]
              },
              {
                title: "Psychophysics",
                paragraphs: [
                  "Psychophysics investigates relationships between physical stimuli and the sensations or perceptions they produce. Researchers may examine how changes in sound intensity, brightness, or weight relate to reported experience or performance."
                ]
              },
              {
                title: "Reaction time and measurement",
                paragraphs: [
                  "Reaction time is the interval between a stimulus and a measurable response. It provides one way to investigate the timing of information processing. Consistent procedures and clearly defined measurements make findings easier to interpret."
                ]
              }
            ],
            "A researcher presents visual signals at different brightness levels and records how quickly participants respond. The researcher keeps the task consistent so that response differences can be interpreted more carefully.",
            [
              "Physiology contributed methods and concepts for studying sensation.",
              "Psychophysics examines relationships between physical stimuli and experience.",
              "Reaction time is a measurable response interval.",
              "Controlled procedures improve the consistency of research."
            ],
            {
              prompt: "What does psychophysics investigate?",
              options: [
                "The relationship between physical stimuli and psychological experience.",
                "The classification of personality types.",
                "The historical development of philosophical arguments.",
                "The treatment of neurological disorders."
              ],
              answer: 0,
              explanation: "Psychophysics investigates how physical properties of stimuli relate to sensation and perception."
            }
          ),

          makeLesson(
            "scientific-method",
            "Psychology as a Scientific Discipline",
            "Examine hypotheses, variables, operational definitions, and falsifiability.",
            [
              "Distinguish a hypothesis from a theory.",
              "Identify independent and dependent variables.",
              "Explain operational definitions and falsifiability."
            ],
            ["Hypothesis", "Theory", "Operational definition", "Falsifiability"],
            "Psychology develops and evaluates explanations of behavior and mental processes. Scientific reasoning depends on testable questions, careful measurement, transparent procedures, and conclusions that remain open to revision when new evidence becomes available.",
            [
              {
                title: "Hypotheses and theories",
                paragraphs: [
                  "A hypothesis is a specific, testable prediction. A scientific theory is a broader explanatory framework supported by a body of evidence. Theories organize findings and generate new hypotheses."
                ]
              },
              {
                title: "Variables and measurement",
                paragraphs: [
                  "In an experiment, the independent variable is deliberately manipulated, while the dependent variable is the measured outcome. An operational definition specifies exactly how a variable is measured or manipulated."
                ]
              },
              {
                title: "Falsifiability",
                paragraphs: [
                  "A claim is falsifiable when it is possible to identify evidence that would count against it. Scientific explanations are evaluated through evidence, alternative explanations, measurement quality, and replication."
                ]
              }
            ],
            "A researcher investigates whether background noise affects memory-test scores. The sound condition is the independent variable, while the memory-test score is the dependent variable.",
            [
              "A hypothesis is a specific testable prediction.",
              "A theory is a broader evidence-supported explanation.",
              "Operational definitions clarify how variables are measured.",
              "Falsifiability means evidence could potentially challenge a claim."
            ],
            {
              prompt: "In an experiment testing whether background noise affects memory-test scores, what is the dependent variable?",
              options: [
                "The background-noise condition.",
                "The participant's memory-test score.",
                "The researcher's hypothesis.",
                "The name of the laboratory."
              ],
              answer: 1,
              explanation: "The dependent variable is the measured outcome. Here, it is the memory-test score."
            }
          )
        ]
      ),

      makeModule(
        "schools",
        "Module 2: Major Schools of Psychological Thought",
        "Compare historical frameworks that shaped contemporary psychology.",
        [
          "Compare structuralism and functionalism.",
          "Explain the central assumptions of behaviorism.",
          "Describe Gestalt, psychoanalytic, and humanistic approaches."
        ],
        [
          makeLesson(
            "structuralism-functionalism",
            "Structuralism and Functionalism",
            "Explore early attempts to understand the structure and function of conscious experience.",
            [
              "Define structuralism and functionalism.",
              "Compare their central research questions."
            ],
            ["Structuralism", "Functionalism", "Consciousness", "Adaptation"],
            "Structuralism and functionalism were influential early schools of psychology. Both attempted to understand conscious experience, but they approached it through different questions.",
            [
              {
                title: "Structuralism",
                paragraphs: [
                  "Structuralism attempted to identify the basic elements of conscious experience. Researchers were interested in how sensations and other elements could be described and organized."
                ]
              },
              {
                title: "Functionalism",
                paragraphs: [
                  "Functionalism focused on what mental processes and behavior do, especially how they help organisms adapt to their environments. It was influenced by evolutionary ideas."
                ]
              },
              {
                title: "Comparing the approaches",
                paragraphs: [
                  "Structuralism asked about the components of experience. Functionalism asked about the purposes and adaptive functions of psychological processes."
                ]
              }
            ],
            "A structuralist might investigate the components of a person's experience of fear. A functionalist might investigate how fear influences attention and responses to potential danger.",
            [
              "Structuralism focused on the components of conscious experience.",
              "Functionalism focused on the functions of mental processes.",
              "Both approaches influenced the development of psychology."
            ],
            {
              prompt: "Which question is most closely associated with functionalism?",
              options: [
                "What are the basic components of conscious experience?",
                "How do mental processes help an organism adapt?",
                "Can every experience be reduced to one sensation?",
                "Why should research avoid observation?"
              ],
              answer: 1,
              explanation: "Functionalism emphasized what psychological processes do and how they may contribute to adaptation."
            }
          ),

          makeLesson(
            "behaviorism",
            "Behaviorism and Learning",
            "Study observable behavior, conditioning, reinforcement, and environmental influence.",
            [
              "Explain classical conditioning.",
              "Explain operant conditioning.",
              "Distinguish reinforcement from punishment."
            ],
            ["Behaviorism", "Conditioning", "Reinforcement", "Stimulus"],
            "Behaviorism became an influential approach that emphasized observable behavior and the ways environmental conditions influence learning. It contributed important research traditions around conditioning and behavior change.",
            [
              {
                title: "The behaviorist perspective",
                paragraphs: [
                  "Behaviorism emphasized the scientific study of observable behavior. Early behaviorists argued that psychology should prioritize phenomena that could be publicly observed and measured."
                ]
              },
              {
                title: "Classical conditioning",
                paragraphs: [
                  "Classical conditioning involves learning an association between stimuli. A stimulus that initially does not produce a particular response may come to produce that response after being associated with another stimulus."
                ]
              },
              {
                title: "Operant conditioning",
                paragraphs: [
                  "Operant conditioning concerns how consequences influence future behavior. Reinforcement increases behavior, while punishment decreases behavior. Negative reinforcement increases behavior by removing or reducing an unpleasant condition."
                ]
              }
            ],
            "A student receives useful feedback after completing a practice exercise. If the feedback increases the likelihood of completing similar exercises, it may function as reinforcement.",
            [
              "Behaviorism emphasizes observable behavior and environmental influences.",
              "Classical conditioning involves learned associations between stimuli.",
              "Operant conditioning examines how consequences influence behavior.",
              "Negative reinforcement is not the same as punishment."
            ],
            {
              prompt: "Which statement correctly describes negative reinforcement?",
              options: [
                "A behavior decreases because an unpleasant consequence is added.",
                "A behavior increases because an unpleasant condition is removed.",
                "A behavior is ignored until it disappears.",
                "A behavior is always followed by a reward."
              ],
              answer: 1,
              explanation: "Negative reinforcement increases behavior by removing or reducing an unpleasant condition."
            }
          ),

          makeLesson(
            "gestalt-psychoanalytic-humanistic",
            "Gestalt, Psychoanalytic, and Humanistic Psychology",
            "Examine three influential perspectives and their different assumptions about human experience.",
            [
              "Describe Gestalt psychology.",
              "Summarize the historical influence of psychoanalytic theory.",
              "Identify central themes of humanistic psychology."
            ],
            ["Gestalt", "Unconscious", "Humanism", "Self-actualization"],
            "Gestalt, psychoanalytic, and humanistic psychology represent different historical approaches to understanding human experience. Their assumptions and research traditions differ considerably.",
            [
              {
                title: "Gestalt psychology",
                paragraphs: [
                  "Gestalt psychology emphasized that experience is organized. People tend to perceive patterns, relationships, and meaningful wholes rather than simply experiencing isolated sensory elements."
                ]
              },
              {
                title: "Psychoanalytic theory",
                paragraphs: [
                  "Psychoanalytic theory, historically associated with Sigmund Freud, emphasized unconscious processes, internal conflict, and the influence of early experiences. Specific classical claims vary in their empirical support."
                ]
              },
              {
                title: "Humanistic psychology",
                paragraphs: [
                  "Humanistic psychology emphasized subjective experience, personal meaning, agency, and growth. Self-actualization is associated with the development or realization of a person's capacities."
                ]
              }
            ],
            "A person interpreting a complex image may perceive a meaningful pattern. A Gestalt explanation would emphasize perceptual organization, while other perspectives might explore personal meaning or unconscious influences.",
            [
              "Gestalt psychology emphasizes organized patterns and wholes.",
              "Psychoanalytic theory historically emphasized unconscious processes.",
              "Humanistic psychology emphasizes meaning, agency, and growth.",
              "Historical influence and empirical support are separate questions."
            ],
            {
              prompt: "Which perspective is most directly associated with organized wholes shaping perception?",
              options: [
                "Behaviorism",
                "Gestalt psychology",
                "Structuralism",
                "Psychoanalytic theory"
              ],
              answer: 1,
              explanation: "Gestalt psychology emphasizes how elements are organized into meaningful patterns and wholes."
            }
          ),

          makeLesson(
            "cognitive-revolution",
            "The Cognitive Revolution",
            "Understand the shift toward studying internal mental processes using scientific methods.",
            [
              "Explain why cognitive psychology emerged.",
              "Describe information-processing models.",
              "Explain how mental processes can be investigated indirectly."
            ],
            ["Cognitive revolution", "Information processing", "Mental representation"],
            "The cognitive revolution involved renewed scientific attention to internal mental processes, including memory, attention, language, reasoning, and problem-solving.",
            [
              {
                title: "Renewed interest in mental processes",
                paragraphs: [
                  "Researchers increasingly sought explanations for complex activities such as language, planning, memory, and reasoning. Observable behavior alone did not answer every question about how these processes work."
                ]
              },
              {
                title: "Information-processing models",
                paragraphs: [
                  "Information-processing approaches describe how information may be received, transformed, stored, retrieved, and used. Models simplify complex processes so that researchers can develop and evaluate predictions."
                ]
              },
              {
                title: "Studying processes indirectly",
                paragraphs: [
                  "Researchers infer mental processes from measurable patterns such as performance, response times, errors, and self-reports. Cognitive neuroscience also investigates relationships between cognition and brain function."
                ]
              }
            ],
            "A researcher compares how well people remember words when they organize them into categories. Differences in recall can help evaluate explanations of memory encoding and retrieval.",
            [
              "The cognitive revolution renewed scientific investigation of mental processes.",
              "Information-processing models represent components of cognition.",
              "Researchers infer mental processes from measurable patterns.",
              "Cognitive psychology and cognitive neuroscience use related but distinct methods."
            ],
            {
              prompt: "What is a central feature of information-processing models?",
              options: [
                "They describe how information may be received, transformed, stored, and retrieved.",
                "They claim mental processes cannot be investigated.",
                "They explain all behavior through reinforcement alone.",
                "They replace experiments with personal opinion."
              ],
              answer: 0,
              explanation: "Information-processing models represent how information moves through and is transformed by cognitive systems."
            }
          )
        ]
      ),

      makeModule(
        "modern-psychology",
        "Module 3: Modern Scientific Psychology",
        "Connect historical perspectives to contemporary psychological research.",
        [
          "Identify major contemporary perspectives.",
          "Explain multiple levels of analysis.",
          "Evaluate research ethics and replication."
        ],
        [
          makeLesson(
            "modern-perspectives",
            "Contemporary Perspectives",
            "Explore biological, cognitive, behavioral, developmental, social, and cultural perspectives.",
            [
              "Distinguish major contemporary perspectives.",
              "Apply multiple perspectives to one psychological question."
            ],
            ["Biopsychosocial", "Cognitive", "Developmental", "Sociocultural"],
            "Contemporary psychology includes multiple perspectives that investigate behavior and mental processes at different levels. These perspectives can provide complementary information about the same research question.",
            [
              {
                title: "Biological and cognitive perspectives",
                paragraphs: [
                  "Biological psychology investigates nervous-system activity, genetics, hormones, and physiological processes. Cognitive psychology investigates attention, memory, language, reasoning, and decision-making."
                ]
              },
              {
                title: "Behavioral and developmental perspectives",
                paragraphs: [
                  "Behavioral approaches examine observable actions and learning histories. Developmental psychology investigates change and continuity across the lifespan."
                ]
              },
              {
                title: "Social and cultural perspectives",
                paragraphs: [
                  "Social psychology examines how people think, feel, and behave in social contexts. Cultural approaches investigate how shared practices, meanings, institutions, and environments relate to psychological processes."
                ]
              }
            ],
            "A study of sleep and academic performance could examine sleep physiology, attention and memory, study routines, and the social conditions that shape schedules.",
            [
              "Contemporary psychology contains multiple research perspectives.",
              "Different perspectives ask different but potentially complementary questions.",
              "A biopsychosocial approach considers interacting levels of influence."
            ],
            {
              prompt: "What is the main purpose of a biopsychosocial approach?",
              options: [
                "To explain behavior through biology alone.",
                "To consider biological, psychological, and social influences together.",
                "To avoid measuring environmental influences.",
                "To replace research methods with opinion."
              ],
              answer: 1,
              explanation: "The biopsychosocial approach considers biological, psychological, and social influences together."
            }
          ),

          makeLesson(
            "levels-analysis",
            "Levels of Analysis",
            "Investigate how biological, psychological, and social explanations can complement one another.",
            [
              "Differentiate biological, psychological, and social levels.",
              "Explain reductionism.",
              "Describe multilevel analysis."
            ],
            ["Reductionism", "Emergence", "Multilevel analysis"],
            "Levels of analysis describe different ways of investigating a phenomenon. Researchers may examine biological mechanisms, individual psychological processes, interpersonal relationships, or broader social and cultural conditions.",
            [
              {
                title: "Biological and psychological levels",
                paragraphs: [
                  "Biological explanations may investigate genes, cells, neural circuits, hormones, or physiological processes. Psychological explanations investigate processes such as memory, attention, emotion, motivation, and decision-making."
                ]
              },
              {
                title: "Social and cultural levels",
                paragraphs: [
                  "Social explanations may examine relationships, institutions, communities, and interactions. Cultural explanations may investigate shared practices, values, norms, and meanings."
                ]
              },
              {
                title: "Reductionism and integration",
                paragraphs: [
                  "Reductionism focuses on a smaller or more basic level of explanation. This can clarify mechanisms but may overlook interactions between levels. Multilevel analysis examines how processes at different levels relate."
                ]
              }
            ],
            "A study of learning could examine neural changes, cognitive strategies, teacher feedback, and the broader learning environment. Each level contributes a different kind of information.",
            [
              "Biological, psychological, and social levels describe different explanations.",
              "Reductionism can clarify mechanisms but may omit context.",
              "Multilevel analysis examines relationships across levels."
            ],
            {
              prompt: "What is a potential limitation of an exclusively reductionist explanation?",
              options: [
                "It may overlook interactions between different levels of influence.",
                "It always includes too many variables.",
                "It prevents researchers from measuring biology.",
                "It makes every research question impossible to test."
              ],
              answer: 0,
              explanation: "A narrow explanation may identify one mechanism while overlooking psychological, social, or environmental influences."
            }
          ),

          makeLesson(
            "ethics-replication",
            "Research Ethics and Replication",
            "Learn why ethical oversight, transparent methods, and reproducible findings matter.",
            [
              "Explain informed consent and confidentiality.",
              "Describe replication and reproducibility.",
              "Identify why findings require critical evaluation."
            ],
            ["Informed consent", "Confidentiality", "Replication", "Reproducibility"],
            "Psychological research must meet ethical standards and use methods that allow findings to be critically evaluated. Ethical oversight protects participants, while transparent methods and replication help researchers assess reliability.",
            [
              {
                title: "Informed consent and privacy",
                paragraphs: [
                  "Informed consent is a process through which participants receive relevant information and voluntarily agree to participate. Researchers should explain procedures, foreseeable risks, confidentiality practices, and the right to withdraw."
                ]
              },
              {
                title: "Ethical review",
                paragraphs: [
                  "Research involving human participants may require review by an institutional ethics committee or review board. Review considers risks, benefits, consent, participant selection, and privacy protections."
                ]
              },
              {
                title: "Replication and reproducibility",
                paragraphs: [
                  "Replication involves conducting a study again to evaluate whether a finding can be observed through repeated investigation. Reproducibility often concerns whether the same data and analytical procedures produce the same results."
                ]
              }
            ],
            "A research team publishes its methods and analysis procedures. Another team evaluates whether those procedures can be followed and whether the findings can be observed again.",
            [
              "Informed consent supports voluntary participation.",
              "Confidentiality and privacy are essential research protections.",
              "Ethical review evaluates participant protections.",
              "Replication helps researchers evaluate scientific findings."
            ],
            {
              prompt: "What is the primary purpose of replication?",
              options: [
                "To guarantee that the original study was correct.",
                "To evaluate whether a finding can be observed through repeated investigation.",
                "To prevent other researchers from examining the methods.",
                "To replace ethical review."
              ],
              answer: 1,
              explanation: "Replication allows researchers to evaluate whether a finding can be observed again."
            }
          )
        ]
      )
    ]
  );

  /*
   * COGNITIVE PSYCHOLOGY
   * 6 lessons across 3 modules.
   */

  const cognitivePsychology = makeCourse(
    "cognitive-psychology",
    "Cognitive Psychology",
    "Psychology",
    "Intermediate",
    "Explore attention, perception, memory, learning, language, reasoning, decision-making, and consciousness.",
    [
      makeModule(
        "perception-attention",
        "Module 1: Perception and Attention",
        "Investigate how people select, organize, and interpret information.",
        [
          "Distinguish sensation from perception.",
          "Explain selective attention.",
          "Evaluate how expectations influence interpretation."
        ],
        [
          makeLesson(
            "cog-sensation-perception",
            "Sensation and Perception",
            "Examine how sensory systems detect information and how the mind organizes experience.",
            [
              "Distinguish sensation from perception.",
              "Explain bottom-up and top-down processing.",
              "Identify factors that influence perceptual interpretation."
            ],
            ["Sensation", "Perception", "Bottom-up processing", "Top-down processing"],
            "Sensation and perception are related but distinct processes. Sensation concerns the detection of physical information by sensory systems. Perception concerns how the nervous system organizes and interprets that information.",
            [
              {
                title: "Sensation",
                paragraphs: [
                  "Sensory receptors respond to forms of physical energy, such as light, sound, pressure, and chemical signals. Sensory systems convert this information into neural signals that can be processed by the nervous system."
                ]
              },
              {
                title: "Perceptual organization",
                paragraphs: [
                  "Perception involves organizing sensory information into meaningful experiences. The brain integrates information across features and context rather than simply recording the world as a camera would."
                ]
              },
              {
                title: "Bottom-up and top-down processing",
                paragraphs: [
                  "Bottom-up processing begins with sensory information. Top-down processing uses expectations, knowledge, goals, and context to influence interpretation. Both can contribute to everyday perception."
                ]
              }
            ],
            "An ambiguous image may be interpreted differently depending on what a viewer expects to see. The sensory information is similar, but prior knowledge influences perceptual interpretation.",
            [
              "Sensation involves detecting physical information.",
              "Perception involves organizing and interpreting sensory information.",
              "Bottom-up and top-down processing can operate together."
            ],
            {
              prompt: "Which statement best distinguishes sensation from perception?",
              options: [
                "Sensation detects physical information; perception organizes and interprets it.",
                "Sensation involves memory; perception involves only reflexes.",
                "They are identical processes.",
                "Perception occurs without sensory information."
              ],
              answer: 0,
              explanation: "Sensation concerns detection, while perception concerns the organization and interpretation of sensory information."
            }
          ),

          makeLesson(
            "cog-attention",
            "Attention and Selective Processing",
            "Study how cognitive systems prioritize some information while filtering other information.",
            [
              "Define selective attention.",
              "Compare focused and divided attention.",
              "Explain limits on attentional capacity."
            ],
            ["Selective attention", "Divided attention", "Attentional capacity", "Inattentional blindness"],
            "People encounter more information than they can fully process at one time. Attention helps prioritize information that is relevant to current goals, tasks, and environmental demands.",
            [
              {
                title: "Selective attention",
                paragraphs: [
                  "Selective attention involves prioritizing some information while reducing processing of other information. Selection can be influenced by goals, expectations, novelty, and the properties of a stimulus."
                ]
              },
              {
                title: "Divided attention",
                paragraphs: [
                  "Divided attention refers to attempting to manage multiple tasks or information streams. Performance often declines when tasks require overlapping cognitive resources or frequent switching."
                ]
              },
              {
                title: "Limits and attentional errors",
                paragraphs: [
                  "Attentional capacity is limited. Inattentional blindness describes failing to notice an unexpected event when attention is focused elsewhere. It demonstrates that seeing depends partly on attention."
                ]
              }
            ],
            "A person reading a difficult passage in a noisy room may focus on the text while missing parts of nearby conversations. Their attention prioritizes the reading task.",
            [
              "Attention prioritizes information relevant to current goals.",
              "Dividing attention can reduce performance.",
              "Attentional capacity is limited.",
              "Inattentional blindness illustrates that attention shapes awareness."
            ],
            {
              prompt: "What does inattentional blindness demonstrate?",
              options: [
                "People can fail to notice an unexpected event when attention is focused elsewhere.",
                "The visual system stops functioning during concentration.",
                "People process every stimulus equally.",
                "Attention has unlimited capacity."
              ],
              answer: 0,
              explanation: "Inattentional blindness occurs when an unexpected event is not noticed because attention is directed elsewhere."
            }
          )
        ]
      ),

      makeModule(
        "memory-learning",
        "Module 2: Memory and Learning",
        "Explore how information is encoded, stored, retrieved, and modified through experience.",
        [
          "Describe major memory processes.",
          "Compare working memory and long-term memory.",
          "Explain retrieval and forgetting."
        ],
        [
          makeLesson(
            "cog-memory-systems",
            "Memory Systems and Processes",
            "Examine encoding, storage, retrieval, working memory, and long-term memory.",
            [
              "Define encoding, storage, and retrieval.",
              "Describe working memory.",
              "Distinguish major forms of long-term memory."
            ],
            ["Encoding", "Storage", "Retrieval", "Working memory", "Episodic memory"],
            "Memory allows information to influence behavior beyond the moment in which it was first experienced. Cognitive psychologists investigate how information is encoded, maintained, stored, and retrieved.",
            [
              {
                title: "Core memory processes",
                paragraphs: [
                  "Encoding transforms information into a form that can be retained. Storage refers to maintaining information over time. Retrieval involves accessing information when it is needed."
                ]
              },
              {
                title: "Working memory",
                paragraphs: [
                  "Working memory supports the temporary maintenance and manipulation of information. It is important for reasoning, following instructions, mental calculation, and language comprehension."
                ]
              },
              {
                title: "Long-term memory",
                paragraphs: [
                  "Long-term memory includes different forms of knowledge. Episodic memory concerns personally experienced events, while semantic memory concerns facts and general knowledge. Procedural memory concerns learned skills and procedures."
                ]
              }
            ],
            "Remembering the steps of a familiar routine involves procedural knowledge, while recalling a particular birthday involves episodic memory.",
            [
              "Encoding, storage, and retrieval are core memory processes.",
              "Working memory temporarily maintains and manipulates information.",
              "Long-term memory includes episodic, semantic, and procedural forms."
            ],
            {
              prompt: "Which form of memory is most closely associated with personally experienced events?",
              options: [
                "Procedural memory",
                "Episodic memory",
                "Semantic memory",
                "Sensory adaptation"
              ],
              answer: 1,
              explanation: "Episodic memory concerns personally experienced events situated in a particular context."
            }
          ),

          makeLesson(
            "cog-memory-forgetting",
            "Forgetting, Retrieval, and Memory Errors",
            "Investigate why information becomes difficult to retrieve and how memory can be reconstructed.",
            [
              "Describe retrieval cues.",
              "Compare interference and retrieval failure.",
              "Explain reconstructive memory."
            ],
            ["Retrieval cue", "Interference", "Proactive interference", "Retroactive interference"],
            "Remembering is not always a perfect replay of an earlier experience. Retrieval depends on cues, context, attention, and the way information was originally encoded. Memory can also be influenced by later information.",
            [
              {
                title: "Retrieval cues",
                paragraphs: [
                  "A retrieval cue is information that helps access stored knowledge. Context, related concepts, and distinctive details can make retrieval more likely."
                ]
              },
              {
                title: "Interference",
                paragraphs: [
                  "Proactive interference occurs when older information makes it harder to learn or retrieve newer information. Retroactive interference occurs when newer information makes older information harder to retrieve."
                ]
              },
              {
                title: "Reconstructive memory",
                paragraphs: [
                  "Memory is reconstructive. People use stored information, expectations, and later knowledge when remembering. This can produce errors, especially when details are incomplete or information has changed."
                ]
              }
            ],
            "A person who learns a new password may find an older password harder to recall. The newer information can interfere with access to the earlier information.",
            [
              "Retrieval cues can support access to stored information.",
              "Proactive interference involves older information affecting newer learning.",
              "Retroactive interference involves newer information affecting older learning.",
              "Memory can be reconstructed and is not a perfect recording."
            ],
            {
              prompt: "What is retroactive interference?",
              options: [
                "Older learning interferes with newer learning.",
                "Newer learning interferes with retrieval of older information.",
                "A memory becomes permanently inaccessible.",
                "A retrieval cue improves recall."
              ],
              answer: 1,
              explanation: "Retroactive interference occurs when newer information makes older information harder to retrieve."
            }
          )
        ]
      ),

      makeModule(
        "language-reasoning",
        "Module 3: Language, Reasoning, and Decision-Making",
        "Investigate language, problem-solving, judgment, and cognitive biases.",
        [
          "Describe major components of language.",
          "Explain reasoning and problem-solving.",
          "Identify cognitive biases in judgment."
        ],
        [
          makeLesson(
            "cog-language",
            "Language and Thought",
            "Examine how language is structured, learned, understood, and related to cognition.",
            [
              "Identify major components of language.",
              "Explain language comprehension and production.",
              "Discuss relationships between language and thought."
            ],
            ["Phoneme", "Morpheme", "Syntax", "Semantics", "Pragmatics"],
            "Language is a structured system used to communicate meaning. Cognitive psychology investigates how people understand words, produce sentences, learn linguistic patterns, and use language to organize information.",
            [
              {
                title: "Components of language",
                paragraphs: [
                  "Phonemes are sound units that distinguish meaning. Morphemes are the smallest meaningful units. Syntax concerns rules for arranging words, while semantics concerns meaning."
                ]
              },
              {
                title: "Comprehension and production",
                paragraphs: [
                  "Language comprehension involves interpreting spoken or written messages. Language production involves selecting words and organizing them into meaningful expressions. Both processes draw on memory and attention."
                ]
              },
              {
                title: "Language and cognition",
                paragraphs: [
                  "Language can influence how people categorize, communicate, and remember information. Researchers investigate how linguistic experience interacts with other cognitive processes without assuming that language determines every aspect of thought."
                ]
              }
            ],
            "Understanding a sentence requires recognizing words, interpreting their grammatical relationships, and using context to infer the speaker's intended meaning.",
            [
              "Language has phonological, morphological, syntactic, semantic, and pragmatic dimensions.",
              "Comprehension and production involve multiple cognitive processes.",
              "Language interacts with memory, attention, and thought."
            ],
            {
              prompt: "Which component of language concerns rules for arranging words into sentences?",
              options: ["Semantics", "Syntax", "Phonetics", "Pragmatics"],
              answer: 1,
              explanation: "Syntax concerns the rules and structures used to arrange words into sentences."
            }
          ),

          makeLesson(
            "cog-reasoning",
            "Reasoning and Problem-Solving",
            "Study how people draw conclusions, solve problems, and evaluate possible explanations.",
            [
              "Distinguish deductive and inductive reasoning.",
              "Describe problem-solving strategies.",
              "Explain how prior knowledge influences reasoning."
            ],
            ["Deductive reasoning", "Inductive reasoning", "Heuristic", "Insight"],
            "Reasoning allows people to evaluate information, draw conclusions, and make decisions. Problem-solving involves identifying a goal, considering possible approaches, and evaluating whether a solution works.",
            [
              {
                title: "Deductive and inductive reasoning",
                paragraphs: [
                  "Deductive reasoning moves from general premises toward a conclusion that follows if those premises are true and the reasoning is valid. Inductive reasoning uses observations to develop broader conclusions that remain open to revision."
                ]
              },
              {
                title: "Problem-solving strategies",
                paragraphs: [
                  "People use strategies such as breaking a problem into smaller steps, working backward, comparing alternatives, and testing possible solutions. The usefulness of a strategy depends on the problem."
                ]
              },
              {
                title: "Heuristics and insight",
                paragraphs: [
                  "A heuristic is a mental shortcut that can make judgment more efficient. Heuristics can be useful, but they may also produce systematic errors. Insight refers to a sudden change in how a problem is understood."
                ]
              }
            ],
            "A student solving a complex research question may divide it into smaller questions, evaluate each one, and combine the results into a broader conclusion.",
            [
              "Deductive reasoning applies general premises to specific conclusions.",
              "Inductive reasoning develops broader conclusions from observations.",
              "Heuristics simplify judgment but can sometimes produce errors.",
              "Problem-solving strategies depend on the structure of the task."
            ],
            {
              prompt: "Which statement best describes inductive reasoning?",
              options: [
                "Applying a rule to reach a logically necessary conclusion.",
                "Using observations to develop a broader conclusion.",
                "Ignoring evidence that conflicts with expectations.",
                "Repeating a solution without evaluating it."
              ],
              answer: 1,
              explanation: "Inductive reasoning uses observations or specific cases to develop broader conclusions."
            }
          )
        ]
      )
    ]
  );

  /*
   * DEVELOPMENTAL PSYCHOLOGY
   * 6 lessons across 3 modules.
   */

  const developmentalPsychology = makeCourse(
    "developmental-psychology",
    "Developmental Psychology",
    "Psychology",
    "Intermediate",
    "Examine psychological development across the lifespan, including cognitive, emotional, social, and biological change.",
    [
      makeModule(
        "developmental-theories",
        "Module 1: Foundations and Theories of Development",
        "Understand how developmental psychologists explain change and continuity.",
        [
          "Define major developmental questions.",
          "Compare influential developmental theories.",
          "Explain the role of context and individual differences."
        ],
        [
          makeLesson(
            "dev-foundations",
            "Introduction to Lifespan Development",
            "Explore the major questions, methods, and principles of developmental psychology.",
            [
              "Define lifespan development.",
              "Distinguish continuity and change.",
              "Explain the importance of developmental context."
            ],
            ["Lifespan development", "Continuity", "Discontinuity", "Individual differences"],
            "Developmental psychology investigates change and continuity across the lifespan. Researchers examine physical, cognitive, emotional, and social development while considering how biological processes and environments interact.",
            [
              {
                title: "Domains of development",
                paragraphs: [
                  "Physical development concerns changes in the body and nervous system. Cognitive development concerns thinking, memory, language, and problem-solving. Social and emotional development concerns relationships, emotion, identity, and interaction."
                ]
              },
              {
                title: "Continuity and change",
                paragraphs: [
                  "Some developmental patterns are gradual and continuous, while others involve more noticeable transitions. Researchers examine both stability and change rather than assuming development follows one identical path for everyone."
                ]
              },
              {
                title: "Context and individual differences",
                paragraphs: [
                  "Development occurs within families, communities, cultures, institutions, and historical circumstances. Individual trajectories vary, and findings from one population should not automatically be generalized to everyone."
                ]
              }
            ],
            "A study of language development may examine changes in vocabulary over time while also considering family interaction, educational experiences, and linguistic environment.",
            [
              "Development includes physical, cognitive, social, and emotional domains.",
              "Development involves both continuity and change.",
              "Context and individual differences matter when interpreting findings."
            ],
            {
              prompt: "What does lifespan development investigate?",
              options: [
                "Only physical changes during childhood.",
                "Change and continuity across the lifespan.",
                "Only inherited characteristics.",
                "Only social relationships in adulthood."
              ],
              answer: 1,
              explanation: "Lifespan development examines change and continuity across the entire lifespan."
            }
          ),

          makeLesson(
            "dev-theories",
            "Major Theories of Development",
            "Compare influential approaches to cognitive, social, and emotional development.",
            [
              "Describe major developmental theories.",
              "Compare stage-based and continuous approaches.",
              "Evaluate the importance of context in development."
            ],
            ["Developmental theory", "Schema", "Scaffolding", "Psychosocial development"],
            "Developmental theories provide frameworks for explaining how people change over time. Different theories emphasize cognition, social interaction, learning, biology, or relationships.",
            [
              {
                title: "Cognitive-developmental approaches",
                paragraphs: [
                  "Cognitive-developmental theories examine changes in thinking and knowledge. Jean Piaget proposed that children actively construct understanding and described broad stages of cognitive development."
                ]
              },
              {
                title: "Sociocultural approaches",
                paragraphs: [
                  "Lev Vygotsky emphasized social interaction, cultural tools, and guided learning. Scaffolding describes support that helps a learner perform a task that would otherwise be difficult to complete independently."
                ]
              },
              {
                title: "Psychosocial approaches",
                paragraphs: [
                  "Psychosocial theories examine how social relationships and personal challenges relate to development. These frameworks are useful for organizing questions, but individual development is more varied than any single stage model can capture."
                ]
              }
            ],
            "A teacher may provide temporary guidance while a student learns a difficult task, then gradually reduce support as the student becomes more independent.",
            [
              "Developmental theories emphasize different processes and influences.",
              "Piaget focused on cognitive development and knowledge construction.",
              "Vygotsky emphasized social interaction and cultural context.",
              "Theories are frameworks, not complete descriptions of every individual."
            ],
            {
              prompt: "Which theorist is especially associated with sociocultural approaches to development?",
              options: ["B. F. Skinner", "Lev Vygotsky", "Ivan Pavlov", "William James"],
              answer: 1,
              explanation: "Vygotsky emphasized social interaction, cultural tools, and guided learning."
            }
          )
        ]
      ),

      makeModule(
        "child-development",
        "Module 2: Prenatal Development, Infancy, and Childhood",
        "Investigate early physical, cognitive, and social development.",
        [
          "Describe major domains of early development.",
          "Explain early learning and attachment research.",
          "Understand developmental variation."
        ],
        [
          makeLesson(
            "dev-infancy",
            "Infancy and Early Cognitive Development",
            "Examine early perception, learning, memory, and cognitive development.",
            [
              "Describe early sensory and perceptual development.",
              "Explain early learning and memory.",
              "Identify factors that influence infant development."
            ],
            ["Infancy", "Habituation", "Object permanence", "Joint attention"],
            "Infancy is a period of substantial change in sensory, motor, cognitive, and social abilities. Developmental researchers use age-appropriate methods to investigate how infants perceive information and learn about their environments.",
            [
              {
                title: "Early perception and learning",
                paragraphs: [
                  "Infants are capable of learning from patterns in their environments. Researchers may use looking-time procedures, habituation, and other behavioral measures to investigate what infants notice and remember."
                ]
              },
              {
                title: "Object knowledge",
                paragraphs: [
                  "Object permanence refers to understanding that objects continue to exist when they are not currently visible. Researchers study how this understanding develops and how task demands influence observed performance."
                ]
              },
              {
                title: "Social attention",
                paragraphs: [
                  "Joint attention occurs when two people coordinate attention toward the same object or event. It can support communication, social learning, and language development."
                ]
              }
            ],
            "A researcher presents an infant with repeated images and measures changes in looking time. A change in looking behavior may provide evidence about attention or recognition, although interpretation requires careful design.",
            [
              "Infancy involves rapid changes across multiple developmental domains.",
              "Habituation can help researchers study infant attention and learning.",
              "Object knowledge and joint attention are important research topics.",
              "Infant research requires methods appropriate to developmental abilities."
            ],
            {
              prompt: "What is habituation commonly used to investigate in infant research?",
              options: [
                "Changes in responding after repeated exposure to a stimulus.",
                "Adult personality traits.",
                "Long-term career preferences.",
                "The structure of written language."
              ],
              answer: 0,
              explanation: "Habituation involves reduced responding after repeated exposure and can help researchers investigate infant attention and recognition."
            }
          ),

          makeLesson(
            "dev-childhood",
            "Childhood: Learning, Language, and Social Development",
            "Explore cognitive, linguistic, emotional, and social changes during childhood.",
            [
              "Describe language and cognitive development.",
              "Explain the role of play and social interaction.",
              "Identify environmental influences on development."
            ],
            ["Language acquisition", "Theory of mind", "Executive function", "Socialization"],
            "Childhood includes major developments in language, memory, reasoning, self-regulation, and social understanding. These changes emerge through interactions among biological development, learning experiences, relationships, and cultural context.",
            [
              {
                title: "Language and cognition",
                paragraphs: [
                  "Children develop increasingly complex language abilities and become more capable of using symbols, rules, and abstract representations. Cognitive development is influenced by both maturation and experience."
                ]
              },
              {
                title: "Theory of mind",
                paragraphs: [
                  "Theory of mind refers to understanding that other people have thoughts, beliefs, desires, and knowledge that may differ from one's own. Researchers study how this understanding develops through carefully designed tasks."
                ]
              },
              {
                title: "Executive function and social learning",
                paragraphs: [
                  "Executive functions support planning, working memory, attention control, and flexible thinking. Social interaction and play provide opportunities to practice communication, cooperation, and self-regulation."
                ]
              }
            ],
            "A cooperative game may require children to remember rules, wait for turns, adjust strategies, and consider what another player knows.",
            [
              "Childhood involves growth in language, reasoning, and self-regulation.",
              "Theory of mind concerns understanding other people's mental states.",
              "Executive functions support goal-directed behavior.",
              "Social experiences contribute to learning and development."
            ],
            {
              prompt: "What does theory of mind refer to?",
              options: [
                "Understanding that other people have mental states that may differ from one's own.",
                "Memorizing every event in childhood.",
                "The ability to control every emotion.",
                "A measure of physical growth."
              ],
              answer: 0,
              explanation: "Theory of mind involves understanding that other people have beliefs, desires, knowledge, and perspectives."
            }
          )
        ]
      ),

      makeModule(
        "lifespan-development",
        "Module 3: Adolescence, Adulthood, and Aging",
        "Study identity, relationships, adult development, and cognitive change across later life.",
        [
          "Explain developmental questions in adolescence.",
          "Describe adult development and social relationships.",
          "Distinguish typical aging from individual variation."
        ],
        [
          makeLesson(
            "dev-adolescence",
            "Adolescence and Identity Development",
            "Examine cognitive, social, emotional, and identity-related development during adolescence.",
            [
              "Describe major developmental changes during adolescence.",
              "Explain identity development.",
              "Discuss social context and peer relationships."
            ],
            ["Adolescence", "Identity", "Autonomy", "Peer influence"],
            "Adolescence involves changes in biological development, cognitive abilities, social relationships, and identity. Developmental psychologists investigate how these processes interact with family, peers, school, culture, and broader social conditions.",
            [
              {
                title: "Cognitive development",
                paragraphs: [
                  "Reasoning, planning, and abstract thinking continue to develop during adolescence. Development is influenced by experience, context, opportunities, and individual variation."
                ]
              },
              {
                title: "Identity and autonomy",
                paragraphs: [
                  "Identity development involves exploring values, interests, roles, and personal commitments. Autonomy concerns increasing capacity for independent decision-making while relationships and support systems remain important."
                ]
              },
              {
                title: "Peers and social context",
                paragraphs: [
                  "Peer relationships can influence social learning, belonging, norms, and decision-making. Their effects depend on the individual, the relationship, and the surrounding context."
                ]
              }
            ],
            "A student considering future academic paths may explore different interests, seek feedback from trusted people, and gradually develop clearer educational goals.",
            [
              "Adolescence involves interacting biological, cognitive, and social changes.",
              "Identity development involves exploration and personal commitments.",
              "Autonomy develops within social and cultural contexts.",
              "Peer influence varies across situations and individuals."
            ],
            {
              prompt: "Which concept concerns developing a clearer sense of personal values, roles, and commitments?",
              options: ["Habituation", "Identity development", "Sensory adaptation", "Classical conditioning"],
              answer: 1,
              explanation: "Identity development concerns exploration and the formation of values, roles, and commitments."
            }
          ),

          makeLesson(
            "dev-adulthood-aging",
            "Adulthood, Aging, and Lifespan Change",
            "Explore adult development, relationships, cognitive aging, and individual differences.",
            [
              "Describe developmental change during adulthood.",
              "Distinguish different cognitive abilities in aging.",
              "Explain individual variation in later life."
            ],
            ["Cognitive aging", "Crystallized intelligence", "Fluid intelligence", "Socioemotional selectivity"],
            "Development continues throughout adulthood. Researchers examine changes in relationships, work, identity, cognition, health, and social roles while recognizing that later-life experiences vary substantially.",
            [
              {
                title: "Adult development",
                paragraphs: [
                  "Adulthood includes changing roles and responsibilities. Work, relationships, family structures, education, and community participation can shape developmental experiences."
                ]
              },
              {
                title: "Cognitive aging",
                paragraphs: [
                  "Different cognitive abilities may change in different ways. Fluid intelligence concerns reasoning in novel situations, while crystallized intelligence concerns accumulated knowledge and experience. These abilities do not follow identical patterns."
                ]
              },
              {
                title: "Individual differences",
                paragraphs: [
                  "Aging is influenced by biological, psychological, social, and environmental factors. Researchers distinguish population-level patterns from predictions about any individual person."
                ]
              }
            ],
            "A person may draw on extensive vocabulary and professional knowledge while finding a new unfamiliar task more demanding than earlier in life. Different abilities can show different patterns of change.",
            [
              "Development continues throughout adulthood.",
              "Cognitive abilities can change in different ways.",
              "Fluid and crystallized intelligence are distinct concepts.",
              "Aging involves substantial individual variation."
            ],
            {
              prompt: "What does crystallized intelligence primarily involve?",
              options: [
                "Accumulated knowledge and experience.",
                "Only rapid responses to unfamiliar problems.",
                "A person's sensory threshold.",
                "The ability to divide attention without limits."
              ],
              answer: 0,
              explanation: "Crystallized intelligence concerns accumulated knowledge and skills developed through experience."
            }
          )
        ]
      )
    ]
  );

  /*
   * FOUNDATIONS OF NEUROSCIENCE
   * 6 lessons across 3 modules.
   */

  const neuroscienceFoundations = makeCourse(
    "neuroscience-foundations",
    "Foundations of Neuroscience",
    "Neuroscience",
    "Foundational",
    "Study neurons, glial cells, neural signaling, nervous-system organization, and foundational neurobiology.",
    [
      makeModule(
        "neural-cells",
        "Module 1: Neural Cells and Communication",
        "Understand the cellular structures and electrical and chemical processes underlying neural communication.",
        [
          "Identify major parts of a neuron.",
          "Describe the roles of glial cells.",
          "Explain basic neural signaling."
        ],
        [
          makeLesson(
            "neuro-neuron-structure",
            "Neuron Structure and Function",
            "Examine the structure of neurons and how their parts contribute to communication.",
            [
              "Identify dendrites, soma, axon, and terminals.",
              "Explain the role of myelin.",
              "Describe how neurons receive and transmit information."
            ],
            ["Neuron", "Dendrite", "Soma", "Axon", "Myelin"],
            "Neurons are specialized cells that receive, process, and transmit information. Their structure supports communication within the nervous system and helps coordinate sensory, cognitive, emotional, and motor functions.",
            [
              {
                title: "Major neuron structures",
                paragraphs: [
                  "Dendrites receive many incoming signals. The cell body, or soma, contains the nucleus and supports cellular functions. The axon carries electrical signals toward other cells."
                ]
              },
              {
                title: "Axons and myelin",
                paragraphs: [
                  "Some axons are surrounded by myelin, a fatty insulating material produced by specialized glial cells. Myelin supports efficient signal conduction along many axons."
                ]
              },
              {
                title: "Neural communication",
                paragraphs: [
                  "Neurons communicate with other neurons, muscles, and glands. Communication depends on electrical changes within cells and chemical signaling between cells."
                ]
              }
            ],
            "A sensory neuron may receive information from a receptor and transmit signals toward the central nervous system, where additional neural circuits process the information.",
            [
              "Neurons are specialized cells for information processing and communication.",
              "Dendrites receive signals and axons carry signals away from the cell body.",
              "Myelin supports efficient neural conduction.",
              "Neural communication involves electrical and chemical processes."
            ],
            {
              prompt: "Which neuron structure generally carries signals away from the cell body?",
              options: ["Dendrite", "Axon", "Nucleus", "Synaptic cleft"],
              answer: 1,
              explanation: "The axon carries electrical signals away from the cell body toward other cells."
            }
          ),

          makeLesson(
            "neuro-glia",
            "Glial Cells and Neural Support",
            "Study the functions of glial cells in maintaining and supporting nervous-system activity.",
            [
              "Define glial cells.",
              "Describe major glial cell functions.",
              "Explain why neural support systems are essential."
            ],
            ["Glia", "Astrocyte", "Oligodendrocyte", "Microglia", "Schwann cell"],
            "The nervous system contains more than neurons. Glial cells provide structural, metabolic, immune, and regulatory support that helps neural systems function.",
            [
              {
                title: "Astrocytes",
                paragraphs: [
                  "Astrocytes help regulate the chemical environment around neurons, support metabolic needs, and contribute to communication between neural and vascular systems."
                ]
              },
              {
                title: "Myelinating glia",
                paragraphs: [
                  "Oligodendrocytes produce myelin in the central nervous system. Schwann cells produce myelin around many axons in the peripheral nervous system."
                ]
              },
              {
                title: "Microglia",
                paragraphs: [
                  "Microglia are immune-related cells in the central nervous system. They help monitor tissue conditions and participate in responses to injury and infection."
                ]
              }
            ],
            "When neural tissue changes or becomes damaged, different glial cell types contribute to maintaining the environment and responding to the change.",
            [
              "Glial cells are essential partners in nervous-system function.",
              "Astrocytes support neural environments and metabolic processes.",
              "Oligodendrocytes and Schwann cells produce myelin in different nervous-system divisions.",
              "Microglia contribute to immune surveillance."
            ],
            {
              prompt: "Which cells produce myelin in the central nervous system?",
              options: ["Astrocytes", "Oligodendrocytes", "Microglia", "Red blood cells"],
              answer: 1,
              explanation: "Oligodendrocytes produce myelin around axons in the central nervous system."
            }
          )
        ]
      ),

      makeModule(
        "neural-signaling",
        "Module 2: Electrical and Chemical Neural Signaling",
        "Investigate how neurons generate electrical signals and communicate across synapses.",
        [
          "Explain membrane potential.",
          "Describe action potentials conceptually.",
          "Explain chemical synaptic transmission."
        ],
        [
          makeLesson(
            "neuro-action-potential",
            "Membrane Potential and Action Potentials",
            "Understand the electrical principles underlying neural signaling.",
            [
              "Define resting membrane potential.",
              "Explain the purpose of an action potential.",
              "Describe the role of ion movement."
            ],
            ["Membrane potential", "Resting potential", "Action potential", "Ion channel"],
            "Neurons use electrical changes across their cell membranes to communicate. These changes depend on differences in ion concentrations and the selective movement of charged particles across the membrane.",
            [
              {
                title: "Resting membrane potential",
                paragraphs: [
                  "A resting neuron maintains an electrical difference between the inside and outside of its membrane. This difference is influenced by ion distributions and the selective permeability of the membrane."
                ]
              },
              {
                title: "Action potentials",
                paragraphs: [
                  "An action potential is a rapid, temporary change in membrane voltage that travels along an axon. It allows neurons to transmit signals over distance."
                ]
              },
              {
                title: "Ion channels",
                paragraphs: [
                  "Ion channels allow selected ions to cross the membrane. Changes in channel activity contribute to the electrical events involved in neural signaling."
                ]
              }
            ],
            "When a neuron receives sufficient input, it may generate an action potential that travels along its axon and contributes to communication with another cell.",
            [
              "Neural electrical activity depends on membrane voltage and ion movement.",
              "Resting membrane potential reflects an electrical difference across the membrane.",
              "Action potentials transmit signals along axons.",
              "Ion channels help regulate membrane voltage."
            ],
            {
              prompt: "What is the main function of an action potential?",
              options: [
                "To transmit an electrical signal along an axon.",
                "To produce myelin.",
                "To store memories permanently.",
                "To remove all ions from a neuron."
              ],
              answer: 0,
              explanation: "An action potential is a rapid electrical event that travels along an axon."
            }
          ),

          makeLesson(
            "neuro-synapses",
            "Synapses and Neurotransmission",
            "Examine how neurons communicate with other cells through synaptic signaling.",
            [
              "Define a synapse.",
              "Describe chemical neurotransmission.",
              "Explain receptor functions."
            ],
            ["Synapse", "Neurotransmitter", "Receptor", "Reuptake", "Synaptic transmission"],
            "Neurons communicate at specialized junctions called synapses. Chemical synaptic transmission allows one cell to influence another through the release and detection of signaling molecules.",
            [
              {
                title: "The synapse",
                paragraphs: [
                  "A synapse is a junction where a neuron communicates with another cell. At a chemical synapse, the sending cell releases neurotransmitter molecules that interact with receptors on the receiving cell."
                ]
              },
              {
                title: "Neurotransmitters and receptors",
                paragraphs: [
                  "Neurotransmitters are chemical messengers. Receptors recognize particular signaling molecules and initiate changes in the receiving cell. The effect depends on the receptor and cellular context."
                ]
              },
              {
                title: "Signal termination",
                paragraphs: [
                  "Chemical signals do not remain active indefinitely. Processes such as reuptake, enzymatic breakdown, and diffusion help regulate signaling and prepare the synapse for further communication."
                ]
              }
            ],
            "A neuron releases a neurotransmitter into a synaptic space. Receptors on the receiving cell detect the signal and influence the cell's activity.",
            [
              "Synapses are specialized communication junctions.",
              "Neurotransmitters are chemical messengers.",
              "Receptors determine how a receiving cell responds.",
              "Reuptake and other processes help regulate signaling."
            ],
            {
              prompt: "What is the role of a receptor in chemical neurotransmission?",
              options: [
                "To recognize a signaling molecule and influence the receiving cell.",
                "To produce the axon.",
                "To permanently store every neural signal.",
                "To replace the cell nucleus."
              ],
              answer: 0,
              explanation: "Receptors recognize signaling molecules and initiate changes in the receiving cell."
            }
          )
        ]
      ),

      makeModule(
        "nervous-system-organization",
        "Module 3: Nervous-System Organization and Plasticity",
        "Explore nervous-system divisions, brain organization, and the capacity for neural change.",
        [
          "Distinguish central and peripheral nervous systems.",
          "Identify broad brain structures and functions.",
          "Explain neuroplasticity."
        ],
        [
          makeLesson(
            "neuro-organization",
            "Organization of the Nervous System",
            "Explore the central and peripheral nervous systems and their major functional divisions.",
            [
              "Distinguish the central and peripheral nervous systems.",
              "Describe somatic and autonomic divisions.",
              "Explain the broad organization of neural information flow."
            ],
            ["Central nervous system", "Peripheral nervous system", "Somatic nervous system", "Autonomic nervous system"],
            "The nervous system is organized into interconnected divisions that receive information, coordinate activity, and support responses. Understanding this organization provides a foundation for studying behavior and brain function.",
            [
              {
                title: "Central and peripheral systems",
                paragraphs: [
                  "The central nervous system consists of the brain and spinal cord. The peripheral nervous system includes nerves and structures outside the central nervous system that connect it with the rest of the body."
                ]
              },
              {
                title: "Somatic division",
                paragraphs: [
                  "The somatic nervous system is associated with sensory information and voluntary control of skeletal muscles. It helps connect the body with central nervous-system processing."
                ]
              },
              {
                title: "Autonomic division",
                paragraphs: [
                  "The autonomic nervous system regulates many functions that do not require continuous conscious control, including aspects of heart activity, digestion, and glandular activity."
                ]
              }
            ],
            "Touch information from the hand travels through peripheral nerves toward the central nervous system, where it can be processed and used to guide a response.",
            [
              "The central nervous system includes the brain and spinal cord.",
              "The peripheral nervous system connects the central system with the body.",
              "Somatic and autonomic divisions have different functional roles."
            ],
            {
              prompt: "Which structures make up the central nervous system?",
              options: [
                "Brain and spinal cord.",
                "Heart and lungs.",
                "Muscles and glands.",
                "All peripheral nerves."
              ],
              answer: 0,
              explanation: "The central nervous system consists of the brain and spinal cord."
            }
          ),

          makeLesson(
            "neuro-plasticity",
            "Neuroplasticity and Neural Change",
            "Investigate how neural systems can change through development, experience, and learning.",
            [
              "Define neuroplasticity.",
              "Describe experience-dependent neural change.",
              "Distinguish broad forms of plasticity."
            ],
            ["Neuroplasticity", "Synaptic plasticity", "Experience-dependent plasticity", "Neural adaptation"],
            "Neuroplasticity refers to the capacity of the nervous system to change in response to development, experience, learning, and some forms of injury. Plasticity occurs at multiple levels, from synaptic connections to broader neural networks.",
            [
              {
                title: "Synaptic plasticity",
                paragraphs: [
                  "Synaptic plasticity involves changes in the strength or effectiveness of communication between neurons. It is an important area of research on learning and memory."
                ]
              },
              {
                title: "Experience-dependent change",
                paragraphs: [
                  "Experience can influence neural systems. Repeated practice, sensory experience, and learning may be associated with changes in neural activity and connectivity."
                ]
              },
              {
                title: "Plasticity and its limits",
                paragraphs: [
                  "Plasticity does not mean that every neural system can change without limits. Developmental stage, biological conditions, the type of experience, and environmental context all influence patterns of change."
                ]
              }
            ],
            "Learning a new skill involves repeated practice and feedback. Over time, the neural systems supporting that skill may adapt as performance becomes more efficient.",
            [
              "Neuroplasticity is the capacity of neural systems to change.",
              "Synaptic plasticity involves changes in communication between neurons.",
              "Experience and learning can influence neural organization.",
              "Plasticity is shaped by biological and environmental conditions."
            ],
            {
              prompt: "What does synaptic plasticity involve?",
              options: [
                "Changes in the strength or effectiveness of communication between neurons.",
                "The complete absence of neural communication.",
                "The replacement of every neuron during learning.",
                "The permanent removal of sensory information."
              ],
              answer: 0,
              explanation: "Synaptic plasticity involves changes in the effectiveness of communication between neurons."
            }
          )
        ]
      )
    ]
  );

  /*
   * RESEARCH METHODS AND SCIENTIFIC REASONING
   * 6 lessons across 3 modules.
   */

  const researchMethods = makeCourse(
    "research-methods",
    "Research Methods and Scientific Reasoning",
    "Research",
    "Foundational",
    "Develop skills in research design, measurement, sampling, ethics, evidence evaluation, and scientific reasoning.",
    [
      makeModule(
        "research-questions-design",
        "Module 1: Research Questions and Study Design",
        "Learn how researchers turn questions into systematic investigations.",
        [
          "Develop researchable questions.",
          "Distinguish major study designs.",
          "Evaluate the strengths and limitations of different methods."
        ],
        [
          makeLesson(
            "research-questions",
            "Developing Research Questions and Hypotheses",
            "Learn how to develop focused questions and testable research predictions.",
            [
              "Distinguish a broad topic from a research question.",
              "Identify features of a testable hypothesis.",
              "Explain how theory guides research."
            ],
            ["Research question", "Hypothesis", "Theory", "Prediction"],
            "Scientific research begins with questions about phenomena that can be investigated systematically. A focused research question guides decisions about measurement, participants, design, and analysis.",
            [
              {
                title: "From topic to research question",
                paragraphs: [
                  "A broad topic such as memory can lead to many possible investigations. A focused question identifies a population, variables or processes of interest, and the relationship the researcher wants to examine."
                ]
              },
              {
                title: "Developing hypotheses",
                paragraphs: [
                  "A hypothesis is a testable prediction derived from a question or explanatory framework. It should be clear enough that evidence could support or challenge it."
                ]
              },
              {
                title: "The role of theory",
                paragraphs: [
                  "Theories help researchers organize existing findings and develop predictions. Research can then evaluate whether those predictions are consistent with observed evidence."
                ]
              }
            ],
            "A broad interest in sleep can become a focused question about whether sleep duration is associated with performance on a specified memory task in a defined population.",
            [
              "Research questions guide study design and measurement.",
              "Focused questions are more useful than broad topics.",
              "Hypotheses are testable predictions.",
              "Theories help organize evidence and generate new questions."
            ],
            {
              prompt: "Which feature is essential to a scientific hypothesis?",
              options: [
                "It must be impossible to challenge.",
                "It must make a testable prediction.",
                "It must confirm the researcher's preferred explanation.",
                "It must explain every possible behavior."
              ],
              answer: 1,
              explanation: "A scientific hypothesis makes a prediction that can be evaluated using evidence."
            }
          ),

          makeLesson(
            "research-designs",
            "Experimental, Correlational, and Observational Designs",
            "Compare major research designs and the conclusions each can support.",
            [
              "Describe experimental research.",
              "Explain correlational research.",
              "Distinguish observation from manipulation."
            ],
            ["Experiment", "Correlation", "Observational study", "Confounding variable"],
            "Research design determines how information is collected and what kinds of conclusions can be justified. Different designs answer different questions and have different strengths and limitations.",
            [
              {
                title: "Experimental designs",
                paragraphs: [
                  "Experiments involve deliberate manipulation of an independent variable and measurement of an outcome. Random assignment can help distribute participant characteristics across conditions and strengthen causal interpretation."
                ]
              },
              {
                title: "Correlational designs",
                paragraphs: [
                  "Correlational research measures whether variables are associated. Correlation does not establish causation because alternative explanations, including confounding variables, may account for the relationship."
                ]
              },
              {
                title: "Observational research",
                paragraphs: [
                  "Observational methods involve systematically recording behavior or events without necessarily manipulating the conditions. They can be useful when experimental manipulation is impractical or inappropriate."
                ]
              }
            ],
            "A researcher finds that two measured variables tend to increase together. This establishes an association, but further evidence is needed before claiming that one variable causes the other.",
            [
              "Experiments manipulate variables and measure outcomes.",
              "Correlational studies investigate associations.",
              "Correlation alone does not establish causation.",
              "Observational methods can answer questions that experiments cannot."
            ],
            {
              prompt: "Why does a correlation between two variables not automatically establish causation?",
              options: [
                "Because the association may involve confounding variables or alternative explanations.",
                "Because correlations cannot be measured.",
                "Because experiments never use measurements.",
                "Because every correlation is random."
              ],
              answer: 0,
              explanation: "A correlation may reflect confounding variables, reverse direction, or other explanations."
            }
          )
        ]
      ),

      makeModule(
        "measurement-sampling",
        "Module 2: Measurement, Sampling, and Data Quality",
        "Understand how researchers measure concepts and select participants.",
        [
          "Explain operationalization and measurement quality.",
          "Distinguish reliability and validity.",
          "Describe sampling and generalizability."
        ],
        [
          makeLesson(
            "research-measurement",
            "Measurement, Reliability, and Validity",
            "Examine how abstract concepts become measurable variables and how measurement quality is evaluated.",
            [
              "Explain operational definitions.",
              "Distinguish reliability and validity.",
              "Identify common measurement limitations."
            ],
            ["Operationalization", "Reliability", "Validity", "Measurement error"],
            "Psychological concepts such as attention, stress, memory, and motivation cannot always be observed directly. Researchers use measures to represent these concepts and must evaluate how accurately and consistently those measures work.",
            [
              {
                title: "Operationalization",
                paragraphs: [
                  "Operationalization specifies how an abstract concept will be measured or manipulated. A researcher might measure a particular aspect of memory using a defined recall task."
                ]
              },
              {
                title: "Reliability",
                paragraphs: [
                  "Reliability concerns the consistency of a measurement. A measure may show consistency across time, across items, or across evaluators, depending on the method being used."
                ]
              },
              {
                title: "Validity",
                paragraphs: [
                  "Validity concerns whether evidence supports the interpretation and use of a measure. A measure can be consistent without accurately representing the concept it is intended to assess."
                ]
              }
            ],
            "A questionnaire may produce similar scores when repeated, suggesting consistency. Researchers must still evaluate whether the questions actually represent the concept they intend to measure.",
            [
              "Operationalization defines how a concept is measured.",
              "Reliability concerns consistency.",
              "Validity concerns the support for an interpretation or use.",
              "A measure can be reliable without being valid."
            ],
            {
              prompt: "Which statement best distinguishes reliability from validity?",
              options: [
                "Reliability concerns consistency; validity concerns whether the measure supports its intended interpretation.",
                "Reliability and validity mean exactly the same thing.",
                "Validity concerns consistency, while reliability concerns sample size.",
                "Neither concept applies to psychological research."
              ],
              answer: 0,
              explanation: "Reliability concerns consistency, while validity concerns whether evidence supports the intended interpretation."
            }
          ),

          makeLesson(
            "research-sampling",
            "Sampling and Generalizability",
            "Study how researchers select participants and evaluate whether findings apply beyond a sample.",
            [
              "Define a population and a sample.",
              "Describe probability and nonprobability sampling.",
              "Explain generalizability and sampling bias."
            ],
            ["Population", "Sample", "Random sampling", "Sampling bias", "Generalizability"],
            "Researchers usually study a sample rather than every member of a population. Sampling decisions influence the evidence collected and the extent to which findings may apply beyond the participants who took part.",
            [
              {
                title: "Populations and samples",
                paragraphs: [
                  "A population is the broader group a researcher wants to understand. A sample is the subset of that population included in a study."
                ]
              },
              {
                title: "Sampling approaches",
                paragraphs: [
                  "Probability sampling uses random selection procedures that give members of a defined population known chances of selection. Nonprobability sampling uses other selection procedures, such as convenience or purposive recruitment."
                ]
              },
              {
                title: "Bias and generalizability",
                paragraphs: [
                  "Sampling bias occurs when the selection process systematically excludes or overrepresents parts of the population. Generalizability concerns how well findings apply to other people, settings, or circumstances."
                ]
              }
            ],
            "A study recruiting only volunteers from one university may provide useful evidence, but researchers should be cautious about assuming the results represent every age group or community.",
            [
              "A sample is a subset of a broader population.",
              "Sampling procedures influence who participates.",
              "Sampling bias can limit interpretation.",
              "Generalizability depends on the sample and study context."
            ],
            {
              prompt: "What is sampling bias?",
              options: [
                "A systematic problem in how participants are selected.",
                "A method that guarantees a representative sample.",
                "A statistical result that proves causation.",
                "A type of experimental manipulation."
              ],
              answer: 0,
              explanation: "Sampling bias occurs when the selection process systematically overrepresents or excludes parts of the population."
            }
          )
        ]
      ),

      makeModule(
        "statistics-ethics",
        "Module 3: Evidence, Statistics, and Research Integrity",
        "Develop foundational skills for interpreting findings and conducting responsible research.",
        [
          "Interpret basic descriptive statistics.",
          "Understand uncertainty in research findings.",
          "Explain ethical and transparent research practices."
        ],
        [
          makeLesson(
            "research-statistics",
            "Descriptive Statistics and Evidence",
            "Understand how researchers summarize data and communicate patterns.",
            [
              "Distinguish measures of central tendency.",
              "Explain variability.",
              "Interpret descriptive summaries cautiously."
            ],
            ["Mean", "Median", "Mode", "Variance", "Standard deviation"],
            "Statistics help researchers organize data, describe patterns, and evaluate evidence. Descriptive statistics summarize the characteristics of a dataset without automatically establishing causes or explaining every individual observation.",
            [
              {
                title: "Measures of central tendency",
                paragraphs: [
                  "The mean is the arithmetic average. The median is the middle value when observations are ordered. The mode is the most frequently occurring value. Each describes a different aspect of a distribution."
                ]
              },
              {
                title: "Variability",
                paragraphs: [
                  "Variability describes how spread out observations are. The range, variance, and standard deviation provide different ways of summarizing dispersion."
                ]
              },
              {
                title: "Interpreting summaries",
                paragraphs: [
                  "A summary statistic can hide important details about a distribution. Researchers should consider sample size, measurement quality, outliers, and the shape of the data when interpreting results."
                ]
              }
            ],
            "Two classes may have the same average score but different amounts of variation. Looking only at the mean would conceal that difference.",
            [
              "The mean, median, and mode describe central tendency.",
              "Variability describes how spread out observations are.",
              "Summary statistics do not show every feature of a dataset.",
              "Interpretation requires attention to measurement and distribution."
            ],
            {
              prompt: "Which statistic identifies the middle value in an ordered dataset?",
              options: ["Mean", "Median", "Variance", "Standard deviation"],
              answer: 1,
              explanation: "The median is the middle value when observations are arranged in order."
            }
          ),

          makeLesson(
            "research-ethics-transparency",
            "Research Ethics, Transparency, and Reproducibility",
            "Examine ethical responsibilities, open methods, and practices that support trustworthy research.",
            [
              "Describe core ethical responsibilities.",
              "Explain transparent research practices.",
              "Distinguish reproducibility from replication."
            ],
            ["Research ethics", "Informed consent", "Preregistration", "Open science", "Reproducibility"],
            "Trustworthy research depends on responsible treatment of participants and transparent scientific practices. Ethical conduct and methodological openness help the research community evaluate evidence and identify limitations.",
            [
              {
                title: "Participant protection",
                paragraphs: [
                  "Researchers must consider informed consent, privacy, confidentiality, foreseeable risks, and fair participant selection. Ethical review helps evaluate whether a study includes appropriate safeguards."
                ]
              },
              {
                title: "Transparency",
                paragraphs: [
                  "Transparent research reports methods, measures, analyses, and limitations clearly. Preregistration records planned research questions and analyses before results are known, helping distinguish planned tests from later exploratory work."
                ]
              },
              {
                title: "Reproducibility and replication",
                paragraphs: [
                  "Reproducibility concerns whether results can be obtained again using the same data and analytical procedures. Replication involves collecting new data to investigate whether a finding can be observed again."
                ]
              }
            ],
            "A research team preregisters its main hypothesis, documents its analysis plan, and reports results even when they do not support the original prediction.",
            [
              "Research ethics includes participant protection and responsible data handling.",
              "Transparency makes research easier to evaluate.",
              "Preregistration documents planned research decisions.",
              "Reproducibility and replication address related but distinct questions."
            ],
            {
              prompt: "What is one purpose of preregistration?",
              options: [
                "To document planned hypotheses and analyses before results are known.",
                "To guarantee that a hypothesis will be supported.",
                "To prevent other researchers from evaluating a study.",
                "To replace informed consent."
              ],
              answer: 0,
              explanation: "Preregistration documents planned research questions and analyses before results are known."
            }
          )
        ]
      )
,
      makeModule(
        "inferential-statistics-uncertainty",
        "Module 4: Inferential Statistics and Uncertainty",
        "Evaluate sampling variability, statistical evidence, effect magnitude, and uncertainty.",
        ["Explain sampling variability and hypothesis testing.","Interpret p-values and confidence intervals accurately.","Distinguish statistical significance from practical importance."],
        [
          makeLesson(
            "sampling-distributions-p-values",
            "Sampling Distributions, Hypothesis Tests, and P-Values",
            "Understand how statistical tests compare observed data with a specified null model.",
            ["Explain sampling distributions.","Describe null and alternative hypotheses.","Interpret p-values without overstating them."],
            ["Sampling distribution","Null hypothesis","Alternative hypothesis","P-value","Type I error","Type II error"],
            "Inferential statistics use sample data to evaluate questions about a broader process or population. Because samples vary, researchers must account for sampling variability. A statistical test compares observed data with expectations under a specified model, often one that assumes a null hypothesis.",
            [
              {title:"Sampling variability",paragraphs:["A sampling distribution describes the values a statistic would take across repeated samples under specified conditions. It helps researchers understand how much a sample estimate may fluctuate.","A null hypothesis is a formal reference model. An alternative hypothesis represents a competing pattern or difference. Both should be defined in relation to the research question and design."]},
              {title:"Interpreting a p-value",paragraphs:["A p-value is the probability, assuming the statistical model and null hypothesis are correct, of obtaining a test statistic at least as incompatible with that model as the observed statistic. It is not the probability that the null hypothesis is true.","A small p-value indicates that the observed data would be relatively unusual under the specified null model. It does not show that an effect is large, important, unbiased, or likely to replicate."]},
              {title:"Errors and decision rules",paragraphs:["A Type I error occurs when a test rejects a true null hypothesis. A Type II error occurs when a test does not reject a false null hypothesis. Statistical power is the probability of detecting an effect of a specified size under the assumptions used to plan a study.","A conventional significance threshold is a decision rule, not a boundary between true and false. Researchers should report results and interpret them in light of design, measurement, and other evidence."]}
            ],
            "A study compares outcomes across two conditions. The researchers specify a null model, calculate a test statistic, and interpret the resulting p-value as evidence about compatibility with that model, not as the probability that their theory is correct.",
            ["Sample statistics vary because of sampling variability.","A p-value is calculated under a specified model and null hypothesis.","A p-value is not the probability that a hypothesis is true.","Significance thresholds do not replace scientific reasoning."],
            {prompt:"Which interpretation of a p-value is most accurate?",options:["The probability that the null hypothesis is true.","The probability of data at least this incompatible with the null model, assuming that model is correct.","The probability that the result will replicate.","The percentage of participants who experienced the effect."],answer:1,explanation:"A p-value describes the extremity of the observed data under a specified null model. It does not give the probability that the null hypothesis is true."}
          ),
          makeLesson(
            "effect-sizes-confidence-intervals",
            "Effect Sizes, Confidence Intervals, and Practical Importance",
            "Evaluate the magnitude and precision of findings rather than relying on significance labels alone.",
            ["Explain why effect sizes complement significance tests.","Interpret confidence intervals as measures of uncertainty.","Distinguish statistical and practical importance."],
            ["Effect size","Confidence interval","Precision","Practical significance"],
            "Research findings are more informative when their magnitude and uncertainty are reported. Effect sizes describe the strength or magnitude of a pattern, while confidence intervals communicate uncertainty under a statistical procedure.",
            [
              {title:"Effect sizes",paragraphs:["A significance test does not tell readers how large an observed difference or association is. Effect sizes provide magnitude information, such as a mean difference, correlation, risk ratio, or standardized difference.","The appropriate effect-size measure depends on the question and design. Magnitude should be interpreted in context rather than assigned a universal label."]},
              {title:"Confidence intervals",paragraphs:["A confidence interval is produced by a procedure that, under its assumptions, would contain the target parameter at a stated rate across repeated samples. A 95% confidence procedure does not mean there is a 95% probability that a particular fixed parameter lies inside the calculated interval.","A narrower interval generally indicates greater precision. Precision is influenced by sample size, variability, design, and measurement quality."]},
              {title:"Practical importance",paragraphs:["A small effect can be statistically detectable in a very large sample, while a potentially meaningful effect may be estimated imprecisely in a small sample.","Researchers should explain why an effect matters for the theory, population, or decision under study and discuss uncertainty and possible bias."]}
            ],
            "A programme evaluation reports an estimated improvement together with a confidence interval. Readers can consider both the estimated magnitude and the range of values compatible with the analysis instead of relying only on a significance threshold.",
            ["Effect sizes describe the magnitude of differences or associations.","Confidence intervals communicate uncertainty and precision under stated assumptions.","Statistical significance is not automatically practical importance.","Interpretation requires attention to magnitude, uncertainty, design, and context."],
            {prompt:"Why report effect sizes and confidence intervals?",options:["They replace the need to describe the design.","They show estimate magnitude and provide information about uncertainty.","They guarantee that a finding is unbiased.","They prove that a relationship is causal."],answer:1,explanation:"Effect sizes describe magnitude, while confidence intervals communicate uncertainty and precision under the assumptions of the analysis."}
          )
        ]
      ),
      makeModule(
        "validity-bias-causal-inference",
        "Module 5: Validity, Bias, and Causal Inference",
        "Evaluate research conclusions by examining alternative explanations, design limitations, and sources of bias.",
        ["Distinguish major forms of validity.","Identify confounding and selection effects.","Compare randomized, quasi-experimental, and longitudinal designs."],
        [
          makeLesson(
            "validity-in-research",
            "Construct, Internal, and External Validity",
            "Examine whether measures represent concepts, conclusions follow from designs, and findings generalize.",
            ["Define construct and internal validity.","Explain external and statistical conclusion validity.","Identify how a study may be strong in one form of validity but limited in another."],
            ["Construct validity","Internal validity","External validity","Statistical conclusion validity"],
            "Validity is not a single property assigned to a study with one label. Researchers evaluate whether measures represent intended concepts, whether conclusions follow from the design, and whether findings may apply to other people or settings.",
            [
              {title:"Construct validity",paragraphs:["Construct validity concerns whether operations and measures adequately represent the theoretical concepts under investigation. A measure may be consistent yet fail to capture the construct it is intended to represent.","Researchers build construct validity through clear definitions, appropriate measures, converging evidence, and examination of alternative interpretations."]},
              {title:"Internal and statistical conclusion validity",paragraphs:["Internal validity concerns whether a causal conclusion is justified within the study. Confounding variables, selection differences, history, and maturation can provide alternative explanations.","Statistical conclusion validity concerns whether the statistical evidence and analysis support the claimed relationship. Inadequate power, unreliable measurement, inappropriate analyses, and violated assumptions can weaken conclusions."]},
              {title:"External validity",paragraphs:["External validity concerns the extent to which findings may generalize across people, settings, measures, and times. A controlled study may support a conclusion in its setting while leaving questions about application elsewhere.","Generalization is an evidence-based argument, not an automatic consequence of a large sample. Researchers should describe who participated, where the study occurred, and which contexts remain untested."]}
            ],
            "A laboratory study may use a well-validated task and random assignment, yet still require additional evidence before assuming the same pattern occurs in every age group or everyday setting.",
            ["Construct validity concerns measures and theoretical concepts.","Internal validity concerns whether causal conclusions are justified.","External validity concerns generalization.","Statistical conclusion validity concerns whether analysis supports the claim."],
            {prompt:"A reliable questionnaire does not adequately represent the concept it claims to measure. Which concern is most direct?",options:["Construct validity.","External validity only.","Random assignment.","Statistical power only."],answer:0,explanation:"Construct validity concerns whether a measure and its interpretation adequately represent the theoretical concept."}
          ),
          makeLesson(
            "confounding-causal-designs",
            "Confounding, Causal Inference, and Quasi-Experimental Designs",
            "Understand alternative explanations and how researchers study effects when random assignment is not feasible.",
            ["Define confounding and explain why association alone is insufficient for causal inference.","Describe the contribution and limits of random assignment.","Compare longitudinal and quasi-experimental approaches."],
            ["Confounder","Random assignment","Selection effect","Quasi-experiment","Longitudinal design","Causal inference"],
            "Causal inference asks whether changes in one factor produce changes in an outcome. Variables may be related for several reasons, so researchers use design, measurement, comparison groups, and explicit assumptions to evaluate competing explanations.",
            [
              {title:"Confounding and alternative explanations",paragraphs:["A confounder is related to both the condition of interest and the outcome in a way that can distort the observed relationship. Reverse direction and selection effects can also complicate interpretation.","Statistical adjustment can help address measured confounders under appropriate assumptions, but it cannot automatically remove bias from unmeasured variables or repair a poorly designed study."]},
              {title:"Random assignment",paragraphs:["Random assignment allocates participants to conditions using a chance procedure. When implemented well, it helps distribute measured and unmeasured participant characteristics across conditions on average. It differs from random sampling, which concerns selection from a population.","Random assignment does not guarantee identical groups in every sample, nor does it correct attrition, noncompliance, measurement problems, or restricted study settings."]},
              {title:"Quasi-experimental and longitudinal designs",paragraphs:["Quasi-experimental designs investigate interventions or naturally occurring differences without full random assignment. Comparison groups, interrupted time series, regression discontinuity, and difference-in-differences approaches each require assumptions that must be examined.","Longitudinal designs collect information across time and clarify temporal patterns and within-person change. Repeated observation alone does not prove causation."]}
            ],
            "Researchers evaluating a school programme may compare outcomes before and after implementation with a similar comparison setting. Because participation was not randomly assigned, they examine baseline differences, concurrent events, and assumptions needed to interpret the comparison.",
            ["Confounding and selection effects create alternative explanations.","Random assignment is not random sampling.","Quasi-experimental designs require explicit assumptions.","Longitudinal evidence clarifies change but does not automatically prove causation."],
            {prompt:"What is the primary purpose of random assignment in an experiment?",options:["Guarantee that the sample represents the entire population.","Help distribute participant characteristics across conditions and strengthen causal comparisons.","Ensure every participant receives the preferred condition.","Eliminate the need for outcome measurement."],answer:1,explanation:"Random assignment helps create comparable groups on average. Random sampling is more directly related to population representativeness."}
          )
        ]
      ),
      makeModule(
        "qualitative-mixed-evidence-synthesis",
        "Module 6: Qualitative Methods and Evidence Synthesis",
        "Investigate meaning and context, integrate different forms of evidence, and synthesize findings across studies.",
        ["Describe qualitative sampling, interviewing, coding, and thematic analysis.","Explain the integration of qualitative and quantitative methods.","Distinguish systematic reviews from meta-analyses."],
        [
          makeLesson(
            "qualitative-research-thematic-analysis",
            "Qualitative Research and Thematic Analysis",
            "Explore how qualitative researchers investigate experiences, meanings, processes, and context systematically.",
            ["Distinguish qualitative and quantitative research questions.","Describe purposive sampling and semi-structured interviews.","Explain coding, theme development, and reflexivity."],
            ["Qualitative research","Purposive sampling","Semi-structured interview","Coding","Theme","Reflexivity"],
            "Qualitative research investigates how people interpret experiences, how social processes unfold, and how meaning is shaped by context. It uses systematic procedures for collecting and analyzing interviews, observations, documents, and open-ended responses.",
            [
              {title:"Questions and sampling",paragraphs:["Qualitative questions often ask how a process occurs, how people understand an experience, or how meaning varies across settings. Purposive sampling selects participants or materials because they can provide relevant information; the aim is not necessarily statistical representation.","Semi-structured interviews use a flexible guide. Researchers can ask follow-up questions while maintaining a consistent focus. Observations, focus groups, documents, and open-ended responses are other data sources."]},
              {title:"Coding and thematic analysis",paragraphs:["Coding labels meaningful segments of material in relation to the research question. Codes may be developed from theory, engagement with the data, or both. Researchers examine patterns and relationships among codes.","Thematic analysis develops patterns of shared meaning across a dataset. A theme should express an analytically meaningful pattern rather than merely repeat a topic heading."]},
              {title:"Reflexivity and trustworthiness",paragraphs:["Reflexivity examines how a researcher's position, assumptions, relationships, and decisions may shape the research process. A reflexive record makes interpretive choices more visible.","Trustworthiness can be strengthened through clear documentation, attention to contradictory cases, rich contextual description, and transparent links between data and interpretation."]}
            ],
            "A team exploring how first-year students experience academic belonging might conduct interviews, document sampling decisions, code transcripts, and develop themes that capture patterns as well as differences.",
            ["Qualitative methods investigate meaning, experience, process, and context.","Purposive sampling selects cases relevant to a research question.","Thematic analysis develops patterns of shared meaning systematically.","Reflexivity and transparent documentation support critical evaluation."],
            {prompt:"What is a central purpose of reflexivity in qualitative research?",options:["Hide the researcher's role in interpretation.","Examine how the researcher's position and decisions may shape the study.","Convert every interview response into a numerical score.","Guarantee all participants share the same experience."],answer:1,explanation:"Reflexivity makes the researcher's influence, assumptions, and interpretive decisions visible for critical evaluation."}
          ),
          makeLesson(
            "mixed-methods-systematic-reviews",
            "Mixed Methods, Systematic Reviews, and Meta-Analysis",
            "Understand how researchers integrate qualitative and quantitative evidence and synthesize findings across studies.",
            ["Explain why researchers combine qualitative and quantitative methods.","Describe core stages of a systematic review.","Distinguish a systematic review from a statistical meta-analysis."],
            ["Mixed-methods research","Integration","Systematic review","Meta-analysis","Heterogeneity","Publication bias"],
            "Some research questions require more than one form of evidence. Mixed-methods research intentionally integrates qualitative and quantitative approaches. Evidence synthesis examines findings across studies using explicit procedures to identify, evaluate, and summarize available research.",
            [
              {title:"Mixed-methods integration",paragraphs:["Mixed-methods research combines qualitative and quantitative data or analyses to address connected parts of a question. Sequential designs use one phase to inform another; convergent designs collect different forms of data during a similar period.","Integration is essential. Simply placing interview findings beside numerical results does not necessarily create a mixed-methods study. Researchers explain how strands inform one another and where they converge or differ."]},
              {title:"Systematic reviews",paragraphs:["A systematic review uses a planned and transparent process to identify, screen, assess, and synthesize studies relevant to a focused question. Reviewers specify eligibility criteria, search sources, screening procedures, and extracted information.","A review evaluates the quality and limitations of included evidence. Its conclusions depend on available studies, search strategy, inclusion decisions, and synthesis methods. Formal procedures do not automatically eliminate bias."]},
              {title:"Meta-analysis and heterogeneity",paragraphs:["A meta-analysis statistically combines compatible quantitative results across studies to estimate an overall pattern. Researchers consider comparability, effect measures, and uncertainty.","Heterogeneity is variation in results across studies. Differences in populations, interventions, measures, and methods may explain that variation. Publication bias and selective reporting can distort available evidence."]}
            ],
            "A team evaluating a mentoring programme might synthesize quantitative studies of academic outcomes and qualitative studies of participant experiences. A meta-analysis may be appropriate for a sufficiently comparable set of quantitative estimates.",
            ["Mixed-methods research requires meaningful integration.","Systematic reviews use explicit procedures to identify and evaluate studies.","Meta-analysis statistically combines results when studies are sufficiently compatible.","Heterogeneity and publication bias affect interpretation."],
            {prompt:"Which statement best distinguishes a systematic review from a meta-analysis?",options:["A systematic review is a transparent evidence-synthesis process; a meta-analysis is a statistical method that may be used within a review.","They are identical terms for interviewing participants.","A meta-analysis guarantees all included studies are unbiased.","A systematic review can only include qualitative research."],answer:0,explanation:"A systematic review describes a structured process for finding and evaluating evidence. A meta-analysis statistically combines results when appropriate."}
          )
        ]
      )    ]
  );

  /*
   * BIOLOGICAL PSYCHOLOGY
   *
   * Kept as a catalogue entry in this release.
   * Its existing course ID is preserved.
   */

  const biologicalPsychology = makeCourse(
    "biological-psychology",
    "Biological Psychology",
    "Psychology",
    "Intermediate",
    "Study how neural, genetic, endocrine, autonomic, circadian, and other biological processes contribute to cognition, emotion, motivation, and behavior.",
    [
      makeModule(
        "biological-foundations",
        "Module 1: Biological Foundations of Behavior",
        "Develop an integrative account of how biological systems and environmental experience contribute to behavior.",
        [
          "Explain the biopsychological approach to behavior.",
          "Distinguish genetic influence from genetic determination.",
          "Evaluate how biological and environmental factors interact."
        ],
        [
          makeLesson(
            "biological-bases-of-behavior",
            "The Biological Bases of Behavior",
            "Examine how nervous, endocrine, immune, and bodily systems contribute to psychological processes and behavior.",
            [
              "Define biological psychology and describe its central questions.",
              "Explain how neural and bodily systems contribute to behavior.",
              "Distinguish levels of explanation in biopsychological research."
            ],
            ["Biological psychology", "Central nervous system", "Peripheral nervous system", "Endocrine system", "Biopsychosocial approach"],
            "Biological psychology investigates how biological processes contribute to behavior and mental activity. It asks how the brain and body support perception, learning, emotion, motivation, sleep, social behavior, and individual differences. Rather than treating biology as a complete explanation on its own, contemporary biopsychology examines interactions among biological systems, behavior, and the environments in which people develop.",
            [
              {
                title: "A multilevel science of behavior",
                paragraphs: [
                  "Behavior can be studied at several connected levels. Researchers may examine genes and gene expression, cellular activity, neural circuits, whole-brain systems, bodily physiology, observable behavior, and social context. Each level answers different questions, and no single level automatically replaces the others.",
                  "For example, understanding stress may involve studying neural systems that detect threat, hormonal responses, attention and memory, learned expectations, and the conditions surrounding a stressful event."
                ]
              },
              {
                title: "The nervous and endocrine systems",
                paragraphs: [
                  "The nervous system uses electrical and chemical signaling to coordinate rapid information processing and responses. The endocrine system releases hormones into circulation, influencing processes such as energy regulation, development, reproduction, and responses to changing conditions. These systems communicate and influence one another.",
                  "The central nervous system consists of the brain and spinal cord. The peripheral nervous system connects the central nervous system with the rest of the body and includes pathways involved in sensory information and motor control, as well as autonomic regulation."
                ]
              },
              {
                title: "Biological explanations and context",
                paragraphs: [
                  "A biological contribution is not necessarily a fixed or inevitable outcome. Biological processes develop over time and are influenced by experience, learning, health, and environmental conditions. Researchers therefore distinguish mechanisms that contribute to a behavior from claims that a behavior is biologically predetermined.",
                  "The biopsychosocial approach organizes biological, psychological, and social influences into an interacting framework. It encourages researchers to test how factors at different levels combine rather than assuming that one factor explains every outcome."
                ]
              }
            ],
            "A study of sleep and academic attention might measure sleep duration, examine patterns of alertness across the day, assess stress and daily routines, and evaluate attention-task performance. Combining these measures gives a broader account than treating attention as either purely biological or purely environmental.",
            [
              "Biological psychology studies biological contributions to behavior and mental processes.",
              "Nervous and endocrine systems coordinate through distinct but interacting forms of communication.",
              "Biological, psychological, and social levels of explanation can inform one another.",
              "A biological influence does not mean that an outcome is fixed or inevitable."
            ],
            {
              prompt: "Which approach best reflects contemporary biological psychology?",
              options: [
                "Explaining every behavior through genes alone.",
                "Studying biological mechanisms while considering experience and environmental context.",
                "Treating mental processes as unrelated to bodily systems.",
                "Assuming that biological influences cannot change across development."
              ],
              answer: 1,
              explanation: "Contemporary biological psychology studies biological mechanisms in interaction with experience, behavior, and environmental conditions."
            }
          ),
          makeLesson(
            "genes-environment-behavior",
            "Genes, Environment, and Behavior",
            "Explore gene expression, heritability, gene-environment interplay, and the limits of genetic explanations.",
            [
              "Distinguish genotype from phenotype.",
              "Explain heritability as a population-level statistic.",
              "Describe gene-environment interaction and correlation."
            ],
            ["Genotype", "Phenotype", "Heritability", "Gene-environment interaction", "Epigenetics"],
            "Genes contribute to the development of biological characteristics, but behavior does not emerge from genes in isolation. Development reflects ongoing interactions among genetic variation, gene expression, experience, and environmental conditions. Biological psychology uses this framework to investigate individual differences without treating complex behaviors as genetically predetermined.",
            [
              {
                title: "From genotype to phenotype",
                paragraphs: [
                  "A genotype refers to an organism's genetic makeup, while a phenotype refers to observable characteristics that develop through genetic and environmental influences. Phenotypes can include physical characteristics, physiological patterns, and aspects of behavior.",
                  "Genes contribute to the production and regulation of proteins, but their effects depend on cellular processes and developmental context. The same genetic variation may have different consequences under different environmental conditions."
                ]
              },
              {
                title: "Understanding heritability",
                paragraphs: [
                  "Heritability is a statistical estimate of how much variation in a measured trait within a particular population and environment is associated with genetic differences. It does not describe the percentage of an individual's trait caused by genes, and it does not establish that a trait cannot change.",
                  "Heritability estimates can differ across populations and environments. When environmental conditions change, the relative sources of variation may also change. Researchers must therefore interpret these estimates within the population and conditions in which they were calculated."
                ]
              },
              {
                title: "Gene-environment interplay",
                paragraphs: [
                  "A gene-environment interaction occurs when the relationship between an environmental condition and an outcome differs depending on genetic variation, or when genetic differences have different effects across environments. Gene-environment correlation describes situations in which genetic differences are associated with exposure to particular environments.",
                  "Epigenetic processes can influence how genes are regulated without changing the underlying DNA sequence. These processes are one route through which developmental experiences and biological conditions can become linked to patterns of gene expression. Epigenetic findings require careful interpretation and do not mean that every experience produces a permanent biological change."
                ]
              }
            ],
            "Researchers studying learning might examine how educational opportunity, sleep, stress, and genetic variation relate to measured outcomes. A responsible interpretation would avoid attributing an individual's performance to a single gene or treating a population-level estimate as a prediction about one person.",
            [
              "Genotype and phenotype are related but not interchangeable concepts.",
              "Heritability describes variation in a population, not the cause of an individual's trait.",
              "Gene-environment interaction and correlation describe different forms of interplay.",
              "Gene expression is regulated through biological processes that can respond to context."
            ],
            {
              prompt: "What does a heritability estimate describe?",
              options: [
                "The percentage of one person's behavior that is caused by genes.",
                "The probability that a trait cannot change.",
                "The proportion of variation in a trait within a specified population associated with genetic differences.",
                "The number of genes responsible for a complex behavior."
              ],
              answer: 2,
              explanation: "Heritability is a population-level statistic about sources of variation under particular environmental conditions. It is not an individual-level percentage or a measure of immutability."
            }
          )
        ]
      ),
      makeModule(
        "brain-body-regulation",
        "Module 2: Brain, Hormones, and Behavioral Regulation",
        "Investigate neural systems, autonomic regulation, hormones, and stress-related behavior.",
        [
          "Describe how distributed brain systems contribute to behavior.",
          "Explain basic functions of the autonomic nervous system.",
          "Describe hormonal communication and the physiology of stress."
        ],
        [
          makeLesson(
            "brain-systems-behavior",
            "Brain Systems and Behavioral Regulation",
            "Study how interacting brain networks contribute to emotion, motivation, attention, and action.",
            [
              "Explain why complex behavior depends on distributed neural systems.",
              "Describe broad functions of selected brain regions and networks.",
              "Distinguish localization from network-based explanations."
            ],
            ["Neural circuit", "Prefrontal cortex", "Limbic system", "Basal ganglia", "Distributed network"],
            "The brain supports behavior through interacting populations of neurons and large-scale networks. Some regions make specialized contributions, but most complex psychological functions depend on communication among multiple systems. Biological psychology examines how these systems coordinate perception, memory, emotion, motivation, decision-making, and movement.",
            [
              {
                title: "Specialized contributions and distributed function",
                paragraphs: [
                  "Different brain structures have distinguishable patterns of connectivity and function. The cerebral cortex contributes to complex sensory processing, planning, language, and other cognitive activities. Subcortical structures contribute to movement, motivation, memory, and regulation. These broad descriptions are starting points, not claims that a single structure performs a complex behavior by itself.",
                  "Neural circuits are connected groups of neurons that communicate to support particular operations. Circuits interact with other circuits, and their activity changes with task demands, development, and experience."
                ]
              },
              {
                title: "Examples of interacting systems",
                paragraphs: [
                  "Prefrontal regions contribute to planning, working memory, and flexible control of behavior. Basal ganglia circuits contribute to action selection, movement, and learning from outcomes. The hippocampal formation is important for forming and organizing many kinds of new declarative memories.",
                  "Emotion and motivation involve networks that include cortical and subcortical regions. The phrase limbic system is sometimes used as a broad historical label, but emotional processes are not confined to one compact system. Current research emphasizes distributed networks and the functions of their connections."
                ]
              },
              {
                title: "How researchers study brain-behavior relationships",
                paragraphs: [
                  "Researchers combine behavioral tasks with methods such as functional neuroimaging, electrophysiology, lesion studies, and clinical observation. Each method has limitations. For example, observing activity in a brain region while a person performs a task does not, by itself, prove that the region is necessary for the task.",
                  "Strong explanations consider timing, connectivity, alternative interpretations, and converging evidence from different methods. This helps avoid simplistic claims that one brain area is the sole location of a complex ability or personality characteristic."
                ]
              }
            ],
            "A decision-making study might examine how participants use feedback while completing a task. Researchers could analyze behavior and brain activity across repeated trials, then investigate how control, learning, and valuation networks contribute to changing choices.",
            [
              "Complex behavior depends on communication among distributed neural systems.",
              "Brain regions can make specialized contributions without acting in isolation.",
              "Functional brain activity does not automatically establish causation.",
              "Converging methods strengthen explanations of brain-behavior relationships."
            ],
            {
              prompt: "Why is it usually inaccurate to explain a complex behavior by naming one brain region?",
              options: [
                "Brain regions never have specialized functions.",
                "Complex behavior typically depends on interacting circuits and networks.",
                "All brain regions perform exactly the same function.",
                "Behavior cannot be measured scientifically."
              ],
              answer: 1,
              explanation: "Specialized regions contribute to behavior, but complex functions generally depend on interactions among multiple neural circuits and networks."
            }
          ),
          makeLesson(
            "hormones-stress-behavior",
            "Hormones, Stress, and Behavior",
            "Examine endocrine communication, the stress response, and relationships between physiology and psychological experience.",
            [
              "Explain how hormones communicate with target tissues.",
              "Describe the roles of the sympathetic nervous system and HPA axis in stress.",
              "Distinguish acute stress responses from effects of prolonged stress."
            ],
            ["Hormone", "Hypothalamus", "Pituitary gland", "Adrenal glands", "HPA axis", "Cortisol"],
            "Hormones are chemical messengers released by endocrine tissues and carried through the bloodstream to cells with appropriate receptors. Hormonal systems help coordinate development, metabolism, sleep, reproduction, and responses to challenge. Biological psychology studies how endocrine activity interacts with neural processes, psychological experience, and behavior.",
            [
              {
                title: "Endocrine signaling",
                paragraphs: [
                  "Endocrine glands and other tissues release hormones that influence target cells. A hormone's effects depend on its chemical properties, the receptors available in target tissues, and the physiological context. Hormonal effects can begin and end on different timescales depending on the system involved.",
                  "The hypothalamus helps coordinate nervous-system and endocrine activity. It communicates with the pituitary gland and participates in regulating several bodily systems."
                ]
              },
              {
                title: "The stress response",
                paragraphs: [
                  "A challenge can engage the sympathetic branch of the autonomic nervous system, which contributes to rapid changes in bodily readiness. The hypothalamic-pituitary-adrenal axis, commonly called the HPA axis, provides a hormonal pathway involving the hypothalamus, pituitary gland, and adrenal cortex.",
                  "Cortisol is one hormone involved in the HPA-axis response. Its effects depend on timing, concentration, receptor activity, and context. Stress responses are adaptive in many situations, helping coordinate energy use and attention during demands."
                ]
              },
              {
                title: "Stress, recovery, and individual differences",
                paragraphs: [
                  "Acute stress and prolonged or repeated stress are not interchangeable. A short-term response may help an organism respond to a temporary challenge, while sustained activation without adequate recovery can be associated with changes in sleep, mood, cognition, and physical health.",
                  "Stress responses vary with prior experience, current circumstances, health, predictability, perceived control, and available support. Researchers therefore avoid assuming that the same event produces the same physiological or psychological response in every person."
                ]
              }
            ],
            "A researcher studying examination stress might collect repeated self-report measures and noninvasive physiological measures before, during, and after an academic challenge. Repeated measurements help distinguish a short-lived response from a pattern that persists across time.",
            [
              "Hormones communicate with target cells through receptor-based signaling.",
              "The autonomic nervous system and HPA axis contribute to different aspects of stress physiology.",
              "Stress responses can be adaptive, and their effects depend on duration and context.",
              "Individual differences and recovery conditions matter when interpreting stress research."
            ],
            {
              prompt: "Which sequence best represents the core pathway of the HPA axis?",
              options: [
                "Hypothalamus, pituitary gland, adrenal cortex.",
                "Cerebellum, spinal cord, skeletal muscle.",
                "Hippocampus, retina, thyroid gland.",
                "Adrenal cortex, visual cortex, hypothalamus."
              ],
              answer: 0,
              explanation: "The HPA axis involves signaling from the hypothalamus to the pituitary gland and then to the adrenal cortex."
            }
          )
        ]
      ),
      makeModule(
        "biological-methods-rhythms",
        "Module 3: Biological Methods, Rhythms, and Sleep",
        "Understand how biological processes are measured and how rhythms and sleep relate to cognition and behavior.",
        [
          "Compare common methods for measuring brain structure and function.",
          "Explain circadian rhythms and biological timing.",
          "Describe sleep architecture and relationships between sleep and cognition."
        ],
        [
          makeLesson(
            "studying-the-living-brain",
            "Methods for Studying the Living Brain",
            "Compare neuroimaging, electrophysiology, psychophysiology, and behavioral methods.",
            [
              "Distinguish structural from functional neuroimaging.",
              "Explain the basic strengths and limitations of EEG and fMRI.",
              "Evaluate why method selection must match the research question."
            ],
            ["MRI", "fMRI", "EEG", "PET", "Electrophysiology", "Psychophysiology"],
            "Biological psychologists use multiple methods to investigate the living brain and body. Some methods measure structure, others estimate changes in activity, and others record electrical or physiological signals. No method provides a complete picture of brain function, so researchers select measures based on the question, timescale, and type of evidence needed.",
            [
              {
                title: "Structural and functional imaging",
                paragraphs: [
                  "Structural magnetic resonance imaging, or MRI, produces detailed images of brain anatomy. Functional MRI, or fMRI, estimates changes associated with blood oxygenation that are related to neural activity. The fMRI signal is an indirect measure and should not be described as a direct recording of individual neurons firing.",
                  "Positron emission tomography, or PET, uses radiotracers to investigate selected physiological and molecular processes. The method can answer questions that differ from those addressed by MRI, but it involves exposure to a radioactive tracer and requires specialized protocols."
                ]
              },
              {
                title: "Electrical and physiological recording",
                paragraphs: [
                  "Electroencephalography, or EEG, records electrical potential differences at the scalp. It provides excellent temporal resolution for studying when patterns of brain activity occur, although identifying the precise location of their sources can be difficult.",
                  "Electrophysiology includes methods for recording electrical activity from neural tissue. Psychophysiological measures may include heart rate, skin conductance, and other bodily signals. These measures can help investigate arousal and regulation, but they are not unique indicators of a particular emotion or thought."
                ]
              },
              {
                title: "Inference, design, and ethics",
                paragraphs: [
                  "Every method has tradeoffs in spatial resolution, temporal resolution, invasiveness, cost, and the kind of inference it supports. A method that measures activity during a task may reveal an association, but causal conclusions require an appropriate design and additional evidence.",
                  "Human neuroscience research requires informed consent, privacy protections, risk minimization, and appropriate review. Researchers should explain measurement limitations clearly and avoid presenting colorful brain images as if they directly reveal a person's thoughts or character."
                ]
              }
            ],
            "A study of attention might use EEG to examine the timing of neural responses and a behavioral task to measure accuracy. A separate MRI session could describe relevant anatomy. The measures answer related but different questions and should not be treated as interchangeable.",
            [
              "MRI primarily describes anatomy, while fMRI estimates activity-related changes in blood oxygenation.",
              "EEG provides strong temporal information but has limitations for precise source localization.",
              "Physiological measures are indirect and require careful interpretation.",
              "Method choice should follow the research question and the limits of the evidence."
            ],
            {
              prompt: "Which statement about fMRI is most accurate?",
              options: [
                "It directly records the firing of every neuron.",
                "It estimates activity-related changes in blood oxygenation.",
                "It measures only the electrical activity of the scalp.",
                "It provides a complete and direct reading of a person's thoughts."
              ],
              answer: 1,
              explanation: "fMRI measures blood-oxygenation-related changes that serve as an indirect indicator associated with neural activity."
            }
          ),
          makeLesson(
            "biological-rhythms-sleep-behavior",
            "Biological Rhythms, Sleep, and Behavior",
            "Investigate circadian timing, sleep stages, sleep regulation, and relationships between sleep and cognition.",
            [
              "Define circadian rhythm and identify the role of the suprachiasmatic nucleus.",
              "Describe broad features of non-REM and REM sleep.",
              "Explain how sleep timing and quality relate to cognition and behavior."
            ],
            ["Circadian rhythm", "Suprachiasmatic nucleus", "Melatonin", "Non-REM sleep", "REM sleep", "Sleep homeostasis"],
            "Biological rhythms organize recurring changes in physiology and behavior. Circadian rhythms operate on an approximately 24-hour cycle and help coordinate sleep-wake timing, hormone release, body temperature, and other functions. Sleep itself is an active biological process involving changing patterns of neural activity and bodily regulation.",
            [
              {
                title: "Circadian timing",
                paragraphs: [
                  "The suprachiasmatic nucleus, located in the hypothalamus, is a major coordinating structure for circadian rhythms in mammals. Light information reaching the brain helps synchronize internal timing with the external day-night cycle. Other cues, including regular schedules and activity patterns, can also influence timing.",
                  "Melatonin is a hormone involved in signaling biological night. Its timing is influenced by the circadian system and environmental light. Melatonin should not be treated as a simple on-off switch for sleep; sleep timing reflects multiple interacting processes."
                ]
              },
              {
                title: "Sleep architecture",
                paragraphs: [
                  "Sleep is commonly organized into non-rapid eye movement sleep and rapid eye movement sleep. Non-REM sleep includes stages with differing patterns of brain activity and arousal thresholds. REM sleep is associated with rapid eye movements, distinctive brain activity, and changes in muscle tone.",
                  "Sleep architecture changes across the night and across development. The proportions and timing of sleep stages can be influenced by age, prior sleep, health, medications, and other conditions. A single night's recording is not necessarily representative of a person's long-term pattern."
                ]
              },
              {
                title: "Sleep, learning, and health",
                paragraphs: [
                  "Sleep interacts with attention, memory, emotional regulation, and physical functioning. Different sleep processes may contribute to different aspects of memory consolidation, and the relationship between sleep and learning depends on the task and the timing of sleep.",
                  "Sleep is regulated by both circadian timing and sleep homeostasis, which reflects the increasing pressure for sleep during wakefulness. Researchers study sleep using sleep diaries, actigraphy, polysomnography, and cognitive measures, each of which captures different aspects of the sleep-wake system."
                ]
              }
            ],
            "A researcher examining learning might compare memory performance after different sleep schedules while controlling for study time and testing conditions. Sleep diaries and actigraphy could help describe sleep timing, while a laboratory sleep study could provide more detailed information about sleep stages.",
            [
              "Circadian rhythms coordinate recurring biological processes over approximately 24 hours.",
              "The suprachiasmatic nucleus is a major circadian coordinating structure.",
              "Non-REM and REM sleep have distinguishable features and patterns.",
              "Sleep and cognition are connected through interacting circadian and homeostatic processes."
            ],
            {
              prompt: "What is a central role of the suprachiasmatic nucleus?",
              options: [
                "Coordinating circadian timing in response to time cues such as light.",
                "Producing all hormones in the endocrine system.",
                "Storing every long-term memory.",
                "Controlling only voluntary skeletal-muscle movement."
              ],
              answer: 0,
              explanation: "The suprachiasmatic nucleus is a major circadian clock that helps synchronize biological rhythms with environmental time cues, especially light."
            }
          )
        ]
      )
    ]
  );


  function buildAcademicLesson(item) {
    return makeLesson(item.id,item.title,item.description,item.objectives,item.vocabulary,item.introduction,item.sections,item.example,item.takeaways,{prompt:item.question,options:item.options,answer:item.answer,explanation:item.explanation});
  }
  const socialPsychology = makeCourse("social-psychology","Social Psychology","Psychology","Intermediate","Examine social cognition, attitudes, persuasion, group processes, relationships, and intergroup relations.",[makeModule("social-cognition","Module 1: Social Cognition and Perception","How people interpret social information and explain behavior.",["Define and compare the module's central concepts.","Interpret relevant research evidence.","Apply concepts while evaluating limitations."],[buildAcademicLesson({id:"social-schemas-impression-formation",title:"Social Schemas and Impression Formation",description:"how mental frameworks shape first impressions and later judgments",objectives:["Explain the central concepts of social schemas and impression formation.","Apply social schemas and impression formation to a research or everyday example.","Evaluate the limits of conclusions drawn from social schemas and impression formation."],vocabulary:["Social schema","Priming","Impression formation","Confirmation bias"],introduction:"Social Schemas and Impression Formation is an important area of personality and social psychology. Researchers define the concepts carefully, examine how they operate across contexts, and use evidence to distinguish plausible explanations from assumptions. Understanding how mental frameworks shape first impressions and later judgments requires attention to both individual processes and the social or developmental conditions in which they occur.",sections:[{"title":"Core concepts and definitions","paragraphs":["Schemas are organized knowledge structures used to interpret people, roles, and situations. They make social information easier to process, but can also cause people to overlook details that do not fit prior expectations."]},{"title":"Research evidence and interpretation","paragraphs":["Impressions are built from behavior, context, communication, and prior information. Priming can make related ideas more accessible, while confirmation bias can lead people to seek or remember evidence that supports an existing impression."]},{"title":"Applications and limitations","paragraphs":["Researchers improve judgment by separating observation from inference, considering alternative explanations, and actively seeking disconfirming evidence. Impressions should remain revisable when new information appears."]}],example:"A student hears that a classmate is unfriendly and interprets one distracted reply as confirmation, while overlooking later helpful behavior.",takeaways:["The central concepts should be defined precisely before they are measured.","Research findings need to be interpreted in relation to design, context, and alternative explanations.","A useful application combines evidence with awareness of individual and situational variation."],question:"Which practice most directly reduces confirmation bias?",options:["Seeking evidence that could challenge an initial expectation.","Ignoring information that conflicts with a first impression.","Treating one behavior as proof of a stable trait.","Assuming every situation has the same social meaning."],answer:0,explanation:"Considering disconfirming evidence reduces the chance that an initial expectation controls later interpretation."}),buildAcademicLesson({id:"attribution-and-social-judgment",title:"Attribution and Social Judgment",description:"how people explain behavior through personal and situational causes",objectives:["Explain the central concepts of attribution and social judgment.","Apply attribution and social judgment to a research or everyday example.","Evaluate the limits of conclusions drawn from attribution and social judgment."],vocabulary:["Attribution","Dispositional attribution","Situational attribution","Fundamental attribution error"],introduction:"Attribution and Social Judgment is an important area of personality and social psychology. Researchers define the concepts carefully, examine how they operate across contexts, and use evidence to distinguish plausible explanations from assumptions. Understanding how people explain behavior through personal and situational causes requires attention to both individual processes and the social or developmental conditions in which they occur.",sections:[{"title":"Core concepts and definitions","paragraphs":["Attribution theory examines how people infer the causes of behavior. Dispositional explanations emphasize personal characteristics; situational explanations emphasize circumstances such as time pressure, social expectations, resources, and environmental constraints."]},{"title":"Research evidence and interpretation","paragraphs":["The fundamental attribution error describes a tendency, in some contexts, to overemphasize personal qualities and underweight situational influences when explaining another person's behavior. Attribution patterns vary across cultures and circumstances."]},{"title":"Applications and limitations","paragraphs":["Careful causal reasoning records what was observed, gathers context, compares explanations, and avoids turning one action into a broad character judgment. Research designs must also address alternative explanations before making causal claims."]}],example:"A missed meeting might reflect unreliability, but it might also reflect a changed schedule, transport disruption, or an urgent responsibility.",takeaways:["The central concepts should be defined precisely before they are measured.","Research findings need to be interpreted in relation to design, context, and alternative explanations.","A useful application combines evidence with awareness of individual and situational variation."],question:"Which is a situational attribution?",options:["The person is naturally careless.","The person missed the meeting because the time was changed without notice.","The person always behaves irresponsibly.","The person has a fixed personality flaw."],answer:1,explanation:"The explanation focuses on circumstances surrounding the behavior."})]),makeModule("attitudes-influence","Module 2: Attitudes, Persuasion, and Social Influence","How attitudes develop and social environments shape decisions.",["Define and compare the module's central concepts.","Interpret relevant research evidence.","Apply concepts while evaluating limitations."],[buildAcademicLesson({id:"attitudes-and-behavior",title:"Attitudes, Behavior, and Cognitive Dissonance",description:"the relationship between evaluations, actions, and psychological inconsistency",objectives:["Explain the central concepts of attitudes, behavior, and cognitive dissonance.","Apply attitudes, behavior, and cognitive dissonance to a research or everyday example.","Evaluate the limits of conclusions drawn from attitudes, behavior, and cognitive dissonance."],vocabulary:["Attitude","Cognitive component","Affective component","Cognitive dissonance"],introduction:"Attitudes, Behavior, and Cognitive Dissonance is an important area of personality and social psychology. Researchers define the concepts carefully, examine how they operate across contexts, and use evidence to distinguish plausible explanations from assumptions. Understanding the relationship between evaluations, actions, and psychological inconsistency requires attention to both individual processes and the social or developmental conditions in which they occur.",sections:[{"title":"Core concepts and definitions","paragraphs":["Attitudes are evaluations of people, objects, issues, or ideas. They are often described through cognitive beliefs, affective reactions, and behavioral tendencies. These components may align or conflict."]},{"title":"Research evidence and interpretation","paragraphs":["Attitudes do not always predict behavior. Prediction is stronger when an attitude is specific, accessible, strongly held, and relevant to the behavior being measured. Opportunity, social expectations, and practical barriers also matter."]},{"title":"Applications and limitations","paragraphs":["Cognitive dissonance can arise when behavior conflicts with an important belief or when beliefs are inconsistent. People may change behavior, revise a belief, add a justification, or reduce the importance of the inconsistency."]}],example:"Someone who values conservation but routinely wastes materials may change their habits or justify the inconsistency.",takeaways:["The central concepts should be defined precisely before they are measured.","Research findings need to be interpreted in relation to design, context, and alternative explanations.","A useful application combines evidence with awareness of individual and situational variation."],question:"What best illustrates cognitive dissonance?",options:["A belief and an important action conflict.","A person learns information that confirms a belief.","A person forgets a name.","A person repeats a familiar routine."],answer:0,explanation:"Dissonance can arise when an important action conflicts with a belief or value."}),buildAcademicLesson({id:"persuasion-and-attitude-change",title:"Persuasion and Attitude Change",description:"how argument quality, source characteristics, and audience involvement shape persuasion",objectives:["Explain the central concepts of persuasion and attitude change.","Apply persuasion and attitude change to a research or everyday example.","Evaluate the limits of conclusions drawn from persuasion and attitude change."],vocabulary:["Persuasion","Central route","Peripheral route","Source credibility"],introduction:"Persuasion and Attitude Change is an important area of personality and social psychology. Researchers define the concepts carefully, examine how they operate across contexts, and use evidence to distinguish plausible explanations from assumptions. Understanding how argument quality, source characteristics, and audience involvement shape persuasion requires attention to both individual processes and the social or developmental conditions in which they occur.",sections:[{"title":"Core concepts and definitions","paragraphs":["The elaboration likelihood model describes central and peripheral routes to persuasion. Central processing involves careful evaluation of arguments and is more likely when people are motivated and able to think about the message."]},{"title":"Research evidence and interpretation","paragraphs":["Peripheral processing relies more on cues such as familiarity, perceived expertise, popularity, or emotional tone. Source credibility, message quality, audience knowledge, and context can all influence persuasive outcomes."]},{"title":"Applications and limitations","paragraphs":["A compelling message is not necessarily accurate. Critical evaluation checks evidence, qualifications, reasoning, and alternative explanations. Attitude change based on careful thought may be more durable, although outcomes depend on the circumstances."]}],example:"A viewer evaluates the data behind a public health message rather than assuming a popular spokesperson guarantees accuracy.",takeaways:["The central concepts should be defined precisely before they are measured.","Research findings need to be interpreted in relation to design, context, and alternative explanations.","A useful application combines evidence with awareness of individual and situational variation."],question:"What condition best supports central-route processing?",options:["High motivation and ability to evaluate arguments.","No interest and no attention.","Reliance only on popularity.","Inability to process the message."],answer:0,explanation:"Central-route processing requires motivation and ability to examine argument quality."})]),makeModule("groups-intergroup","Module 3: Groups, Relationships, and Intergroup Processes","Group decisions, identity, cooperation, and intergroup relations.",["Define and compare the module's central concepts.","Interpret relevant research evidence.","Apply concepts while evaluating limitations."],[buildAcademicLesson({id:"groups-and-social-identity",title:"Groups, Social Identity, and Group Decision-Making",description:"how group membership affects identity, effort, and collective judgment",objectives:["Explain the central concepts of groups, social identity, and group decision-making.","Apply groups, social identity, and group decision-making to a research or everyday example.","Evaluate the limits of conclusions drawn from groups, social identity, and group decision-making."],vocabulary:["Social identity","Social facilitation","Social loafing","Group polarization"],introduction:"Groups, Social Identity, and Group Decision-Making is an important area of personality and social psychology. Researchers define the concepts carefully, examine how they operate across contexts, and use evidence to distinguish plausible explanations from assumptions. Understanding how group membership affects identity, effort, and collective judgment requires attention to both individual processes and the social or developmental conditions in which they occur.",sections:[{"title":"Core concepts and definitions","paragraphs":["Social identity refers to the part of self-concept associated with group membership. Group categorization can create belonging, but it can also encourage people to treat individuals as interchangeable members of a category."]},{"title":"Research evidence and interpretation","paragraphs":["Social facilitation concerns performance changes in the presence of others; social loafing concerns reduced individual effort when contributions are less identifiable. Group polarization occurs when discussion shifts a group's average position toward a more extreme position."]},{"title":"Applications and limitations","paragraphs":["Groups can improve decisions by combining knowledge, but may suppress disagreement. Independent initial judgments, clear roles, explicit criteria, and a designated critical reviewer can make evaluation more rigorous."]}],example:"A project team records independent recommendations before discussion, then compares evidence and asks a member to challenge the leading proposal.",takeaways:["The central concepts should be defined precisely before they are measured.","Research findings need to be interpreted in relation to design, context, and alternative explanations.","A useful application combines evidence with awareness of individual and situational variation."],question:"Which practice helps reduce premature group consensus?",options:["Independent initial judgments and structured evaluation.","Allowing only the highest-status member to speak.","Demanding agreement before reviewing evidence.","Avoiding records of the group's reasoning."],answer:0,explanation:"Independent judgments and structured evaluation help surface disagreement and alternatives."}),buildAcademicLesson({id:"stereotypes-prejudice-intergroup-relations",title:"Stereotypes, Prejudice, and Intergroup Relations",description:"distinguishing group beliefs, evaluations, and behavior while studying bias reduction",objectives:["Explain the central concepts of stereotypes, prejudice, and intergroup relations.","Apply stereotypes, prejudice, and intergroup relations to a research or everyday example.","Evaluate the limits of conclusions drawn from stereotypes, prejudice, and intergroup relations."],vocabulary:["Stereotype","Prejudice","Discrimination","Intergroup contact"],introduction:"Stereotypes, Prejudice, and Intergroup Relations is an important area of personality and social psychology. Researchers define the concepts carefully, examine how they operate across contexts, and use evidence to distinguish plausible explanations from assumptions. Understanding distinguishing group beliefs, evaluations, and behavior while studying bias reduction requires attention to both individual processes and the social or developmental conditions in which they occur.",sections:[{"title":"Core concepts and definitions","paragraphs":["A stereotype is a generalized belief about a group; prejudice is an evaluation or attitude; discrimination is behavior that treats people differently because of group membership. They are related but not interchangeable."]},{"title":"Research evidence and interpretation","paragraphs":["Intergroup bias can reflect categorization, social norms, unequal resources, institutional practices, and historical conditions. Explaining bias only through individual personality overlooks wider social influences."]},{"title":"Applications and limitations","paragraphs":["Intergroup contact can be constructive when it involves meaningful cooperation, shared goals, institutional support, and opportunities to know people as individuals. Contact alone is not a guaranteed solution; safety, power differences, and the wider environment matter."]}],example:"Students from different groups work toward a shared project in which each member has a meaningful contribution.",takeaways:["The central concepts should be defined precisely before they are measured.","Research findings need to be interpreted in relation to design, context, and alternative explanations.","A useful application combines evidence with awareness of individual and situational variation."],question:"Which condition supports constructive intergroup contact?",options:["Shared goals and meaningful cooperation.","Competition where one group must lose.","No opportunity to communicate.","An interaction that reinforces group labels."],answer:0,explanation:"Shared goals and meaningful cooperation can make intergroup contact more constructive."})])]);
  const personalityPsychology = makeCourse("personality-psychology","Personality Psychology","Psychology","Intermediate","Study enduring patterns of thought, emotion, and behavior through major theories, trait research, assessment, and person-situation approaches.",[makeModule("personality-theories","Module 1: Foundations and Theories of Personality","Major explanations of personality and individual differences.",["Define and compare the module's central concepts.","Interpret relevant research evidence.","Apply concepts while evaluating limitations."],[buildAcademicLesson({id:"personality-concepts-and-traits",title:"Personality, Individual Differences, and Trait Concepts",description:"how psychologists describe enduring patterns and variation between individuals",objectives:["Explain the central concepts of personality, individual differences, and trait concepts.","Apply personality, individual differences, and trait concepts to a research or everyday example.","Evaluate the limits of conclusions drawn from personality, individual differences, and trait concepts."],vocabulary:["Personality","Trait","State","Individual differences"],introduction:"Personality, Individual Differences, and Trait Concepts is an important area of personality and social psychology. Researchers define the concepts carefully, examine how they operate across contexts, and use evidence to distinguish plausible explanations from assumptions. Understanding how psychologists describe enduring patterns and variation between individuals requires attention to both individual processes and the social or developmental conditions in which they occur.",sections:[{"title":"Core concepts and definitions","paragraphs":["Personality refers to relatively enduring patterns of psychological characteristics and processes that influence how a person responds to the world. It includes patterns of thought, emotion, motivation, and behavior."]},{"title":"Research evidence and interpretation","paragraphs":["A trait is a relatively enduring tendency, while a state is a temporary condition. A person may generally enjoy social interaction but choose quiet study during a demanding task. Traits describe tendencies, not guarantees about every action."]},{"title":"Applications and limitations","paragraphs":["Personality research examines both continuity and change. Rank-order consistency, mean-level change, and developmental patterns answer different questions. Context, age, measurement quality, and the situations sampled influence conclusions."]}],example:"A generally sociable person may be quiet during a complex examination without that single behavior disproving a broad trait tendency.",takeaways:["The central concepts should be defined precisely before they are measured.","Research findings need to be interpreted in relation to design, context, and alternative explanations.","A useful application combines evidence with awareness of individual and situational variation."],question:"Which statement best describes a personality trait?",options:["A relatively enduring tendency expressed probabilistically.","A temporary mood that lasts minutes.","A guarantee of identical behavior in every setting.","A characteristic that cannot be measured."],answer:0,explanation:"Traits describe tendencies across observations, not fixed rules for every situation."}),buildAcademicLesson({id:"major-personality-theories",title:"Psychodynamic, Humanistic, and Learning Perspectives",description:"how major theoretical traditions explain personality development and expression",objectives:["Explain the central concepts of psychodynamic, humanistic, and learning perspectives.","Apply psychodynamic, humanistic, and learning perspectives to a research or everyday example.","Evaluate the limits of conclusions drawn from psychodynamic, humanistic, and learning perspectives."],vocabulary:["Psychodynamic approach","Unconscious processes","Humanistic psychology","Social-cognitive learning"],introduction:"Psychodynamic, Humanistic, and Learning Perspectives is an important area of personality and social psychology. Researchers define the concepts carefully, examine how they operate across contexts, and use evidence to distinguish plausible explanations from assumptions. Understanding how major theoretical traditions explain personality development and expression requires attention to both individual processes and the social or developmental conditions in which they occur.",sections:[{"title":"Core concepts and definitions","paragraphs":["Psychodynamic approaches emphasize motives, emotional conflicts, relationships, and processes that may operate outside conscious awareness. Contemporary evaluation distinguishes testable concepts from claims that are difficult to operationalize."]},{"title":"Research evidence and interpretation","paragraphs":["Humanistic psychology emphasizes subjective experience, personal meaning, agency, self-concept, and development. These ideas contributed important perspectives, while research still requires clear definitions and reliable methods."]},{"title":"Applications and limitations","paragraphs":["Learning and social-cognitive approaches examine reinforcement, modeling, expectations, goals, self-efficacy, and reciprocal person-environment influences. They help explain why behavior can change through experience and differ across settings."]}],example:"A study of public-speaking behavior might measure earlier learning, expectations about evaluation, personal goals, and feedback across settings.",takeaways:["The central concepts should be defined precisely before they are measured.","Research findings need to be interpreted in relation to design, context, and alternative explanations.","A useful application combines evidence with awareness of individual and situational variation."],question:"Which perspective emphasizes modeling, expectations, and person-environment influences?",options:["Social-cognitive learning.","A theory excluding experience.","A purely anatomical description.","A method with no explanatory concepts."],answer:0,explanation:"Social-cognitive approaches connect learning, expectations, and environmental feedback."})]),makeModule("trait-biology-assessment","Module 2: Trait Models, Biology, and Assessment","Trait models, biological contributions, and measurement.",["Define and compare the module's central concepts.","Interpret relevant research evidence.","Apply concepts while evaluating limitations."],[buildAcademicLesson({id:"big-five-trait-model",title:"The Big Five and Dimensional Trait Models",description:"the five-factor model and the value of describing personality dimensions",objectives:["Explain the central concepts of the big five and dimensional trait models.","Apply the big five and dimensional trait models to a research or everyday example.","Evaluate the limits of conclusions drawn from the big five and dimensional trait models."],vocabulary:["Five-factor model","Openness","Conscientiousness","Extraversion","Agreeableness","Neuroticism"],introduction:"The Big Five and Dimensional Trait Models is an important area of personality and social psychology. Researchers define the concepts carefully, examine how they operate across contexts, and use evidence to distinguish plausible explanations from assumptions. Understanding the five-factor model and the value of describing personality dimensions requires attention to both individual processes and the social or developmental conditions in which they occur.",sections:[{"title":"Core concepts and definitions","paragraphs":["The Big Five dimensions are openness to experience, conscientiousness, extraversion, agreeableness, and neuroticism. They describe broad patterns rather than placing people into rigid personality types."]},{"title":"Research evidence and interpretation","paragraphs":["Dimensional models describe degrees of variation. People can show different levels across each dimension, and a profile across dimensions is more informative than a single label."]},{"title":"Applications and limitations","paragraphs":["Trait scores can help predict broad patterns when measured well, but they cannot determine a particular action. Scores are not diagnoses or moral judgments and should be interpreted in relation to the instrument and comparison group."]}],example:"A study may find an association between conscientiousness and study routines across a sample, but it cannot determine an individual student's future.",takeaways:["The central concepts should be defined precisely before they are measured.","Research findings need to be interpreted in relation to design, context, and alternative explanations.","A useful application combines evidence with awareness of individual and situational variation."],question:"What is a major advantage of dimensional trait models?",options:["They describe degrees of variation across broad dimensions.","They assign everyone to one fixed type.","They guarantee individual predictions.","They remove the need to consider situations."],answer:0,explanation:"Dimensional models describe variation without forcing people into a small set of categories."}),buildAcademicLesson({id:"biological-and-environmental-personality",title:"Biological, Developmental, and Environmental Contributions",description:"how inherited variation and lived experience interact across development",objectives:["Explain the central concepts of biological, developmental, and environmental contributions.","Apply biological, developmental, and environmental contributions to a research or everyday example.","Evaluate the limits of conclusions drawn from biological, developmental, and environmental contributions."],vocabulary:["Heritability","Gene-environment interaction","Gene-environment correlation","Temperament"],introduction:"Biological, Developmental, and Environmental Contributions is an important area of personality and social psychology. Researchers define the concepts carefully, examine how they operate across contexts, and use evidence to distinguish plausible explanations from assumptions. Understanding how inherited variation and lived experience interact across development requires attention to both individual processes and the social or developmental conditions in which they occur.",sections:[{"title":"Core concepts and definitions","paragraphs":["Personality develops through interactions among biological characteristics, experiences, relationships, and social environments. Research does not support a simple choice between nature and nurture."]},{"title":"Research evidence and interpretation","paragraphs":["Heritability is a population-level statistic describing the proportion of variation associated with genetic differences in a particular population and environment. It does not state what proportion of one person's personality is genetic or mean that a trait is fixed."]},{"title":"Applications and limitations","paragraphs":["Gene-environment interaction and correlation describe ways biological differences and environmental experiences can be related. Temperament refers to early-appearing differences in reactivity and regulation, but later development remains influenced by learning and context."]}],example:"A longitudinal study could examine early self-regulation alongside family routines, school environments, and later changes in support.",takeaways:["The central concepts should be defined precisely before they are measured.","Research findings need to be interpreted in relation to design, context, and alternative explanations.","A useful application combines evidence with awareness of individual and situational variation."],question:"Which statement about heritability is appropriate?",options:["It is a population-level estimate that depends on the population and environment.","It gives the genetic percentage of one individual.","It proves traits cannot change.","It makes environmental influences irrelevant."],answer:0,explanation:"Heritability describes variation in a studied population, not the cause of one individual's characteristics."})]),makeModule("personality-assessment","Module 3: Personality Assessment and Person-Situation Research","Assessment quality and the interaction of people and contexts.",["Define and compare the module's central concepts.","Interpret relevant research evidence.","Apply concepts while evaluating limitations."],[buildAcademicLesson({id:"personality-measurement-assessment",title:"Personality Measurement, Reliability, and Validity",description:"how personality measures are developed and evaluated",objectives:["Explain the central concepts of personality measurement, reliability, and validity.","Apply personality measurement, reliability, and validity to a research or everyday example.","Evaluate the limits of conclusions drawn from personality measurement, reliability, and validity."],vocabulary:["Self-report","Informant report","Reliability","Validity","Response bias","Psychometrics"],introduction:"Personality Measurement, Reliability, and Validity is an important area of personality and social psychology. Researchers define the concepts carefully, examine how they operate across contexts, and use evidence to distinguish plausible explanations from assumptions. Understanding how personality measures are developed and evaluated requires attention to both individual processes and the social or developmental conditions in which they occur.",sections:[{"title":"Core concepts and definitions","paragraphs":["Researchers assess personality using self-report questionnaires, informant reports, and behavioral observations. Each method captures different information and has different limitations."]},{"title":"Research evidence and interpretation","paragraphs":["Reliability concerns measurement consistency, such as stability over time or agreement between observers. Validity concerns whether evidence supports the intended interpretation and use of scores. Reliability alone does not establish validity."]},{"title":"Applications and limitations","paragraphs":["Response styles, social desirability, careless responding, language, and cultural context can affect results. Assessment scores should be interpreted within the limits of the instrument and should not be treated as a diagnosis without an appropriate clinical process."]}],example:"A research team evaluating a questionnaire examines score consistency, construct evidence, and whether items work appropriately for the population.",takeaways:["The central concepts should be defined precisely before they are measured.","Research findings need to be interpreted in relation to design, context, and alternative explanations.","A useful application combines evidence with awareness of individual and situational variation."],question:"A questionnaire is consistent but appears to measure the wrong construct. What is the best conclusion?",options:["It may be reliable while its validity is questionable.","It is automatically valid.","Reliability and validity are identical.","It has no measurable properties."],answer:0,explanation:"Consistent scores do not establish that the intended construct is being measured."}),buildAcademicLesson({id:"person-situation-interaction",title:"The Person-Situation Debate and Interactionism",description:"how personal tendencies and situational conditions jointly shape behavior",objectives:["Explain the central concepts of the person-situation debate and interactionism.","Apply the person-situation debate and interactionism to a research or everyday example.","Evaluate the limits of conclusions drawn from the person-situation debate and interactionism."],vocabulary:["Person-situation debate","Interactionism","Situational strength","Within-person variability"],introduction:"The Person-Situation Debate and Interactionism is an important area of personality and social psychology. Researchers define the concepts carefully, examine how they operate across contexts, and use evidence to distinguish plausible explanations from assumptions. Understanding how personal tendencies and situational conditions jointly shape behavior requires attention to both individual processes and the social or developmental conditions in which they occur.",sections:[{"title":"Core concepts and definitions","paragraphs":["Personality researchers examine whether behavior reflects stable characteristics, situations, or both. A person may behave differently at home, school, and with friends, so theories must specify the kind of consistency they predict."]},{"title":"Research evidence and interpretation","paragraphs":["Interactionism proposes that behavior emerges from personal characteristics and situational conditions together. Situational strength describes how strongly a context constrains behavior; highly structured settings may leave less room for individual differences to appear."]},{"title":"Applications and limitations","paragraphs":["Repeated measurement can reveal within-person patterns. If-then behavioral signatures describe context-linked regularities, such as being assertive when roles are unclear but cooperative when responsibilities are defined."]}],example:"A person may speak freely in a familiar study group but remain quiet during a formal presentation; both behavior and context need consideration.",takeaways:["The central concepts should be defined precisely before they are measured.","Research findings need to be interpreted in relation to design, context, and alternative explanations.","A useful application combines evidence with awareness of individual and situational variation."],question:"Which statement best represents interactionism?",options:["Behavior reflects personal characteristics and situational conditions together.","Behavior is determined only by traits.","Behavior is determined only by the immediate situation.","Changing behavior means personality cannot be studied."],answer:0,explanation:"Interactionism examines how personal and situational influences jointly shape behavior."})])]);

  const clinicalPsychology = makeCourse("clinical-psychology","Clinical Psychology and Psychopathology","Psychology","Intermediate","Explore clinical assessment, psychological classification, research on psychological difficulties, professional ethics, evidence-based intervention, and prevention science.",[makeModule("clinical-foundations","Module 1: Foundations and Classification","Understand clinical psychology, classification, and diagnostic reasoning.",["Define clinical and abnormal psychology.","Explain the role and limits of classification.","Describe contextual principles in assessment."],[buildAcademicLesson({"id":"clinical-foundations","title":"Foundations of Clinical and Abnormal Psychology","description":"How clinical psychology studies distress, functioning, and context.","vocabulary":["Clinical psychology","Psychopathology","Distress","Impairment","Stigma"],"introduction":"Clinical psychology applies psychological science to assessment, understanding, prevention, and treatment. Abnormal psychology studies patterns that may be associated with significant distress or impairment. Difference alone is not evidence of disorder.","sections":[{"title":"Conceptual foundations","paragraphs":["Definitions consider distress, functional impairment, cultural context, duration, and risk. No single feature is sufficient in every case."]},{"title":"Assessment and research","paragraphs":["Assessment considers developmental, biological, social, and environmental context. Researchers distinguish unusual behavior from clinically significant patterns."]},{"title":"Ethical implications","paragraphs":["Stigma can create barriers to support. Responsible practice uses respectful language, recognizes strengths, and avoids reducing people to labels."]}],"example":"A clinician considers reported difficulties, daily functioning, cultural context, and history rather than drawing a conclusion from one unusual behavior.","question":"Which statement best reflects a responsible definition of psychological disorder?","options":["Any uncommon behavior is a disorder.","Assessment considers distress, impairment, context, and multiple sources of evidence.","One isolated behavior establishes a diagnosis.","Social disagreement is sufficient evidence."],"answer":1,"explanation":"Clinical assessment considers several dimensions and context rather than relying on rarity or one observation.","objectives":["Explain central concepts in Foundations of Clinical and Abnormal Psychology.","Evaluate how evidence informs Foundations of Clinical and Abnormal Psychology.","Identify ethical and contextual limits in applying this knowledge."],"takeaways":["Clinical concepts require clear definitions and contextual interpretation.","Assessment and research should consider alternative explanations and multiple sources of evidence.","Ethical practice respects individual differences and the limits of available evidence."]}),buildAcademicLesson({"id":"classification-and-diagnosis","title":"Classification, Diagnosis, and Clinical Assessment","description":"How diagnostic systems organize information and why diagnosis requires careful evaluation.","vocabulary":["Classification","Differential diagnosis","Clinical interview","Comorbidity","Cultural formulation"],"introduction":"Classification systems provide shared terminology for describing patterns and supporting communication, research, and service planning. They organize evidence but do not fully explain a person's identity or circumstances.","sections":[{"title":"Classification systems","paragraphs":["Diagnostic frameworks provide agreed terminology. Categories and criteria are revised as research and clinical understanding develop."]},{"title":"Clinical assessment","paragraphs":["Assessment can include interviews, validated measures, observations, and developmental and functional information. Differential diagnosis compares alternative explanations, including contextual or medical factors."]},{"title":"Context and interpretation","paragraphs":["Comorbidity refers to more than one diagnosable condition being present. Cultural formulation helps clinicians understand how experiences are described in a person's social context. Diagnosis requires qualified professionals and appropriate evidence."]}],"example":"A clinician considers overlapping symptoms, duration, functioning, and context before deciding whether an explanation is supported.","question":"What is the main purpose of differential diagnosis?","options":["Choose the most familiar label immediately.","Compare plausible explanations and evaluate which is best supported.","Avoid developmental history.","Replace assessment with a brief checklist."],"answer":1,"explanation":"Differential diagnosis compares possible explanations rather than selecting a label prematurely.","objectives":["Explain central concepts in Classification, Diagnosis, and Clinical Assessment.","Evaluate how evidence informs Classification, Diagnosis, and Clinical Assessment.","Identify ethical and contextual limits in applying this knowledge."],"takeaways":["Clinical concepts require clear definitions and contextual interpretation.","Assessment and research should consider alternative explanations and multiple sources of evidence.","Ethical practice respects individual differences and the limits of available evidence."]})]),makeModule("clinical-presentations","Module 2: Psychological Conditions and Research","Study broad categories of psychological difficulty through careful, evidence-based descriptions.",["Describe broad research categories without stereotyping.","Explain why symptoms require contextual assessment.","Evaluate multi-factor explanations."],[buildAcademicLesson({"id":"anxiety-and-mood-science","title":"Anxiety and Mood: Psychological Science and Evidence","description":"Broad features of anxiety and mood difficulties and evidence-based understanding.","vocabulary":["Anxiety disorders","Mood disorders","Avoidance","Affect","Functional impairment"],"introduction":"Anxiety-related conditions involve patterns of fear, worry, or threat sensitivity that may become persistent and interfere with functioning. Mood disorders involve sustained changes in emotional experience and related patterns such as motivation, energy, or concentration.","sections":[{"title":"Broad research categories","paragraphs":["These categories include different conditions with distinct features. Symptoms can overlap with ordinary stress, medical conditions, developmental changes, and environmental pressures."]},{"title":"Assessment","paragraphs":["Assessment considers duration, severity, context, and impairment. No broad symptom description can establish an individual's diagnosis."]},{"title":"Evidence and care","paragraphs":["Research examines biological, cognitive, behavioral, developmental, and social contributors. Evidence-based care is individualized and selected by qualified clinicians."]}],"example":"A student experiencing prolonged worry and difficulty concentrating needs contextual professional assessment rather than an online label.","question":"Why is a broad symptom description insufficient for diagnosis?","options":["Symptoms must be considered alongside duration, context, impairment, and alternatives.","One symptom always establishes a specific disorder.","Context is irrelevant.","Diagnosis requires no functional information."],"answer":0,"explanation":"Symptoms require careful evaluation in context and do not independently establish a diagnosis.","objectives":["Explain central concepts in Anxiety and Mood: Psychological Science and Evidence.","Evaluate how evidence informs Anxiety and Mood: Psychological Science and Evidence.","Identify ethical and contextual limits in applying this knowledge."],"takeaways":["Clinical concepts require clear definitions and contextual interpretation.","Assessment and research should consider alternative explanations and multiple sources of evidence.","Ethical practice respects individual differences and the limits of available evidence."]}),buildAcademicLesson({"id":"trauma-and-psychosis-research","title":"Trauma-Related and Psychotic Experiences: Research and Context","description":"Research perspectives using careful, non-stigmatizing language.","vocabulary":["Trauma-related disorders","Psychosis","Dissociation","Stress response","Recovery"],"introduction":"Trauma-related conditions can involve persistent responses following highly stressful or traumatic experiences. People vary in their responses, and exposure does not mean every person will develop a disorder.","sections":[{"title":"Trauma-related research","paragraphs":["Research considers varied responses, developmental context, social support, and access to appropriate care."]},{"title":"Psychotic experiences","paragraphs":["Psychosis is a broad term for experiences involving changes in reality testing. Such experiences can occur in different conditions and contexts and require careful assessment. They should not be equated with dangerousness."]},{"title":"Ethical interpretation","paragraphs":["Research examines multiple contributors, including biological vulnerability, stress, sleep, physical health, and social conditions. Ethical communication avoids sensationalism and stereotypes."]}],"example":"A research team studies how stress and social support relate to recovery without assuming one experience predicts the same outcome for everyone.","question":"Which statement is scientifically and ethically appropriate?","options":["Psychotic experiences automatically mean a person is dangerous.","Everyone exposed to trauma develops the same condition.","Experiences vary, require contextual assessment, and should not be used to stereotype people.","One factor explains every outcome."],"answer":2,"explanation":"Experiences vary, require assessment, and do not justify stereotypes about people.","objectives":["Explain central concepts in Trauma-Related and Psychotic Experiences: Research and Context.","Evaluate how evidence informs Trauma-Related and Psychotic Experiences: Research and Context.","Identify ethical and contextual limits in applying this knowledge."],"takeaways":["Clinical concepts require clear definitions and contextual interpretation.","Assessment and research should consider alternative explanations and multiple sources of evidence.","Ethical practice respects individual differences and the limits of available evidence."]})]),makeModule("clinical-assessment-intervention","Module 3: Assessment, Intervention, and Prevention","Examine professional assessment, ethical practice, and treatment evaluation.",["Explain ethical clinical assessment.","Distinguish efficacy and effectiveness.","Describe prevention science."],[buildAcademicLesson({"id":"clinical-interview-ethics","title":"Clinical Interviews, Measurement, and Professional Ethics","description":"How clinicians gather information while protecting autonomy, confidentiality, and fairness.","vocabulary":["Informed consent","Confidentiality","Clinical interview","Assessment validity","Professional boundaries"],"introduction":"Clinical interviews gather information about concerns, history, strengths, goals, and functioning. Structured interviews use consistent questions; semi-structured approaches combine standard topics with room to explore relevant details.","sections":[{"title":"Interview and measurement","paragraphs":["Assessment instruments should be selected for their purpose and evaluated for reliability, validity, and suitability. Results are interpreted alongside interviews, context, and other evidence."]},{"title":"Informed consent and privacy","paragraphs":["Informed consent requires understandable information about the process, purpose, and relevant limits. Confidentiality has professional and legal boundaries that should be explained."]},{"title":"Professional ethics","paragraphs":["Professional ethics include competence, respectful treatment, appropriate boundaries, and careful record handling. Ethical practice also considers cultural responsiveness and accessibility."]}],"example":"A clinician explains the purpose and limits of an assessment before beginning and discusses how information will be used.","question":"Which practice is central to informed consent?","options":["Explain the process, purpose, and relevant limits so the person can make an informed decision.","Guarantee every result is correct.","Avoid discussing confidentiality.","Use any instrument regardless of suitability."],"answer":0,"explanation":"Informed consent requires understandable information about the process and relevant limits.","objectives":["Explain central concepts in Clinical Interviews, Measurement, and Professional Ethics.","Evaluate how evidence informs Clinical Interviews, Measurement, and Professional Ethics.","Identify ethical and contextual limits in applying this knowledge."],"takeaways":["Clinical concepts require clear definitions and contextual interpretation.","Assessment and research should consider alternative explanations and multiple sources of evidence.","Ethical practice respects individual differences and the limits of available evidence."]}),buildAcademicLesson({"id":"evidence-based-treatment-prevention","title":"Evidence-Based Intervention and Prevention Science","description":"How treatment research and prevention programs are evaluated.","vocabulary":["Evidence-based practice","Clinical efficacy","Effectiveness","Prevention science","Treatment evaluation"],"introduction":"Evidence-based practice integrates the best available research evidence with professional expertise and the person's characteristics, culture, preferences, and circumstances. It is not simply the use of a popular technique.","sections":[{"title":"Evidence-based practice","paragraphs":["A responsible decision integrates research evidence, professional expertise, and the person's context and preferences."]},{"title":"Treatment evaluation","paragraphs":["Treatment research distinguishes efficacy under controlled conditions from effectiveness in real-world settings. Evaluation considers outcomes, comparison conditions, follow-up, implementation quality, possible harms, and accessibility."]},{"title":"Prevention science","paragraphs":["Prevention science investigates ways to reduce the likelihood or impact of difficulties before they emerge or become more severe. Strong programs define outcomes, use ethical methods, and evaluate unintended effects."]}],"example":"A prevention program is evaluated using a comparison group, clear outcomes, follow-up data, and attention to accessibility.","question":"Which approach best represents evidence-based practice?","options":["Use a method because it is widely advertised.","Combine research evidence, professional expertise, and the person's context and preferences.","Assume one intervention works equally for everyone.","Evaluate a program only through popularity."],"answer":1,"explanation":"Evidence-based practice integrates research, expertise, and the individual's context and preferences.","objectives":["Explain central concepts in Evidence-Based Intervention and Prevention Science.","Evaluate how evidence informs Evidence-Based Intervention and Prevention Science.","Identify ethical and contextual limits in applying this knowledge."],"takeaways":["Clinical concepts require clear definitions and contextual interpretation.","Assessment and research should consider alternative explanations and multiple sources of evidence.","Ethical practice respects individual differences and the limits of available evidence."]})])]);

  const forensicPsychology = makeCourse("forensic-psychology","Forensic Psychology and Psychology & Law","Psychology","Advanced","Explore the application of psychological science to legal questions, memory evidence, investigative interviewing, assessment, rehabilitation, and prevention.",[makeModule("forensic-foundations","Module 1: Foundations and Legal Evidence","Understand the field and the standards for evaluating psychological evidence.",["Define the scope of forensic psychology.","Explain how psychological science informs legal questions.","Identify ethical responsibilities and limits."],[buildAcademicLesson({"id":"forensic-foundations-law","title":"Foundations of Forensic Psychology and Psychology & Law","description":"How psychological science informs legal questions while respecting the limits of evidence.","vocabulary":["Forensic psychology","Legal psychology","Expert witness","Admissibility","Ecological validity"],"introduction":"Forensic psychology applies psychological research and professional practice to questions arising in legal settings. The field includes assessment, consultation, research, and the study of how people think, remember, decide, and behave within legal systems.","sections":[{"title":"Scope of the field","paragraphs":["Forensic psychologists may work in assessment, treatment, research, consultation, correctional settings, and policy. Legal psychology also studies how psychological processes influence investigations, trials, and legal decision-making."]},{"title":"Science and legal questions","paragraphs":["Legal systems ask questions about evidence, responsibility, reliability, and risk. Psychological science can inform these questions, but scientific conclusions must be translated carefully and must not claim more certainty than the methods support."]},{"title":"Professional boundaries","paragraphs":["Forensic work requires competence, impartiality, clear communication, and awareness of the difference between clinical and forensic roles. An expert's responsibility is to explain evidence and limitations, not to advocate for a preferred legal outcome."]}],"example":"A psychologist asked to explain memory evidence describes what research supports, what remains uncertain, and why one person's recollection cannot be treated as a perfect recording.","question":"What is a central responsibility of a forensic psychologist serving as an expert?","options":["Advocate for whichever side hired them.","Explain relevant psychological evidence and its limitations impartially.","Guarantee the legal outcome.","Replace the court's decision-making role."],"answer":1,"explanation":"Forensic experts should provide competent, impartial explanations and communicate uncertainty and limitations.","objectives":["Explain the central concepts in Foundations of Forensic Psychology and Psychology & Law.","Interpret relevant forensic psychology research and its limitations.","Apply ethical and evidence-informed reasoning to a legal or service scenario."],"takeaways":["Forensic conclusions should be grounded in appropriate evidence and clearly defined questions.","Psychological findings are probabilistic and must be interpreted with context and limitations.","Ethical practice prioritizes impartiality, dignity, transparency, and fairness."]}),buildAcademicLesson({"id":"eyewitness-memory-identification","title":"Eyewitness Memory, Identification, and Reliability","description":"How memory processes and investigative conditions influence eyewitness evidence.","vocabulary":["Eyewitness memory","Encoding","Retrieval","Misinformation effect","Lineup procedure"],"introduction":"Eyewitness evidence can be important in investigations, but memory is reconstructive rather than a perfect recording. Psychological research examines how information is encoded, stored, retrieved, and influenced by later experiences.","sections":[{"title":"Memory processes","paragraphs":["Attention and encoding conditions influence what information is initially noticed. Retrieval can be affected by stress, time, suggestion, expectations, and information encountered after an event. Confidence and accuracy are related in complex ways and should not be treated as identical."]},{"title":"Post-event information","paragraphs":["The misinformation effect describes how later misleading information can alter reports of memory. Interview wording, co-witness discussion, media exposure, and feedback can influence recollection and confidence."]},{"title":"Procedural safeguards","paragraphs":["Fair identification procedures use neutral instructions, appropriate lineup construction, careful documentation, and confidence statements recorded before feedback. Investigators should preserve the original account and avoid leading questions."]}],"example":"An investigator records a witness's initial description before showing any lineup and documents the witness's confidence in their own words.","question":"Which practice best protects the reliability of an eyewitness identification?","options":["Tell the witness which person investigators suspect.","Use neutral instructions and document the initial confidence statement before feedback.","Repeat suggestive questions until the witness is certain.","Discuss other witnesses' identifications first."],"answer":1,"explanation":"Neutral procedures and contemporaneous documentation reduce avoidable suggestion and preserve the witness's initial report.","objectives":["Explain the central concepts in Eyewitness Memory, Identification, and Reliability.","Interpret relevant forensic psychology research and its limitations.","Apply ethical and evidence-informed reasoning to a legal or service scenario."],"takeaways":["Forensic conclusions should be grounded in appropriate evidence and clearly defined questions.","Psychological findings are probabilistic and must be interpreted with context and limitations.","Ethical practice prioritizes impartiality, dignity, transparency, and fairness."]})]),makeModule("forensic-memory-investigation","Module 2: Memory and Investigative Decision-Making","Examine eyewitness memory, interviewing, and the reliability of statements.",["Explain reconstructive memory and suggestion.","Compare information-gathering interview practices.","Identify safeguards against decision bias."],[buildAcademicLesson({"id":"investigative-interviewing-confessions","title":"Investigative Interviewing, Confessions, and Decision Bias","description":"Research on information-gathering interviews, memory, and the risks of unreliable admissions.","vocabulary":["Investigative interviewing","Open-ended question","Confirmation bias","False confession","Corroboration"],"introduction":"Investigative interviewing research examines how questions, social pressure, memory, and decision-making affect the information people provide. Information-gathering approaches prioritize accurate accounts and testable details rather than assuming that a confession is automatically reliable.","sections":[{"title":"Interview structure","paragraphs":["Open-ended prompts allow people to describe events in their own words. Clear follow-up questions can clarify details without introducing facts or implying the answer expected by the interviewer."]},{"title":"Decision-making risks","paragraphs":["Confirmation bias can lead investigators to interpret ambiguous information in ways that support an early theory. Pressure, fatigue, misunderstanding, and situational vulnerability can also affect the reliability of statements."]},{"title":"Corroboration and safeguards","paragraphs":["A statement should be evaluated alongside independent evidence, the conditions under which it was obtained, and alternative explanations. Recording procedures, access to appropriate support, and transparent documentation strengthen accountability."]}],"example":"An interviewer begins with an open invitation to describe an event, records the response, and checks important details against independent evidence.","question":"What is the strongest reason to seek independent corroboration of a confession?","options":["A confession is always unreliable.","Corroboration helps test whether the statement is supported by evidence independent of the statement itself.","Corroboration replaces the need to examine interview conditions.","A statement becomes accurate when repeated."],"answer":1,"explanation":"Independent corroboration helps evaluate reliability and guards against treating an admission as self-validating.","objectives":["Explain the central concepts in Investigative Interviewing, Confessions, and Decision Bias.","Interpret relevant forensic psychology research and its limitations.","Apply ethical and evidence-informed reasoning to a legal or service scenario."],"takeaways":["Forensic conclusions should be grounded in appropriate evidence and clearly defined questions.","Psychological findings are probabilistic and must be interpreted with context and limitations.","Ethical practice prioritizes impartiality, dignity, transparency, and fairness."]})]),makeModule("forensic-assessment-prevention","Module 3: Assessment, Rehabilitation, and Prevention","Evaluate forensic assessment, risk research, support, and prevention.",["Interpret forensic assessment evidence.","Explain the limits of risk estimates.","Evaluate rehabilitation and prevention ethically."],[buildAcademicLesson({"id":"forensic-assessment-expert-evidence","title":"Forensic Assessment, Psychological Testing, and Expert Evidence","description":"How structured assessment and careful communication support legal decision-making.","vocabulary":["Forensic assessment","Psychometrics","Structured professional judgment","Expert testimony","Base rate"],"introduction":"Forensic assessment addresses a defined legal or service question using methods appropriate to that purpose. It may involve interviews, records, validated instruments, behavioral information, and collateral sources, depending on the referral question and professional standards.","sections":[{"title":"Assessment planning","paragraphs":["A sound assessment begins by clarifying the referral question, the limits of available information, the relevant population, and the intended use of findings. Measures should be appropriate for the question and the person being assessed."]},{"title":"Interpreting results","paragraphs":["Reliability, validity, response style, cultural context, and base rates affect interpretation. A score should not be treated as a complete description of a person or as a guarantee of future behavior."]},{"title":"Communicating evidence","paragraphs":["Expert reports distinguish observations, test results, inferences, and limitations. Clear explanations avoid jargon where possible and distinguish scientific conclusions from legal determinations."]}],"example":"An expert report explains what a test can measure, why it was selected, and what conclusions cannot be drawn from its score.","question":"Why should a forensic assessment report distinguish observations from inferences?","options":["To make the report longer.","To show which statements are directly supported by information and which involve interpretation.","To avoid discussing limitations.","To guarantee that a court accepts the opinion."],"answer":1,"explanation":"Separating observations from inferences makes reasoning transparent and allows readers to evaluate the strength of conclusions.","objectives":["Explain the central concepts in Forensic Assessment, Psychological Testing, and Expert Evidence.","Interpret relevant forensic psychology research and its limitations.","Apply ethical and evidence-informed reasoning to a legal or service scenario."],"takeaways":["Forensic conclusions should be grounded in appropriate evidence and clearly defined questions.","Psychological findings are probabilistic and must be interpreted with context and limitations.","Ethical practice prioritizes impartiality, dignity, transparency, and fairness."]}),buildAcademicLesson({"id":"risk-assessment-rehabilitation","title":"Risk Assessment, Rehabilitation, and Evidence-Based Practice","description":"How researchers evaluate risk-related evidence and support fair, individualized decisions.","vocabulary":["Risk assessment","Protective factor","Dynamic factor","Structured professional judgment","Recidivism"],"introduction":"Forensic risk research studies factors associated with outcomes in defined populations and contexts. Risk estimates are probabilistic, not certainties about an individual, and should be used only for appropriate purposes with safeguards against bias and misuse.","sections":[{"title":"Risk and protective factors","paragraphs":["Static factors describe historical information that does not change, while dynamic factors may change over time. Protective factors and strengths can inform support planning. No single factor determines an individual's future."]},{"title":"Assessment approaches","paragraphs":["Structured professional judgment uses defined evidence-informed domains while allowing trained professionals to consider relevant context. Tools require validation for the populations and purposes in which they are used."]},{"title":"Rehabilitation and evaluation","paragraphs":["Rehabilitation research evaluates whether interventions improve relevant outcomes, for whom, and under what conditions. Fair practice monitors implementation, access, unintended effects, and the possibility that measures perform differently across groups."]}],"example":"A review team evaluates whether a support program improves outcomes over time and whether its results are consistent across the groups it serves.","question":"Which statement best describes a risk assessment result?","options":["It guarantees what one person will do.","It is a probabilistic estimate that must be interpreted within its validation context and limitations.","It replaces individualized professional judgment.","It is independent of the population in which it was developed."],"answer":1,"explanation":"Risk estimates describe probabilities in defined contexts and must not be treated as deterministic predictions.","objectives":["Explain the central concepts in Risk Assessment, Rehabilitation, and Evidence-Based Practice.","Interpret relevant forensic psychology research and its limitations.","Apply ethical and evidence-informed reasoning to a legal or service scenario."],"takeaways":["Forensic conclusions should be grounded in appropriate evidence and clearly defined questions.","Psychological findings are probabilistic and must be interpreted with context and limitations.","Ethical practice prioritizes impartiality, dignity, transparency, and fairness."]}),buildAcademicLesson({"id":"victimology-prevention-ethics","title":"Victimology, Prevention, and Ethical Legal Practice","description":"How research centers affected people, prevention, access to support, and ethical systems.","vocabulary":["Victimology","Trauma-informed practice","Secondary victimization","Prevention science","Procedural justice"],"introduction":"Victimology studies experiences and consequences of victimization, responses by institutions, and ways to improve support and prevention. Responsible scholarship recognizes people's dignity, avoids sensationalism, and does not reduce individuals to the events they have experienced.","sections":[{"title":"Understanding impact and context","paragraphs":["Research considers psychological, social, developmental, and practical effects, while recognizing that people respond differently. Support needs are shaped by context, access to resources, and how institutions respond."]},{"title":"Prevention and support","paragraphs":["Prevention science evaluates strategies that reduce risk and strengthen protective conditions. Trauma-informed practice emphasizes safety, choice, collaboration, trust, and empowerment without assuming that every person has the same needs."]},{"title":"Ethics and procedural justice","paragraphs":["Ethical legal practice respects autonomy, privacy, fairness, and access to understandable information. Procedural justice concerns whether people experience decision-making processes as respectful, neutral, and trustworthy."]}],"example":"A service organization evaluates whether its referral process is accessible, respectful, confidential, and responsive to different support needs.","question":"Which principle is most consistent with trauma-informed practice?","options":["Assume every person responds to an experience in the same way.","Prioritize choice, safety, collaboration, and respect for individual needs.","Require people to share more information than necessary.","Treat privacy as optional."],"answer":1,"explanation":"Trauma-informed practice emphasizes safety, choice, collaboration, trust, and respect for individual variation.","objectives":["Explain the central concepts in Victimology, Prevention, and Ethical Legal Practice.","Interpret relevant forensic psychology research and its limitations.","Apply ethical and evidence-informed reasoning to a legal or service scenario."],"takeaways":["Forensic conclusions should be grounded in appropriate evidence and clearly defined questions.","Psychological findings are probabilistic and must be interpreted with context and limitations.","Ethical practice prioritizes impartiality, dignity, transparency, and fairness."]})])]);


  /*
   * RESEARCH INTEGRITY AND OPEN SCIENCE
   *
   * Advanced course on transparent research practice, measurement,
   * missing data, Bayesian reasoning, and evidence synthesis.
   */
  const researchIntegrity = makeCourse(
    "research-integrity-open-science",
    "Research Integrity and Open Science",
    "Research Methods",
    "Advanced",
    "Study transparent research practice, reproducibility, measurement fairness, responsible missing-data analysis, Bayesian evidence, and publication bias.",
    [
      makeModule(
        "research-transparency",
        "Module 1: Transparent and Reproducible Research",
        "Plan, document, and communicate research decisions transparently.",
        [
          "Distinguish confirmatory plans from exploratory analyses.",
          "Describe reproducible workflows and responsible data stewardship."
        ],
        [
          makeLesson(
            "preregistration-registered-reports",
            "Preregistration and Registered Reports",
            "Understand how researchers make planned methods and analytic decisions visible before interpreting outcomes.",
            [
              "Explain the purpose and limits of preregistration.",
              "Distinguish confirmatory analyses from exploratory analyses.",
              "Describe how registered reports change the timing of peer review."
            ],
            ["Preregistration", "Registered report", "Confirmatory analysis", "Exploratory analysis", "Researcher degrees of freedom"],
            "Scientific research requires judgment at many stages. Decisions about exclusions, measures, outcomes, and statistical models can influence findings. Preregistration and registered reports make important decisions more transparent, helping readers understand which analyses were planned in advance and which emerged during the research process.",
            [
              {
                title: "Preregistration as a time-stamped plan",
                paragraphs: [
                  "A preregistration records a research question, hypotheses, design, measures, sample-size rationale, exclusion rules, and planned analyses before researchers examine the relevant outcome data. A useful plan is specific enough that another researcher can identify what was intended, while acknowledging that some decisions may need to change.",
                  "Preregistration does not guarantee a good design, eliminate bias, or make a study correct. Its value is that it creates a public record of intentions. Researchers should explain deviations, amendments, and unforeseen circumstances rather than quietly rewriting the original plan."
                ]
              },
              {
                title: "Confirmatory and exploratory reasoning",
                paragraphs: [
                  "Confirmatory analyses test predictions specified before the outcome data are examined. Exploratory analyses investigate patterns, develop hypotheses, or examine unexpected results. Both can be scientifically useful, but they answer different questions and should be labelled accurately.",
                  "An exploratory result can motivate a future confirmatory study. Re-labelling an analysis as planned after seeing the results obscures the distinction and can exaggerate how strongly the evidence supports the original prediction."
                ]
              },
              {
                title: "Registered reports",
                paragraphs: [
                  "In a registered-report publication model, a journal reviews a research question and proposed methods before the results are known. When a protocol receives in-principle acceptance, publication is generally based on the importance of the question and the quality of the proposed method, provided the approved plan is followed and reporting requirements are met.",
                  "This approach can reduce incentives to favour surprising or statistically significant outcomes. It does not remove the need for careful execution, transparent reporting, or critical evaluation of the final evidence."
                ]
              }
            ],
            "A team plans a study of retrieval practice. Before collecting outcome data, it records the primary hypothesis, sample-size rationale, outcome measure, exclusion criteria, and analysis plan. After noticing an unexpected pattern, the team reports that additional analysis as exploratory and explains how it arose.",
            [
              "Preregistration records planned research decisions before outcome analysis.",
              "Confirmatory and exploratory analyses are both useful but support different claims.",
              "Deviations from a plan should be documented and explained.",
              "Registered reports review methods before results are known."
            ],
            {
              prompt: "A researcher notices an unexpected association after inspecting the data. What is the most transparent way to report it?",
              options: [
                "Describe it as a preregistered hypothesis.",
                "Omit it because exploratory results have no scientific value.",
                "Label it as exploratory and explain how the analysis was developed.",
                "Change the original preregistration without documenting the change."
              ],
              answer: 2,
              explanation: "Exploratory findings can generate valuable hypotheses, but their origin should be reported accurately rather than presented as a prediction made before data inspection."
            }
          ),
          makeLesson(
            "reproducible-workflows-open-materials",
            "Reproducible Workflows and Responsible Open Materials",
            "Learn how documentation, code, data stewardship, and version control support research reproducibility.",
            [
              "Explain reproducibility and distinguish it from related concepts.",
              "Identify core components of a documented analysis workflow.",
              "Describe ethical limits on sharing research materials and data."
            ],
            ["Reproducible workflow", "Data provenance", "Codebook", "FAIR data principles", "Data minimization"],
            "A research result is easier to evaluate when the path from question to conclusion is documented. Reproducible workflows allow a researcher or qualified reviewer to understand how data were processed and how reported results were produced. Open science encourages useful sharing, but openness must be balanced with privacy, consent, security, and legal obligations.",
            [
              {
                title: "Reproducibility and related concepts",
                paragraphs: [
                  "Terminology varies across disciplines, but reproducibility commonly refers to obtaining consistent results when the same data and analytic procedures are used again. Replication usually involves collecting new data to examine whether a finding is observed again. Both are important, and neither is guaranteed by simply sharing a spreadsheet or code file.",
                  "A reproducible workflow records the sequence of data preparation, analysis, and reporting steps. It should make clear which files are raw, which are processed, what software or package versions were used, and how each output was generated."
                ]
              },
              {
                title: "Documentation and provenance",
                paragraphs: [
                  "A codebook explains variables, labels, coding rules, units, and missing-value conventions. Data provenance records where information came from and how it changed over time. Version control helps document changes to code, documents, and analytic decisions so that collaborators can identify when and why a change occurred.",
                  "A well-organized project separates source data from derived files, avoids undocumented manual edits, and includes a readme that explains the folder structure and steps needed to reproduce the analysis. These practices also help a future researcher understand work after the original team has moved on."
                ]
              },
              {
                title: "Responsible openness",
                paragraphs: [
                  "FAIR data principles encourage research outputs to be findable, accessible under appropriate conditions, interoperable, and reusable. FAIR does not mean that every dataset must be openly downloadable. Access controls, data-use agreements, controlled repositories, and secure analysis environments may be necessary.",
                  "Data minimization means collecting and retaining only information needed for a legitimate purpose. Researchers must consider informed consent, identifiability, sensitive attributes, retention periods, and the risk that apparently anonymous records could be linked to other information."
                ]
              }
            ],
            "A team shares its analysis code, a codebook, software details, and a synthetic example dataset. The original participant-level file remains in an approved restricted environment because consent and privacy obligations do not permit unrestricted public release.",
            [
              "Reproducibility depends on transparent records of data processing and analysis.",
              "Codebooks and provenance records explain what variables mean and how files changed.",
              "Version control helps make analytic changes traceable.",
              "Responsible open science respects privacy, consent, security, and data minimization."
            ],
            {
              prompt: "Which practice best combines reproducibility with participant privacy?",
              options: [
                "Publish all raw participant records without checking consent.",
                "Share documented code and non-identifying materials while restricting sensitive data appropriately.",
                "Delete the analysis code after the article is accepted.",
                "Keep undocumented manual changes in a private spreadsheet."
              ],
              answer: 1,
              explanation: "Transparent code and documentation can support reproducibility while access controls protect participant information where unrestricted sharing is not justified."
            }
          )
        ]
      ),
      makeModule(
        "measurement-and-data-quality",
        "Module 2: Measurement Fairness and Data Quality",
        "Evaluate whether measures support appropriate comparisons and how missing data affect conclusions.",
        [
          "Explain measurement invariance and differential item functioning.",
          "Compare common missing-data mechanisms and responsible analytic responses."
        ],
        [
          makeLesson(
            "measurement-invariance-fair-assessment",
            "Measurement Invariance and Fair Assessment",
            "Examine whether a measure represents a construct comparably across groups or occasions.",
            [
              "Define measurement invariance and its main levels.",
              "Explain the purpose of differential item functioning analysis.",
              "Describe why group comparisons require measurement evidence."
            ],
            ["Measurement invariance", "Configural invariance", "Metric invariance", "Scalar invariance", "Differential item functioning"],
            "Psychological measures are used to compare people, groups, and changes over time. Such comparisons are meaningful only when the measure functions appropriately for the intended purpose. Measurement invariance research asks whether a measurement model has a sufficiently similar structure across groups or occasions, rather than assuming that identical questions necessarily measure a construct in the same way.",
            [
              {
                title: "The levels of measurement invariance",
                paragraphs: [
                  "Configural invariance examines whether the same general factor pattern is supported across groups. Metric invariance examines whether factor loadings are sufficiently comparable, supporting comparisons of relationships involving the latent construct. Scalar invariance examines whether item intercepts are sufficiently comparable and is commonly relevant to interpreting latent-mean differences.",
                  "These levels build on different assumptions. Evidence for one level does not automatically establish every stronger level. Researchers should report the model, estimation method, fit evidence, decision criteria, and any partial-invariance decisions rather than treating a single index as a universal pass-or-fail rule."
                ]
              },
              {
                title: "Differential item functioning",
                paragraphs: [
                  "Differential item functioning occurs when people from different groups who have the same level of the underlying construct have different probabilities of responding to a particular item in a specified way. It can signal that an item behaves differently after accounting for the construct being measured.",
                  "An item flagged for differential functioning is not automatically biased in every setting. Researchers need to examine the item wording, context, construct definition, sample, statistical method, and substantive meaning before deciding how it should be interpreted or revised."
                ]
              },
              {
                title: "Fair interpretation and context",
                paragraphs: [
                  "Measurement invariance supports some cross-group comparisons, but statistical evidence alone does not establish that a measure is culturally fair, accessible, or appropriate for every purpose. Content validity, translation quality, response processes, sampling, and the consequences of decisions also matter.",
                  "Fair assessment is an ongoing process. Researchers should describe the population in which a measure was evaluated, avoid extending results beyond the evidence, and examine whether interpretation changes across contexts or groups."
                ]
              }
            ],
            "A research team wants to compare average scores on a translated well-being questionnaire across two language groups. Before interpreting a mean difference, the team evaluates whether the factor structure and relevant item parameters are sufficiently comparable and examines items that may function differently.",
            [
              "Measurement invariance concerns comparability of a measure across groups or occasions.",
              "Configural, metric, and scalar invariance address progressively different constraints.",
              "Differential item functioning identifies item-level differences conditional on the measured construct.",
              "Fair interpretation requires substantive, cultural, and methodological judgment in addition to model fit."
            ],
            {
              prompt: "Which level of invariance is most directly concerned with comparable item intercepts?",
              options: [
                "Configural invariance.",
                "Metric invariance.",
                "Scalar invariance.",
                "Test-retest reliability."
              ],
              answer: 2,
              explanation: "Scalar invariance constrains item intercepts, which is especially relevant when researchers interpret latent-mean differences."
            }
          ),
          makeLesson(
            "missing-data-mechanisms-responsible-analysis",
            "Missing Data Mechanisms and Responsible Analysis",
            "Understand why observations are missing and how missingness can influence estimates and uncertainty.",
            [
              "Distinguish MCAR, MAR, and MNAR mechanisms.",
              "Explain why complete-case analysis may be biased or inefficient.",
              "Describe the role and limits of imputation and sensitivity analysis."
            ],
            ["Missing completely at random", "Missing at random", "Missing not at random", "Missingness mechanism", "Multiple imputation", "Sensitivity analysis"],
            "Missing observations are common in psychological and social research. A missing value is not simply an empty cell: the process that produced it can influence estimates, precision, and interpretation. Responsible analysis begins by describing the extent and pattern of missingness, considering plausible mechanisms, and explaining the assumptions behind any method used.",
            [
              {
                title: "Three broad missing-data mechanisms",
                paragraphs: [
                  "Missing completely at random (MCAR) means that the probability an observation is missing is unrelated to observed or unobserved data. Missing at random (MAR) means that missingness may depend on observed information but not on the missing value itself after conditioning on the observed data included in the model. Missing not at random (MNAR) means that missingness still depends on unobserved information, including the unobserved value, after that conditioning.",
                  "These mechanisms describe assumptions about a data-generating process. They are not labels that can usually be established with certainty from a single statistical test. Researchers should use study knowledge, observed patterns, and sensitivity analyses to assess how plausible different assumptions may be."
                ]
              },
              {
                title: "Consequences of ignoring missingness",
                paragraphs: [
                  "Complete-case analysis discards any record with a missing value on variables required for a particular analysis. Under some conditions it can produce unbiased estimates, but it may reduce statistical power and can introduce bias when the missingness process is related to relevant variables.",
                  "Simple replacement methods, such as filling every missing value with a mean, generally understate uncertainty and can distort relationships. The appropriate response depends on the research question, design, variables, and assumptions rather than on a one-size-fits-all rule."
                ]
              },
              {
                title: "Imputation and sensitivity analysis",
                paragraphs: [
                  "Multiple imputation creates several plausible completed datasets, analyzes each one, and combines results while accounting for variation between imputations. Its validity depends on an appropriate imputation model, relevant auxiliary variables, and assumptions about the missingness process.",
                  "Sensitivity analysis asks whether conclusions change under alternative plausible assumptions, including scenarios in which missingness may depend on unobserved values. Researchers should report the amount and pattern of missing data, the method used, the variables included, and limitations that remain."
                ]
              }
            ],
            "In a longitudinal study, participants with fewer observed follow-up visits differ on measured baseline characteristics. Analysts describe missingness, include relevant observed predictors in an imputation model when justified, and examine whether conclusions change under alternative assumptions about unobserved outcomes.",
            [
              "MCAR, MAR, and MNAR refer to different assumptions about why values are missing.",
              "Missingness mechanisms cannot usually be classified with certainty from a simple test.",
              "Complete-case analysis and simple mean replacement can create problems.",
              "Multiple imputation and sensitivity analysis require explicit assumptions and transparent reporting."
            ],
            {
              prompt: "What does MAR mean in a missing-data model?",
              options: [
                "Missingness may depend on observed data but not on the missing value after conditioning on included observed information.",
                "Every missing value is caused by random typographical errors.",
                "Missingness always depends directly on the unobserved value.",
                "Researchers can safely delete every incomplete record."
              ],
              answer: 0,
              explanation: "Under MAR, missingness may be associated with observed information, but after conditioning on the observed variables in the model, it does not depend on the unobserved value."
            }
          )
        ]
      ),
      makeModule(
        "evidence-and-publication",
        "Module 3: Bayesian Evidence and Research Synthesis",
        "Interpret uncertainty, compare evidence, and understand selection processes in published research.",
        [
          "Explain Bayesian updating and posterior predictive evaluation.",
          "Identify publication and reporting processes that can distort the research record."
        ],
        [
          makeLesson(
            "bayesian-evidence-updating",
            "Bayesian Evidence Updating",
            "Explore how prior information and observed data combine to update uncertainty about hypotheses or parameters.",
            [
              "Explain the roles of prior distributions, likelihoods, and posterior distributions.",
              "Interpret posterior predictive checks and prior sensitivity.",
              "Distinguish Bayesian updating from a frequentist p-value."
            ],
            ["Bayesian updating", "Likelihood function", "Posterior distribution", "Posterior predictive check", "Bayes factor"],
            "Statistical reasoning is not limited to one framework. Bayesian inference describes how uncertainty about a parameter or hypothesis can be updated by combining prior information with a model for the observed data. Its conclusions depend on the question, likelihood, prior assumptions, model adequacy, and the way uncertainty is communicated.",
            [
              {
                title: "Prior, likelihood, and posterior",
                paragraphs: [
                  "A prior distribution represents uncertainty about a parameter or hypothesis before considering the current data within the stated model. The likelihood describes how compatible different parameter values are with the observed data under that model. The posterior distribution combines the prior and likelihood using Bayes' rule.",
                  "A posterior distribution is not simply a probability that a fixed parameter has changed. It describes uncertainty conditional on the model, prior, and observed information. Different defensible priors may yield different results, especially when data are limited or weakly informative."
                ]
              },
              {
                title: "Model checking and sensitivity",
                paragraphs: [
                  "Posterior predictive checks compare features of data generated under the fitted model with features of the observed data. They can reveal aspects of model misfit, though no single check proves that a model is correct. Researchers should also examine whether conclusions are sensitive to reasonable alternative priors and modeling decisions.",
                  "A Bayes factor compares how well two specified models predict the observed data, averaging over their parameter priors. It is not interchangeable with a p-value, and it depends on the models and prior distributions being compared."
                ]
              },
              {
                title: "Communicating Bayesian results",
                paragraphs: [
                  "Researchers can report posterior intervals, probabilities for substantively defined regions, predicted outcomes, and model comparisons. Reports should state the prior choices, likelihood, computational method, checks, and assumptions needed to interpret the results.",
                  "Bayesian methods do not remove uncertainty or guarantee an objective answer. They make the role of prior assumptions explicit and provide a coherent framework for updating uncertainty when the model is appropriate."
                ]
              }
            ],
            "A researcher estimates the association between a learning strategy and task performance. The analysis reports the prior, posterior interval, sensitivity to alternative priors, and a posterior predictive check rather than presenting one posterior estimate as certain.",
            [
              "Bayesian updating combines a prior distribution with a likelihood to obtain a posterior.",
              "Posterior conclusions are conditional on the specified model and prior assumptions.",
              "Posterior predictive checks can reveal aspects of model misfit.",
              "Bayes factors compare specified models and are not p-values."
            ],
            {
              prompt: "Which statement best describes a posterior distribution?",
              options: [
                "A distribution that summarizes uncertainty after combining a prior and likelihood under a model.",
                "A list of observations collected before a study begins.",
                "A guarantee that a research hypothesis is true.",
                "A value that is independent of model and prior assumptions."
              ],
              answer: 0,
              explanation: "The posterior combines prior information and the likelihood of the observed data, conditional on the specified model."
            }
          ),
          makeLesson(
            "publication-bias-evidence-synthesis",
            "Publication Bias and Evidence Synthesis",
            "Evaluate how selective dissemination and study differences affect reviews and meta-analytic conclusions.",
            [
              "Explain publication bias and selective outcome reporting.",
              "Describe small-study effects and their possible explanations.",
              "Identify safeguards for systematic reviews and meta-analyses."
            ],
            ["Selective reporting", "Small-study effects", "Publication bias", "Multiverse analysis", "Robustness check"],
            "The published research literature is not a neutral sample of every study conducted. Decisions about which studies are submitted, accepted, reported, or emphasized can influence the evidence base. Systematic reviews and meta-analyses can organize findings, but their conclusions depend on the quality, completeness, comparability, and selection of the studies they include.",
            [
              {
                title: "Selection in the research record",
                paragraphs: [
                  "Publication bias occurs when the probability that a study becomes publicly available is related to the direction, magnitude, or statistical significance of its findings. Selective reporting can also occur within a published study when only some measured outcomes or analyses are emphasized.",
                  "A literature review based only on visible published results may overstate the consistency or magnitude of an effect. Researchers should consider registries, protocols, dissertations, reports, preprints, and other appropriate sources while evaluating the quality and relevance of each record."
                ]
              },
              {
                title: "Small-study effects and heterogeneity",
                paragraphs: [
                  "Small-study effects describe situations in which smaller studies tend to report different or larger effects than larger studies. Publication bias is one possible explanation, but differences in study quality, populations, intervention intensity, measurement, and sampling variation may also contribute.",
                  "Heterogeneity refers to variation in results across studies. A pooled estimate does not make studies identical, and a mean effect may obscure important differences in design or population. Analysts should investigate heterogeneity and avoid treating a single summary statistic as universally applicable."
                ]
              },
              {
                title: "Transparent evidence synthesis",
                paragraphs: [
                  "A systematic review specifies an explicit question, eligibility criteria, search approach, screening process, extraction plan, and method for evaluating study quality or risk of bias. A meta-analysis statistically combines results when doing so is meaningful and defensible.",
                  "Sensitivity analyses examine whether conclusions change under reasonable alternative decisions, such as eligibility rules or analytic models. Reviewers should document search dates, report exclusions transparently, assess missing evidence where possible, and distinguish the strength of the evidence from the precision of a pooled estimate."
                ]
              }
            ],
            "A review team finds that small studies report larger associations than several later, larger studies. Instead of assuming publication bias is the only explanation, the team checks study design, population differences, measurement, risk of bias, and the sensitivity of the pooled estimate.",
            [
              "Publication bias can make the available literature unrepresentative of all conducted research.",
              "Selective reporting can distort the record within individual studies.",
              "Small-study effects have several possible explanations and require careful assessment.",
              "Systematic reviews should use transparent protocols and investigate heterogeneity and sensitivity."
            ],
            {
              prompt: "Why should reviewers avoid interpreting every small-study effect as proof of publication bias?",
              options: [
                "Smaller studies are always more accurate.",
                "Small-study effects can also reflect differences in study quality, design, populations, or sampling variation.",
                "Publication bias cannot influence scientific knowledge.",
                "A pooled estimate automatically corrects for study differences."
              ],
              answer: 1,
              explanation: "Publication bias is one possible cause, but study differences and sampling variation can also produce small-study effects."
            }
          )
        ]
      )
    ]
  );

  /*
   * CORCON RESEARCH INSTITUTE CURRICULUM
   *
   * Research-level courses extend the foundational curriculum with
   * methods, quantitative reasoning, and prevention-science application.
   * Existing course, module, and lesson identifiers remain unchanged.
   */
  const CORCON_RESEARCH_READINGS = {
    "advanced-research-methods": [
      { title: "Standards for Educational and Psychological Testing", citation: "American Educational Research Association, American Psychological Association, & National Council on Measurement in Education. (2014).", url: "https://www.testingstandards.net/", note: "Reference framework for validity, reliability, fairness, and responsible score interpretation." },
      { title: "Causal diagrams for epidemiologic research", citation: "Greenland, S., Pearl, J., & Robins, J. M. (1999). Epidemiology, 10(1), 37-48.", url: "https://doi.org/10.1097/00001648-199901000-00008", note: "A foundational treatment of causal diagrams and the assumptions behind covariate adjustment." },
      { title: "Best Practices for Mixed Methods Research in the Health Sciences", citation: "National Institutes of Health, Office of Behavioral and Social Sciences Research.", url: "https://obssr.od.nih.gov/training/online-training-resources/mixed-methods-research", note: "Guidance on planning, integrating, and reporting qualitative and quantitative research strands." },
      { title: "EQUATOR Network reporting guidelines", citation: "Enhancing the QUAlity and Transparency Of health Research.", url: "https://www.equator-network.org/", note: "A directory of reporting guidance matched to research design and study type." },
      { title: "Mixed Methods Research Video Library", citation: "University of Michigan Mixed Methods Program.", url: "https://www.mixedmethods.org/videos.html", note: "Open lecture collection covering mixed-methods design, integration, sampling, quality, and publication. Use the specific lecture that matches the lesson." },
      { title: "Research Methods: Online Videos", citation: "University of Central Florida Libraries.", url: "https://guides.ucf.edu/c.php?g=78295&p=512254", note: "Curated instructional videos on experimental design, hypotheses, sampling, and research methods." },
      { title: "Research Methods in Practice: Author Videos", citation: "SAGE Publications, Remler and Van Ryzin, third edition.", url: "https://edge.sagepub.com/remler3e/student-resources-0/chapter-15/author-videos", note: "Examples and lectures on experimental, quasi-experimental, and causal research designs." }
    ],
    "quantitative-analysis-modeling": [
      { title: "The ASA Statement on p-Values: Context, Process, and Purpose", citation: "Wasserstein, R. L., & Lazar, N. A. (2016). The American Statistician, 70(2), 129-133.", url: "https://doi.org/10.1080/00031305.2016.1154108", note: "Explains how p-values should and should not be interpreted in scientific reporting." },
      { title: "Calculating and reporting effect sizes to facilitate cumulative science", citation: "Lakens, D. (2013). Frontiers in Psychology, 4, 863.", url: "https://doi.org/10.3389/fpsyg.2013.00863", note: "Practical discussion of effect sizes, uncertainty, and transparent reporting." },
      { title: "Multiple imputation for missing data in epidemiological and clinical research", citation: "Sterne, J. A. C., et al. (2009). BMJ, 338, b2393.", url: "https://doi.org/10.1136/bmj.b2393", note: "Explains missing-data assumptions and the use of multiple imputation." },
      { title: "Cochrane Handbook for Systematic Reviews of Interventions", citation: "Cochrane Collaboration. Current online edition.", url: "https://training.cochrane.org/handbook/current", note: "Methods guidance for systematic reviews, synthesis, bias assessment, and meta-analysis." },
      { title: "PRISMA 2020 statement", citation: "Page, M. J., et al. (2021). BMJ, 372, n71.", url: "https://doi.org/10.1136/bmj.n71", note: "Reporting guideline for systematic reviews and evidence syntheses." },
      { title: "Fitting Statistical Models to Data with Python", citation: "Michigan Online, University of Michigan.", url: "https://online.umich.edu/courses/fitting-statistical-models-to-data-with-python/", note: "Course lectures and labs introduce linear and logistic regression, multilevel models, model interpretation, and Bayesian approaches." },
      { title: "Training Statistics Lectures", citation: "The Data Analysis Group, University of Dundee.", url: "https://dag.compbio.dundee.ac.uk/training_statistics_lectures.html", note: "Lecture recordings and slides on confidence intervals, hypothesis testing, t-tests, ANOVA, statistical power, multiple testing, and linear models." },
      { title: "Stata Video Tutorials", citation: "StataCorp.", url: "https://www.stata.com/links/video-tutorials/", note: "Public tutorial collection covering regression, categorical outcomes, Bayesian analysis, and model interpretation." }
    ],
    "prevention-science-program-evaluation": [
      { title: "Outcomes for Implementation Research: Conceptual Distinctions, Measurement Challenges, and Research Agenda", citation: "Proctor, E., et al. (2011). Administration and Policy in Mental Health, 38, 65-76.", url: "https://doi.org/10.1007/s10488-010-0319-7", note: "Defines implementation outcomes such as acceptability, adoption, appropriateness, feasibility, fidelity, and sustainability." },
      { title: "Process evaluation of complex interventions: Medical Research Council guidance", citation: "Moore, G. F., et al. (2015). BMJ, 350, h1258.", url: "https://doi.org/10.1136/bmj.h1258", note: "Guidance for evaluating implementation, mechanisms, and context in complex interventions." },
      { title: "Developing and evaluating complex interventions: Updating Medical Research Council guidance", citation: "Skivington, K., et al. (2021). BMJ, 374, n2061.", url: "https://doi.org/10.1136/bmj.n2061", note: "Framework for intervention development, feasibility, evaluation, and implementation." },
      { title: "CDC Program Evaluation Framework", citation: "Centers for Disease Control and Prevention.", url: "https://www.cdc.gov/evaluation/php/evaluation-framework/index.html", note: "Practical framework for engaging stakeholders, describing programs, gathering evidence, and using evaluation findings." },
      { title: "What Is Prevention Science?", citation: "Prevention Learning Portal, Colorado State University Prevention Research Center.", url: "https://plp.psu.edu/resource/what-is-prevention-science/", note: "An introductory video resource on risk and protective factors, evidence-based prevention, and population-level approaches." },
      { title: "Implementation Science Mini-Introductory Course", citation: "University of California, San Francisco, Epidemiology and Biostatistics.", url: "https://epibiostat.ucsf.edu/implementation-science-mini-introductory-course", note: "Short lecture videos and readings introduce implementation frameworks, theory, and translation of evidence into practice." },
      { title: "The Process of Prevention", citation: "Prevention Learning Portal, Colorado State University Prevention Research Center.", url: "https://plp.psu.edu/resource/the-process-of-prevention/", note: "A video resource introducing the stages and practical application of prevention work." },
      { title: "From Understanding to Action: Developing a Prevention Systems Change Framework", citation: "Prevention Centre, 2022.", url: "https://preventioncentre.org.au/resources/developing-a-prevention-systems-change-framework/", note: "A recorded presentation on systems thinking, implementation, and theory of systems change in prevention." }
    ]
  };

  function buildResearchCourse(id, title, department, description, modules) {
    const course = makeCourse(
      id, title, department, "Research-level", description,
      modules.map(module => makeModule(
        module.id, module.title, module.description, module.objectives,
        module.lessons.map(lesson => makeLesson(
          lesson.id, lesson.title, lesson.description, lesson.objectives,
          lesson.vocabulary, lesson.introduction,
          lesson.sections.map(section => ({ title: section.title, paragraphs: section.paragraphs })),
          lesson.example, lesson.takeaways, lesson.question
        ))
      ))
    );
    const readings = CORCON_RESEARCH_READINGS[id] || [];
    const lensFramework = {
      "advanced-research-methods": {
        cortex: "What construct, cognitive or behavioral process, measurement decision, or proposed mechanism is being examined? How is it represented in the study design?",
        context: "Which population, developmental stage, recruitment setting, language, culture, institutional conditions, or social relationships shape the meaning and limits of the research question?"
      },
      "quantitative-analysis-modeling": {
        cortex: "What data-generating process, measurement model, distribution, or parameter is the analysis trying to describe? What assumptions connect the observed values to the construct?",
        context: "How do sampling, clustering, missingness, study design, population composition, and the decision context affect the estimates and their interpretation?"
      },
      "prevention-science-program-evaluation": {
        cortex: "Which developmental, cognitive, emotional, behavioral, or relational mechanisms might a prevention strategy influence, and what evidence would indicate change?",
        context: "Which family, school, community, organizational, cultural, economic, and policy conditions enable or constrain prevention, implementation, access, and sustainability?"
      }
    }[id];
    course.modules.forEach(module => module.lessons.forEach(lesson => {
      lesson.content.furtherReading = readings;
      lesson.content.corconLenses = {
        cortex: lensFramework.cortex + " Apply this lens to: " + lesson.title + ".",
        context: lensFramework.context + " Apply this lens to: " + lesson.title + "."
      };
    }));
    return course;
  }

  const advancedResearchMethods = buildResearchCourse(
    "advanced-research-methods",
    "Advanced Research Design and Methodology",
    "Research Methods",
    "Develop defensible research questions, construct models, select designs, evaluate measurement, and integrate qualitative and quantitative evidence.",
    [
      {
        id: "adv-methods-theory-design",
        title: "Module 1: From Theory to Defensible Design",
        description: "Translate complex questions into researchable designs while making assumptions and boundaries explicit.",
        objectives: ["Translate theories into testable research questions.", "Distinguish constructs, indicators, and operational definitions.", "Evaluate sampling and measurement choices.", "Explain how design choices constrain interpretation."],
        lessons: [
          {
            id: "theory-driven-research-questions",
            title: "Theory-Driven Questions and Conceptual Models",
            description: "Move from a broad topic to a question that specifies constructs, relationships, populations, and a plausible explanatory model.",
            objectives: ["Distinguish a topic, problem statement, research question, and hypothesis.", "Use a conceptual model to make proposed relationships explicit.", "Identify assumptions and competing explanations."],
            vocabulary: ["Conceptual model", "Construct", "Mediating variable", "Moderating variable", "Theory"],
            introduction: "A strong research question is not simply an interesting topic written as a sentence. It identifies what is to be understood, which concepts are involved, the population or setting to which the question refers, and what kind of evidence could meaningfully address it. Theory helps explain why a relationship is expected, while a conceptual model makes the proposed structure inspectable.",
            sections: [
              { title: "From topic to problem", paragraphs: ["A topic such as memory or social influence is too broad to guide a study. A research problem identifies a gap, disagreement, practical uncertainty, or limitation in the available evidence. A focused question then specifies the constructs, population, context, and relationship of interest.", "Feasibility is part of question quality. A question should be answerable with appropriate measures and methods, within realistic limits, without claiming that a convenient sample represents every population."] },
              { title: "Conceptual models", paragraphs: ["A conceptual model describes how variables or processes may relate. It can distinguish a predictor, outcome, mediator, moderator, confounder, and contextual factor. These labels describe roles in a proposed explanation, not properties that are automatically established by a statistical model.", "A mediator represents a proposed pathway through which an exposure or predictor may relate to an outcome. A moderator describes a condition under which the size or direction of a relationship may differ. Both require a clear theoretical rationale and a design capable of supporting the intended interpretation."] },
              { title: "Hypotheses and alternatives", paragraphs: ["A hypothesis states an expected pattern in a way that can be evaluated. Good hypotheses are specific enough to distinguish supporting from disconfirming evidence. Researchers should also identify plausible alternatives, including selection effects, reverse direction, measurement artifacts, and omitted contextual variables.", "Exploratory questions can be valuable when a field is immature. The important distinction is transparency: exploratory patterns should not be described as though they were fully specified predictions made before the data were examined."] }
            ],
            example: "A project about study habits becomes: among first-year university students enrolled in an introductory course, is the frequency of retrieval-practice sessions associated with performance on a delayed course-concept assessment, after accounting for prior knowledge and study time?",
            takeaways: ["A research question specifies constructs, population, context, and the kind of evidence needed.", "Conceptual models make assumed relationships visible and open to critique.", "Competing explanations should be considered before results are interpreted."],
            question: { prompt: "What is the main purpose of a conceptual model in research planning?", options: ["To guarantee that a hypothesis will be supported.", "To make proposed constructs and relationships explicit.", "To replace decisions about measurement and design.", "To ensure that every variable has a causal effect."], answer: 1, explanation: "A conceptual model makes the proposed structure of relationships explicit. It supports planning and critique but does not guarantee that the relationships are correct or causal." }
          },
          {
            id: "construct-operationalization-validity",
            title: "Constructs, Operationalization, and Validity",
            description: "Examine how abstract concepts are translated into observable indicators and how evidence supports interpretations of scores.",
            objectives: ["Distinguish a construct from its operational definition and indicator.", "Explain construct underrepresentation and construct-irrelevant variance.", "Evaluate whether a measure fits the proposed interpretation."],
            vocabulary: ["Operational definition", "Construct validity", "Construct underrepresentation", "Construct-irrelevant variance", "Indicator"],
            introduction: "Psychological and behavioral constructs are often abstract: attention, trust, working memory, social support, or self-regulation cannot be observed directly in the same way as a recorded response. Researchers therefore select indicators and define how observations will represent the construct. The validity question concerns whether the evidence supports the intended interpretation and use, not whether an instrument carries a permanent label of being valid.",
            sections: [
              { title: "Operationalization", paragraphs: ["An operational definition explains how a concept will be observed or measured in a particular study. A construct may be represented by task performance, structured observation, questionnaire responses, physiological indicators, or a combination of sources. Each operationalization captures some aspects and omits others.", "Operationalization should be justified by the research question and theory. Convenience alone is not a sufficient rationale, especially when a measure was developed for a different population, language, age range, or setting."] },
              { title: "Sources of validity evidence", paragraphs: ["Evidence may concern content coverage, response processes, internal structure, relationships with other variables, and consequences of score use. No single correlation or reliability coefficient establishes all aspects of validity. A measure may perform consistently while still measuring a narrow or unintended feature.", "Construct underrepresentation occurs when important parts of a construct are omitted. Construct-irrelevant variance occurs when scores are influenced by factors unrelated to the intended construct, such as confusing wording, unequal access, or unnecessary language demands."] },
              { title: "Interpretation boundaries", paragraphs: ["Researchers should state what a score can support and what it cannot. A task score may support an inference about performance under that task's conditions, but not automatically a broad claim about a person's ability in every setting.", "Validity is an argument supported by accumulated evidence and appropriate use. It should be reconsidered when instruments, populations, purposes, or contexts change."] }
            ],
            example: "A short timed vocabulary task may index rapid word recognition under specific conditions, but it should not be treated as a complete measure of language ability or general intelligence.",
            takeaways: ["A construct is not identical to the instrument used to measure it.", "Validity concerns evidence for a proposed score interpretation and use.", "Researchers must identify omitted construct content and irrelevant sources of score variation."],
            question: { prompt: "Which statement best describes construct validity?", options: ["A measure produces exactly the same score for every person.", "Evidence supports the intended interpretation of scores as representing a construct.", "A measure contains many items regardless of their relevance.", "A measure has been used in a previous publication."], answer: 1, explanation: "Construct validity concerns the evidence supporting an interpretation of scores as representing the intended construct for a specified use." }
          },
          {
            id: "sampling-representativeness-selection",
            title: "Sampling, Representativeness, and Selection",
            description: "Evaluate target populations, sampling frames, recruitment processes, and the limits of generalization.",
            objectives: ["Distinguish a target population, sampling frame, and analytic sample.", "Explain probability and nonprobability sampling trade-offs.", "Identify selection processes that may limit generalizability."],
            vocabulary: ["Target population", "Sampling frame", "Selection bias", "Probability sampling", "Nonresponse"],
            introduction: "Sampling determines which observations enter a study and therefore shapes what the results can reasonably describe. A large sample does not automatically represent a target population. Researchers must understand how people or observations were identified, invited, eligible, enrolled, retained, and included in analysis.",
            sections: [
              { title: "Population and frame", paragraphs: ["The target population is the group to which a study intends its conclusions to apply. A sampling frame is the source used to identify eligible units. The recruited sample may differ from the frame because of nonresponse, eligibility rules, access barriers, or willingness to participate.", "A mismatch between a sampling frame and the target population can create coverage error. Researchers should describe the setting and recruitment process precisely enough that readers can assess who had an opportunity to participate."] },
              { title: "Sampling strategies", paragraphs: ["Probability sampling uses a known random selection mechanism and can support design-based estimates when implemented appropriately. Stratified, cluster, and multistage designs can improve efficiency or coverage, but the analysis must account for unequal selection probabilities and clustering where relevant.", "Nonprobability approaches, including convenience, purposive, and volunteer sampling, may be appropriate for exploratory, qualitative, or hard-to-reach research. Their limitations should be described rather than hidden behind a large sample size or an assumed margin of error."] },
              { title: "Selection and generalization", paragraphs: ["Selection bias arises when inclusion or retention relates to variables relevant to the research question. It can affect associations as well as estimates of prevalence or average outcomes. Attrition may also create differences between participants who remain and those who leave.", "Generalizability is an argument, not a property granted by sample size. It depends on the population, context, measurement, recruitment, study conditions, and the similarity between the study and the intended application."] }
            ],
            example: "A voluntary online survey distributed through one university's psychology club may describe respondents from that recruitment channel, but cannot automatically estimate attitudes among all university students.",
            takeaways: ["Describe the target population, frame, recruitment, eligibility, and analytic sample separately.", "Probability and nonprobability designs answer different sampling needs.", "Generalization requires evidence and context, not merely a large n."],
            question: { prompt: "Why does a large convenience sample not automatically represent a wider population?", options: ["Large samples cannot be analyzed statistically.", "Selection into the sample may systematically differ from the target population.", "Convenience samples always have fewer than 100 observations.", "Representation depends only on the number of survey questions."], answer: 1, explanation: "A large sample can still reflect systematic selection or coverage differences. Sample size alone does not remove those processes." }
          },
          {
            id: "reliability-measurement-error",
            title: "Reliability, Measurement Error, and Score Precision",
            description: "Interpret reliability evidence and distinguish measurement consistency from validity and precision.",
            objectives: ["Explain random and systematic measurement error.", "Compare internal consistency, test-retest, and inter-rater reliability.", "Describe how reliability constrains score interpretation."],
            vocabulary: ["Reliability", "Measurement error", "Internal consistency", "Test-retest reliability", "Inter-rater reliability"],
            introduction: "Measurements contain uncertainty. Reliability evidence describes aspects of score consistency under specified conditions, while measurement theory asks how observed scores relate to underlying attributes and error. Reliability is important, but it does not show that a measure captures the intended construct.",
            sections: [
              { title: "Kinds of error and consistency", paragraphs: ["Random error introduces unpredictable variation; systematic error shifts measurements in a consistent direction. Both can affect interpretation, but they have different implications for design and analysis. Standardized administration may reduce some avoidable variation without eliminating all error.", "Internal consistency concerns relationships among items intended to measure a shared domain. Test-retest evidence concerns stability across occasions when stability is expected. Inter-rater reliability concerns agreement or consistency among observers or coders. The appropriate evidence depends on the intended measurement process."] },
              { title: "Reliability coefficients", paragraphs: ["A reliability coefficient is conditional on the sample, instrument, score range, administration, and assumptions used to estimate it. A coefficient should not be treated as a universal constant belonging to an instrument regardless of use.", "High internal consistency can arise when items are redundant. It does not prove unidimensionality, content coverage, or validity. For observational coding, agreement statistics should be chosen with awareness of category prevalence and the distinction between agreement and consistency."] },
              { title: "Precision and responsible reporting", paragraphs: ["Classical measurement models often express an observed score as a true-score component plus error. This model is a useful framework, not a claim that researchers can directly observe a person's true score. Standard errors of measurement can communicate uncertainty around individual scores under specified assumptions.", "Researchers should report how measures were administered, scored, adapted, and checked. Reliability evidence from a prior study may be informative, but it does not replace evidence in the current context."] }
            ],
            example: "Two trained raters code the same set of classroom interactions. The research team calculates an appropriate agreement statistic, reviews disagreements, refines the coding manual, and documents the training process.",
            takeaways: ["Reliability concerns consistency under specified conditions.", "High reliability does not establish validity or eliminate systematic error.", "Reliability evidence should be relevant to the sample, measure, and intended use."],
            question: { prompt: "Which conclusion is justified by a high reliability estimate?", options: ["The scale measures the intended construct perfectly.", "The score is consistent in the conditions represented by the estimate.", "The measure is free of bias in every population.", "The study's hypothesis is correct."], answer: 1, explanation: "Reliability evidence supports a claim about score consistency under specified conditions, not perfect measurement, unbiasedness, or a correct hypothesis." }
          }
        ]
      },
      {
        id: "adv-methods-validity-integration",
        title: "Module 2: Design Logic, Causal Claims, and Integration",
        description: "Select designs and interpret evidence while accounting for causal limitations and multiple forms of data.",
        objectives: ["Compare experimental, quasi-experimental, qualitative, and mixed-methods designs.", "Identify threats to internal and external validity.", "Explain how integration strengthens or complicates an inference."],
        lessons: [
          {
            id: "experimental-quasi-experimental-design",
            title: "Experimental and Quasi-Experimental Designs",
            description: "Compare randomized allocation with nonrandomized comparison strategies and identify the assumptions each design requires.",
            objectives: ["Explain the role of random assignment.", "Distinguish random sampling from random assignment.", "Identify common quasi-experimental comparison strategies."],
            vocabulary: ["Random assignment", "Random sampling", "Control group", "Quasi-experiment", "Comparison condition"],
            introduction: "Research design determines how observations are generated and what comparisons can support. Experiments manipulate an exposure or condition, while quasi-experimental designs evaluate interventions or exposures without full random assignment. Neither label alone guarantees a credible causal conclusion.",
            sections: [
              { title: "Random assignment and comparison", paragraphs: ["Random assignment allocates eligible participants or units to conditions using a chance mechanism. When implemented with adequate concealment, adherence, and analysis, it can balance measured and unmeasured baseline factors in expectation. It does not guarantee exact balance in every realized sample.", "Random sampling is different: it concerns how units are selected from a population. A study can use random assignment with a convenience sample, or probability sampling without manipulating any condition. The two processes answer different questions."] },
              { title: "Quasi-experimental strategies", paragraphs: ["Common quasi-experimental approaches include interrupted time series, difference-in-differences, regression discontinuity, and matched comparison designs. Each relies on assumptions about trends, assignment rules, comparability, measurement, or the absence of unmeasured changes that could explain the result.", "The design should be described in terms of its identifying assumptions. Naming a method is not enough; readers need to know why the comparison is credible and what would make it fail."] },
              { title: "Implementation and analysis", paragraphs: ["Researchers should document adherence, contamination, attrition, co-interventions, implementation timing, and deviations from the planned protocol. The analysis should match the assignment mechanism and unit of intervention.", "When randomization is infeasible or unethical, transparent quasi-experimental work can still inform decisions. Claims should remain proportional to the design and supported sensitivity checks."] }
            ],
            example: "A school system introduces a new study-support programme in one semester. Researchers compare outcome trends across several earlier and later semesters and assess whether other policy or calendar changes could explain the shift.",
            takeaways: ["Random assignment and random sampling are distinct.", "Quasi-experimental designs depend on explicit identifying assumptions.", "Implementation, attrition, and co-interventions are part of the design evidence."],
            question: { prompt: "What does random assignment primarily help with in an experiment?", options: ["Guaranteeing that the sample represents every population.", "Creating condition groups by chance to reduce systematic baseline differences in expectation.", "Ensuring that every participant follows the protocol.", "Eliminating the need to measure outcomes."], answer: 1, explanation: "Random assignment supports comparability of groups in expectation. It does not guarantee representativeness, adherence, or perfect measurement." }
          },
          {
            id: "causal-inference-confounding",
            title: "Causal Inference, Confounding, and Alternative Explanations",
            description: "Examine what is required to interpret an observed relationship as a causal effect.",
            objectives: ["Distinguish association from causation.", "Explain confounding and reverse causation.", "Describe counterfactual reasoning and design-based identification."],
            vocabulary: ["Confounding", "Counterfactual", "Causal effect", "Selection bias", "Identification"],
            introduction: "An association describes how variables vary together. A causal claim concerns what would happen to an outcome under different exposure or intervention conditions. Because the same unit cannot simultaneously experience every alternative condition at the same time, causal reasoning depends on design, assumptions, and a defensible comparison.",
            sections: [
              { title: "Counterfactual framework", paragraphs: ["A causal effect can be conceptualized by comparing potential outcomes under alternative conditions for the same unit. Only one potential outcome is observed for a unit in a particular setting, creating the fundamental challenge of causal inference.", "Randomized experiments address this challenge through design-based comparison. Observational studies may use adjustment, matching, instruments, natural experiments, or longitudinal strategies, but each approach relies on assumptions that should be explained."] },
              { title: "Confounding and selection", paragraphs: ["A confounder is a variable related to both the exposure and outcome that can create or distort an observed association if not appropriately addressed. The correct adjustment set depends on the causal structure; controlling every available variable can introduce bias, especially when conditioning on a collider or a consequence of the exposure.", "Reverse causation occurs when the outcome influences the presumed exposure, or when direction is ambiguous. Selection into a study can also create associations that do not reflect the target population relationship."] },
              { title: "Causal diagrams and sensitivity", paragraphs: ["Directed acyclic graphs can make causal assumptions explicit and help identify plausible adjustment sets. A graph is not proof; it is a representation of substantive assumptions that can be debated and revised.", "Sensitivity analyses examine how conclusions change under alternative assumptions, measurement choices, model specifications, or plausible unmeasured confounding. A careful report distinguishes what the analysis estimates from what its interpretation requires."] }
            ],
            example: "A cross-sectional association between time spent studying and course grades may reflect study time, but prior knowledge, course difficulty, access to support, and motivation may influence both study behavior and performance.",
            takeaways: ["Association alone does not identify a causal effect.", "Confounding, reverse causation, and selection are plausible alternative explanations.", "Causal claims require explicit assumptions and design-appropriate evidence."],
            question: { prompt: "Why is an observed association insufficient by itself to establish causation?", options: ["Associations cannot be measured numerically.", "Alternative explanations such as confounding, reverse direction, and selection may produce the pattern.", "Causation can only be studied in neuroscience.", "A large sample automatically converts association into causation."], answer: 1, explanation: "Observed associations may arise through multiple pathways. Causal interpretation requires design and assumptions that address alternatives." }
          },
          {
            id: "qualitative-methods-reflexivity",
            title: "Qualitative Research, Reflexivity, and Credibility",
            description: "Understand how qualitative inquiry studies meaning, experience, interaction, and context through transparent analytic processes.",
            objectives: ["Compare common qualitative approaches.", "Explain reflexivity and positionality.", "Evaluate credibility, transferability, and analytic transparency."],
            vocabulary: ["Reflexivity", "Positionality", "Thematic analysis", "Purposive sampling", "Transferability"],
            introduction: "Qualitative research is suited to questions about meaning, experience, language, interaction, and processes within context. It is not a less rigorous version of quantitative research. Its rigor depends on coherence between the question, sampling, data generation, analytic approach, reflexivity, and the evidence presented.",
            sections: [
              { title: "Approaches and data", paragraphs: ["Interviews, observations, documents, focus groups, and digital materials can provide qualitative data. Thematic analysis, grounded theory, interpretive phenomenological analysis, ethnography, and discourse approaches differ in their aims and analytic assumptions.", "Researchers should explain why a particular approach fits the question. A method name should not be used as decoration when the actual sampling, coding, and interpretation procedures do not match its principles."] },
              { title: "Reflexivity and positionality", paragraphs: ["Reflexivity involves considering how the researcher's standpoint, relationships, assumptions, institutional position, and analytic decisions shape the research process. Positionality statements are not confessions or credentials; they help readers understand the conditions under which evidence was produced and interpreted.", "Reflexive practice can include analytic memos, transparent code development, peer discussion, attention to disconfirming cases, and documentation of changes in interpretation."] },
              { title: "Credibility and transferability", paragraphs: ["Credibility concerns whether interpretations are well supported by the material and analytic process. Thick description can help readers judge transferability to other settings. Dependability and confirmability concern the transparency and traceability of the research process.", "A quotation does not automatically prove a theme. Researchers should show how interpretations were developed, how variation was handled, and where evidence does not fit the dominant account."] }
            ],
            example: "A qualitative study of students' experiences with online learning uses purposive recruitment across varied study contexts, documents interview procedures, develops and revises themes, and reports both common and contrasting accounts.",
            takeaways: ["Qualitative rigor depends on coherence and a transparent analytic trail.", "Reflexivity makes the researcher's role and assumptions visible.", "Interpretations should be supported by evidence, including variation and disconfirming cases."],
            question: { prompt: "What is the purpose of reflexivity in qualitative research?", options: ["To remove the researcher from the process entirely.", "To examine how the researcher's standpoint and decisions shape data generation and interpretation.", "To replace transparent methods with personal opinion.", "To prove that every participant has the same experience."], answer: 1, explanation: "Reflexivity makes the researcher's role, assumptions, and decisions visible so readers can evaluate how interpretations were produced." }
          },
          {
            id: "mixed-methods-integration",
            title: "Mixed-Methods Design and Integration",
            description: "Plan a coherent combination of qualitative and quantitative strands rather than simply collecting two kinds of data.",
            objectives: ["Distinguish convergent, explanatory sequential, and exploratory sequential designs.", "Identify integration points.", "Interpret convergence, complementarity, and divergence."],
            vocabulary: ["Mixed methods", "Convergent design", "Explanatory sequential design", "Joint display", "Integration"],
            introduction: "Mixed-methods research combines qualitative and quantitative approaches to address a question that cannot be adequately answered by either strand alone. The defining feature is purposeful integration. A project that contains survey results and interview quotations without connecting them analytically is not necessarily a coherent mixed-methods design.",
            sections: [
              { title: "Design structures", paragraphs: ["In a convergent design, qualitative and quantitative data are collected in a similar phase and brought together during interpretation. In an explanatory sequential design, quantitative findings guide a later qualitative phase that explores patterns or unexpected results. In an exploratory sequential design, qualitative work informs later measurement or quantitative testing.", "The order, priority, timing, and point of integration should be specified in advance where possible. Researchers should explain which strand addresses each part of the question and why the combination adds value."] },
              { title: "Integration strategies", paragraphs: ["Integration can occur through connecting samples, building one phase from another, merging datasets, embedding one strand within another, or using joint displays to compare results. The strategy should be selected because it answers a substantive question.", "A joint display can place statistical patterns beside qualitative themes and show how each informs interpretation. The display should preserve the differences between types of evidence instead of forcing them into artificial agreement."] },
              { title: "Divergent findings", paragraphs: ["Results may converge, complement one another, or diverge. Divergence is not automatically a failure: it may reveal measurement limits, subgroup differences, context effects, or different meanings of the same construct.", "Researchers should report contradictory findings transparently and consider whether the strands addressed the same construct, period, population, and level of analysis."] }
            ],
            example: "A survey finds that students who report more retrieval practice have higher delayed scores. Follow-up interviews explore how students schedule practice and whether access to quiet study spaces changes how strategies are used.",
            takeaways: ["Mixed methods requires planned integration, not merely two data types.", "Design sequence and priority should follow the research question.", "Divergent results can reveal important contextual or measurement differences."],
            question: { prompt: "What makes a study genuinely mixed-methods?", options: ["It includes both a survey and a bibliography.", "It purposefully integrates qualitative and quantitative strands to address the research question.", "It uses two statistical tests.", "It reports quotations after a numerical result without analysis."], answer: 1, explanation: "Purposeful integration is central to mixed-methods research; collecting two data types alone is insufficient." }
          }
        ]
      }
    ]
  );

  const quantitativeResearch = buildResearchCourse(
    "quantitative-analysis-modeling",
    "Quantitative Analysis and Statistical Modeling",
    "Statistics",
    "Move from descriptive summaries to defensible inference, regression, clustered-data analysis, missing-data reasoning, power, and evidence synthesis.",
    [
      {
        id: "quant-reasoning-inference",
        title: "Module 1: Statistical Reasoning and Group Comparisons",
        description: "Understand distributions, uncertainty, estimation, and the logic of common comparison procedures.",
        objectives: ["Describe distributions before modeling.", "Interpret confidence intervals, effects, and tests together.", "Match comparison methods to the study design."],
        lessons: [
          {
            id: "distribution-shape-robust-summary",
            title: "Distributions, Shape, and Robust Summaries",
            description: "Inspect data structure and select summaries that communicate center, spread, skew, and unusual observations.",
            objectives: ["Describe center, spread, and shape.", "Compare mean, median, and robust summaries.", "Explain why outlier screening requires contextual judgment."],
            vocabulary: ["Distribution", "Skewness", "Interquartile range", "Robust statistic", "Outlier"],
            introduction: "Statistical analysis should begin with understanding the observations and how they are distributed. A single average can conceal multimodality, skew, floor or ceiling effects, clustering, and data-quality problems. Descriptive summaries help researchers decide what models are plausible and what limitations should be reported.",
            sections: [
              { title: "Shape and center", paragraphs: ["The mean is sensitive to extreme values, while the median is resistant to their influence. Skewness describes asymmetry, but distribution shape is richer than one coefficient. Histograms, density plots, boxplots, and raw-data displays can reveal patterns that summary tables obscure.", "Researchers should consider whether a distribution is bounded, discrete, zero-inflated, or composed of subgroups. A normal approximation may be useful in some settings, but it should not be assumed simply because a familiar test is available."] },
              { title: "Spread and robust summaries", paragraphs: ["Standard deviation summarizes spread around the mean under its conventional definition. The interquartile range describes the middle half of ordered observations and is less affected by extreme tails. Median absolute deviation and trimmed summaries can be useful when distributions are asymmetric or contain influential observations.", "Robust summaries do not make data problems disappear. They change which aspects of a distribution are emphasized and should be selected to match the scientific question."] },
              { title: "Investigating unusual observations", paragraphs: ["An observation outside a screening fence is a prompt for investigation, not proof of error. Researchers should check data entry, measurement conditions, eligibility, and whether the value is plausible in the population being studied.", "Removing an observation solely because it changes a result can bias inference. Any exclusion rule should be justified, documented, and ideally specified before outcome analysis, with sensitivity analyses when decisions materially affect conclusions."] }
            ],
            example: "A response-time dataset has a long right tail. The analyst reports the median and interquartile range, inspects the full distribution, and compares conclusions with a justified alternative summary.",
            takeaways: ["Visualize and describe the data before selecting a model.", "Mean and standard deviation are not always the most informative summaries.", "Outlier rules flag observations for investigation rather than automatic deletion."],
            question: { prompt: "Why might a median and interquartile range be useful for a strongly skewed distribution?", options: ["They are less influenced by extreme tail values than the mean and standard deviation.", "They guarantee the distribution is normal.", "They remove all measurement error.", "They establish that differences are statistically significant."], answer: 0, explanation: "The median and interquartile range are resistant summaries that can better represent center and spread when a distribution is strongly skewed." }
          },
          {
            id: "estimation-confidence-effect-size",
            title: "Estimation, Confidence Intervals, and Effect Sizes",
            description: "Interpret estimates and uncertainty without reducing scientific conclusions to a significance threshold.",
            objectives: ["Distinguish a point estimate from its uncertainty.", "Interpret confidence intervals carefully.", "Explain why effect size and practical importance are not interchangeable with p-values."],
            vocabulary: ["Point estimate", "Confidence interval", "Effect size", "Standard error", "Statistical significance"],
            introduction: "Statistical inference uses sample data to estimate quantities and describe uncertainty. A p-value is not the probability that a hypothesis is true, and a confidence interval is not a range that contains a fixed proportion of individual observations. Researchers should interpret estimates, uncertainty, design, and substantive meaning together.",
            sections: [
              { title: "Estimates and sampling variation", paragraphs: ["A point estimate summarizes the sample-based estimate of a population quantity or model parameter. Different samples would generally produce different estimates, even when drawn from the same process. Standard errors describe sampling variability under the model and design assumptions.", "A confidence interval is generated by a procedure with a stated long-run coverage property under its assumptions. The interval should be interpreted in relation to the estimator, sampling design, model, and assumptions used to construct it."] },
              { title: "Effect sizes", paragraphs: ["Effect sizes express a magnitude in original or standardized units. A mean difference may be easier to interpret in the scale's original units, while standardized effects can support comparison across studies with compatible constructs and measurement choices.", "A small effect can matter in a large population or over time, while a large standardized effect may not be practically important in a particular setting. Practical importance depends on context, costs, benefits, uncertainty, and consequences."] },
              { title: "P-values and evidence", paragraphs: ["A p-value describes how incompatible the observed data, or more extreme data, would be with a specified statistical model under a null hypothesis. It does not measure the probability that the null hypothesis is true or the probability that the result is due to chance.", "Researchers should avoid binary interpretations of results just above or below a conventional threshold. Reporting the estimate, interval, data quality, analysis choices, and plausible alternative explanations gives readers a fuller basis for judgment."] }
            ],
            example: "Two studies estimate a similar small improvement in a memory score. One has a narrower interval because it is more precise; neither result should be interpreted without considering the scale, population, design, and practical meaning.",
            takeaways: ["Report the estimate and uncertainty, not only a threshold decision.", "Confidence intervals depend on the procedure and its assumptions.", "Effect size, statistical significance, and practical importance answer different questions."],
            question: { prompt: "What does a p-value represent under a specified null model?", options: ["The probability that the research hypothesis is true.", "The probability of the observed data or more extreme data under the model and null hypothesis.", "The probability that the result will replicate exactly.", "The proportion of participants who experienced the outcome."], answer: 1, explanation: "A p-value is conditional on the null model. It is not the probability that a hypothesis is true or that a result will replicate." }
          },
          {
            id: "t-tests-anova-design-match",
            title: "t-Tests, ANOVA, and Design-Matched Comparisons",
            description: "Choose comparison procedures based on group structure, repeated observations, and the research question.",
            objectives: ["Distinguish independent and paired comparisons.", "Explain the purpose of ANOVA.", "Recognize dependence and multiple-comparison concerns."],
            vocabulary: ["Independent-samples t-test", "Paired-samples t-test", "ANOVA", "Repeated measures", "Post-hoc comparison"],
            introduction: "Group-comparison procedures evaluate differences in outcomes under defined designs. The correct method depends on whether observations are independent, paired, repeated, clustered, or otherwise dependent. Selecting a test by the number of groups alone ignores a central feature of the data-generating process.",
            sections: [
              { title: "Independent and paired designs", paragraphs: ["An independent-samples comparison is intended for separate groups whose observations are independent under the design. A paired comparison is used when observations are meaningfully linked, such as repeated measurements of the same unit or matched pairs.", "The pairing structure should be preserved in the analysis. Treating repeated observations as independent can underestimate uncertainty because within-unit dependence is ignored."] },
              { title: "Analysis of variance", paragraphs: ["ANOVA partitions variation to assess whether group means differ beyond what would be expected under a specified model. A significant omnibus result indicates that not all modeled means are equal; it does not identify every pair that differs or explain why differences occurred.", "Post-hoc comparisons and planned contrasts should follow the research question and account for multiplicity where appropriate. Effect estimates and intervals are needed to communicate magnitude and uncertainty."] },
              { title: "Assumptions and alternatives", paragraphs: ["Common assumptions include an appropriate outcome scale, correct specification of independent units, and model-specific distributional or variance conditions. Diagnostics and design knowledge should guide assessment rather than relying exclusively on a single formal test.", "When assumptions are seriously violated or the outcome structure differs, researchers may need robust, nonparametric, generalized, or resampling-based alternatives. The alternative should still target a clearly stated estimand."] }
            ],
            example: "A study measures the same students before and after a workshop. A paired analysis respects the within-student link; treating the two measurements as independent would discard important design information.",
            takeaways: ["The independence structure determines the comparison procedure.", "An omnibus ANOVA does not identify every pairwise difference.", "Assumptions and estimands matter more than choosing a familiar test by habit."],
            question: { prompt: "Which analysis best matches two measurements taken from the same participants?", options: ["An independent-samples t-test that treats all scores as unrelated.", "A paired-samples comparison that preserves within-person pairing.", "A chi-square test of independent categories in every case.", "A one-way ANOVA that assumes all observations are unrelated."], answer: 1, explanation: "Paired methods account for the relationship between repeated measurements from the same participants." }
          },
          {
            id: "multiple-testing-model-selection",
            title: "Multiple Testing, Model Selection, and Analytic Flexibility",
            description: "Understand how repeated testing and unreported analytic choices affect the interpretation of statistical evidence.",
            objectives: ["Explain family-wise error and false discovery rate.", "Identify sources of analytic flexibility.", "Describe transparent approaches to planned and exploratory analyses."],
            vocabulary: ["Multiplicity", "Family-wise error rate", "False discovery rate", "Model selection", "Analytic flexibility"],
            introduction: "A research dataset can support many outcomes, subgroups, transformations, covariates, and models. When analysts try many options and report only the most favorable result, the reported evidence can appear stronger than the full analytic process warrants. Transparency about the analysis pathway is therefore part of research quality.",
            sections: [
              { title: "Multiplicity", paragraphs: ["When many hypotheses are tested, the chance of at least one false positive can increase. Family-wise error procedures aim to control the probability of one or more false rejections within a defined family. False discovery rate procedures target the expected proportion of false discoveries among rejected hypotheses under specified conditions.", "The appropriate approach depends on the purpose and structure of the analysis. Not every exploratory analysis requires the same adjustment, but readers should know how many tests were considered and how conclusions were selected."] },
              { title: "Model selection", paragraphs: ["Choosing predictors or transformations based on the same data used for inference can make standard errors, p-values, and confidence intervals overly optimistic if the selection process is ignored. Stepwise selection and repeated subgroup searches can be especially difficult to interpret.", "Theory-driven specification, validation data, cross-validation for predictive goals, and transparent sensitivity analyses can help. Prediction and explanation are different tasks and should not be judged with identical criteria."] },
              { title: "Transparency and reporting", paragraphs: ["Researchers should distinguish primary, secondary, and exploratory analyses and report deviations from plans. Preregistration can make confirmatory intentions visible but does not prevent every analytic decision or guarantee a sound method.", "A complete analytic record includes outcomes considered, transformations, exclusions, model comparisons, stopping rules, and decisions made after seeing data. Honest reporting allows readers to evaluate the whole evidence trail."] }
            ],
            example: "An analyst tests five outcomes across four subgroups and several model specifications. Reporting only the smallest p-value would conceal the search process; a transparent report describes the families of analyses and labels exploratory findings.",
            takeaways: ["Many tests and model choices change the context for interpreting evidence.", "Prediction, explanation, and confirmation require different analytic strategies.", "Transparent reporting includes analytic decisions that did not produce the preferred result."],
            question: { prompt: "What is a central purpose of reporting exploratory analyses separately from confirmatory analyses?", options: ["To make exploratory work seem less useful.", "To show which analyses were planned and which were developed after examining the data.", "To avoid describing the sample.", "To guarantee that all reported hypotheses are correct."], answer: 1, explanation: "Separating planned and exploratory work helps readers understand when hypotheses and analytic decisions were formed." }
          }
        ]
      },
      {
        id: "quant-models-synthesis",
        title: "Module 2: Modeling Complex Data and Evidence",
        description: "Extend analysis to prediction, clustered observations, missingness, precision, and research synthesis.",
        objectives: ["Interpret regression models and assumptions.", "Recognize nested and incomplete data structures.", "Plan adequate precision and transparent evidence synthesis."],
        lessons: [
          {
            id: "linear-regression-diagnostics",
            title: "Linear Regression and Model Diagnostics",
            description: "Interpret conditional associations and evaluate whether a linear model is an adequate representation of the data.",
            objectives: ["Interpret intercepts, slopes, and model predictions.", "Distinguish association from causal effects in regression.", "Use residual diagnostics to assess model limitations."],
            vocabulary: ["Regression coefficient", "Residual", "Homoscedasticity", "Multicollinearity", "Extrapolation"],
            introduction: "Linear regression models the expected value of a continuous outcome as a linear function of predictors. It is widely used because coefficients can be interpretable and models can be extended, but its usefulness depends on the research question, data structure, assumptions, and scope of interpretation.",
            sections: [
              { title: "Coefficients and conditional meaning", paragraphs: ["A slope describes the modeled change in the expected outcome associated with a one-unit change in a predictor, holding other included predictors constant. The intercept represents the expected outcome when predictors equal zero, which may or may not be substantively meaningful.", "A regression coefficient is a conditional association unless the design and assumptions justify a causal interpretation. Adding covariates changes the conditional comparison and can introduce bias if variables are selected without a causal rationale."] },
              { title: "Diagnostics", paragraphs: ["Residual plots can reveal nonlinearity, unequal variance, outliers, and patterns that the model fails to capture. Multicollinearity can make individual coefficients unstable even when the model predicts reasonably well.", "Diagnostics are tools for understanding model limitations, not a checklist that mechanically proves correctness. Researchers should connect each diagnostic to the design and substantive interpretation."] },
              { title: "Prediction and scope", paragraphs: ["A model may describe the sample well but perform poorly in new data. Prediction should be evaluated with suitable validation, and the validation procedure should prevent information leakage between training and evaluation data.", "Extrapolation beyond observed predictor ranges is risky because the assumed relationship may not continue. Reports should describe the model population, predictor range, outcome definition, and uncertainty."] }
            ],
            example: "A regression predicts a delayed recall score from the number of retrieval sessions and prior knowledge. The coefficient for practice sessions is interpreted conditional on prior knowledge, not as automatic proof of a causal treatment effect.",
            takeaways: ["Regression coefficients are conditional on the model specification.", "Residual and collinearity diagnostics reveal different model limitations.", "Prediction outside observed data requires caution and validation."],
            question: { prompt: "What does a regression slope usually describe in a multiple linear regression?", options: ["A guaranteed causal effect of the predictor.", "The modeled change in expected outcome per unit predictor change, holding included predictors constant.", "The probability that the model is true.", "The proportion of participants with missing data."], answer: 1, explanation: "The coefficient is a model-based conditional association. Causal interpretation requires additional design and assumptions." }
          },
          {
            id: "logistic-regression-categorical-outcomes",
            title: "Logistic Regression and Categorical Outcomes",
            description: "Model binary or categorical outcomes and interpret odds, probabilities, and model limits carefully.",
            objectives: ["Explain the logit link for a binary outcome.", "Distinguish odds from probability.", "Interpret model coefficients and predicted probabilities."],
            vocabulary: ["Logistic regression", "Odds", "Odds ratio", "Logit", "Predicted probability"],
            introduction: "Logistic regression is commonly used when an outcome has two categories. It models the log odds of an outcome as a function of predictors, allowing researchers to examine conditional associations without assuming that the outcome itself is normally distributed.",
            sections: [
              { title: "Odds and probabilities", paragraphs: ["Probability is the proportion or chance of an event, ranging from zero to one. Odds compare the probability that an event occurs with the probability that it does not. An odds ratio compares odds across conditions and should not be described as a risk ratio unless special conditions make the approximation appropriate.", "The logistic function converts a linear predictor into a probability between zero and one. The relation between a coefficient and a probability difference depends on the other predictor values and the baseline probability."] },
              { title: "Interpreting coefficients", paragraphs: ["Exponentiating a logistic regression coefficient gives an odds ratio for a one-unit predictor change, conditional on the other model terms. Confidence intervals and predicted probabilities can make results easier to understand.", "An odds ratio is not a universal individual prediction. It is conditional on the model, sample, covariates, outcome definition, and relevant assumptions."] },
              { title: "Model evaluation", paragraphs: ["Researchers should assess calibration, discrimination, influential observations, separation, and the consequences of classification thresholds. A model can discriminate between groups while producing poorly calibrated probabilities.", "For prediction, evaluate performance on data not used to fit the model. For explanation, specify the estimand and justify predictor selection based on theory and design."] }
            ],
            example: "A study models the probability that a participant completes an optional follow-up survey. The team reports predicted probabilities at meaningful predictor values and explains that the odds ratio is not a risk ratio.",
            takeaways: ["Logistic regression models log odds for a categorical outcome.", "Odds, odds ratios, and probabilities are different quantities.", "Calibration and out-of-sample evaluation matter for prediction."],
            question: { prompt: "Which statement about an odds ratio is correct?", options: ["It is always identical to a risk ratio.", "It compares odds between conditions and is not automatically a probability difference.", "It is a measure of sample size.", "It proves that a predictor caused the outcome."], answer: 1, explanation: "Odds ratios compare odds. They are not automatically risk ratios or causal effects." }
          },
          {
            id: "multilevel-clustered-data",
            title: "Multilevel Models and Clustered Observations",
            description: "Recognize nested data and account for dependence when observations share people, classrooms, sites, or time periods.",
            objectives: ["Identify hierarchical and repeated-measures data.", "Explain intraclass correlation.", "Describe why standard errors may be affected by clustering."],
            vocabulary: ["Multilevel model", "Cluster", "Intraclass correlation", "Random intercept", "Within-cluster dependence"],
            introduction: "Many psychological and educational datasets are structured. Repeated observations may be nested within people, students within classrooms, or classrooms within institutions. Treating all observations as independent can misrepresent uncertainty and obscure variation at different levels.",
            sections: [
              { title: "Levels and dependence", paragraphs: ["Clustered observations share conditions or characteristics. Students in the same classroom may experience a common teacher or learning environment, while repeated observations from one participant share stable personal features.", "The intraclass correlation describes the proportion of modeled variation associated with differences between clusters under a specified model. Even modest clustering can matter when clusters contain many observations."] },
              { title: "Model structure", paragraphs: ["A random-intercept model allows baseline outcome levels to vary across clusters. Random slopes can allow predictor relationships to vary across clusters when data and theory support that complexity.", "The number of clusters, balance of cluster sizes, missingness, and sampling structure influence model performance. A large number of individuals within only a few clusters does not necessarily provide strong information about cluster-level effects."] },
              { title: "Interpretation", paragraphs: ["Within-cluster and between-cluster relationships may differ. A single coefficient can conceal those distinctions unless predictors are decomposed or the model is specified appropriately.", "Reports should identify the unit of analysis, clustering level, model structure, and assumptions. The design, not just the software command, determines whether the analysis is defensible."] }
            ],
            example: "A multi-school study measures student outcomes. Students share classrooms and schools, so the analysis considers the nested structure rather than treating every student as an entirely independent observation.",
            takeaways: ["Nested data contain dependence that may affect uncertainty.", "Multilevel models can represent variation at multiple levels.", "The number and structure of clusters matter for inference."],
            question: { prompt: "Why can ignoring classroom clustering distort a student-outcome analysis?", options: ["It always changes the sample mean to zero.", "Students within a classroom may have correlated outcomes, so independence assumptions can be violated.", "It makes every outcome categorical.", "It eliminates all between-student variation."], answer: 1, explanation: "Shared classroom conditions can make outcomes dependent, affecting standard errors and the interpretation of variation." }
          },
          {
            id: "missing-data-sensitivity",
            title: "Missing Data and Sensitivity Analysis",
            description: "Distinguish missingness mechanisms and evaluate the assumptions behind common approaches to incomplete data.",
            objectives: ["Differentiate MCAR, MAR, and MNAR.", "Explain why complete-case analysis can be biased.", "Describe imputation and sensitivity-analysis principles."],
            vocabulary: ["Missing completely at random", "Missing at random", "Missing not at random", "Multiple imputation", "Sensitivity analysis"],
            introduction: "Missing data are a feature of the research process and may contain information about participation, measurement, or the outcome itself. The consequences depend on why values are missing, the analysis, and the assumptions used to address them. No single missing-data technique is universally correct.",
            sections: [
              { title: "Missingness mechanisms", paragraphs: ["Missing completely at random means missingness is unrelated to observed or unobserved data under the formal model. Missing at random means missingness may depend on observed information but not on the missing value after conditioning on that information. Missing not at random means missingness still depends on unobserved values after the observed information is considered.", "These mechanisms are assumptions about the data-generating process, not labels that can usually be proven from the observed dataset alone. Subject-matter knowledge and information about the collection process are essential."] },
              { title: "Approaches and assumptions", paragraphs: ["Complete-case analysis uses records with complete values for the variables in a model. It can be unbiased under some conditions, but may lose precision or introduce selection bias when completeness relates to relevant variables.", "Multiple imputation creates several plausible completed datasets based on an explicit model, analyzes each dataset, and combines estimates to reflect imputation uncertainty. Its credibility depends on including useful predictors and specifying a model compatible with the data structure and missingness assumptions."] },
              { title: "Sensitivity and transparency", paragraphs: ["Sensitivity analyses explore how conclusions change under alternative assumptions, such as departures from MAR. Pattern-mixture and selection models are examples of frameworks that can be used to examine MNAR scenarios, though they require careful specification.", "Researchers should report the amount and pattern of missingness, reasons if known, variables used in imputation, assumptions, diagnostics, and sensitivity results. Missing values should not be silently replaced with a single convenient number."] }
            ],
            example: "In a longitudinal study, participants with lower observed baseline engagement are more likely to miss a follow-up assessment. The analysis documents this pattern, uses a justified imputation model, and tests sensitivity to alternative assumptions.",
            takeaways: ["MCAR, MAR, and MNAR describe assumptions about the missingness process.", "Complete-case analysis is not automatically unbiased or automatically invalid.", "Transparent assumptions and sensitivity analyses are central to responsible handling of missing data."],
            question: { prompt: "Which statement about MAR is most accurate?", options: ["Missingness depends only on the unobserved value in every case.", "After conditioning on observed information, missingness does not depend on the missing value under the model.", "No data are missing.", "MAR can always be proven from the observed data alone."], answer: 1, explanation: "MAR is defined conditionally on observed information. It is an assumption that cannot generally be confirmed from observed data alone." }
          },
          {
            id: "power-precision-sample-planning",
            title: "Power, Precision, and Sample-Size Planning",
            description: "Plan sample sizes around meaningful effects, uncertainty, design structure, and transparent assumptions.",
            objectives: ["Distinguish power from precision.", "Identify inputs to a sample-size rationale.", "Explain why post hoc observed power is not a useful substitute for uncertainty."],
            vocabulary: ["Statistical power", "Precision", "Minimum detectable effect", "Type I error", "Type II error"],
            introduction: "Sample-size planning is a design decision, not a search for the smallest number that produces a significant result. Planning should consider the primary estimand, plausible effect sizes, variability, desired precision, design, missingness, multiplicity, and practical constraints.",
            sections: [
              { title: "Power and errors", paragraphs: ["Statistical power is the probability that a specified procedure rejects a null hypothesis under a particular alternative model and assumptions. Type I error concerns false rejection under the null; Type II error concerns failure to reject under a specified alternative.", "Power is not a fixed property of a study independent of effect size, outcome variability, significance level, design, analysis, or missingness. A power calculation should state the assumptions that make it meaningful."] },
              { title: "Precision planning", paragraphs: ["Precision focuses on the expected width of an interval or uncertainty around an estimate. A study may be planned to estimate a population quantity within a target margin, rather than to test a single hypothesis.", "For clustered, repeated, or unequal-probability designs, sample-size planning must reflect design effects and the number of independent units. Recruiting many individuals into very few clusters may not provide the precision expected from a simple independent sample."] },
              { title: "Transparent rationale", paragraphs: ["A defensible rationale uses a meaningful effect or precision target, credible variability estimates, planned analysis, and realistic recruitment or attrition assumptions. Sensitivity scenarios can show how design conclusions change when assumptions are uncertain.", "Observed power calculated from the effect estimate after the study does not add useful information beyond the estimate and its uncertainty. Researchers should report confidence intervals and the limitations of the realized sample."] }
            ],
            example: "A team plans a study around a smallest effect that would meaningfully change a teaching decision, considers plausible outcome variability and attrition, and evaluates how many classrooms as well as students are needed.",
            takeaways: ["Power depends on a specified alternative and design assumptions.", "Precision-based planning can be more directly aligned with estimation goals.", "Post hoc observed power should not replace effect estimates and confidence intervals."],
            question: { prompt: "Which information is essential to a transparent power calculation?", options: ["Only the desired final p-value.", "The target effect, variability, analysis, error rate, and design assumptions.", "A guarantee that the hypothesis will be supported.", "The number of charts planned for the report."], answer: 1, explanation: "Power depends on the specified effect, variability, procedure, error rate, and design; these assumptions must be explicit." }
          },
          {
            id: "systematic-review-meta-analysis",
            title: "Systematic Reviews and Meta-Analysis",
            description: "Understand transparent evidence synthesis, study eligibility, heterogeneity, and the limits of pooled estimates.",
            objectives: ["Distinguish a systematic review from a meta-analysis.", "Describe screening, extraction, and risk-of-bias appraisal.", "Interpret heterogeneity and pooled effects cautiously."],
            vocabulary: ["Systematic review", "Meta-analysis", "Heterogeneity", "Risk of bias", "Pooled estimate"],
            introduction: "A systematic review uses explicit methods to identify, select, appraise, and synthesize research addressing a defined question. A meta-analysis statistically combines compatible effect estimates when the studies and data justify pooling. A review can be systematic without a meta-analysis, and a pooled estimate does not erase meaningful differences among studies.",
            sections: [
              { title: "Protocol and search", paragraphs: ["A review question defines population, exposure or intervention, comparator, outcome, study design, and setting as relevant to the field. Eligibility criteria, databases, search strings, dates, screening procedures, and extraction plans should be documented.", "A reproducible search strategy reduces selective inclusion. Grey literature, registry records, language restrictions, and publication status can affect what is found and should be considered in relation to the review question."] },
              { title: "Appraisal and synthesis", paragraphs: ["Risk-of-bias appraisal examines design-specific weaknesses that may distort study findings. It should be connected to the synthesis rather than used as a decorative quality score.", "Meta-analysis requires compatible outcomes and effect measures, attention to dependence, and an explicit model. Fixed-effect and random-effects models answer different questions and rely on different assumptions about the distribution of effects."] },
              { title: "Heterogeneity and interpretation", paragraphs: ["Statistical heterogeneity reflects variation in effect estimates beyond what a simple sampling model would predict, but its measures do not explain why studies differ. Clinical, methodological, and contextual heterogeneity require substantive interpretation.", "Publication bias and small-study effects can distort the available evidence. Funnel plots or statistical tests are imperfect diagnostics, especially with few studies. A pooled estimate should be accompanied by uncertainty, study context, and limits on generalization."] }
            ],
            example: "A review of school-based memory interventions defines eligible age groups and outcomes, searches several databases, appraises study design, and only pools results when the measures and designs are sufficiently comparable.",
            takeaways: ["Systematic methods make evidence identification and selection transparent.", "Meta-analysis is appropriate only when synthesis assumptions are defensible.", "Heterogeneity and publication bias require interpretation, not automatic statistical fixes."],
            question: { prompt: "Which statement correctly distinguishes a systematic review from meta-analysis?", options: ["A systematic review always includes a pooled statistical estimate.", "A meta-analysis statistically combines compatible estimates; a systematic review can synthesize evidence without pooling.", "A meta-analysis removes all study bias.", "A systematic review uses only one database by definition."], answer: 1, explanation: "Meta-analysis is a statistical synthesis method that may be included in a systematic review when pooling is justified." }
          }
        ]
      }
    ]
  );

  const preventionScience = buildResearchCourse(
    "prevention-science-program-evaluation",
    "Prevention Science and Program Evaluation",
    "Prevention Science",
    "Study developmental pathways, risk and protective factors, intervention theory, implementation, evaluation, and responsible translation of evidence into practice.",
    [
      {
        id: "prevention-theory-pathways",
        title: "Module 1: Understanding Risk, Protection, and Prevention",
        description: "Build prevention reasoning from developmental, ecological, and evidence-informed models.",
        objectives: ["Distinguish risk markers, causal factors, and protective processes.", "Use ecological and developmental frameworks.", "Connect theory to a plausible prevention strategy."],
        lessons: [
          {
            id: "prevention-ecological-framework",
            title: "Ecological Frameworks and Levels of Prevention",
            description: "Examine how individual, relational, institutional, community, and policy conditions interact across development.",
            objectives: ["Describe ecological levels of influence.", "Explain how influences can interact across levels.", "Distinguish universal, selective, and indicated prevention."],
            vocabulary: ["Ecological framework", "Universal prevention", "Selective prevention", "Indicated prevention", "Systems approach"],
            introduction: "Prevention science studies how to reduce the likelihood or impact of adverse outcomes and strengthen conditions that support wellbeing. An ecological approach recognizes that outcomes are shaped by interactions among individuals, relationships, organizations, communities, and broader policies. This avoids explanations that place responsibility solely on individuals while ignoring the environments in which behavior develops.",
            sections: [
              { title: "Levels of influence", paragraphs: ["Individual factors may include knowledge, skills, developmental stage, and access to support. Relational contexts include family, peers, and trusted adults. Institutional and community conditions include school climate, service access, organizational practices, and local resources.", "Policy and cultural conditions shape opportunities, constraints, and the distribution of resources. Effects can move across levels: an individual program may depend on school staffing, community partnerships, and policy support to reach participants consistently."] },
              { title: "Prevention categories", paragraphs: ["Universal prevention is offered to a whole population or setting without selecting people by risk. Selective prevention targets groups with elevated exposure to risk factors. Indicated prevention focuses on people showing early signs or markers associated with an outcome, without assuming a formal diagnosis.", "These categories describe how a prevention strategy is targeted. They do not automatically establish effectiveness, fairness, or appropriateness. Targeting decisions should consider evidence, stigma, access, and potential unintended effects."] },
              { title: "Systems thinking", paragraphs: ["Systems approaches identify how resources, routines, relationships, and feedback processes interact. A program may fail not because its theory is wrong, but because it is difficult to deliver, inaccessible, poorly supported, or misaligned with local conditions.", "Mapping the setting helps researchers identify leverage points and dependencies. It also encourages evaluation of whether an intervention changes the intended process and whether the surrounding system can sustain it."] }
            ],
            example: "A universal classroom belonging programme may be supported by educator training, clear referral pathways, family communication, and district policy rather than relying only on student-facing lessons.",
            takeaways: ["Psychological outcomes are influenced by multiple ecological levels.", "Universal, selective, and indicated prevention describe targeting approaches.", "Implementation conditions and system relationships influence whether prevention can work."],
            question: { prompt: "What is a central insight of an ecological prevention framework?", options: ["Outcomes are determined only by individual choices.", "Individual, relational, institutional, community, and policy contexts can interact.", "Programs are effective whenever they are universal.", "Evaluation is unnecessary when a theory is plausible."], answer: 1, explanation: "Ecological frameworks examine interactions across levels rather than locating outcomes only within individuals." }
          },
          {
            id: "risk-protective-factors-development",
            title: "Risk Factors, Protective Factors, and Developmental Pathways",
            description: "Differentiate risk markers, causal mechanisms, protective factors, and resilience processes across time.",
            objectives: ["Distinguish a risk marker from a causal factor.", "Explain cumulative and interacting influences.", "Describe protective processes and resilience without deterministic labels."],
            vocabulary: ["Risk factor", "Protective factor", "Resilience", "Developmental pathway", "Cumulative risk"],
            introduction: "Risk and protective factors are concepts used to organize evidence about conditions associated with outcomes. A risk factor does not make an outcome inevitable, and a protective factor does not guarantee that an outcome will not occur. Development is probabilistic, dynamic, and shaped by changing interactions among people and contexts.",
            sections: [
              { title: "Association and mechanism", paragraphs: ["A risk marker may predict an outcome without being a cause. It may indicate another process, share a common cause, or reflect the conditions under which an outcome is observed. Causal claims require stronger evidence and a defensible account of mechanisms.", "Developmental pathways describe sequences and interactions over time. A pathway can include changing exposures, transitions, relationships, opportunities, and responses to earlier experiences. It should not be treated as an inevitable chain."] },
              { title: "Protection and resilience", paragraphs: ["Protective factors may reduce exposure, weaken the association between risk and outcomes, or support recovery and adaptation. Examples can include supportive relationships, accessible services, stable learning environments, and opportunities for skill development.", "Resilience is better understood as a process or pattern of adaptation under particular conditions than as a fixed trait. It does not mean that adversity has no effect or that individuals should be expected to manage difficult conditions without support."] },
              { title: "Measurement and equity", paragraphs: ["Risk and protective factors must be measured with attention to reliability, validity, context, and unequal exposure. A factor associated with an outcome in one population may operate differently elsewhere.", "Prevention research should avoid stigmatizing labels and should examine structural conditions, resource access, and potential consequences of classifying groups as high risk."] }
            ],
            example: "A longitudinal study examines whether access to a consistent supportive adult is associated with educational engagement over time, while considering prior resources and school context.",
            takeaways: ["Prediction is not proof of causation.", "Protective processes can change pathways but do not guarantee outcomes.", "Risk classifications should be contextualized and evaluated for fairness and unintended consequences."],
            question: { prompt: "Which statement best reflects a probabilistic view of risk factors?", options: ["A risk factor makes an outcome inevitable.", "A risk factor is associated with increased likelihood under specified conditions but does not determine an individual outcome.", "A protective factor prevents every adverse outcome.", "Risk factors have identical effects in every population."], answer: 1, explanation: "Risk factors alter probability within a context; they do not determine an inevitable outcome for an individual." }
          },
          {
            id: "etiology-developmental-mechanisms",
            title: "Etiology, Developmental Mechanisms, and Multi-Level Explanation",
            description: "Integrate biological, psychological, relational, and environmental evidence when evaluating explanations of outcomes.",
            objectives: ["Define etiology as a multi-factor explanatory question.", "Distinguish mechanism, correlate, and consequence.", "Evaluate developmental and contextual evidence."],
            vocabulary: ["Etiology", "Mechanism", "Correlate", "Developmental cascade", "Bidirectionality"],
            introduction: "Etiology concerns the origins and development of an outcome or pattern. In psychological science, explanations often involve interacting biological, cognitive, emotional, behavioral, relational, and environmental processes. A single factor rarely captures the full pathway, and evidence must be interpreted in relation to timing and context.",
            sections: [
              { title: "Mechanisms and levels", paragraphs: ["A mechanism is a process through which a factor may influence another variable or outcome. A correlate is associated with an outcome but may not lie on a causal pathway. A consequence occurs after an outcome or process and may then feed back into later development.", "Multi-level explanation can connect neural, cognitive, interpersonal, organizational, and social processes without assuming that one level automatically explains another. Cross-level claims require measures and designs that link the proposed processes."] },
              { title: "Time and reciprocal influence", paragraphs: ["Developmental cascades describe how changes in one domain may influence later processes in another domain. Relationships can also be bidirectional: behavior may shape environments, and environments may shape behavior.", "Longitudinal data can clarify temporal order, but time precedence alone does not prove causation. Repeated measurement, careful confounder reasoning, and appropriate models are needed to evaluate developmental explanations."] },
              { title: "Competing explanations", paragraphs: ["A credible etiological account considers alternative causes, measurement artifacts, selection, shared causes, and differences in exposure or opportunity. Researchers should be explicit about which parts of a proposed pathway are measured and which remain theoretical.", "Prevention strategies should target modifiable mechanisms supported by evidence, while avoiding overconfidence where the causal pathway remains uncertain."] }
            ],
            example: "A research team studies how school climate, peer relationships, and self-regulation relate to attendance over time, measuring each domain repeatedly rather than treating one cross-sectional association as a complete explanation.",
            takeaways: ["Etiological explanations often require multiple levels and time points.", "Mechanisms, correlates, and consequences are different concepts.", "Longitudinal order helps reasoning but does not alone establish causation."],
            question: { prompt: "Why should researchers distinguish a correlate from a mechanism?", options: ["Every correlate is automatically causal.", "A correlate may track an outcome without explaining the process that produces it.", "Mechanisms cannot be studied empirically.", "A correlate is always measured after an outcome."], answer: 1, explanation: "An association may be useful for prediction but does not necessarily explain how or why an outcome develops." }
          },
          {
            id: "prevention-theory-of-change",
            title: "Theory of Change and Intervention Logic",
            description: "Build an explicit pathway from program resources and activities to mechanisms and intended outcomes.",
            objectives: ["Distinguish activities, outputs, mechanisms, and outcomes.", "Develop a logic model.", "Identify assumptions and contextual dependencies."],
            vocabulary: ["Theory of change", "Logic model", "Mechanism of action", "Output", "Outcome"],
            introduction: "A prevention program should be more than a list of activities. A theory of change explains why specific resources and activities are expected to activate mechanisms that lead to short-, medium-, and long-term outcomes. Making this logic explicit helps identify what should be measured and where a program may fail.",
            sections: [
              { title: "Program logic", paragraphs: ["Inputs include staffing, materials, partnerships, training, and funding. Activities are what a program delivers. Outputs describe immediate products such as sessions delivered or participants reached. Outcomes concern changes in knowledge, access, behavior, systems, or longer-term conditions.", "A logic model connects these elements but should not imply that every arrow is guaranteed. Each link contains assumptions about implementation, participant experience, context, and mechanisms."] },
              { title: "Mechanisms of action", paragraphs: ["A mechanism of action specifies the process through which an intervention is expected to produce change. For example, an educator-support program may aim to improve consistent feedback, which could strengthen student engagement under some conditions.", "Mechanisms should be measurable or at least linked to observable indicators. If the proposed mechanism does not change, researchers may need to reconsider delivery, theory, measurement, or the fit between the program and context."] },
              { title: "Assumptions and adaptation", paragraphs: ["Assumptions include access, acceptability, capacity, staff support, safety, and continuity. Contextual barriers should be mapped before implementation rather than treated as surprises after a program fails.", "A theory of change should be revisited as evidence accumulates. Adaptation should preserve the core mechanism while documenting what was changed, why, for whom, and with what consequences."] }
            ],
            example: "A school-wide peer-support initiative defines training and supervision as inputs, facilitated sessions as activities, participation as an output, improved help-seeking knowledge as a short-term outcome, and stronger connection pathways as a longer-term aim.",
            takeaways: ["Activities and outputs are not the same as outcomes.", "A theory of change makes mechanisms and assumptions explicit.", "Adaptation should be documented and linked to the intervention's intended mechanism."],
            question: { prompt: "What does a theory of change primarily explain?", options: ["Only how much a program costs.", "Why and through which mechanisms program activities are expected to contribute to outcomes.", "Why evaluation can be skipped.", "How to guarantee a long-term outcome."], answer: 1, explanation: "A theory of change connects activities to mechanisms and outcomes while identifying assumptions and contextual dependencies." }
          }
        ]
      },
      {
        id: "prevention-implementation-evaluation",
        title: "Module 2: Implementation, Evaluation, and Translation",
        description: "Evaluate whether an intervention is delivered as intended, produces meaningful outcomes, and can be sustained responsibly.",
        objectives: ["Distinguish efficacy, effectiveness, and implementation outcomes.", "Plan process and outcome evaluation.", "Translate evidence with attention to context and equity."],
        lessons: [
          {
            id: "evidence-informed-intervention-adaptation",
            title: "Evidence-Informed Intervention Selection and Adaptation",
            description: "Evaluate intervention evidence and adapt programs without losing the mechanisms that make them plausible.",
            objectives: ["Assess fit between program evidence and local context.", "Distinguish core components from adaptable features.", "Document adaptation and potential unintended effects."],
            vocabulary: ["Evidence-informed practice", "Fidelity", "Adaptation", "Core component", "Cultural responsiveness"],
            introduction: "An intervention that worked in one study or setting may not transfer automatically to another. Evidence-informed selection considers study quality, target population, outcomes, implementation conditions, and local needs. Adaptation may be necessary, but changes should be documented and evaluated rather than assumed harmless.",
            sections: [
              { title: "Evidence and fit", paragraphs: ["Researchers and practitioners should examine who participated in the supporting studies, how the program was delivered, which outcomes were measured, how long follow-up lasted, and what comparison was used. A statistically significant result may still have limited practical relevance or uncertain transferability.", "Fit includes language, accessibility, local resources, organizational readiness, and the needs identified by the people affected. Programs should not be selected solely because they are branded as evidence-based."] },
              { title: "Fidelity and adaptation", paragraphs: ["Fidelity concerns whether core elements were delivered as intended. Adaptation changes materials, examples, format, timing, or delivery to improve relevance or feasibility. Some components may be flexible, while others are central to the proposed mechanism.", "An adaptation log records what changed, who participated in the decision, why the change was made, and how it might affect the mechanism or outcome. This helps distinguish responsive implementation from undocumented drift."] },
              { title: "Equity and unintended effects", paragraphs: ["An intervention can produce unequal access or unintended burdens even when its average outcome appears positive. Evaluation should examine who is reached, who is excluded, whether participation is voluntary and accessible, and whether the program creates stigma or inequitable surveillance.", "Co-design and consultation with relevant communities can improve fit, but participation should be meaningful and respectful rather than tokenistic."] }
            ],
            example: "A classroom strategy developed in a university setting is adapted for a smaller school by changing delivery schedules while retaining the active retrieval and feedback components, then evaluating reach, acceptability, and learning outcomes.",
            takeaways: ["Evidence must be judged for fit with the intended population and context.", "Adaptation should preserve and document core mechanisms where possible.", "Evaluate reach, equity, and unintended effects alongside average outcomes."],
            question: { prompt: "Why document intervention adaptations?", options: ["To conceal differences from the original program.", "To show what changed, why it changed, and how the changes may affect the intervention mechanism.", "To guarantee that the adapted program is effective.", "To avoid measuring implementation."], answer: 1, explanation: "An adaptation log makes implementation decisions transparent and supports interpretation of whether the program's core mechanism was preserved." }
          },
          {
            id: "implementation-science-outcomes",
            title: "Implementation Science and Implementation Outcomes",
            description: "Study how evidence-informed programs are adopted, delivered, integrated, and sustained in real-world systems.",
            objectives: ["Distinguish implementation outcomes from participant outcomes.", "Define acceptability, adoption, appropriateness, feasibility, fidelity, and sustainability.", "Identify multi-level implementation barriers and facilitators."],
            vocabulary: ["Implementation science", "Acceptability", "Adoption", "Feasibility", "Sustainability"],
            introduction: "Implementation science investigates methods for integrating evidence-informed interventions into real-world settings. A program can be effective under controlled conditions but fail to reach people when organizations lack capacity, staff support, resources, or fit. Implementation outcomes help explain whether and how a program becomes part of routine practice.",
            sections: [
              { title: "Implementation outcomes", paragraphs: ["Acceptability concerns whether stakeholders consider an intervention agreeable. Adoption concerns the decision or action to begin using it. Appropriateness concerns perceived fit with the setting or problem. Feasibility concerns whether it can be carried out in that context.", "Fidelity, penetration, cost, and sustainability provide additional information about delivery and integration. These outcomes are distinct from participant outcomes such as knowledge, behavior, or wellbeing, although they can influence them."] },
              { title: "Determinants and frameworks", paragraphs: ["Implementation is shaped by characteristics of the intervention, individuals, inner setting, outer setting, and process. Staff beliefs, leadership support, workflow, policy, funding, training, and community partnerships can all affect uptake.", "Frameworks can organize determinants and strategies, but should not replace context-specific analysis. The research team should specify which barrier is targeted by each implementation strategy and how change will be measured."] },
              { title: "Sustainability", paragraphs: ["Sustainability concerns whether beneficial practices and their outcomes continue over time, including after temporary project support ends. It can depend on staffing, budgets, leadership transitions, data systems, and continued relevance to the setting.", "A sustainability plan should be developed early. It should consider who owns the work, how resources will be maintained, which components can be adapted, and how quality will be monitored."] }
            ],
            example: "A district adopts a learning-support program. Researchers measure educator acceptability, school-level adoption, delivery fidelity, student reach, implementation cost, and whether the program continues after initial coaching ends.",
            takeaways: ["Implementation outcomes are different from participant outcomes.", "Programs depend on organizational, individual, and policy conditions.", "Sustainability requires planned ownership, resources, and ongoing learning."],
            question: { prompt: "Which measure is an implementation outcome rather than a participant outcome?", options: ["Change in a participant's delayed recall score.", "Educator acceptability of the program.", "Change in a student's vocabulary knowledge.", "Participant-reported confidence after an activity."], answer: 1, explanation: "Acceptability concerns stakeholder views of the intervention and is an implementation outcome." }
          },
          {
            id: "process-outcome-evaluation",
            title: "Process, Outcome, and Impact Evaluation",
            description: "Distinguish whether a program was delivered, whether intended outcomes changed, and whether broader effects are plausible.",
            objectives: ["Compare process, outcome, and impact evaluation.", "Specify indicators and measurement time points.", "Explain how evaluation findings support program improvement."],
            vocabulary: ["Process evaluation", "Outcome evaluation", "Impact evaluation", "Indicator", "Program reach"],
            introduction: "Evaluation asks different questions at different stages. Process evaluation examines what was delivered, to whom, and under what conditions. Outcome evaluation examines changes in specified outcomes. Impact evaluation asks whether changes can be attributed to the intervention relative to a credible counterfactual or comparison.",
            sections: [
              { title: "Process evaluation", paragraphs: ["Process indicators may include reach, dose, fidelity, participation, acceptability, feasibility, and adaptation. They help distinguish a weak intervention theory from incomplete or inconsistent delivery.", "A program can be delivered as planned without producing the expected outcome. Conversely, a promising outcome pattern may occur even when delivery differs from the original plan. Process and outcome evidence should be interpreted together."] },
              { title: "Outcome and impact evaluation", paragraphs: ["Outcome evaluation requires clearly specified outcomes, reliable measures, appropriate time points, and attention to unintended effects. Short-term changes do not necessarily imply durable or broader impact.", "Impact evaluation needs a defensible comparison strategy. Randomization may be appropriate in some situations; quasi-experimental methods may be needed when random allocation is not feasible or ethical. Each design requires its own assumptions."] },
              { title: "Use of findings", paragraphs: ["Evaluation should be designed for a decision context: improve delivery, allocate resources, adapt a program, or decide whether further testing is warranted. Stakeholders need understandable reporting that includes limitations and uncertainty.", "A null or mixed result can still be informative. It may reveal implementation barriers, measurement problems, insufficient follow-up, heterogeneous effects, or a theory that needs revision."] }
            ],
            example: "A mentoring program evaluation reports how many students were reached, whether meetings occurred as planned, changes in a predefined engagement measure, and limitations in attributing those changes to the program.",
            takeaways: ["Process evaluation describes delivery and reach.", "Outcome evaluation examines specified changes; impact evaluation addresses attribution.", "Evaluation is useful when findings connect to real decisions and report limitations."],
            question: { prompt: "What is a central question of process evaluation?", options: ["Was the program delivered, to whom, and under what conditions?", "Did the program cause every long-term societal change?", "Which hypothesis is philosophically most appealing?", "Can results be reported without measuring implementation?"], answer: 0, explanation: "Process evaluation examines delivery, reach, participation, fidelity, adaptation, and context." }
          },
          {
            id: "prevention-program-evaluation-design",
            title: "Evaluation Designs for Prevention Programs",
            description: "Select evaluation strategies that match program roll-out, ethical constraints, and the strength of causal inference needed.",
            objectives: ["Compare randomized and quasi-experimental evaluation options.", "Identify outcome timing and comparison needs.", "Explain ethical and practical trade-offs."],
            vocabulary: ["Stepped-wedge design", "Interrupted time series", "Difference-in-differences", "Regression discontinuity", "Natural experiment"],
            introduction: "Prevention programs are often introduced across schools, organizations, communities, or service systems where individual randomization may be impractical. Evaluation design should be selected according to the program, unit of delivery, rollout process, ethical considerations, and decision being made.",
            sections: [
              { title: "Randomized and staged designs", paragraphs: ["Cluster randomization can be suitable when a program is delivered to whole classrooms, schools, or sites. A stepped-wedge design introduces an intervention to clusters in a randomized sequence, with all clusters eventually receiving it, but requires careful handling of time trends and the design's assumptions.", "Randomization should not be treated as an automatic ethical solution. Genuine uncertainty, consent, fairness, potential harm, and access to essential services must be considered."] },
              { title: "Quasi-experimental options", paragraphs: ["Interrupted time series evaluates whether outcome levels or trends change after an intervention, using repeated observations before and after implementation. Difference-in-differences compares changes between intervention and comparison groups and depends on a parallel-trends assumption.", "Regression discontinuity can use a prespecified threshold for program eligibility, while natural experiments exploit external changes not fully controlled by researchers. These approaches require detailed examination of assignment mechanisms and threats to identification."] },
              { title: "Design and context", paragraphs: ["The unit of assignment may differ from the unit of measurement. Researchers must account for clustering, contamination, implementation timing, concurrent policy changes, and spillover between groups.", "A design should be feasible and proportionate to the question. Transparent reporting of assumptions and sensitivity analyses is essential when the design cannot eliminate all alternative explanations."] }
            ],
            example: "A district rolls out an educator-support program across schools in stages. A researcher considers cluster randomization or a carefully designed comparison of outcome trends while documenting concurrent changes.",
            takeaways: ["Evaluation designs should fit the unit and timing of program delivery.", "Quasi-experimental designs depend on identifying assumptions.", "Ethics, access, spillover, and concurrent changes are design considerations."],
            question: { prompt: "What assumption is central to a basic difference-in-differences interpretation?", options: ["The groups must have identical sample sizes.", "Without the intervention, the groups would have followed parallel outcome trends.", "The outcome must be normally distributed in every setting.", "No group can experience any change over time."], answer: 1, explanation: "The parallel-trends assumption supports interpreting the difference in changes as an intervention-related contrast, subject to other assumptions." }
          },
          {
            id: "knowledge-translation-sustainability",
            title: "Knowledge Translation, Communication, and Sustainability",
            description: "Communicate research so different audiences can use it without overstating certainty or stripping away context.",
            objectives: ["Distinguish dissemination from implementation and knowledge translation.", "Adapt communication to the audience while preserving evidence limitations.", "Plan sustainability and feedback."],
            vocabulary: ["Knowledge translation", "Dissemination", "Knowledge mobilization", "Evidence-informed decision", "Sustainability"],
            introduction: "Research has value when findings can be interpreted and used responsibly. Knowledge translation involves synthesis, exchange, adaptation, and application of evidence with stakeholders. It is not simply simplifying a result into a headline; it requires preserving uncertainty, context, and the conditions under which evidence applies.",
            sections: [
              { title: "Audiences and evidence products", paragraphs: ["Researchers, educators, practitioners, policymakers, families, and community members may need different formats and levels of detail. A technical report, evidence brief, infographic, presentation, and facilitated discussion can serve different purposes.", "Audience adaptation should not distort the direction, magnitude, or uncertainty of findings. Communication should identify the population, intervention, comparison, outcome, follow-up, and important limitations."] },
              { title: "Exchange and co-production", paragraphs: ["Knowledge exchange is more than one-way dissemination. Stakeholders can help define relevant questions, interpret findings, identify barriers, and shape adaptation. Their involvement should be meaningful and transparent.", "Evidence-informed decisions combine research evidence with context, expertise, values, resources, and the preferences of affected communities. Research findings do not eliminate the need for judgment or accountability."] },
              { title: "Sustainability and feedback", paragraphs: ["Sustained use may require organizational ownership, workforce development, funding, leadership support, monitoring, and plans for staff turnover. A program that depends on one enthusiastic champion may not be stable over time.", "Feedback systems help identify whether a program remains useful and equitable as settings change. Sustainability should include the ability to stop, revise, or replace an intervention when evidence or context no longer supports it."] }
            ],
            example: "A research team prepares a short evidence brief for school leaders and a detailed methods appendix for researchers, with both products stating the population, outcome, uncertainty, and limits of causal interpretation.",
            takeaways: ["Knowledge translation is two-way and context-sensitive.", "Audience-friendly communication must preserve uncertainty and limitations.", "Sustainability requires ownership, resources, monitoring, and willingness to adapt."],
            question: { prompt: "What is an important feature of responsible knowledge translation?", options: ["Removing uncertainty so findings sound decisive.", "Adapting communication while preserving the evidence, context, and limitations.", "Using the same format for every audience.", "Treating research findings as a substitute for stakeholder judgment."], answer: 1, explanation: "Responsible translation makes evidence usable while retaining important limits and the context in which findings were obtained." }
          }
        ]
      }
    ]
  );

  const courses = [
    foundationsPsychology,
    biologicalPsychology,
    cognitivePsychology,
    developmentalPsychology,
    neuroscienceFoundations,
    researchMethods,
    socialPsychology,
    personalityPsychology,
    clinicalPsychology,
    forensicPsychology,
    researchIntegrity,
    advancedResearchMethods,
    quantitativeResearch,
    preventionScience
  ];

  /*
   * LESSON CONTENT INDEX
   *
   * Content is stored separately from the catalogue records
   * through a generated index. This keeps lesson rendering
   * consistent across every course.
   */

  const lessonContent = {};

  function indexLessonContent() {
    courses.forEach(course => {
      course.modules.forEach(module => {
        module.lessons.forEach(lesson => {
          lessonContent[lesson.id] = lesson.content;
        });
      });
    });
  }

  indexLessonContent();

  /*
   * APPLICATION STATE
   *
   * The original storage key is deliberately unchanged.
   * Existing completed lesson IDs, notes, and quiz results
   * remain available after this curriculum expansion.
   */

  const state = {
    selectedCourse: "foundations-psychology",
    selectedLesson: null,
    search: "",
    level: "All levels",
    completedLessons: new Set(),
    notes: {},
    quizResults: {},
    updatedAt: null
  };

  function loadProgress() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));

      if (!saved) return;

      if (Array.isArray(saved.completedLessons)) {
        state.completedLessons = new Set(saved.completedLessons);
      }

      if (saved.notes && typeof saved.notes === "object") {
        state.notes = saved.notes;
      }

      if (saved.quizResults && typeof saved.quizResults === "object") {
        state.quizResults = saved.quizResults;
      }

      if (typeof saved.updatedAt === "string") {
        state.updatedAt = saved.updatedAt;
      }
    } catch (error) {
      console.warn("Curriculum progress could not be loaded.", error);
    }
  }

  function getProgressSnapshot() {
    return {
      completedLessons: [...state.completedLessons],
      notes: { ...state.notes },
      quizResults: { ...state.quizResults },
      updatedAt: state.updatedAt || null
    };
  }

  function saveProgress(options = {}) {
    state.updatedAt = new Date().toISOString();
    const snapshot = getProgressSnapshot();

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
    } catch (error) {
      console.error("Curriculum progress could not be saved.", error);
    }

    if (options.emit !== false) {
      window.dispatchEvent(new CustomEvent("corcon:progress-changed", {
        detail: snapshot
      }));
    }
  }

  function importProgress(remoteSnapshot = {}) {
    const validLessonIds = new Set(getAllLessons().map(lesson => lesson.id));
    const localSnapshot = getProgressSnapshot();
    const remoteCompleted = Array.isArray(remoteSnapshot.completedLessons)
      ? remoteSnapshot.completedLessons.filter(id => validLessonIds.has(id))
      : [];
    const localCompleted = localSnapshot.completedLessons.filter(id => validLessonIds.has(id));

    state.completedLessons = new Set([...localCompleted, ...remoteCompleted]);

    const localTime = Date.parse(localSnapshot.updatedAt || "") || 0;
    const remoteTime = Date.parse(remoteSnapshot.updatedAt || "") || 0;
    const preferredNotes = remoteTime > localTime
      ? remoteSnapshot.notes
      : localSnapshot.notes;

    state.notes = preferredNotes && typeof preferredNotes === "object"
      ? { ...preferredNotes }
      : {};

    const mergedResults = { ...(localSnapshot.quizResults || {}) };
    for (const [lessonId, remoteResult] of Object.entries(remoteSnapshot.quizResults || {})) {
      const localResult = mergedResults[lessonId];
      const localChecked = Date.parse(localResult?.checkedAt || "") || localTime;
      const remoteChecked = Date.parse(remoteResult?.checkedAt || "") || remoteTime;

      if (!localResult || remoteChecked >= localChecked) {
        mergedResults[lessonId] = remoteResult;
      }
    }
    state.quizResults = mergedResults;
    state.updatedAt = new Date(Math.max(localTime, remoteTime, Date.now())).toISOString();
    saveProgress({ emit: false });
    return getProgressSnapshot();
  }

  function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    })[character]);
  }

  function getAllLessons() {
    return courses.flatMap(course =>
      course.modules.flatMap(module => module.lessons)
    );
  }

  function getLesson(lessonId) {
    for (const course of courses) {
      for (const module of course.modules) {
        const lesson = module.lessons.find(item => item.id === lessonId);

        if (lesson) {
          return { lesson, module, course };
        }
      }
    }

    return null;
  }

  function getCourseProgress(course) {
    const lessons = course.modules.flatMap(module => module.lessons);

    const completed = lessons.filter(lesson =>
      state.completedLessons.has(lesson.id)
    ).length;

    return {
      total: lessons.length,
      completed,
      percent: lessons.length
        ? Math.round((completed / lessons.length) * 100)
        : 0
    };
  }

  function getAcademyProgress() {
    const allLessons = getAllLessons();

    const completed = allLessons.filter(lesson =>
      state.completedLessons.has(lesson.id)
    ).length;

    return {
      total: allLessons.length,
      completed,
      percent: allLessons.length
        ? Math.round((completed / allLessons.length) * 100)
        : 0
    };
  }

  /*
   * STYLES
   */

  function addStyles() {
    if (document.getElementById("curriculum-module-styles")) return;

    const style = document.createElement("style");
    style.id = "curriculum-module-styles";

    style.textContent = `
      .curriculum-app {
        color: var(--text-primary, #29231f);
      }

      .curriculum-heading {
        margin-bottom: 24px;
      }

      .curriculum-heading h2,
      .curriculum-detail-card h2,
      .lesson-workspace h2,
      .lesson-workspace h3 {
        color: #4e0000;
        font-family: "Book Antiqua", Georgia, serif;
      }

      .curriculum-toolbar {
        display: grid;
        grid-template-columns: 1fr 220px;
        gap: 12px;
        margin: 22px 0;
      }

      .curriculum-toolbar input,
      .curriculum-toolbar select,
      .lesson-notes textarea {
        width: 100%;
        padding: 12px;
        border: 1px solid #ded3c5;
        border-radius: 8px;
        background: #fffdf8;
        color: #29231f;
        font: inherit;
      }

      .curriculum-summary,
      .curriculum-course-card,
      .curriculum-detail-card,
      .lesson-panel {
        background: #fffdf8;
        border: 1px solid #ded3c5;
        border-radius: 12px;
        padding: 20px;
        box-shadow: 0 3px 12px rgba(55,35,25,.05);
      }

      .curriculum-summary {
        margin-bottom: 20px;
      }

      .curriculum-summary-grid {
        display: grid;
        grid-template-columns: repeat(3,1fr);
        gap: 12px;
      }

      .curriculum-stat strong {
        display: block;
        color: #4e0000;
        font-size: 1.5rem;
      }

      .curriculum-course-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit,minmax(240px,1fr));
        gap: 16px;
      }

      .curriculum-course-card {
        display: flex;
        flex-direction: column;
        gap: 10px;
      }

      .curriculum-course-card h3,
      .curriculum-detail-card h3 {
        color: #4e0000;
        font-family: "Book Antiqua", Georgia, serif;
        margin: 0;
      }

      .curriculum-course-card p {
        line-height: 1.6;
      }

      .curriculum-meta {
        color: #766c63;
        font-size: .88rem;
      }

      .curriculum-progress-track {
        height: 9px;
        background: #eee6d9;
        border-radius: 20px;
        overflow: hidden;
        margin: 8px 0;
      }

      .curriculum-progress-fill {
        height: 100%;
        background: #4e0000;
        transition: width .2s ease;
      }

      .curriculum-button {
        border: 0;
        border-radius: 7px;
        background: #4e0000;
        color: white;
        padding: 10px 14px;
        cursor: pointer;
        font: inherit;
      }

      .curriculum-button:hover {
        background: #6a1717;
      }

      .curriculum-button.secondary {
        background: #eee6d9;
        color: #4e0000;
        border: 1px solid #ded3c5;
      }

      .curriculum-button.secondary:hover {
        background: #e5d8c8;
      }

      .curriculum-back {
        margin-bottom: 18px;
      }

      .curriculum-module {
        margin: 16px 0;
        border: 1px solid #ded3c5;
        border-radius: 10px;
        background: #fffdf8;
        overflow: hidden;
      }

      .curriculum-module summary {
        padding: 16px;
        cursor: pointer;
        color: #4e0000;
        font-weight: 700;
      }

      .curriculum-module-content {
        padding: 0 18px 18px;
      }

      .curriculum-objectives {
        background: #f5f0e6;
        border-radius: 8px;
        padding: 14px 18px;
      }

      .curriculum-lesson {
        display: grid;
        grid-template-columns: 24px 1fr;
        gap: 10px;
        padding: 14px 0;
        border-bottom: 1px solid #eee6d9;
      }

      .curriculum-lesson:last-child {
        border-bottom: 0;
      }

      .curriculum-lesson input {
        width: 17px;
        height: 17px;
        accent-color: #4e0000;
        margin-top: 4px;
      }

      .curriculum-lesson label {
        cursor: pointer;
      }

      .curriculum-lesson-title {
        font-weight: 700;
      }

      .curriculum-lesson-description {
        color: #766c63;
        margin: 5px 0;
        line-height: 1.5;
      }

      .curriculum-tags {
        color: #766c63;
        font-size: .85rem;
        margin: 8px 0;
      }

      .curriculum-empty {
        padding: 24px;
        background: #fffdf8;
        border: 1px dashed #ded3c5;
        border-radius: 10px;
      }

      .lesson-workspace {
        margin-top: 8px;
      }

      .lesson-breadcrumb {
        color: #766c63;
        font-size: .9rem;
        margin-bottom: 12px;
      }

      .lesson-header {
        padding: 24px;
        border-radius: 12px;
        background: #f5f0e6;
        border: 1px solid #ded3c5;
        margin-bottom: 18px;
      }

      .lesson-header h2 {
        margin: 8px 0;
      }

      .lesson-header p {
        line-height: 1.65;
      }

      .lesson-content-grid {
        display: grid;
        grid-template-columns: minmax(0,1fr) 280px;
        gap: 18px;
        align-items: start;
      }

      .lesson-main,
      .lesson-sidebar {
        display: grid;
        gap: 16px;
      }

      .lesson-panel h3 {
        margin-top: 0;
      }

      .lesson-panel p {
        line-height: 1.75;
      }

      .lesson-section {
        padding-bottom: 14px;
        margin-bottom: 16px;
        border-bottom: 1px solid #eee6d9;
      }

      .lesson-section:last-child {
        border-bottom: 0;
        margin-bottom: 0;
        padding-bottom: 0;
      }

      .lesson-section h4 {
        color: #4e0000;
        margin-bottom: 8px;
      }

      .lesson-example {
        background: #f5f0e6;
        border-left: 4px solid #4e0000;
        padding: 14px 16px;
        border-radius: 6px;
        line-height: 1.7;
      }

      .lesson-vocabulary {
        display: grid;
        gap: 10px;
      }

      .lesson-vocabulary-item {
        padding-bottom: 9px;
        border-bottom: 1px solid #eee6d9;
      }

      .lesson-vocabulary-item:last-child {
        border-bottom: 0;
      }

      .lesson-vocabulary-item strong {
        display: block;
        color: #4e0000;
      }

      .lesson-notes textarea {
        min-height: 180px;
        resize: vertical;
      }

      .lesson-note-status {
        color: #766c63;
        font-size: .85rem;
        margin-top: 8px;
      }

      .lesson-quiz-option {
        display: flex;
        gap: 10px;
        align-items: flex-start;
        padding: 12px;
        margin: 8px 0;
        border: 1px solid #ded3c5;
        border-radius: 8px;
        cursor: pointer;
      }

      .lesson-quiz-option:hover {
        background: #f5f0e6;
      }

      .lesson-quiz-option input {
        margin-top: 4px;
        accent-color: #4e0000;
      }

      .lesson-quiz-feedback {
        padding: 14px;
        border-radius: 8px;
        background: #f5f0e6;
        margin-top: 14px;
        line-height: 1.6;
      }

      .lesson-completion {
        display: flex;
        flex-wrap: wrap;
        gap: 10px;
        align-items: center;
      }

      .lesson-status {
        color: #766c63;
        font-size: .9rem;
      }

      @media(max-width:800px) {
        .lesson-content-grid {
          grid-template-columns: 1fr;
        }
      }

      @media(max-width:650px) {
        .curriculum-toolbar,
        .curriculum-summary-grid {
          grid-template-columns: 1fr;
        }
      }
    `;

    document.head.appendChild(style);
  }

  /*
   * COURSE CATALOGUE
   */

  function renderCatalogue(container) {
    state.selectedLesson = null;

    const filtered = courses.filter(course => {
      const matchesSearch = [
        course.title,
        course.department,
        course.description
      ].join(" ").toLowerCase().includes(state.search.toLowerCase());

      const matchesLevel =
        state.level === "All levels" || course.level === state.level;

      return matchesSearch && matchesLevel;
    });

    const academyProgress = getAcademyProgress();

    container.innerHTML = `
      <div class="curriculum-app">
        <div class="curriculum-heading">
          <h2>Curriculum Department</h2>
          <p>
            Explore a structured academic programme across psychology,
            neuroscience, and scientific research.
          </p>
        </div>

        <div class="curriculum-summary">
          <h3>Academy Curriculum Overview</h3>

          <div class="curriculum-summary-grid">
            <div class="curriculum-stat">
              <strong>${courses.length}</strong>
              <span>Structured courses</span>
            </div>

            <div class="curriculum-stat">
              <strong>${academyProgress.total}</strong>
              <span>Structured lessons</span>
            </div>

            <div class="curriculum-stat">
              <strong>${academyProgress.completed}</strong>
              <span>Lessons completed</span>
            </div>
          </div>

          <div class="curriculum-progress-track">
            <div class="curriculum-progress-fill"
              style="width:${academyProgress.percent}%"></div>
          </div>

          <div class="curriculum-meta">
            ${academyProgress.percent}% overall curriculum progress
          </div>
        </div>

        <div class="curriculum-toolbar">
          <input id="curriculum-search"
            type="search"
            placeholder="Search courses or subjects..."
            value="${escapeHTML(state.search)}"
            aria-label="Search courses">

          <select id="curriculum-level"
            aria-label="Filter by academic level">
            ${["All levels","Foundational","Intermediate","Advanced","Research-level"].map(level => `
              <option value="${level}"
                ${state.level === level ? "selected" : ""}>
                ${level}
              </option>
            `).join("")}
          </select>
        </div>

        <h3>Course Catalogue</h3>

        <div class="curriculum-course-grid">
          ${filtered.length ? filtered.map(course => {
            const progress = getCourseProgress(course);

            return `
              <article class="curriculum-course-card">
                <div class="curriculum-meta">
                  ${escapeHTML(course.department)} · ${escapeHTML(course.level)}
                </div>

                <h3>${escapeHTML(course.title)}</h3>

                <p>${escapeHTML(course.description)}</p>

                <div class="curriculum-meta">
                  ${course.modules.length
                    ? `${progress.total} structured lessons · ${progress.completed} completed`
                    : "Course information"}
                </div>

                <div class="curriculum-progress-track">
                  <div class="curriculum-progress-fill"
                    style="width:${progress.percent}%"></div>
                </div>

                <div class="curriculum-meta">
                  ${progress.percent}% course progress
                </div>

                <button class="curriculum-button"
                  data-open-course="${course.id}">
                  ${course.modules.length ? "Open course" : "View course entry"}
                </button>
              </article>
            `;
          }).join("") : `
            <div class="curriculum-empty">
              No courses match that search. Try another term or academic level.
            </div>
          `}
        </div>
      </div>
    `;

    const searchInput = container.querySelector("#curriculum-search");

    searchInput.addEventListener("input", event => {
      state.search = event.target.value;

      const cursorPosition = event.target.selectionStart;

      renderCatalogue(container);

      const updatedSearch = container.querySelector("#curriculum-search");
      updatedSearch.focus();
      updatedSearch.setSelectionRange(cursorPosition, cursorPosition);
    });

    container.querySelector("#curriculum-level").addEventListener("change", event => {
      state.level = event.target.value;
      renderCatalogue(container);
    });

    container.querySelectorAll("[data-open-course]").forEach(button => {
      button.addEventListener("click", () => {
        state.selectedCourse = button.dataset.openCourse;
        renderCourse(container);
      });
    });
  }

  /*
   * COURSE VIEW
   */

  function renderCourse(container) {
    state.selectedLesson = null;

    const course = courses.find(item =>
      item.id === state.selectedCourse
    );

    if (!course) {
      renderCatalogue(container);
      return;
    }

    if (!course.modules.length) {
      container.innerHTML = `
        <div class="curriculum-app">
          <button class="curriculum-button curriculum-back"
            id="curriculum-back">
            ← Course catalogue
          </button>

          <div class="curriculum-detail-card">
            <div class="curriculum-meta">
              ${escapeHTML(course.department)} · ${escapeHTML(course.level)}
            </div>

            <h2>${escapeHTML(course.title)}</h2>

            <p>${escapeHTML(course.description)}</p>

            <p>
              <strong>Course entry:</strong>
              Catalogue record without structured lessons
            </p>

            <p>
              This entry contains a course description but no modules or
              lessons to open. Return to the catalogue and choose one of
              the structured courses to continue studying.
            </p>
          </div>
        </div>
      `;

      container.querySelector("#curriculum-back").addEventListener("click", () => {
        renderCatalogue(container);
      });

      return;
    }

    const progress = getCourseProgress(course);

    container.innerHTML = `
      <div class="curriculum-app">
        <button class="curriculum-button curriculum-back"
          id="curriculum-back">
          ← Course catalogue
        </button>

        <div class="curriculum-detail-card">
          <div class="curriculum-meta">
            ${escapeHTML(course.department)} · ${escapeHTML(course.level)}
          </div>

          <h2>${escapeHTML(course.title)}</h2>

          <p>${escapeHTML(course.description)}</p>

          <h3>Course Progress</h3>

          <div class="curriculum-progress-track">
            <div class="curriculum-progress-fill"
              style="width:${progress.percent}%"></div>
          </div>

          <p>
            ${progress.completed} of ${progress.total} lessons completed
            · ${progress.percent}%
          </p>
        </div>

        ${course.modules.map(module => `
          <details class="curriculum-module" open>
            <summary>${escapeHTML(module.title)}</summary>

            <div class="curriculum-module-content">
              <p>${escapeHTML(module.description)}</p>

              <div class="curriculum-objectives">
                <strong>Module learning objectives</strong>

                <ul>
                  ${module.objectives.map(objective => `
                    <li>${escapeHTML(objective)}</li>
                  `).join("")}
                </ul>
              </div>

              <h4>Lessons</h4>

              ${module.lessons.map(lesson => `
                <div class="curriculum-lesson">
                  <input type="checkbox"
                    id="lesson-${lesson.id}"
                    data-lesson-completion="${lesson.id}"
                    ${state.completedLessons.has(lesson.id) ? "checked" : ""}
                    aria-label="Mark ${escapeHTML(lesson.title)} complete">

                  <div>
                    <div class="curriculum-lesson-title">
                      ${escapeHTML(lesson.title)}
                    </div>

                    <p class="curriculum-lesson-description">
                      ${escapeHTML(lesson.description)}
                    </p>

                    <div class="curriculum-meta">
                      Learning objectives
                    </div>

                    <ul>
                      ${lesson.objectives.map(objective => `
                        <li>${escapeHTML(objective)}</li>
                      `).join("")}
                    </ul>

                    <div class="curriculum-tags">
                      Vocabulary:
                      ${lesson.vocabulary.map(escapeHTML).join(" · ")}
                    </div>

                    <button class="curriculum-button"
                      data-open-lesson="${lesson.id}">
                      Open learning environment
                    </button>
                  </div>
                </div>
              `).join("")}
            </div>
          </details>
        `).join("")}
      </div>
    `;

    container.querySelector("#curriculum-back").addEventListener("click", () => {
      renderCatalogue(container);
    });

    container.querySelectorAll("[data-lesson-completion]").forEach(checkbox => {
      checkbox.addEventListener("change", event => {
        const lessonId = event.target.dataset.lessonCompletion;

        if (event.target.checked) {
          state.completedLessons.add(lessonId);
        } else {
          state.completedLessons.delete(lessonId);
        }

        saveProgress();
        renderCourse(container);
      });
    });

    container.querySelectorAll("[data-open-lesson]").forEach(button => {
      button.addEventListener("click", () => {
        renderLesson(container, button.dataset.openLesson);
      });
    });
  }

  /*
   * LESSON LEARNING ENVIRONMENT
   */

  function renderLesson(container, lessonId) {
    const record = getLesson(lessonId);
    const content = lessonContent[lessonId];

    if (!record || !content) {
      renderCourse(container);
      return;
    }

    state.selectedLesson = lessonId;

    const { lesson, module, course } = record;

    const savedAnswer = state.quizResults[lessonId];
    const savedNote = state.notes[lessonId] || "";
    const isComplete = state.completedLessons.has(lessonId);

    container.innerHTML = `
      <div class="curriculum-app lesson-workspace"
        data-lesson-id="${escapeHTML(lesson.id)}"
        data-course-id="${escapeHTML(course.id)}"
        data-module-id="${escapeHTML(module.id)}">

        <button class="curriculum-button curriculum-back"
          id="lesson-back">
          ← Back to ${escapeHTML(course.title)}
        </button>

        <div class="lesson-header">
          <div class="lesson-breadcrumb">
            ${escapeHTML(course.title)} /
            ${escapeHTML(module.title)}
          </div>

          <div class="curriculum-meta">
            ${escapeHTML(course.level.toUpperCase())} LEVEL · LESSON
          </div>

          <h2>${escapeHTML(lesson.title)}</h2>

          <p>${escapeHTML(lesson.description)}</p>

          <div class="lesson-completion">
            <span class="lesson-status">
              ${isComplete ? "Lesson marked complete" : "Lesson not yet completed"}
            </span>

            <button class="curriculum-button"
              id="lesson-completion-toggle">
              ${isComplete ? "Mark as incomplete" : "Mark lesson complete"}
            </button>
          </div>
        </div>

        <div class="lesson-content-grid">
          <div class="lesson-main">
            <section class="lesson-panel">
              <h3>Lesson introduction</h3>
              <p>${escapeHTML(content.introduction)}</p>
            </section>

            <section class="lesson-panel">
              <h3>Instructional content</h3>

              ${content.sections.map(section => `
                <div class="lesson-section">
                  <h4>${escapeHTML(section.title)}</h4>

                  ${section.paragraphs.map(paragraph => `
                    <p>${escapeHTML(paragraph)}</p>
                  `).join("")}
                </div>
              `).join("")}
            </section>

            <section class="lesson-panel">
              <h3>Applied example</h3>

              <div class="lesson-example">
                ${escapeHTML(content.example)}
              </div>
            </section>

            <section class="lesson-panel">
              <h3>Key takeaways</h3>

              <ul>
                ${content.keyTakeaways.map(item => `
                  <li>${escapeHTML(item)}</li>
                `).join("")}
              </ul>
            </section>

            ${content.corconLenses ? `
              <section class="lesson-panel corcon-two-lens-panel">
                <h3>The CorCon two-lens reading</h3>
                <p>Use both lenses before deciding what the evidence means. Neither lens replaces the other.</p>
                <div class="corcon-lens-reading-grid">
                  <article>
                    <p class="corcon-lens-label">CORTEX LENS</p>
                    <h4>Examine the process</h4>
                    <p>${escapeHTML(content.corconLenses.cortex)}</p>
                  </article>
                  <article>
                    <p class="corcon-lens-label">CONTEXT LENS</p>
                    <h4>Examine the conditions</h4>
                    <p>${escapeHTML(content.corconLenses.context)}</p>
                  </article>
                </div>
              </section>
            ` : ""}

            ${Array.isArray(content.furtherReading) && content.furtherReading.length ? `
              <section class="lesson-panel lesson-further-reading">
                <h3>Further reading and research references</h3>
                <p>These scholarly and professional resources extend the lesson. Check the original publication and its methods before relying on a source.</p>
                <ul>
                  ${content.furtherReading.map(reference => `
                    <li>
                      <a href="${escapeHTML(reference.url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(reference.title)}</a>
                      <p class="curriculum-meta">${escapeHTML(reference.citation)}</p>
                      <p>${escapeHTML(reference.note)}</p>
                    </li>
                  `).join("")}
                </ul>
              </section>
            ` : ""}

            <section class="lesson-panel">
              <h3>Knowledge check</h3>

              <p>${escapeHTML(content.question.prompt)}</p>

              <form id="lesson-quiz">
                ${content.question.options.map((option, index) => `
                  <label class="lesson-quiz-option">
                    <input type="radio"
                      name="lesson-answer"
                      value="${index}"
                      ${savedAnswer && Number(savedAnswer.answer) === index ? "checked" : ""}>

                    <span>${escapeHTML(option)}</span>
                  </label>
                `).join("")}

                <button class="curriculum-button" type="submit">
                  Check answer
                </button>
              </form>

              <div id="lesson-quiz-feedback" aria-live="polite">
                ${savedAnswer ? `
                  <div class="lesson-quiz-feedback">
                    <strong>
                      ${savedAnswer.correct
                        ? "Correct."
                        : "Not quite. Review the explanation."}
                    </strong>

                    <p>${escapeHTML(content.question.explanation)}</p>
                  </div>
                ` : ""}
              </div>
            </section>
          </div>

          <aside class="lesson-sidebar">
            <section class="lesson-panel">
              <h3>Learning objectives</h3>

              <ul>
                ${lesson.objectives.map(objective => `
                  <li>${escapeHTML(objective)}</li>
                `).join("")}
              </ul>
            </section>

            <section class="lesson-panel">
              <h3>Key vocabulary</h3>

              <div class="lesson-vocabulary">
                ${lesson.vocabulary.map(term => `
                  <div class="lesson-vocabulary-item">
                    <strong>${escapeHTML(term)}</strong>
                  </div>
                `).join("")}
              </div>
            </section>

            <section class="lesson-panel lesson-notes">
              <h3>My lesson notes</h3>

              <p class="curriculum-meta">
                Your notes are saved in this browser.
              </p>

              <textarea id="lesson-notes"
                placeholder="Write definitions, questions, connections, or anything you want to remember...">${escapeHTML(savedNote)}</textarea>

              <div class="lesson-note-status"
                id="lesson-note-status">
                ${savedNote ? "Saved notes loaded." : "No notes saved yet."}
              </div>

              <button class="curriculum-button secondary"
                id="save-lesson-notes">
                Save notes
              </button>
            </section>
          </aside>
        </div>
      </div>
    `;

    container.querySelector("#lesson-back").addEventListener("click", () => {
      renderCourse(container);
    });

    container.querySelector("#lesson-completion-toggle").addEventListener("click", () => {
      if (state.completedLessons.has(lessonId)) {
        state.completedLessons.delete(lessonId);
      } else {
        state.completedLessons.add(lessonId);
      }

      saveProgress();
      renderLesson(container, lessonId);
    });

    container.querySelector("#save-lesson-notes").addEventListener("click", () => {
      const noteValue = container.querySelector("#lesson-notes").value;

      state.notes[lessonId] = noteValue;
      saveProgress();

      container.querySelector("#lesson-note-status").textContent =
        "Notes saved successfully.";
    });

    container.querySelector("#lesson-quiz").addEventListener("submit", event => {
      event.preventDefault();

      const selected = container.querySelector(
        'input[name="lesson-answer"]:checked'
      );

      const feedback = container.querySelector("#lesson-quiz-feedback");

      if (!selected) {
        feedback.innerHTML = `
          <div class="lesson-quiz-feedback">
            Select an answer before submitting.
          </div>
        `;
        return;
      }

      const selectedAnswer = Number(selected.value);
      const correct = selectedAnswer === content.question.answer;

      state.quizResults[lessonId] = {
        answer: selectedAnswer,
        correct,
        checkedAt: new Date().toISOString()
      };

      saveProgress();

      feedback.innerHTML = `
        <div class="lesson-quiz-feedback">
          <strong>
            ${correct
              ? "Correct."
              : "Not quite. Review the explanation."}
          </strong>

          <p>${escapeHTML(content.question.explanation)}</p>
        </div>
      `;
    });
  }

  /*
   * INITIALIZATION
   */

  function initialize() {
    const container = document.getElementById("curriculum");

    if (!container) {
      console.warn(
        "Curriculum section not found. Module was not initialized."
      );
      return;
    }

    loadProgress();
    addStyles();
    renderCatalogue(container);

    console.info(
      "Curriculum Module v3.0.0 initialized.",
      {
        courses: courses.length,
        lessons: getAllLessons().length
      }
    );
  }

  /*
   * PUBLIC API
   *
   * Other academy modules can use these methods to identify
   * lessons, retrieve lesson content, and calculate progress.
   */

  window.CurriculumModule = {
    initialize,
    openLesson: lessonId => {
      const container = document.getElementById("curriculum");
      if (!container || !getLesson(lessonId) || !lessonContent[lessonId]) return false;
      renderLesson(container, lessonId);
      return true;
    },
    openCourse: courseId => {
      const container = document.getElementById("curriculum");
      const course = courses.find(item => item.id === courseId);
      if (!container || !course) return false;
      state.selectedCourse = courseId;
      state.selectedLesson = null;
      renderCourse(container);
      return true;
    },

    getCourses: () => courses,

    getAllLessons: () => getAllLessons(),

    getLesson: lessonId => getLesson(lessonId),

    getCompletedLessons: () => [
      ...state.completedLessons
    ],

    getProgressSnapshot,
    importProgress,

    getProgress: () => {
      const progress = getAcademyProgress();

      return {
        completedLessons: progress.completed,
        totalLessons: progress.total,
        percent: progress.percent
      };
    },

    getCourseProgress: courseId => {
      const course = courses.find(item => item.id === courseId);

      return course ? getCourseProgress(course) : null;
    },

    getNotes: () => ({ ...state.notes }),

    getQuizResults: () => ({ ...state.quizResults }),

    getLessonContent: lessonId =>
      lessonContent[lessonId] || null
  };

  document.addEventListener("corcon:academy-ready", initialize, { once: true });
})();
