
"use strict";

/*
 * Psychology & Neuroscience Research Academy
 * Curriculum Module
 * Version: 2.0.0
 *
 * Features:
 * - Searchable course catalogue
 * - Academic-level filtering
 * - Structured courses, modules, and lessons
 * - Dedicated lesson learning environment
 * - Learning objectives and vocabulary
 * - Teaching content and applied examples
 * - Interactive knowledge checks with explanations
 * - Persistent lesson notes
 * - Persistent knowledge-check results
 * - Persistent lesson completion
 * - Automatic course progress calculations
 */

(() => {
  const STORAGE_KEY = "pnra_curriculum_v1";

  const courses = [
    {
      id: "foundations-psychology",
      title: "Foundations of Psychology",
      department: "Psychology",
      level: "Foundational",
      credits: "Core course",
      description: "Explore the history, philosophical foundations, major schools of thought, and scientific development of modern psychology.",
      status: "Available",
      modules: [
        {
          id: "history",
          title: "Module 1: History and Philosophy of Psychology",
          description: "Understand how psychology developed into an empirical scientific discipline.",
          objectives: [
            "Explain the distinction between philosophical inquiry and empirical psychology.",
            "Describe the influence of early physiological research.",
            "Compare major historical schools of psychological thought."
          ],
          lessons: [
            {
              id: "origins",
              title: "The Origins of Psychological Inquiry",
              description: "Examine early philosophical questions about the mind, behavior, knowledge, and human nature.",
              objectives: [
                "Identify major philosophical questions that shaped psychology.",
                "Explain why introspection alone cannot establish scientific conclusions."
              ],
              vocabulary: ["Empiricism", "Rationalism", "Introspection", "Epistemology"]
            },
            {
              id: "physiology",
              title: "The Development of Experimental Psychology",
              description: "Study the influence of physiology, psychophysics, and laboratory experimentation.",
              objectives: [
                "Explain how physiological research influenced psychology.",
                "Describe the importance of controlled observation and measurement."
              ],
              vocabulary: ["Psychophysics", "Reaction time", "Experimental method", "Measurement"]
            },
            {
              id: "scientific-method",
              title: "Psychology as a Scientific Discipline",
              description: "Examine operational definitions, hypotheses, variables, and falsifiability.",
              objectives: [
                "Distinguish a hypothesis from a theory.",
                "Identify independent and dependent variables.",
                "Explain falsifiability and operational definitions."
              ],
              vocabulary: ["Hypothesis", "Theory", "Operational definition", "Falsifiability"]
            }
          ]
        },
        {
          id: "schools",
          title: "Module 2: Major Schools of Psychological Thought",
          description: "Compare the historical frameworks that shaped contemporary psychology.",
          objectives: [
            "Compare structuralism and functionalism.",
            "Explain the central assumptions of behaviorism.",
            "Describe the contributions of Gestalt, psychoanalytic, and humanistic approaches."
          ],
          lessons: [
            {
              id: "structuralism-functionalism",
              title: "Structuralism and Functionalism",
              description: "Explore early attempts to understand the structure and function of conscious experience.",
              objectives: [
                "Define structuralism and functionalism.",
                "Compare their central research questions."
              ],
              vocabulary: ["Structuralism", "Functionalism", "Consciousness", "Adaptation"]
            },
            {
              id: "behaviorism",
              title: "Behaviorism and Learning",
              description: "Study observable behavior, conditioning, reinforcement, and environmental influence.",
              objectives: [
                "Explain classical and operant conditioning at an introductory level.",
                "Describe the behaviorist emphasis on observable behavior."
              ],
              vocabulary: ["Behaviorism", "Conditioning", "Reinforcement", "Stimulus"]
            },
            {
              id: "gestalt-psychoanalytic-humanistic",
              title: "Gestalt, Psychoanalytic, and Humanistic Psychology",
              description: "Examine three influential perspectives and their different assumptions about human experience.",
              objectives: [
                "Describe the Gestalt principle that organized wholes matter.",
                "Summarize the historical influence of psychoanalytic theory.",
                "Identify central themes of humanistic psychology."
              ],
              vocabulary: ["Gestalt", "Unconscious", "Humanism", "Self-actualization"]
            },
            {
              id: "cognitive-revolution",
              title: "The Cognitive Revolution",
              description: "Understand the shift toward studying internal mental processes using scientific methods.",
              objectives: [
                "Explain why cognitive psychology emerged.",
                "Describe how information-processing models influenced the field."
              ],
              vocabulary: ["Cognitive revolution", "Information processing", "Mental representation"]
            }
          ]
        },
        {
          id: "modern-psychology",
          title: "Module 3: Modern Scientific Psychology",
          description: "Connect historical perspectives to current psychological research.",
          objectives: [
            "Identify major contemporary perspectives.",
            "Explain why psychological questions often require multiple levels of analysis.",
            "Evaluate the importance of replication and research ethics."
          ],
          lessons: [
            {
              id: "modern-perspectives",
              title: "Contemporary Perspectives",
              description: "Explore biological, cognitive, behavioral, developmental, social, and cultural perspectives.",
              objectives: [
                "Distinguish major contemporary perspectives.",
                "Apply multiple perspectives to one psychological question."
              ],
              vocabulary: ["Biopsychosocial", "Cognitive", "Developmental", "Sociocultural"]
            },
            {
              id: "levels-analysis",
              title: "Levels of Analysis",
              description: "Investigate how biological, psychological, and social explanations can complement one another.",
              objectives: [
                "Differentiate biological, psychological, and social levels of analysis.",
                "Explain why complex behavior rarely has one simple explanation."
              ],
              vocabulary: ["Reductionism", "Emergence", "Multilevel analysis"]
            },
            {
              id: "ethics-replication",
              title: "Research Ethics and Replication",
              description: "Learn why ethical oversight, transparent methods, and reproducible findings matter.",
              objectives: [
                "Explain informed consent and confidentiality.",
                "Describe replication and reproducibility.",
                "Identify why research findings require critical evaluation."
              ],
              vocabulary: ["Informed consent", "Confidentiality", "Replication", "Reproducibility"]
            }
          ]
        }
      ]
    },
    {
      id: "biological-psychology",
      title: "Biological Psychology",
      department: "Psychology",
      level: "Intermediate",
      credits: "Core course",
      description: "Study the relationships between nervous-system function, biological processes, cognition, emotion, and behavior.",
      status: "Catalogue entry",
      modules: []
    },
    {
      id: "cognitive-psychology",
      title: "Cognitive Psychology",
      department: "Psychology",
      level: "Intermediate",
      credits: "Core course",
      description: "Explore attention, perception, memory, language, reasoning, decision-making, and consciousness.",
      status: "Catalogue entry",
      modules: []
    },
    {
      id: "developmental-psychology",
      title: "Developmental Psychology",
      department: "Psychology",
      level: "Intermediate",
      credits: "Core course",
      description: "Examine psychological development across the lifespan, including cognitive, emotional, and social change.",
      status: "Catalogue entry",
      modules: []
    },
    {
      id: "neuroscience-foundations",
      title: "Foundations of Neuroscience",
      department: "Neuroscience",
      level: "Foundational",
      credits: "Core course",
      description: "Study neurons, glial cells, neural signaling, nervous-system organization, and foundational neurobiology.",
      status: "Catalogue entry",
      modules: []
    },
    {
      id: "research-methods",
      title: "Research Methods and Scientific Reasoning",
      department: "Research",
      level: "Foundational",
      credits: "Core course",
      description: "Develop skills in research design, measurement, sampling, ethics, evidence evaluation, and scientific reasoning.",
      status: "Catalogue entry",
      modules: []
    }
  ];

  /*
   * Lesson content is kept separate from the course structure.
   * This allows the learning environment to expand without
   * changing the course catalogue architecture.
   */

  const lessonContent = {
    "origins": {
      introduction: "Psychology did not begin as a laboratory science. Questions about thought, emotion, memory, knowledge, and human behavior were investigated for centuries through philosophy. The development of modern psychology involved transforming these broad questions into questions that could be investigated through systematic observation and evidence.",
      sections: [
        {
          title: "1. The philosophical foundations",
          paragraphs: [
            "Early philosophical inquiry examined questions such as: What is the mind? How do people acquire knowledge? Are human actions determined by reason, experience, biology, or other influences? These questions helped establish the subject matter that psychology would later investigate scientifically.",
            "Rationalism emphasizes the role of reason and logical thought in acquiring knowledge. Empiricism emphasizes knowledge gained through experience and observation. These traditions influenced later debates about learning, perception, development, and the origins of knowledge."
          ]
        },
        {
          title: "2. From philosophical questions to scientific questions",
          paragraphs: [
            "A philosophical question may ask what consciousness is. A scientific approach attempts to identify observable or measurable aspects of conscious experience, develop a testable explanation, and collect evidence that could support or challenge that explanation.",
            "This transition did not make philosophy irrelevant. Philosophy continues to contribute to psychology through questions about scientific explanation, consciousness, ethics, and the assumptions underlying research."
          ]
        },
        {
          title: "3. Introspection and its limitations",
          paragraphs: [
            "Introspection is the examination of one's own conscious thoughts and experiences. It can provide information about subjective experience, but it has limitations. People may have difficulty accurately describing mental processes, and different people may interpret similar experiences differently.",
            "Scientific conclusions therefore require methods that are systematic, clearly defined, open to evaluation, and capable of being challenged by evidence. Self-report can still be useful, especially when combined with other measures."
          ]
        }
      ],
      example: "Imagine a researcher asking whether background noise affects concentration. A philosophical discussion might explore the nature of attention. An empirical study could define concentration using a specific task, vary the sound environment, and measure task performance. The second approach creates evidence that other researchers can examine.",
      keyTakeaways: [
        "Philosophy helped establish many of psychology's central questions.",
        "Rationalism emphasizes reason; empiricism emphasizes experience and observation.",
        "Introspection can provide useful subjective information but cannot independently establish broad scientific conclusions.",
        "Modern psychology combines clearly defined questions with systematic evidence."
      ],
      question: {
        prompt: "Which statement best describes empiricism?",
        options: [
          "Knowledge is acquired primarily through reason alone.",
          "Knowledge is developed through experience and observation.",
          "Personal opinions are sufficient to establish scientific facts.",
          "Mental processes cannot be studied scientifically."
        ],
        answer: 1,
        explanation: "Empiricism emphasizes experience and observation as important sources of knowledge. Scientific psychology uses empirical evidence to evaluate explanations."
      }
    },

    "physiology": {
      introduction: "The development of experimental psychology was closely connected to advances in physiology. Researchers began investigating sensation, perception, reaction time, and the relationship between physical stimulation and experience. These developments helped establish that questions about psychological processes could be studied using controlled procedures and measurement.",
      sections: [
        {
          title: "1. Physiology and the study of the nervous system",
          paragraphs: [
            "Physiology is the scientific study of how living organisms and their parts function. Research on sensory systems and nervous-system activity helped establish connections between physical processes and psychological experience.",
            "This work encouraged researchers to investigate how the body detects information, transmits signals, and produces responses. It also helped make the nervous system a central subject of psychological research."
          ]
        },
        {
          title: "2. Psychophysics",
          paragraphs: [
            "Psychophysics investigates relationships between physical stimuli and the sensations or perceptions they produce. Researchers may examine how changes in sound intensity, brightness, or weight relate to reported experience or performance.",
            "Psychophysical methods helped demonstrate that subjective experiences could be investigated through carefully designed experiments. Researchers could manipulate stimulus properties and record how participants responded."
          ]
        },
        {
          title: "3. Reaction time and measurement",
          paragraphs: [
            "Reaction time is the interval between the presentation of a stimulus and a measurable response. It provides one way to study the timing of information processing and behavior.",
            "A measurement becomes scientifically useful when researchers define what is being measured, use consistent procedures, and consider sources of error. Controlled experiments make it easier to evaluate whether observed differences are associated with the variables being studied."
          ]
        },
        {
          title: "4. The experimental laboratory",
          paragraphs: [
            "Laboratory research allows investigators to control selected conditions, standardize procedures, and collect observations systematically. Control does not eliminate every limitation, but it can help isolate relationships that would be difficult to evaluate in uncontrolled settings.",
            "The laboratory tradition contributed to psychology's development as a discipline with its own research questions, methods, and evidence standards."
          ]
        }
      ],
      example: "A researcher investigates whether a brighter visual signal produces faster responses. Participants complete the same task under different brightness conditions. The researcher records reaction times while keeping other conditions as consistent as possible.",
      keyTakeaways: [
        "Physiology contributed methods and concepts for studying sensation and nervous-system function.",
        "Psychophysics examines relationships between physical stimuli and psychological experience.",
        "Reaction time is a measurable response interval.",
        "Controlled procedures improve the consistency and interpretability of research."
      ],
      question: {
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
    },

    "scientific-method": {
      introduction: "Psychology is a scientific discipline that develops and evaluates explanations of behavior and mental processes. Scientific reasoning depends on testable questions, careful measurement, transparent procedures, and conclusions that remain open to revision when new evidence becomes available.",
      sections: [
        {
          title: "1. Hypotheses and theories",
          paragraphs: [
            "A hypothesis is a specific, testable prediction about a relationship, difference, or outcome. A useful hypothesis can be evaluated using evidence and should make clear what observations would count against it.",
            "A scientific theory is a broader explanatory framework supported by a body of evidence. Theories organize findings, explain patterns, and generate new hypotheses. A theory is not simply a guess."
          ]
        },
        {
          title: "2. Variables",
          paragraphs: [
            "A variable is a characteristic or condition that can take different values. In an experiment, the independent variable is the factor deliberately manipulated by the researcher. The dependent variable is the outcome measured by the researcher.",
            "Not every study is an experiment. Observational and correlational research may measure variables without manipulating them. The design determines which conclusions are justified."
          ]
        },
        {
          title: "3. Operational definitions",
          paragraphs: [
            "An operational definition specifies exactly how a variable will be measured or manipulated. For example, rather than simply measuring stress, a study might define its outcome as a participant's score on a specified questionnaire.",
            "Operational definitions improve clarity and make it easier for other researchers to understand, evaluate, and reproduce a procedure. However, any single measure may capture only part of a complex concept."
          ]
        },
        {
          title: "4. Falsifiability and scientific evaluation",
          paragraphs: [
            "A claim is falsifiable when it is possible to identify evidence that would count against it. This does not mean a hypothesis must be false. It means the claim can be meaningfully tested.",
            "Scientific explanations are evaluated through evidence, alternative explanations, measurement quality, and replication. Findings should be interpreted in proportion to the strength and limitations of the research design."
          ]
        }
      ],
      example: "Research question: Does a short break improve performance on an attention task? A possible hypothesis predicts higher task scores after a break. The independent variable could be break condition, the dependent variable could be task score, and the operational definition of attention could be the number of correct responses on a specified task.",
      keyTakeaways: [
        "A hypothesis is a specific testable prediction.",
        "A theory is a broader evidence-supported explanatory framework.",
        "Independent variables are manipulated in experiments; dependent variables are measured outcomes.",
        "Operational definitions explain exactly how variables are measured or manipulated.",
        "Falsifiability means evidence could potentially challenge a claim."
      ],
      question: {
        prompt: "In an experiment testing whether background noise affects memory-test scores, what is the dependent variable?",
        options: [
          "The background-noise condition.",
          "The participant's memory-test score.",
          "The researcher's hypothesis.",
          "The name of the laboratory."
        ],
        answer: 1,
        explanation: "The dependent variable is the measured outcome. In this example, it is the memory-test score."
      }
    },

    "structuralism-functionalism": {
      introduction: "Structuralism and functionalism were influential early schools of psychology. Both attempted to understand conscious experience, but they approached the subject through different questions. Their historical differences helped shape later debates about the goals and methods of psychological research.",
      sections: [
        {
          title: "1. Structuralism",
          paragraphs: [
            "Structuralism attempted to identify the basic elements or components of conscious experience. Its researchers were interested in how sensations and other elements could be described and organized.",
            "Introspection was used as a method for examining conscious experience. However, concerns about subjective reporting, consistency, and the difficulty of independently verifying descriptions limited the approach."
          ]
        },
        {
          title: "2. Functionalism",
          paragraphs: [
            "Functionalism focused on what mental processes and behavior do, especially how they help organisms adapt to their environments. Rather than concentrating only on the components of experience, functionalists asked about the purpose and practical function of psychological processes.",
            "Functionalist thinking was influenced by evolutionary ideas and encouraged attention to the relationship between organisms and their environments."
          ]
        },
        {
          title: "3. Comparing the approaches",
          paragraphs: [
            "Structuralism asked questions about the structure of conscious experience. Functionalism asked questions about the functions and adaptive significance of mental processes and behavior.",
            "Neither historical school represents all of modern psychology. Their influence is best understood through the questions they introduced and the research traditions that developed afterward."
          ]
        }
      ],
      example: "Consider the experience of fear. A structuralist approach might investigate the components of the conscious experience. A functionalist approach might ask how fear influences attention, decision-making, and responses to potential danger.",
      keyTakeaways: [
        "Structuralism focused on the components of conscious experience.",
        "Functionalism focused on the functions of mental processes and behavior.",
        "Introspection was historically important but had methodological limitations.",
        "These schools helped establish different ways of asking psychological questions."
      ],
      question: {
        prompt: "Which question is most closely associated with functionalism?",
        options: [
          "What are the basic components of conscious experience?",
          "How do mental processes help an organism adapt to its environment?",
          "Can every psychological experience be reduced to one sensation?",
          "Why should psychological research avoid observation?"
        ],
        answer: 1,
        explanation: "Functionalism emphasized what psychological processes do and how they may contribute to adaptation."
      }
    },

    "behaviorism": {
      introduction: "Behaviorism became an influential approach that emphasized observable behavior and the ways environmental conditions influence learning. It helped establish systematic research traditions around conditioning, reinforcement, and the relationship between stimuli and responses.",
      sections: [
        {
          title: "1. The behaviorist perspective",
          paragraphs: [
            "Behaviorism emphasized the scientific study of observable behavior. Early behaviorists argued that psychology should prioritize phenomena that could be publicly observed and measured rather than relying exclusively on descriptions of private mental experience.",
            "Behaviorist approaches contributed to research on learning, environmental influences, and the conditions under which behavior changes."
          ]
        },
        {
          title: "2. Classical conditioning",
          paragraphs: [
            "Classical conditioning is a form of learning in which an organism develops an association between stimuli. A stimulus that initially does not produce a particular response may come to produce that response after being repeatedly associated with another stimulus.",
            "The process is commonly used to explain some learned emotional and physiological responses. The strength and persistence of an association can depend on timing, context, and other learning conditions."
          ]
        },
        {
          title: "3. Operant conditioning",
          paragraphs: [
            "Operant conditioning concerns how consequences influence the future likelihood of behavior. Reinforcement increases the likelihood of a behavior occurring again. Punishment decreases the likelihood of a behavior occurring again.",
            "Positive reinforcement involves adding a consequence that increases behavior. Negative reinforcement involves removing or reducing an unpleasant condition to increase behavior. Negative reinforcement is not the same as punishment."
          ]
        },
        {
          title: "4. Contributions and limitations",
          paragraphs: [
            "Behaviorist research produced influential methods for studying learning and behavior change. Its emphasis on observable outcomes helped make research procedures more systematic.",
            "Behaviorism in its strictest historical forms gave less attention to internal mental processes. Contemporary psychology often integrates behavioral explanations with cognitive, biological, developmental, and social perspectives."
          ]
        }
      ],
      example: "A student completes a practice exercise and receives specific feedback. If the feedback increases the likelihood that the student completes similar exercises in the future, it may function as reinforcement. Whether something is reinforcement depends on its effect on behavior, not simply on whether it seems pleasant.",
      keyTakeaways: [
        "Behaviorism emphasizes observable behavior and environmental influences.",
        "Classical conditioning involves learned associations between stimuli.",
        "Operant conditioning examines how consequences influence behavior.",
        "Reinforcement increases behavior; punishment decreases behavior.",
        "Negative reinforcement is not punishment."
      ],
      question: {
        prompt: "Which statement correctly describes negative reinforcement?",
        options: [
          "A behavior decreases because an unpleasant consequence is added.",
          "A behavior increases because an unpleasant condition is removed or reduced.",
          "A behavior is ignored until it disappears.",
          "A behavior is always followed by a reward."
        ],
        answer: 1,
        explanation: "Negative reinforcement increases the likelihood of behavior by removing or reducing an unpleasant condition."
      }
    },

    "gestalt-psychoanalytic-humanistic": {
      introduction: "Gestalt, psychoanalytic, and humanistic psychology represent different historical approaches to understanding human experience. They differ in their central assumptions, topics of interest, and explanatory frameworks. Understanding them requires distinguishing historical influence from the strength of current empirical support for particular claims.",
      sections: [
        {
          title: "1. Gestalt psychology",
          paragraphs: [
            "Gestalt psychology emphasized that psychological experience is organized. Perception is not always a simple collection of separate sensory elements. People tend to perceive patterns, relationships, and organized wholes.",
            "Gestalt principles have influenced research on visual perception, pattern recognition, and problem-solving. The approach encouraged psychologists to study how elements are organized into meaningful experiences."
          ]
        },
        {
          title: "2. Psychoanalytic psychology",
          paragraphs: [
            "Psychoanalytic theory, historically associated with Sigmund Freud, emphasized unconscious processes, internal conflict, and the influence of early experiences. It proposed that some influences on behavior occur outside conscious awareness.",
            "Psychoanalytic ideas had a substantial historical influence on clinical thought and theories of personality. Specific classical claims vary in their empirical support and should be evaluated individually rather than accepted as a single package."
          ]
        },
        {
          title: "3. Humanistic psychology",
          paragraphs: [
            "Humanistic psychology developed partly in response to approaches that its founders viewed as overly limited. It emphasized subjective experience, personal meaning, agency, growth, and the capacity for development.",
            "Self-actualization is commonly associated with the humanistic tradition and refers to the development or realization of a person's capacities. It is a theoretical concept, not a simple measurable endpoint shared identically by all people."
          ]
        },
        {
          title: "4. Comparing historical perspectives",
          paragraphs: [
            "Gestalt psychology emphasized organization in perception and experience. Psychoanalytic theory emphasized unconscious processes and internal conflict. Humanistic psychology emphasized meaning, agency, and personal growth.",
            "These perspectives should be compared according to their assumptions, methods, historical contributions, and available evidence. A perspective's historical importance does not automatically mean every claim within it is scientifically established."
          ]
        }
      ],
      example: "A person looking at a complex picture may perceive a meaningful pattern rather than isolated lines. This illustrates a Gestalt interest in perceptual organization. A psychoanalytic explanation might ask whether unconscious influences shape an individual's interpretation. A humanistic explanation might explore the personal meaning the individual gives the experience.",
      keyTakeaways: [
        "Gestalt psychology emphasizes organized patterns and wholes.",
        "Psychoanalytic theory historically emphasized unconscious processes and internal conflict.",
        "Humanistic psychology emphasizes subjective experience, agency, and growth.",
        "Historical influence and empirical support are separate questions."
      ],
      question: {
        prompt: "Which perspective is most directly associated with the idea that organized wholes shape perception?",
        options: [
          "Behaviorism",
          "Gestalt psychology",
          "Structuralism",
          "Psychoanalytic theory"
        ],
        answer: 1,
        explanation: "Gestalt psychology emphasizes how elements are organized into meaningful patterns and wholes."
      }
    },

    "cognitive-revolution": {
      introduction: "The cognitive revolution involved renewed scientific attention to internal mental processes, including memory, attention, language, reasoning, and problem-solving. Researchers developed methods to investigate these processes through observable performance, carefully designed tasks, and theoretical models.",
      sections: [
        {
          title: "1. Renewed interest in mental processes",
          paragraphs: [
            "Behavioral research provided valuable knowledge about learning and observable behavior. However, researchers increasingly sought explanations that could account for complex activities such as language, memory, planning, and reasoning.",
            "The cognitive revolution helped establish the scientific study of mental processes as a central part of psychology."
          ]
        },
        {
          title: "2. Information-processing models",
          paragraphs: [
            "Information-processing approaches describe how information may be received, transformed, stored, retrieved, and used. These models often divide complex processes into stages or components that can be investigated separately.",
            "A model is a simplified representation of a process. It can help researchers develop predictions, but it should not be mistaken for a complete description of everything occurring in the brain."
          ]
        },
        {
          title: "3. Studying processes indirectly",
          paragraphs: [
            "Researchers cannot directly observe every mental process. Instead, they infer processes from patterns in behavior, response times, errors, self-reports, and other measurements.",
            "For example, a memory experiment may compare recall under different conditions. The results can help evaluate explanations of memory, although the interpretation depends on the task, measurement, and study design."
          ]
        },
        {
          title: "4. Cognitive psychology and neuroscience",
          paragraphs: [
            "Cognitive psychology investigates mental processes through behavioral and experimental methods. Cognitive neuroscience investigates relationships between cognitive processes and brain function.",
            "These fields overlap, but they are not identical. Behavioral performance and neural measurements provide different kinds of evidence that can complement one another."
          ]
        }
      ],
      example: "A researcher asks whether people remember words better when they organize them into categories. Participants study word lists under different conditions, then complete a recall task. Differences in recall can help researchers evaluate explanations of encoding and retrieval.",
      keyTakeaways: [
        "The cognitive revolution renewed scientific investigation of internal mental processes.",
        "Information-processing models represent stages or components of cognition.",
        "Mental processes are often inferred from measurable patterns rather than directly observed.",
        "Cognitive psychology and cognitive neuroscience use related but distinct approaches."
      ],
      question: {
        prompt: "What is a central feature of information-processing models?",
        options: [
          "They describe how information may be received, transformed, stored, and retrieved.",
          "They claim that mental processes cannot be investigated.",
          "They explain all behavior using reinforcement alone.",
          "They replace experimental methods with personal opinion."
        ],
        answer: 0,
        explanation: "Information-processing models represent how information moves through and is transformed by cognitive systems."
      }
    },

    "modern-perspectives": {
      introduction: "Contemporary psychology includes multiple perspectives that investigate behavior and mental processes at different levels. These perspectives are not necessarily competing explanations. They can provide complementary information about the same research question.",
      sections: [
        {
          title: "1. Biological perspective",
          paragraphs: [
            "The biological perspective investigates how nervous-system activity, genetics, hormones, and other physiological processes relate to behavior and mental processes.",
            "Biological explanations can identify mechanisms and associations, but biological findings should be interpreted alongside psychological and environmental evidence."
          ]
        },
        {
          title: "2. Cognitive and behavioral perspectives",
          paragraphs: [
            "Cognitive psychology investigates processes such as attention, memory, language, reasoning, and decision-making. Behavioral approaches examine observable actions and the conditions that influence them.",
            "Together, these approaches can help explain how people process information and how learning histories and environmental conditions relate to behavior."
          ]
        },
        {
          title: "3. Developmental, social, and cultural perspectives",
          paragraphs: [
            "Developmental psychology investigates change and continuity across the lifespan. Social psychology examines how people think, feel, and behave in social contexts.",
            "Cultural psychology and related approaches investigate how cultural practices, meanings, institutions, and social environments relate to psychological processes. Researchers should avoid assuming that findings from one population automatically apply to every population."
          ]
        },
        {
          title: "4. Integrating perspectives",
          paragraphs: [
            "A biopsychosocial approach considers biological, psychological, and social influences together. It encourages researchers to avoid assuming that complex behavior has one isolated cause.",
            "Integrating perspectives does not mean every study must measure everything. A well-designed study should define its question and select methods that appropriately address it."
          ]
        }
      ],
      example: "To investigate sleep and academic performance, a biological perspective might examine sleep physiology, a cognitive perspective might examine attention and memory, a behavioral perspective might examine study routines, and a social perspective might examine schedules and environmental demands.",
      keyTakeaways: [
        "Contemporary psychology contains multiple research perspectives.",
        "Biological, cognitive, behavioral, developmental, social, and cultural approaches ask different questions.",
        "A biopsychosocial approach considers interacting levels of influence.",
        "Research conclusions should remain within the limits of the methods and populations studied."
      ],
      question: {
        prompt: "What is the main purpose of a biopsychosocial approach?",
        options: [
          "To explain behavior through biology alone.",
          "To combine biological, psychological, and social levels of explanation.",
          "To avoid measuring environmental influences.",
          "To replace research methods with clinical opinion."
        ],
        answer: 1,
        explanation: "The biopsychosocial approach considers biological, psychological, and social influences together."
      }
    },

    "levels-analysis": {
      introduction: "Levels of analysis describe different ways of investigating a phenomenon. In psychology, researchers may examine biological mechanisms, individual psychological processes, interpersonal relationships, or broader social and cultural conditions. These levels can complement one another.",
      sections: [
        {
          title: "1. Biological levels",
          paragraphs: [
            "Biological explanations may investigate genes, cells, neural circuits, brain systems, hormones, or physiological processes. The appropriate level depends on the research question.",
            "A biological association does not automatically establish that a biological factor is the sole cause of a behavior. Researchers must consider design, alternative explanations, and evidence from other levels."
          ]
        },
        {
          title: "2. Psychological levels",
          paragraphs: [
            "Psychological explanations investigate processes such as learning, memory, attention, emotion, motivation, beliefs, and decision-making.",
            "These processes may be measured through tasks, questionnaires, interviews, observations, or other methods. Every measure has strengths and limitations."
          ]
        },
        {
          title: "3. Social and cultural levels",
          paragraphs: [
            "Social explanations may examine family relationships, peer groups, institutions, communities, and social interactions. Cultural explanations may investigate shared practices, values, norms, and meanings.",
            "Social and cultural conditions can shape opportunities, experiences, and behavior. They should be studied carefully rather than treated as fixed characteristics of every member of a group."
          ]
        },
        {
          title: "4. Reductionism and integration",
          paragraphs: [
            "Reductionism explains a complex phenomenon by focusing on a smaller or more basic level. This can be useful when investigating mechanisms, but it can also overlook important relationships between levels.",
            "Multilevel analysis examines how processes at different levels relate to one another. A complete explanation may require more than one level, depending on the question."
          ]
        }
      ],
      example: "A study of learning could examine neural changes associated with memory, the cognitive strategies used by a student, the feedback provided by a teacher, and the broader learning environment. Each level contributes a different kind of information.",
      keyTakeaways: [
        "Biological, psychological, and social levels describe different kinds of explanations.",
        "Reductionism can clarify mechanisms but may omit important context.",
        "Multilevel analysis examines relationships across levels.",
        "The best level of analysis depends on the research question."
      ],
      question: {
        prompt: "What is a potential limitation of an exclusively reductionist explanation?",
        options: [
          "It may overlook interactions between different levels of influence.",
          "It always includes too many variables.",
          "It prevents researchers from measuring biological processes.",
          "It makes every research question impossible to test."
        ],
        answer: 0,
        explanation: "A narrow explanation may identify one mechanism while overlooking psychological, social, or environmental influences."
      }
    },

    "ethics-replication": {
      introduction: "Psychological research must meet ethical standards and use methods that allow findings to be critically evaluated. Ethical oversight protects participants, while transparent methods and replication help the research community assess the reliability and limits of scientific conclusions.",
      sections: [
        {
          title: "1. Informed consent",
          paragraphs: [
            "Informed consent is a process through which participants receive relevant information about a study and voluntarily agree to participate. Information may include the study's procedures, foreseeable risks, benefits, confidentiality practices, and the right to withdraw.",
            "Consent requirements depend on the research context and applicable ethical standards. Special protections may be required for people who cannot independently provide legally valid consent."
          ]
        },
        {
          title: "2. Confidentiality and privacy",
          paragraphs: [
            "Confidentiality concerns how researchers protect information that participants provide. Privacy concerns the appropriate collection and handling of personal information.",
            "Researchers should collect only information necessary for the study, restrict access appropriately, and explain how data will be stored, used, and shared. De-identification can reduce privacy risks, although it does not eliminate every possibility of re-identification."
          ]
        },
        {
          title: "3. Ethical review",
          paragraphs: [
            "Research involving human participants may require review by an institutional ethics committee or review board. In the United States, Institutional Review Boards review covered research involving human participants.",
            "Ethical review considers factors such as risks, benefits, participant selection, consent procedures, privacy protections, and additional safeguards for vulnerable populations."
          ]
        },
        {
          title: "4. Replication and reproducibility",
          paragraphs: [
            "Replication involves conducting a study again to evaluate whether a finding can be observed under repeated investigation. A replication may closely follow the original procedures or deliberately test the finding under different conditions.",
            "Reproducibility often concerns whether the same data and analytical procedures produce the same results. Terminology can vary across disciplines, so researchers should state exactly what they mean.",
            "A single study rarely settles a complex scientific question. Confidence grows through converging evidence, transparent methods, appropriate analysis, and critical evaluation."
          ]
        }
      ],
      example: "A research team publishes its methods, measurement tools, and analysis procedures. Another team evaluates whether the procedures can be followed and whether the findings are observed again. This process helps identify which conclusions are robust and which require further investigation.",
      keyTakeaways: [
        "Informed consent supports voluntary and informed participation.",
        "Confidentiality and privacy protections are essential parts of responsible research.",
        "Ethics review evaluates participant protections and research procedures.",
        "Replication and reproducibility help researchers evaluate scientific findings.",
        "Scientific conclusions should reflect the strength and limitations of available evidence."
      ],
      question: {
        prompt: "What is the primary purpose of replication?",
        options: [
          "To guarantee that the original study was correct.",
          "To evaluate whether a finding can be observed through repeated investigation.",
          "To prevent other researchers from examining the methods.",
          "To replace ethical review."
        ],
        answer: 1,
        explanation: "Replication allows researchers to evaluate whether a finding can be observed again. It does not guarantee that the original result is correct."
      }
    }
  };

  const state = {
    selectedCourse: "foundations-psychology",
    selectedLesson: null,
    search: "",
    level: "All levels",
    completedLessons: new Set(),
    notes: {},
    quizResults: {}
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
    } catch (error) {
      console.warn("Curriculum progress could not be loaded.", error);
    }
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        completedLessons: [...state.completedLessons],
        notes: state.notes,
        quizResults: state.quizResults,
        updatedAt: new Date().toISOString()
      }));
    } catch (error) {
      console.error("Curriculum progress could not be saved.", error);
    }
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

  function getAllLessons() {
    return courses.flatMap(course =>
      course.modules.flatMap(module => module.lessons)
    );
  }

  function getLesson(lessonId) {
    for (const course of courses) {
      for (const module of course.modules) {
        const lesson = module.lessons.find(item => item.id === lessonId);
        if (lesson) return { lesson, module, course };
      }
    }

    return null;
  }

  function addStyles() {
    if (document.getElementById("curriculum-module-styles")) return;

    const style = document.createElement("style");
    style.id = "curriculum-module-styles";
    style.textContent = `
      .curriculum-app { color: var(--text-primary, #29231f); }
      .curriculum-heading { margin-bottom: 24px; }
      .curriculum-heading h2, .curriculum-detail-card h2,
      .lesson-workspace h2, .lesson-workspace h3 {
        color: #4e0000;
        font-family: "Book Antiqua", Georgia, serif;
      }
      .curriculum-toolbar {
        display: grid;
        grid-template-columns: 1fr 220px;
        gap: 12px;
        margin: 22px 0;
      }
      .curriculum-toolbar input, .curriculum-toolbar select,
      .lesson-notes textarea {
        width: 100%;
        padding: 12px;
        border: 1px solid #ded3c5;
        border-radius: 8px;
        background: #fffdf8;
        color: #29231f;
        font: inherit;
      }
      .curriculum-summary, .curriculum-course-card,
      .curriculum-detail-card, .lesson-panel {
        background: #fffdf8;
        border: 1px solid #ded3c5;
        border-radius: 12px;
        padding: 20px;
        box-shadow: 0 3px 12px rgba(55,35,25,.05);
      }
      .curriculum-summary { margin-bottom: 20px; }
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
      .curriculum-course-card h3, .curriculum-detail-card h3 {
        color: #4e0000;
        font-family: "Book Antiqua", Georgia, serif;
        margin: 0;
      }
      .curriculum-course-card p { line-height: 1.55; }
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
      .curriculum-button:hover { background: #6a1717; }
      .curriculum-button.secondary {
        background: #eee6d9;
        color: #4e0000;
        border: 1px solid #ded3c5;
      }
      .curriculum-button.secondary:hover { background: #e5d8c8; }
      .curriculum-back { margin-bottom: 18px; }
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
      .curriculum-module-content { padding: 0 18px 18px; }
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
      .curriculum-lesson:last-child { border-bottom: 0; }
      .curriculum-lesson input {
        width: 17px;
        height: 17px;
        accent-color: #4e0000;
        margin-top: 4px;
      }
      .curriculum-lesson label { cursor: pointer; }
      .curriculum-lesson-title { font-weight: 700; }
      .curriculum-lesson-description {
        color: #766c63;
        margin: 5px 0;
        line-height: 1.5;
      }
      .curriculum-tags {
        color: #766c63;
        font-size: .85rem;
      }
      .curriculum-empty {
        padding: 24px;
        background: #fffdf8;
        border: 1px dashed #ded3c5;
        border-radius: 10px;
      }
      .lesson-workspace { margin-top: 8px; }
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
      .lesson-header h2 { margin: 8px 0; }
      .lesson-header p { line-height: 1.65; }
      .lesson-content-grid {
        display: grid;
        grid-template-columns: minmax(0, 1fr) 280px;
        gap: 18px;
        align-items: start;
      }
      .lesson-main, .lesson-sidebar {
        display: grid;
        gap: 16px;
      }
      .lesson-panel h3 { margin-top: 0; }
      .lesson-panel p { line-height: 1.75; }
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
      .lesson-section h4 { color: #4e0000; margin-bottom: 8px; }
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
      .lesson-vocabulary-item:last-child { border-bottom: 0; }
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
      .lesson-quiz-option:hover { background: #f5f0e6; }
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
        .lesson-content-grid { grid-template-columns: 1fr; }
      }
      @media(max-width:650px) {
        .curriculum-toolbar, .curriculum-summary-grid {
          grid-template-columns: 1fr;
        }
      }
    `;

    document.head.appendChild(style);
  }

  function renderCatalogue(container) {
    state.selectedLesson = null;

    const filtered = courses.filter(course => {
      const matchesSearch = [
        course.title, course.department, course.description
      ].join(" ").toLowerCase().includes(state.search.toLowerCase());

      const matchesLevel =
        state.level === "All levels" || course.level === state.level;

      return matchesSearch && matchesLevel;
    });

    const totalLessons = getAllLessons().length;
    const completed = state.completedLessons.size;

    container.innerHTML = `
      <div class="curriculum-app">
        <div class="curriculum-heading">
          <h2>Curriculum Department</h2>
          <p>Explore a structured academic programme across psychology, neuroscience, and scientific research.</p>
        </div>

        <div class="curriculum-summary">
          <h3>Curriculum Overview</h3>
          <div class="curriculum-summary-grid">
            <div class="curriculum-stat">
              <strong>${courses.length}</strong>
              <span>Course entries</span>
            </div>
            <div class="curriculum-stat">
              <strong>${totalLessons}</strong>
              <span>Available lessons</span>
            </div>
            <div class="curriculum-stat">
              <strong>${completed}</strong>
              <span>Lessons completed</span>
            </div>
          </div>
        </div>

        <div class="curriculum-toolbar">
          <input id="curriculum-search" type="search"
            placeholder="Search courses or subjects..."
            value="${escapeHTML(state.search)}"
            aria-label="Search courses">

          <select id="curriculum-level" aria-label="Filter by academic level">
            ${["All levels","Foundational","Intermediate","Advanced","Research-level"].map(level =>
              `<option value="${level}" ${state.level === level ? "selected" : ""}>${level}</option>`
            ).join("")}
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
                    ? `${progress.completed} of ${progress.total} lessons completed`
                    : "Detailed lessons are scheduled for a future build step."}
                </div>
                <div class="curriculum-progress-track">
                  <div class="curriculum-progress-fill" style="width:${progress.percent}%"></div>
                </div>
                <div class="curriculum-meta">${progress.percent}% course progress</div>
                <button class="curriculum-button" data-open-course="${course.id}">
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

  function renderCourse(container) {
    state.selectedLesson = null;

    const course = courses.find(item => item.id === state.selectedCourse);
    if (!course) return renderCatalogue(container);

    if (!course.modules.length) {
      container.innerHTML = `
        <div class="curriculum-app">
          <button class="curriculum-button curriculum-back" id="curriculum-back">
            ← Course catalogue
          </button>
          <div class="curriculum-detail-card">
            <div class="curriculum-meta">
              ${escapeHTML(course.department)} · ${escapeHTML(course.level)}
            </div>
            <h2>${escapeHTML(course.title)}</h2>
            <p>${escapeHTML(course.description)}</p>
            <p><strong>Course development status:</strong> Catalogue entry</p>
            <p>This course is part of the planned academy curriculum. Its detailed modules, lessons, resources, and assessments will be developed in subsequent steps.</p>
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
        <button class="curriculum-button curriculum-back" id="curriculum-back">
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
            <div class="curriculum-progress-fill" style="width:${progress.percent}%"></div>
          </div>
          <p>${progress.completed} of ${progress.total} lessons completed · ${progress.percent}%</p>
        </div>

        ${course.modules.map(module => `
          <details class="curriculum-module" open>
            <summary>${escapeHTML(module.title)}</summary>
            <div class="curriculum-module-content">
              <p>${escapeHTML(module.description)}</p>

              <div class="curriculum-objectives">
                <strong>Module learning objectives</strong>
                <ul>
                  ${module.objectives.map(objective =>
                    `<li>${escapeHTML(objective)}</li>`
                  ).join("")}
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
                    <div class="curriculum-meta">Learning objectives</div>
                    <ul>
                      ${lesson.objectives.map(objective =>
                        `<li>${escapeHTML(objective)}</li>`
                      ).join("")}
                    </ul>
                    <div class="curriculum-tags">
                      Vocabulary: ${lesson.vocabulary.map(escapeHTML).join(" · ")}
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
      <div class="curriculum-app lesson-workspace">
        <button class="curriculum-button curriculum-back" id="lesson-back">
          ← Back to ${escapeHTML(course.title)}
        </button>

        <div class="lesson-header">
          <div class="lesson-breadcrumb">
            ${escapeHTML(course.title)} / ${escapeHTML(module.title)}
          </div>
          <div class="curriculum-meta">LESSON · FOUNDATIONAL LEVEL</div>
          <h2>${escapeHTML(lesson.title)}</h2>
          <p>${escapeHTML(lesson.description)}</p>
          <div class="lesson-completion">
            <span class="lesson-status">
              ${isComplete ? "Lesson marked complete" : "Lesson not yet completed"}
            </span>
            <button class="curriculum-button" id="lesson-completion-toggle">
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
                  ${section.paragraphs.map(paragraph =>
                    `<p>${escapeHTML(paragraph)}</p>`
                  ).join("")}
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
                ${content.keyTakeaways.map(item =>
                  `<li>${escapeHTML(item)}</li>`
                ).join("")}
              </ul>
            </section>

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
                    <strong>${savedAnswer.correct ? "Correct." : "Not quite. Review the explanation."}</strong>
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
                ${lesson.objectives.map(objective =>
                  `<li>${escapeHTML(objective)}</li>`
                ).join("")}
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
              <div class="lesson-note-status" id="lesson-note-status">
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

      const status = container.querySelector("#lesson-note-status");
      status.textContent = "Notes saved successfully.";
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
          <strong>${correct ? "Correct." : "Not quite. Review the explanation."}</strong>
          <p>${escapeHTML(content.question.explanation)}</p>
        </div>
      `;
    });
  }

  function initialize() {
    const container = document.getElementById("curriculum");

    if (!container) {
      console.warn("Curriculum section not found. Module was not initialized.");
      return;
    }

    loadProgress();
    addStyles();
    renderCatalogue(container);

    console.info("Curriculum module initialized successfully.");
  }

  window.CurriculumModule = {
    initialize,
    getCourses: () => courses,
    getCompletedLessons: () => [...state.completedLessons],
    getProgress: () => ({
      completedLessons: state.completedLessons.size,
      totalLessons: getAllLessons().length
    }),
    getNotes: () => ({ ...state.notes }),
    getQuizResults: () => ({ ...state.quizResults }),
    getLessonContent: lessonId => lessonContent[lessonId] || null
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialize);
  } else {
    initialize();
  }
})();
