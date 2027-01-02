"use strict";

/*
 * Psychology & Neuroscience Research Academy
 * Interactive Video Learning Engine
 * Version: 4.8.0
 *
 * Nearpod-inspired interactive video learning.
 *
 * FEATURES
 * - Expanded academic video library
 * - Embedded YouTube player
 * - Multiple timed checkpoints per video
 * - Mostly multiple-choice assessments
 * - Written-response activities
 * - Automatic video pausing
 * - Visual checkpoint timeline
 * - Question and completion counters
 * - Immediate answer feedback
 * - Saved checkpoint responses
 * - Review previously answered questions
 * - Video progress persistence
 * - Automatic lecture notes
 * - Lesson-specific video collections
 * - External academic resource collections
 */

(() => {
  const MODULE_ID = "pnra-interactive-video";

  const PROGRESS_KEY = "pnra_lesson_video_progress_v1";
  const NOTES_KEY = "pnra_lesson_video_notes_v1";
  const ANSWERS_KEY = "pnra_video_checkpoint_answers_v1";

  const LESSONS = {
    origins: "The Origins of Psychological Inquiry",
    physiology: "The Development of Experimental Psychology",
    "scientific-method": "Psychology as a Scientific Discipline",
    "structuralism-functionalism": "Structuralism and Functionalism",
    behaviorism: "Behaviorism and Learning",
    "gestalt-psychoanalytic-humanistic":
      "Gestalt, Psychoanalytic, and Humanistic Psychology",
    "cognitive-revolution": "The Cognitive Revolution",
    "modern-perspectives": "Contemporary Perspectives",
    "levels-analysis": "Levels of Analysis",
    "ethics-replication": "Research Ethics and Replication",
    "biological-bases-of-behavior": "The Biological Bases of Behavior",
    "genes-environment-behavior": "Genes, Environment, and Behavior",
    "brain-systems-behavior": "Brain Systems and Behavioral Regulation",
    "hormones-stress-behavior": "Hormones, Stress, and Behavior",
    "studying-the-living-brain": "Methods for Studying the Living Brain",
    "biological-rhythms-sleep-behavior": "Biological Rhythms, Sleep, and Behavior",
    "attribution-and-social-judgment": "Attribution and Social Judgment",
    "attitudes-and-behavior": "Attitudes, Behavior, and Cognitive Dissonance",
    "persuasion-and-attitude-change": "Persuasion and Attitude Change",
    "personality-concepts-and-traits": "Personality, Individual Differences, and Trait Concepts",
    "big-five-trait-model": "The Big Five and Dimensional Trait Models",
    "biological-and-environmental-personality": "Biological and Environmental Contributions to Personality",
    "person-situation-interaction": "The Person-Situation Debate and Interactionism",
    "classification-and-diagnosis": "Classification, Diagnosis, and Clinical Assessment",
    "anxiety-and-mood-science": "Anxiety and Mood: Psychological Science and Evidence",
    "trauma-and-psychosis-research": "Trauma-Related and Psychotic Experiences: Research and Context",
    "clinical-interview-ethics": "Clinical Interviews, Measurement, and Professional Ethics",
    "evidence-based-treatment-prevention": "Evidence-Based Treatment and Prevention Science",
    "qualitative-methods-reflexivity": "Qualitative Research, Reflexivity, and Credibility",
    "theory-driven-research-questions": "Theory-Driven Questions and Conceptual Models",
    "prevention-theory-pathways": "Risk Factors, Protective Factors, and Developmental Pathways",
  };

  /*
   * VIDEO LIBRARY
   *
   * Embedded videos use individual YouTube video IDs.
   * External resources are clearly identified as external.
   *
   * Individual recordings are drawn from identified university,
   * public research, and educational publisher sources. Each video
   * record is unique and must have a linked checkpoint bank.
   * External course resources are links, not interactive video records.
   */

  const VIDEO_LIBRARY = {
    origins: [
      {
        id: "crash-course-intro",
        title: "Intro to Psychology: Crash Course Psychology #1",
        creator: "Hank Green",
        source: "Crash Course",
        level: "Introductory",
        type: "Educational explainer",
        duration: "10:54",
        videoId: "vo4pMVb0R6M",
        description:
          "Explore the origins of psychology, early thinkers, major perspectives, and the development of psychological inquiry.",
        sourceUrl: "https://thecrashcourse.com/topic/psychology/"
      },
      {
        id: "mit-introduction",
        title: "Introduction to Psychology",
        creator: "MIT OpenCourseWare",
        source: "MIT OpenCourseWare",
        level: "University",
        type: "University lecture",
        duration: "49 minutes",
        videoId: "2fbrl6WoIyo",
        description:
          "An academic introduction to psychology, perception, attention, memory, and the scientific study of human nature.",
        sourceUrl:
          "https://ocw.mit.edu/courses/9-00sc-introduction-to-psychology-fall-2011/"
      },
      {
        id: "yale-psychology-course",
        title: "Introduction to Psychology: Yale University",
        creator: "Professor Paul Bloom",
        source: "Yale University",
        level: "University",
        type: "University lecture collection",
        description:
          "A university-level psychology course exploring the brain, cognition, development, emotion, and human behavior.",
        externalUrl:
          "https://www.youtube.com/playlist?list=PL6A08EB4EEFF3E91F"
      }
    ],

    physiology: [
      {
        id: "crash-course-chemical-mind",
        title: "The Chemical Mind: Crash Course Psychology #3",
        creator: "Hank Green",
        source: "Crash Course",
        level: "Introductory",
        type: "Educational explainer",
        duration: "10:14",
        videoId: "W4N-7AlzK7s",
        description:
          "Explore neurons, synapses, neurotransmitters, hormones, and the relationship between biological processes and psychological experience.",
        sourceUrl: "https://thecrashcourse.com/topic/psychology/"
      },
      {
        id: "crash-course-brain",
        title: "Meet Your Master: Getting to Know Your Brain #4",
        creator: "Hank Green",
        source: "Crash Course",
        level: "Introductory",
        type: "Educational explainer",
        duration: "12:34",
        videoId: "vHrmiy4W9C0",
        description:
          "Explore the central nervous system, major brain structures, the limbic system, and specialized cortical regions.",
        sourceUrl: "https://thecrashcourse.com/topic/psychology/"
      },
      {
        id: "mit-research-methods",
        title: "Brain II: Methods of Research",
        creator: "John Gabrieli",
        source: "MIT OpenCourseWare",
        level: "University",
        type: "University lecture",
        duration: "71 minutes",
        videoId: "-cK1og4ElKE",
        description:
          "An introduction to methods used in brain and behavioral research.",
        sourceUrl:
          "https://ocw.mit.edu/courses/9-00sc-introduction-to-psychology-fall-2011/"
      }
    ],

    "scientific-method": [
      {
        id: "crash-course-research",
        title: "Psychological Research: Crash Course Psychology #2",
        creator: "Hank Green",
        source: "Crash Course",
        level: "Introductory",
        type: "Research methods explainer",
        duration: "10:51",
        videoId: "hFV71QPvX2I",
        description:
          "Examine the scientific method, case studies, naturalistic observation, surveys, correlation, experimentation, and research bias.",
        sourceUrl: "https://thecrashcourse.com/topic/psychology/"
      },
      {
        id: "tim-research-methods",
        title: "Science Practice 2: Research Methods and Design",
        creator: "Tim Steadman",
        source: "Get Psyched",
        level: "AP Psychology",
        type: "Research methods review",
        videoId: "IdxeaNdblvo",
        description:
          "A review of research methods, experimental design, and scientific reasoning.",
        sourceUrl:
          "https://www.getpsychedlearning.com/videos/science-practice-2"
      },
      {
        id: "mit-methods",
        title: "Brain II: Methods of Research",
        creator: "John Gabrieli",
        source: "MIT OpenCourseWare",
        level: "University",
        type: "University lecture",
        duration: "71 minutes",
        videoId: "-cK1og4ElKE",
        description:
          "Explore research methods used to investigate brain structure and function.",
        sourceUrl:
          "https://ocw.mit.edu/courses/9-00sc-introduction-to-psychology-fall-2011/"
      }
    ],

    "structuralism-functionalism": [
      {
        id: "history-perspectives",
        title: "Intro to Psychology: Historical Perspectives",
        creator: "Hank Green",
        source: "Crash Course",
        level: "Introductory",
        type: "Educational explainer",
        duration: "10:54",
        videoId: "vo4pMVb0R6M",
        description:
          "Explore early psychological thinkers, structuralism, functionalism, psychoanalysis, and behaviorism.",
        sourceUrl: "https://thecrashcourse.com/topic/psychology/"
      }
    ],

    behaviorism: [
      {
        id: "crash-course-learning",
        title: "How to Train a Brain: Crash Course Psychology #11",
        creator: "Crash Course",
        source: "Crash Course",
        level: "Introductory",
        type: "Educational video collection",
        description:
          "Explore learning and conditioning through the Crash Course Psychology series.",
        externalUrl:
          "https://thecrashcourse.com/topic/psychology/"
      },
      {
        id: "crash-course-psychology-series",
        title: "Complete Crash Course Psychology Series",
        creator: "Crash Course",
        source: "Crash Course",
        level: "Introductory",
        type: "Forty-episode video series",
        description:
          "A structured series covering learning, conditioning, memory, cognition, development, social psychology, and psychological disorders.",
        externalUrl:
          "https://thecrashcourse.com/topic/psychology/"
      }
    ],

    "gestalt-psychoanalytic-humanistic": [
      {
        id: "perspectives-introduction",
        title: "Introduction to Psychology: Historical Perspectives",
        creator: "Crash Course",
        source: "Crash Course",
        level: "Introductory",
        type: "Educational explainer",
        duration: "10:54",
        videoId: "vo4pMVb0R6M",
        description:
          "An introduction to the development of major psychological perspectives.",
        sourceUrl: "https://thecrashcourse.com/topic/psychology/"
      },
      {
        id: "ted-psychology",
        title: "TED: Best Talks on Psychology",
        creator: "TED",
        source: "TED",
        level: "Supplemental",
        type: "Research and ideas collection",
        description:
          "A collection of talks exploring psychological research, human behavior, and the mind.",
        externalUrl:
          "https://www.ted.com/playlists/173/best_ted_talks_on_psychology"
      }
    ],

    "cognitive-revolution": [
      {
        id: "crash-course-perception",
        title: "Sensation and Perception: Crash Course Psychology #5",
        creator: "Hank Green",
        source: "Crash Course",
        level: "Introductory",
        type: "Educational explainer",
        duration: "10:46",
        videoId: "unWnZvXJH2o",
        description:
          "Explore sensation, perception, sensory thresholds, vision, rods and cones, and visual processing.",
        sourceUrl: "https://thecrashcourse.com/topic/psychology/"
      },
      {
        id: "mit-psychology-course",
        title: "MIT Introduction to Psychology",
        creator: "MIT OpenCourseWare",
        source: "MIT",
        level: "University",
        type: "University course",
        description:
          "A university course exploring perception, attention, memory, cognition, and psychological research.",
        externalUrl:
          "https://ocw.mit.edu/courses/9-00sc-introduction-to-psychology-fall-2011/"
      }
    ],

    "modern-perspectives": [
      {
        id: "ted-emotion",
        title: "You Aren't at the Mercy of Your Emotions",
        creator: "Lisa Feldman Barrett",
        source: "TED",
        level: "Supplemental",
        type: "Research-focused talk",
        description:
          "A discussion of emotion, brain processes, and psychological theories.",
        externalUrl:
          "https://www.ted.com/talks/lisa_feldman_barrett_you_aren_t_at_the_mercy_of_your_emotions"
      },
      {
        id: "crash-course-brain-modern",
        title: "Meet Your Master: Getting to Know Your Brain",
        creator: "Crash Course",
        source: "Crash Course",
        level: "Introductory",
        type: "Educational explainer",
        duration: "12:34",
        videoId: "vHrmiy4W9C0",
        description:
          "An introduction to brain structures and their relationship to behavior.",
        sourceUrl: "https://thecrashcourse.com/topic/psychology/"
      }
    ],

    "levels-analysis": [
      {
        id: "mit-levels",
        title: "Introduction to Psychology",
        creator: "MIT OpenCourseWare",
        source: "MIT",
        level: "University",
        type: "University lecture",
        duration: "49 minutes",
        videoId: "2fbrl6WoIyo",
        description:
          "An introduction to psychological inquiry and the relationship between the brain, mind, and behavior.",
        sourceUrl:
          "https://ocw.mit.edu/courses/9-00sc-introduction-to-psychology-fall-2011/"
      },
      {
        id: "neuroscience-tutorial",
        title: "MIT Basic Neuroscience Tutorial",
        creator: "MIT",
        source: "MIT",
        level: "University",
        type: "Neuroscience learning collection",
        description:
          "Supplemental neuroscience materials covering neurons, action potentials, synapses, and neural systems.",
        externalUrl:
          "https://ocw.mit.edu/"
      }
    ],

    "ethics-replication": [
      {
        id: "tim-full-review",
        title: "AP Psychology Full Course Review",
        creator: "Tim Steadman",
        source: "Get Psyched",
        level: "AP Psychology",
        type: "Comprehensive course review",
        videoId: "jQG8XhKgGn4",
        description:
          "A comprehensive AP Psychology review resource.",
        sourceUrl:
          "https://www.getpsychedlearning.com/videos/full-course-review"
      },
      {
        id: "crash-course-research-ethics",
        title: "Crash Course Psychology: Research and Scientific Inquiry",
        creator: "Crash Course",
        source: "Crash Course",
        level: "Introductory",
        type: "Educational collection",
        description:
          "Explore research methods and scientific inquiry through introductory psychology resources.",
        externalUrl:
          "https://thecrashcourse.com/topic/psychology/"
      }
    ],

    "biological-bases-of-behavior": [
      {
        id: "bio-bases-chemical-mind",
        title: "The Chemical Mind: Crash Course Psychology #3",
        creator: "Hank Green",
        source: "Crash Course",
        level: "Introductory",
        type: "Educational explainer",
        duration: "10:14",
        videoId: "W4N-7AlzK7s",
        description: "An introduction to neurons, synapses, neurotransmitters, hormones, and communication between the nervous and endocrine systems.",
        sourceUrl: "https://thecrashcourse.com/topic/psychology/"
      },
      {
        id: "bio-bases-brain-behavior-mit",
        title: "Introduction to Brain-behavior Studies",
        creator: "Professor Gerald E. Schneider",
        source: "MIT OpenCourseWare",
        level: "University",
        type: "University lecture",
        videoId: "XS1SEINTLy0",
        description: "An undergraduate introduction to the scientific study of relationships between brain function and behavior.",
        sourceUrl: "https://ocw.mit.edu/courses/9-01-neuroscience-and-behavior-fall-2003/"
      }
    ],

    "genes-environment-behavior": [
      {
        id: "bio-genes-nature-nurture",
        title: "Genetic Traits: Nature? Nurture? Not That Simple: Crash Course Biology #32",
        creator: "Crash Course",
        source: "Crash Course Biology",
        level: "Introductory",
        type: "Educational explainer",
        duration: "12:34",
        videoId: "9zwq8N4Ufd8",
        description: "Explores polygenic traits, gene-environment interplay, epigenetics, heritability, and phenotypic plasticity.",
        sourceUrl: "https://thecrashcourse.com/courses/nature-nurture-not-so-simple-genetic-traits-crash-course-biology-32/"
      },
      {
        id: "bio-genes-mit-human-brain",
        title: "The Human Brain: Development, Nature and Nurture",
        creator: "MIT OpenCourseWare",
        source: "MIT OpenCourseWare",
        level: "University",
        type: "University lecture collection",
        description: "University lecture videos include a two-part unit on development, nature, and nurture, alongside methods and brain networks.",
        externalUrl: "https://ocw.mit.edu/courses/9-13-the-human-brain-spring-2019/resources/lecture-videos/"
      }
    ],

    "brain-systems-behavior": [
      {
        id: "bio-brain-crash-course",
        title: "Meet Your Master: Getting to Know Your Brain: Crash Course Psychology #4",
        creator: "Hank Green",
        source: "Crash Course",
        level: "Introductory",
        type: "Educational explainer",
        duration: "12:34",
        videoId: "vHrmiy4W9C0",
        description: "Introduces the central nervous system, major brain structures, cortical regions, and the relationship between brain systems and behavior.",
        sourceUrl: "https://thecrashcourse.com/courses/meet-your-master-getting-to-know-your-brain-crash-course-psychology-4/"
      },
      {
        id: "bio-brain-mit",
        title: "Introduction to Brain-behavior Studies",
        creator: "Professor Gerald E. Schneider",
        source: "MIT OpenCourseWare",
        level: "University",
        type: "University lecture",
        videoId: "XS1SEINTLy0",
        description: "A university lecture introducing brain-behavior research and levels of neural organization.",
        sourceUrl: "https://ocw.mit.edu/courses/9-01-neuroscience-and-behavior-fall-2003/"
      },
      {
        id: "bio-brain-emotion",
        title: "Feeling All the Feels: Crash Course Psychology #25",
        creator: "Hank Green",
        source: "Crash Course",
        level: "Introductory",
        type: "Educational explainer",
        duration: "10:51",
        videoId: "gAMbkJk6gnE",
        description: "Explores emotion, theories of emotion, cognition, and the autonomic nervous system.",
        sourceUrl: "https://thecrashcourse.com/topic/psychology/"
      }
    ],

    "hormones-stress-behavior": [
      {
        id: "bio-hormones-endocrine",
        title: "Endocrine System, Part 1: Glands and Hormones: Crash Course A&P #23",
        creator: "Hank Green",
        source: "Crash Course",
        level: "Introductory",
        type: "Educational explainer",
        duration: "10:25",
        videoId: "eWHH9je2zG4",
        description: "Explains endocrine glands, hormone signaling, hormone cascades, and the hypothalamic-pituitary-adrenal axis.",
        sourceUrl: "https://www.youtube.com/watch?v=eWHH9je2zG4"
      },
      {
        id: "bio-hormones-chemical-mind",
        title: "The Chemical Mind: Crash Course Psychology #3",
        creator: "Hank Green",
        source: "Crash Course",
        level: "Introductory",
        type: "Educational explainer",
        duration: "10:14",
        videoId: "W4N-7AlzK7s",
        description: "Reviews how neurotransmitters, hormones, and the nervous and endocrine systems communicate.",
        sourceUrl: "https://thecrashcourse.com/topic/psychology/"
      }
    ],

    "studying-the-living-brain": [
      {
        id: "bio-methods-mit-brain",
        title: "Introduction to Brain-behavior Studies",
        creator: "Professor Gerald E. Schneider",
        source: "MIT OpenCourseWare",
        level: "University",
        type: "University lecture",
        videoId: "XS1SEINTLy0",
        description: "An undergraduate introduction to research questions and methods in brain-behavior science.",
        sourceUrl: "https://ocw.mit.edu/courses/9-01-neuroscience-and-behavior-fall-2003/"
      },
      {
        id: "bio-methods-human-brain",
        title: "The Human Brain: Lecture Videos",
        creator: "MIT OpenCourseWare",
        source: "MIT OpenCourseWare",
        level: "University",
        type: "University lecture collection",
        description: "A university lecture collection covering neuroanatomy, cognitive neuroscience methods, experimental design, brain development, and neural networks.",
        externalUrl: "https://ocw.mit.edu/courses/9-13-the-human-brain-spring-2019/resources/lecture-videos/"
      }
    ],

    "biological-rhythms-sleep-behavior": [
      {
        id: "bio-sleep-crash-course",
        title: "To Sleep, Perchance to Dream: Crash Course Psychology #9",
        creator: "Hank Green",
        source: "Crash Course",
        level: "Introductory",
        type: "Educational explainer",
        duration: "10:41",
        videoId: "rMHus-0wFSo",
        description: "Explores sleep, REM sleep, sleep stages, and the relationship between sleep and brain function.",
        sourceUrl: "https://thecrashcourse.com/topic/psychology/"
      },
      {
        id: "bio-sleep-mit",
        title: "Neuroscience and Behavior: MIT OpenCourseWare",
        creator: "Professor Gerald E. Schneider",
        source: "MIT OpenCourseWare",
        level: "University",
        type: "University course",
        description: "A free undergraduate neuroscience course covering sleep and dreaming, motivation, sensory and motor systems, and neural processes in learning and memory.",
        externalUrl: "https://ocw.mit.edu/courses/9-01-neuroscience-and-behavior-fall-2003/"
      }
    ]
  ,

    "forensic-foundations-law": [
      {
        id: "openlearn-forensic-foundations",
        title: "Forensic Psychology: Free OpenLearn Course",
        creator: "The Open University",
        source: "OpenLearn",
        level: "Introductory",
        type: "External course resource",
        description: "A free eight-week course with video introductions, transcripts, and activities on eyewitness evidence, human cognition, and investigative procedures.",
        externalUrl: "https://www.open.edu/openlearn/health-sports-psychology/forensic-psychology"
      }
    ],
    "eyewitness-memory-identification": [
      {
        id: "openlearn-visual-identification",
        title: "Visual Identification: Forensic Psychology, Week 6",
        creator: "The Open University",
        source: "OpenLearn",
        level: "Introductory",
        type: "External course resource",
        description: "A course section on face recognition and eyewitness identification procedures, including a video introduction and transcript.",
        externalUrl: "https://www.open.edu/openlearn/mod/oucontent/view.php?id=88410&section=__introduction6"
      },
      {
        id: "openlearn-eyewitness-memory",
        title: "Remembering Different Aspects of an Event",
        creator: "The Open University",
        source: "OpenLearn",
        level: "Introductory",
        type: "External course resource",
        description: "A research-based section explaining how attention, observation, and memory affect eyewitness accounts.",
        externalUrl: "https://www.open.edu/openlearn/mod/oucontent/view.php?id=88410&section=_unit3.1"
      }
    ],
    "investigative-interviewing-confessions": [
      {
        id: "openlearn-investigative-interviewing",
        title: "Investigating a Case with Forensic Psychology",
        creator: "The Open University Centre for Policing Research and Learning",
        source: "OpenLearn",
        level: "Introductory",
        type: "External course resource",
        description: "A free course on rapport, interview planning, cognitive bias, and the psychology of confessions, developed with the Open University's forensic cognition researchers.",
        externalUrl: "https://www.open.edu/openlearn/health-sports-psychology/investigating-murder-forensic-psychology"
      }
    ],
    "forensic-assessment-expert-evidence": [
      {
        id: "calsouthern-forensic-expert-evidence",
        title: "Introduction to Forensic Psychology, Part II: Expert Testimony and Assessment",
        creator: "Dr. Nhung Phan, PsyD",
        source: "California Southern University",
        level: "University",
        type: "External course resource",
        description: "A university lecture on forensic psychologists' roles in court, psychological testing in expert testimony, and assessment in legal and clinical settings. This is an external resource, not an interactive checkpoint video.",
        externalUrl: "https://www.youtube.com/watch?v=84IGHav7nWM"
      }
    ],
    "risk-assessment-rehabilitation": [
      {
        id: "openlearn-forensic-practice-rehabilitation",
        title: "The Work of Forensic Psychologists: OpenLearn, Week 8",
        creator: "The Open University",
        source: "OpenLearn",
        level: "Introductory",
        type: "External course resource",
        description: "A course section introducing the wider work of forensic psychologists, including work with offenders, rehabilitation, and reducing recidivism.",
        externalUrl: "https://www.open.edu/openlearn/mod/oucontent/view.php?id=88410&section=__introduction8"
      }
    ],
    "attribution-and-social-judgment": [
      makeExpandedCollection("yale-social-cognition-attribution", "A Person in the World of People: Self and Other, Part I", "Professor Paul Bloom", "Open Yale Courses", "University", "A university lecture and transcript covering social cognition, cognitive dissonance, self-other judgments, and attribution. The recording is already catalogued elsewhere in the academy and is linked here as a supporting course resource.", "https://oyc.yale.edu/psychology/psyc-110/lecture-16")
    ],
    "biological-and-environmental-personality": [
      makeExpandedCollection("yale-personality-differences", "Why Are People Different?: Personality and Individual Differences", "Professor Paul Bloom", "Open Yale Courses", "University", "A university lecture and transcript on personality measurement and genetic and environmental contributions to individual differences. The recording is already catalogued elsewhere in the academy and is linked here as a supporting course resource.", "https://oyc.yale.edu/psychology/psyc-110/lecture-13")
    ],
    "anxiety-and-mood-science": [
      makeExpandedCollection("nimh-anxiety-research", "Anxiety Disorders: Research and Educational Information", "National Institute of Mental Health", "NIMH", "University", "An authoritative research overview of anxiety disorders, current scientific understanding, and research directions. Educational context only; not a diagnostic tool.", "https://www.nimh.nih.gov/health/topics/anxiety-disorders"),
      makeExpandedCollection("nimh-depression-research", "Depression: Research and Educational Information", "National Institute of Mental Health", "NIMH", "University", "An authoritative research overview of depression, scientific research, and treatment studies. Educational context only; not a diagnostic tool.", "https://www.nimh.nih.gov/health/topics/depression")
    ],
    "trauma-and-psychosis-research": [
      makeExpandedCollection("vgct-psychosis-care-knowledge", "Psychosis Care Knowledge Clip", "VGCt researchers and practitioners", "VGCt", "Advanced", "A research and practice overview of psychosis care, evidence-based treatment development, prevention, and barriers to accessible care. This is an external resource, not an interactive checkpoint video.", "https://www.youtube.com/watch?v=uKWzG56wdWE")
    ],
    "clinical-interview-ethics": [
      makeExpandedCollection("clinical-interview-assessment-demo", "Conducting Clinical Interviews and Psychological Assessments", "Dr. Daniel Kaplin", "Understanding Psychology", "University", "An external teaching video introducing rapport, clinical interviewing, behavioral and cognitive assessment, evidence-based measures, and ethical interpretation. This resource is not an interactive checkpoint video.", "https://www.youtube.com/watch?v=xn9VeQu2uT4")
    ],
    "evidence-based-treatment-prevention": [
      makeExpandedCollection("apa-evidence-based-practice", "Evidence-Based Practice in Psychology", "American Psychological Association", "APA", "University", "An authoritative overview of evidence-based practice, integrating research evidence, clinical expertise, and the person's context and preferences.", "https://www.apa.org/practice/guidelines/evidence-based-practice")
    ],
    "victimology-prevention-ethics": [
      {
        id: "openlearn-forensic-research-ethics",
        title: "Research and Ethics in Forensic Psychology: OpenLearn, Week 8",
        creator: "The Open University",
        source: "OpenLearn",
        level: "Introductory",
        type: "External course resource",
        description: "A course section on new eyewitness research and the ethical responsibilities of researchers, including informed consent and participant welfare.",
        externalUrl: "https://www.open.edu/openlearn/mod/oucontent/view.php?id=88410&section=__introduction8"
      }
    ],
};


  function makeExpandedVideo(id, title, creator, source, level, description, videoId) {
    return { id, title, creator, source, level, type: "Educational video", videoId, description };
  }

  function makeExpandedCollection(id, title, creator, source, level, description, externalUrl) {
    return { id, title, creator, source, level, type: externalUrl ? "External course resource" : "Video collection", description, externalUrl };
  }

  /*
   * Expanded lesson-level library. Each previously under-resourced lesson
   * receives topic-matched embedded material and/or a clearly labelled
   * university video collection.
   */
  const ADDITIONAL_LESSON_VIDEOS = {
    origins: [
      makeExpandedVideo("origins-crash-course", "Intro to Psychology: Crash Course Psychology #1", "Hank Green", "Crash Course", "Introductory", "An introduction to psychology as a scientific discipline and the questions that shaped the field.", "vo4pMVb0R6M"),
      makeExpandedCollection("origins-mit", "MIT Introduction to Psychology: Lecture Videos", "MIT OpenCourseWare", "MIT OpenCourseWare", "University", "University lectures introducing psychology's scientific foundations and major areas of study.", "https://ocw.mit.edu/courses/9-00sc-introduction-to-psychology-fall-2011/resources/lecture-videos/")
    ],
    physiology: [
      makeExpandedVideo("physiology-chemical-mind", "The Chemical Mind: Crash Course Psychology #3", "Hank Green", "Crash Course", "Introductory", "An introduction to biological research and chemical communication in the nervous system.", "W4N-7AlzK7s"),
      makeExpandedCollection("physiology-mit", "MIT Introduction to Psychology: Brain and Behavior Lectures", "MIT OpenCourseWare", "MIT OpenCourseWare", "University", "Explore lectures on brain structure, neurons, and the scientific study of behavior.", "https://ocw.mit.edu/courses/9-00sc-introduction-to-psychology-fall-2011/resources/lecture-videos/")
    ],
    behaviorism: [
      makeExpandedVideo("behaviorism-learning", "How We Learn: Crash Course Psychology", "Hank Green", "Crash Course", "Introductory", "An introduction to learning and conditioning, central topics in behaviorist explanations.", "qG2SwE_6uVM"),
      makeExpandedCollection("behaviorism-crash-course", "Crash Course Psychology: Learning and Behavior", "Crash Course", "Crash Course", "Introductory", "Explore the psychology series for episodes on learning, conditioning, memory, and behavior.", "https://thecrashcourse.com/topic/psychology/")
    ],
    "cog-sensation-perception": [
      makeExpandedVideo("cog-perception-crash", "Sensation and Perception: Crash Course Psychology", "Hank Green", "Crash Course", "Introductory", "An accessible overview of how sensory information is organized and interpreted.", "unWnZvXJH2o"),
      makeExpandedCollection("cog-perception-mit", "MIT Lectures: Vision and Perception", "MIT OpenCourseWare", "MIT OpenCourseWare", "University", "Includes lectures on vision, visual illusions, recognition, and interpretation of sensory input.", "https://ocw.mit.edu/courses/9-00sc-introduction-to-psychology-fall-2011/resources/lecture-videos/")
    ],
    "cog-attention": [
      makeExpandedVideo("cog-attention-consciousness", "Consciousness: Crash Course Psychology", "Hank Green", "Crash Course", "Introductory", "Introduces awareness and the limits of conscious processing.", "jReX7qKU2yc"),
      makeExpandedCollection("cog-attention-mit", "MIT Lectures: Attention and Visual Awareness", "MIT OpenCourseWare", "MIT OpenCourseWare", "University", "Includes demonstrations of limits of attention, attention and neglect, and lecture material on attention.", "https://ocw.mit.edu/courses/9-00sc-introduction-to-psychology-fall-2011/resources/lecture-videos/")
    ],
    "cog-memory-systems": [
      makeExpandedVideo("cog-memory-learning", "How We Learn: Crash Course Psychology", "Hank Green", "Crash Course", "Introductory", "Introduces learning processes that support the formation and modification of memory.", "qG2SwE_6uVM"),
      makeExpandedCollection("cog-memory-mit", "MIT Lectures: Learning and Memory", "MIT OpenCourseWare", "MIT OpenCourseWare", "University", "Includes lectures on learning, memory systems, memory formation, and the neuroscience of remembering.", "https://ocw.mit.edu/courses/9-00sc-introduction-to-psychology-fall-2011/resources/lecture-videos/")
    ],
    "cog-memory-forgetting": [
      makeExpandedCollection("cog-forgetting-mit", "MIT Lectures: Memory, Amnesia, and Retrieval", "MIT OpenCourseWare", "MIT OpenCourseWare", "University", "Includes A Mnemonist's Memory, Long-Term Memory, and the lecture on patient H.M. and memory formation.", "https://ocw.mit.edu/courses/9-00sc-introduction-to-psychology-fall-2011/resources/lecture-videos/"),
      makeExpandedCollection("cog-forgetting-yale", "Yale Open Courses: Introduction to Psychology", "Professor Paul Bloom", "Yale University", "University", "A full university course with lectures on cognition, memory-related topics, and the scientific study of the mind.", "https://oyc.yale.edu/psychology/psyc-110")
    ],
    "cog-language": [
      makeExpandedCollection("cog-language-mit", "MIT Lectures: Language and Cognition", "MIT OpenCourseWare", "MIT OpenCourseWare", "University", "Includes language basics, language acquisition, bilingualism, syntax, semantics, and comprehension.", "https://ocw.mit.edu/courses/9-00sc-introduction-to-psychology-fall-2011/resources/lecture-videos/"),
      makeExpandedCollection("cog-language-yale", "Yale Open Courses: Introduction to Psychology", "Professor Paul Bloom", "Yale University", "University", "University lectures exploring language, cognition, development, and human thought.", "https://oyc.yale.edu/psychology/psyc-110")
    ],
    "cog-reasoning": [
      makeExpandedCollection("cog-reasoning-mit", "MIT Lectures: Thinking and Intelligence", "MIT OpenCourseWare", "MIT OpenCourseWare", "University", "Includes lectures on thinking, intelligence, cognitive processing, and neural mechanisms supporting cognition.", "https://ocw.mit.edu/courses/9-00sc-introduction-to-psychology-fall-2011/resources/lecture-videos/"),
      makeExpandedCollection("cog-reasoning-yale", "Yale Open Courses: Introduction to Psychology", "Professor Paul Bloom", "Yale University", "University", "A university lecture series introducing reasoning, cognition, and the scientific study of thought.", "https://oyc.yale.edu/psychology/psyc-110")
    ],
    "dev-foundations": [
      makeExpandedCollection("dev-foundations-mit", "MIT Lectures: Child and Adult Development", "MIT OpenCourseWare", "MIT OpenCourseWare", "University", "A university lecture collection with sessions on child development and adult development.", "https://ocw.mit.edu/courses/9-00sc-introduction-to-psychology-fall-2011/resources/lecture-videos/"),
      makeExpandedCollection("dev-foundations-yale", "Yale Open Courses: Introduction to Psychology", "Professor Paul Bloom", "Yale University", "University", "A complete university course with lectures on development and the origins of human behavior.", "https://oyc.yale.edu/psychology/psyc-110")
    ],
    "dev-theories": [
      makeExpandedVideo("dev-theories-learning", "How We Learn: Crash Course Psychology", "Hank Green", "Crash Course", "Introductory", "Provides a foundation for learning theories and the role of experience in development.", "qG2SwE_6uVM"),
      makeExpandedCollection("dev-theories-yale", "Yale Open Courses: Introduction to Psychology", "Professor Paul Bloom", "Yale University", "University", "University lectures on development, language, emotion, and the origins of behavior.", "https://oyc.yale.edu/psychology/psyc-110")
    ],
    "dev-infancy": [
      makeExpandedCollection("dev-infancy-mit", "MIT Lectures: Infancy and Early Development", "MIT OpenCourseWare", "MIT OpenCourseWare", "University", "Includes lecture material on babies, early learning, and the development of cognitive abilities.", "https://ocw.mit.edu/courses/9-00sc-introduction-to-psychology-fall-2011/resources/lecture-videos/"),
      makeExpandedCollection("dev-infancy-yale", "Yale Open Courses: Introduction to Psychology", "Professor Paul Bloom", "Yale University", "University", "University lectures exploring how children develop and learn about the world.", "https://oyc.yale.edu/psychology/psyc-110")
    ],
    "dev-childhood": [
      makeExpandedVideo("dev-childhood-learning", "How We Learn: Crash Course Psychology", "Hank Green", "Crash Course", "Introductory", "Connects learning processes with the development of knowledge and behavior.", "qG2SwE_6uVM"),
      makeExpandedCollection("dev-childhood-mit", "MIT Lectures: Child Development and Language Acquisition", "MIT OpenCourseWare", "MIT OpenCourseWare", "University", "Includes language acquisition and the child development lecture.", "https://ocw.mit.edu/courses/9-00sc-introduction-to-psychology-fall-2011/resources/lecture-videos/")
    ],
    "dev-adolescence": [
      makeExpandedVideo("dev-adolescence-brain", "Meet Your Master: Getting to Know Your Brain: Crash Course Psychology #4", "Hank Green", "Crash Course", "Introductory", "Introduces brain systems relevant to ongoing development and behavioral regulation.", "vHrmiy4W9C0"),
      makeExpandedCollection("dev-adolescence-mit", "MIT Lectures: Development Across the Lifespan", "MIT OpenCourseWare", "MIT OpenCourseWare", "University", "Includes child development, adult development, brain development, and related lectures.", "https://ocw.mit.edu/courses/9-00sc-introduction-to-psychology-fall-2011/resources/lecture-videos/")
    ],
    "dev-adulthood-aging": [
      makeExpandedVideo("dev-aging-sleep", "To Sleep, Perchance to Dream: Crash Course Psychology #9", "Hank Green", "Crash Course", "Introductory", "Introduces sleep and biological processes that change across development.", "rMHus-0wFSo"),
      makeExpandedCollection("dev-aging-mit", "MIT Lectures: Adult Development", "MIT OpenCourseWare", "MIT OpenCourseWare", "University", "Includes a dedicated adult development lecture in the full psychology collection.", "https://ocw.mit.edu/courses/9-00sc-introduction-to-psychology-fall-2011/resources/lecture-videos/")
    ],
    "neuro-neuron-structure": [
      makeExpandedVideo("neuro-neurons-part-one", "The Nervous System, Part 1: Crash Course Anatomy & Physiology", "Hank Green", "Crash Course", "Introductory", "Introduces nervous-system structure and basic cellular organization.", "qPix_X-9t7E"),
      makeExpandedCollection("neuro-neurons-mit", "MIT Neuroscience and Behavior: Lecture Collection", "MIT OpenCourseWare", "MIT OpenCourseWare", "University", "Undergraduate lectures on neuroanatomy, neurophysiology, and neuronal integration.", "https://ocw.mit.edu/courses/9-01-neuroscience-and-behavior-fall-2003/")
    ],
    "neuro-glia": [
      makeExpandedVideo("neuro-glia-part-one", "The Nervous System, Part 1: Crash Course Anatomy & Physiology", "Hank Green", "Crash Course", "Introductory", "Introduces nervous-system organization and the cellular context in which neurons and glia function.", "qPix_X-9t7E"),
      makeExpandedCollection("neuro-glia-human-brain", "MIT The Human Brain: Lecture Video Collection", "MIT OpenCourseWare", "MIT OpenCourseWare", "University", "University lectures on brain structure, neural organization, and methods for studying the human brain.", "https://ocw.mit.edu/courses/9-13-the-human-brain-spring-2019/resources/lecture-videos/")
    ],
    "neuro-action-potential": [
      makeExpandedVideo("neuro-action-potential", "The Nervous System, Part 2: Action! Potential!: Crash Course A&P", "Hank Green", "Crash Course", "Introductory", "Introduces the electrical signaling principles underlying neural communication.", "OZG8M_ldA1M"),
      makeExpandedCollection("neuro-action-mit", "MIT Neuroscience and Behavior: Neurophysiology Lectures", "MIT OpenCourseWare", "MIT OpenCourseWare", "University", "Explore the course's neurophysiology and neuronal integration materials.", "https://ocw.mit.edu/courses/9-01-neuroscience-and-behavior-fall-2003/")
    ],
    "neuro-synapses": [
      makeExpandedVideo("neuro-synapses", "The Nervous System, Part 3: Synapses!: Crash Course A&P", "Hank Green", "Crash Course", "Introductory", "Introduces synaptic communication and the transfer of information between neurons.", "VitFvNvRIIY"),
      makeExpandedVideo("neuro-synapses-chemical-mind", "The Chemical Mind: Crash Course Psychology #3", "Hank Green", "Crash Course", "Introductory", "Connects synaptic signaling with neurotransmitters and behavior.", "W4N-7AlzK7s")
    ],
    "neuro-organization": [
      makeExpandedVideo("neuro-organization-brain", "Meet Your Master: Getting to Know Your Brain: Crash Course Psychology #4", "Hank Green", "Crash Course", "Introductory", "Introduces major brain structures and broad nervous-system organization.", "vHrmiy4W9C0"),
      makeExpandedCollection("neuro-organization-mit", "MIT The Human Brain: Lecture Video Collection", "MIT OpenCourseWare", "MIT OpenCourseWare", "University", "Includes lectures on brain structure, functional organization, and cognitive neuroscience.", "https://ocw.mit.edu/courses/9-13-the-human-brain-spring-2019/resources/lecture-videos/")
    ],
    "neuro-plasticity": [
      makeExpandedVideo("neuro-plasticity-learning", "How We Learn: Crash Course Psychology", "Hank Green", "Crash Course", "Introductory", "Introduces learning as a process associated with experience-dependent change.", "qG2SwE_6uVM"),
      makeExpandedCollection("neuro-plasticity-mit", "MIT Neuroscience and Behavior: Learning and Memory", "MIT OpenCourseWare", "MIT OpenCourseWare", "University", "The course covers neural processes in learning and memory alongside neurophysiology and brain systems.", "https://ocw.mit.edu/courses/9-01-neuroscience-and-behavior-fall-2003/")
    ],
    "research-questions": [
      makeExpandedVideo("research-questions-crash", "Research Methods: Crash Course Psychology #2", "Hank Green", "Crash Course", "Introductory", "Introduces how psychologists develop questions and investigate them scientifically.", "hFV71QPvX2I"),
      makeExpandedCollection("research-questions-mit", "MIT Introduction to Psychology: Course Materials", "MIT OpenCourseWare", "MIT OpenCourseWare", "University", "A self-study course with lectures, reading assignments, check-yourself questions, and exams.", "https://ocw.mit.edu/courses/9-00sc-introduction-to-psychology-fall-2011/")
    ],
    "research-designs": [
      makeExpandedVideo("research-designs-crash", "Research Methods: Crash Course Psychology #2", "Hank Green", "Crash Course", "Introductory", "Introduces research questions, methods, and the logic of psychological investigation.", "hFV71QPvX2I"),
      makeExpandedCollection("research-designs-mit", "MIT Introduction to Psychology: Course Materials", "MIT OpenCourseWare", "MIT OpenCourseWare", "University", "Explore university lecture and assessment materials as examples of structured scientific instruction.", "https://ocw.mit.edu/courses/9-00sc-introduction-to-psychology-fall-2011/")
    ],
    "research-measurement": [
      makeExpandedVideo("research-measurement-crash", "Research Methods: Crash Course Psychology #2", "Hank Green", "Crash Course", "Introductory", "Introduces measurement and the scientific logic behind psychological research.", "hFV71QPvX2I"),
      makeExpandedCollection("research-measurement-mit", "MIT Introduction to Psychology: Course Materials", "MIT OpenCourseWare", "MIT OpenCourseWare", "University", "Includes university lectures and self-check questions for examining evidence.", "https://ocw.mit.edu/courses/9-00sc-introduction-to-psychology-fall-2011/")
    ],
    "research-sampling": [
      makeExpandedVideo("research-sampling-crash", "Research Methods: Crash Course Psychology #2", "Hank Green", "Crash Course", "Introductory", "An overview of how psychologists investigate questions using research methods.", "hFV71QPvX2I"),
      makeExpandedCollection("research-sampling-mit", "MIT Introduction to Psychology: Course Materials", "MIT OpenCourseWare", "MIT OpenCourseWare", "University", "Use the lecture collection and course materials to explore how psychological evidence is developed and evaluated.", "https://ocw.mit.edu/courses/9-00sc-introduction-to-psychology-fall-2011/")
    ],
    "research-statistics": [
      makeExpandedVideo("research-statistics-crash", "Research Methods: Crash Course Psychology #2", "Hank Green", "Crash Course", "Introductory", "Introduces the research process that produces data for descriptive and inferential analysis.", "hFV71QPvX2I"),
      makeExpandedCollection("research-statistics-mit", "MIT Introduction to Psychology: Course Materials", "MIT OpenCourseWare", "MIT OpenCourseWare", "University", "Includes check-yourself questions, exams, and supporting materials for evaluating evidence.", "https://ocw.mit.edu/courses/9-00sc-introduction-to-psychology-fall-2011/")
    ],
    "research-ethics-transparency": [
      makeExpandedVideo("research-ethics-crash", "Research Methods: Crash Course Psychology #2", "Hank Green", "Crash Course", "Introductory", "Introduces scientific research practices and responsibilities in psychological studies.", "hFV71QPvX2I"),
      makeExpandedCollection("research-ethics-mit", "MIT Introduction to Psychology: Course Materials", "MIT OpenCourseWare", "MIT OpenCourseWare", "University", "Explore course materials and assessments as examples of transparent university-level teaching resources.", "https://ocw.mit.edu/courses/9-00sc-introduction-to-psychology-fall-2011/")
    ]
  };

  Object.assign(VIDEO_LIBRARY, ADDITIONAL_LESSON_VIDEOS);


  /*
   * MINIMUM INDIVIDUAL VIDEO COVERAGE
   *
   * Every curriculum lesson receives at least five distinct, playable
   * videos. Course pages and playlists remain supplementary resources and
   * are never counted toward this minimum.
   *
   * Shared videos are reused only where the topics genuinely overlap.
   */
  const CURATED_VIDEO_CATALOG = {
    "2fbrl6WoIyo": {
      title: "Lecture 1: Introduction | MIT 9.00SC Introduction to Psychology",
      creator: "Prof. John Gabrieli",
      source: "MIT OpenCourseWare",
      level: "University",
      description: "A university lecture introducing psychology as the scientific study of mind and behavior.",
      sourceUrl: "https://ocw.mit.edu/courses/9-00sc-introduction-to-psychology-fall-2011/"
    },
    "syXplPKQb_o": {
      title: "Lecture 2: Science and Research | MIT 9.00SC",
      creator: "Prof. John Gabrieli",
      source: "MIT OpenCourseWare",
      level: "University",
      description: "A university lecture on scientific reasoning and research in psychology.",
      sourceUrl: "https://ocw.mit.edu/courses/9-00sc-introduction-to-psychology-fall-2011/"
    },
    "SjjGiqf96rI": {
      title: "Lecture 3: Brain I, Structure and Functions | MIT 9.00SC",
      creator: "Prof. John Gabrieli",
      source: "MIT OpenCourseWare",
      level: "University",
      description: "An undergraduate lecture on brain structure and the relationship between neural systems and behavior.",
      sourceUrl: "https://ocw.mit.edu/courses/9-00sc-introduction-to-psychology-fall-2011/"
    },
    "-cK1og4ElKE": {
      title: "Lecture 4: Brain II, Methods of Research | MIT 9.00SC",
      creator: "Prof. John Gabrieli",
      source: "MIT OpenCourseWare",
      level: "University",
      description: "A university lecture on methods used to investigate brain and behavior.",
      sourceUrl: "https://ocw.mit.edu/courses/9-00sc-introduction-to-psychology-fall-2011/"
    },
    "v4ur5mna060": {
      title: "Lecture 5: Vision I | MIT 9.00SC",
      creator: "Prof. John Gabrieli",
      source: "MIT OpenCourseWare",
      level: "University",
      description: "A university lecture on the visual system, perception, and how the brain interprets visual information.",
      sourceUrl: "https://ocw.mit.edu/courses/9-00sc-introduction-to-psychology-fall-2011/"
    },
    "MYMYXhR2Ppw": {
      title: "Lecture 6: Vision II | MIT 9.00SC",
      creator: "Prof. John Gabrieli",
      source: "MIT OpenCourseWare",
      level: "University",
      description: "A university lecture on object recognition and the organization of visual processing.",
      sourceUrl: "https://ocw.mit.edu/courses/9-00sc-introduction-to-psychology-fall-2011/"
    },
    "lBU64nfe8nM": {
      title: "Lecture 7: Attention | MIT 9.00SC",
      creator: "Prof. John Gabrieli",
      source: "MIT OpenCourseWare",
      level: "University",
      description: "A university lecture on selective attention, attentional limits, and visual search.",
      sourceUrl: "https://ocw.mit.edu/courses/9-00sc-introduction-to-psychology-fall-2011/"
    },
    "QvK6YdFKMY8": {
      title: "Lecture 8: Consciousness | MIT 9.00SC",
      creator: "Prof. John Gabrieli",
      source: "MIT OpenCourseWare",
      level: "University",
      description: "A university lecture on consciousness, perception, awareness, and the limits of attention.",
      sourceUrl: "https://ocw.mit.edu/courses/9-00sc-introduction-to-psychology-fall-2011/"
    },
    "SBrCPDC21f4": {
      title: "Lecture 9: Learning | MIT 9.00SC",
      creator: "Prof. John Gabrieli",
      source: "MIT OpenCourseWare",
      level: "University",
      description: "A university lecture on learning and the processes through which experience changes behavior.",
      sourceUrl: "https://ocw.mit.edu/courses/9-00sc-introduction-to-psychology-fall-2011/"
    },
    "76O3rulk844": {
      title: "Lecture 10: Memory I | MIT 9.00SC",
      creator: "Prof. John Gabrieli",
      source: "MIT OpenCourseWare",
      level: "University",
      description: "A university lecture on memory processes, memory systems, and remembering.",
      sourceUrl: "https://ocw.mit.edu/courses/9-00sc-introduction-to-psychology-fall-2011/"
    },
    "kD3CswjYb2E": {
      title: "Lecture 11: Memory II, Amnesia and Memory Systems | MIT 9.00SC",
      creator: "Prof. John Gabrieli",
      source: "MIT OpenCourseWare",
      level: "University",
      description: "A university lecture on amnesia, the hippocampus, and memory systems.",
      sourceUrl: "https://ocw.mit.edu/courses/9-00sc-introduction-to-psychology-fall-2011/"
    },
    "bihrpOS0qtY": {
      title: "Lecture 14: Intelligence | MIT 9.00SC",
      creator: "Prof. John Gabrieli",
      source: "MIT OpenCourseWare",
      level: "University",
      description: "A university lecture on intelligence, assessment, individual differences, and the influence of experience.",
      sourceUrl: "https://ocw.mit.edu/courses/9-00sc-introduction-to-psychology-fall-2011/"
    },
    "t73rjeOj0eY": {
      title: "Lecture 15: Emotion and Motivation | MIT 9.00SC",
      creator: "Prof. John Gabrieli",
      source: "MIT OpenCourseWare",
      level: "University",
      description: "A university lecture on emotion, motivation, and the neural and bodily systems involved.",
      sourceUrl: "https://ocw.mit.edu/courses/9-00sc-introduction-to-psychology-fall-2011/"
    },
    "yBYebcVw8Zk": {
      title: "Lecture 17: Child Development | MIT 9.00SC",
      creator: "Prof. John Gabrieli",
      source: "MIT OpenCourseWare",
      level: "University",
      description: "A university lecture on infancy, childhood, cognitive development, and developmental milestones.",
      sourceUrl: "https://ocw.mit.edu/courses/9-00sc-introduction-to-psychology-fall-2011/"
    },
    "Qw4SkvZ03cc": {
      title: "Lecture 18: Adult Development | MIT 9.00SC",
      creator: "Prof. John Gabrieli",
      source: "MIT OpenCourseWare",
      level: "University",
      description: "A university lecture on adult development and changes across the lifespan.",
      sourceUrl: "https://ocw.mit.edu/courses/9-00sc-introduction-to-psychology-fall-2011/"
    },
    "z9XQpjNgeBI": {
      title: "Lecture 19: Stress | MIT 9.00SC",
      creator: "Prof. John Gabrieli",
      source: "MIT OpenCourseWare",
      level: "University",
      description: "A university lecture on stress and the interaction of psychological and biological processes.",
      sourceUrl: "https://ocw.mit.edu/courses/9-00sc-introduction-to-psychology-fall-2011/"
    },
    "SXzdOK_J-xE": {
      title: "Lecture 20: Psychopathology I | MIT 9.00SC",
      creator: "Prof. John Gabrieli",
      source: "MIT OpenCourseWare",
      level: "University",
      description: "A university lecture introducing psychological disorders and scientific approaches to understanding them.",
      sourceUrl: "https://ocw.mit.edu/courses/9-00sc-introduction-to-psychology-fall-2011/"
    },
    "lanmHS0JwYI": {
      title: "Lecture 22: Social Psychology I | MIT 9.00SC",
      creator: "Prof. John Gabrieli",
      source: "MIT OpenCourseWare",
      level: "University",
      description: "A university lecture on social psychology and the influence of social contexts on behavior.",
      sourceUrl: "https://ocw.mit.edu/courses/9-00sc-introduction-to-psychology-fall-2011/"
    },
    "vo4pMVb0R6M": {
      title: "Intro to Psychology: Crash Course Psychology #1",
      creator: "Hank Green",
      source: "Crash Course",
      level: "Introductory",
      description: "An introductory overview of psychology, its history, major questions, and scientific study.",
      sourceUrl: "https://thecrashcourse.com/topic/psychology/"
    },
    "hFV71QPvX2I": {
      title: "Psychological Research: Crash Course Psychology #2",
      creator: "Hank Green",
      source: "Crash Course",
      level: "Introductory",
      description: "An introduction to research questions, scientific methods, measurement, and research design.",
      sourceUrl: "https://thecrashcourse.com/topic/psychology/"
    },
    "W4N-7AlzK7s": {
      title: "The Chemical Mind: Crash Course Psychology #3",
      creator: "Hank Green",
      source: "Crash Course",
      level: "Introductory",
      description: "An accessible explanation of neurons, neurotransmitters, hormones, and biological communication.",
      sourceUrl: "https://thecrashcourse.com/topic/psychology/"
    },
    "vHrmiy4W9C0": {
      title: "Meet Your Master: Getting to Know Your Brain: Crash Course Psychology #4",
      creator: "Hank Green",
      source: "Crash Course",
      level: "Introductory",
      description: "An overview of major brain structures and their contributions to behavior and mental processes.",
      sourceUrl: "https://thecrashcourse.com/topic/psychology/"
    },
    "unWnZvXJH2o": {
      title: "Sensation and Perception: Crash Course Psychology #5",
      creator: "Hank Green",
      source: "Crash Course",
      level: "Introductory",
      description: "An introduction to sensory systems, perception, thresholds, and visual processing.",
      sourceUrl: "https://thecrashcourse.com/topic/psychology/"
    },
    "qG2SwE_6uVM": {
      title: "How We Learn: Crash Course Psychology",
      creator: "Hank Green",
      source: "Crash Course",
      level: "Introductory",
      description: "An explanation of learning processes and how experience can change behavior.",
      sourceUrl: "https://thecrashcourse.com/topic/psychology/"
    },
    "jReX7qKU2yc": {
      title: "Consciousness: Crash Course Psychology",
      creator: "Hank Green",
      source: "Crash Course",
      level: "Introductory",
      description: "An introduction to consciousness, awareness, and altered states of consciousness.",
      sourceUrl: "https://thecrashcourse.com/topic/psychology/"
    },
    "rMHus-0wFSo": {
      title: "To Sleep, Perchance to Dream: Crash Course Psychology #9",
      creator: "Hank Green",
      source: "Crash Course",
      level: "Introductory",
      description: "An overview of sleep, REM sleep, sleep stages, and dreaming.",
      sourceUrl: "https://thecrashcourse.com/topic/psychology/"
    },
    "s9shPouRWCs": {
      title: "Language: Crash Course Psychology #16",
      creator: "Hank Green",
      source: "Crash Course",
      level: "Introductory",
      description: "An introduction to language, language development, and the relationship between language and cognition.",
      sourceUrl: "https://thecrashcourse.com/topic/psychology/"
    },
    "gAMbkJk6gnE": {
      title: "Feeling All the Feels: Crash Course Psychology #25",
      creator: "Hank Green",
      source: "Crash Course",
      level: "Introductory",
      description: "An introduction to emotion, theories of emotion, and the relationship between cognition and bodily responses.",
      sourceUrl: "https://thecrashcourse.com/topic/psychology/"
    },
    "wuhJ-GkRRQc": {
      title: "Psychological Disorders: Crash Course Psychology #28",
      creator: "Hank Green",
      source: "Crash Course",
      level: "Introductory",
      description: "An educational overview of psychological disorders and changing approaches to classification and explanation.",
      sourceUrl: "https://thecrashcourse.com/topic/psychology/"
    },
    "UGxGDdQnC1Y": {
      title: "Social Influence: Crash Course Psychology #38",
      creator: "Hank Green",
      source: "Crash Course",
      level: "Introductory",
      description: "An overview of conformity, social influence, group processes, and social behavior.",
      sourceUrl: "https://thecrashcourse.com/topic/psychology/"
    },
    "eWHH9je2zG4": {
      title: "Endocrine System, Part 1: Glands and Hormones: Crash Course A&P #23",
      creator: "Hank Green",
      source: "Crash Course Anatomy & Physiology",
      level: "Introductory",
      description: "An introduction to endocrine glands, hormones, and chemical signaling in the body.",
      sourceUrl: "https://www.youtube.com/watch?v=eWHH9je2zG4"
    },
    "9zwq8N4Ufd8": {
      title: "Genetic Traits: Nature? Nurture? Not That Simple: Crash Course Biology #32",
      creator: "Crash Course",
      source: "Crash Course Biology",
      level: "Introductory",
      description: "An explanation of complex traits, heritability, and interactions between genes and environments.",
      sourceUrl: "https://thecrashcourse.com/"
    },
    "qPix_X-9t7E": {
      title: "The Nervous System, Part 1: Crash Course Anatomy & Physiology",
      creator: "Hank Green",
      source: "Crash Course Anatomy & Physiology",
      level: "Introductory",
      description: "An introduction to nervous-system organization and the basic cellular structures involved in neural function.",
      sourceUrl: "https://www.youtube.com/watch?v=qPix_X-9t7E"
    },
    "OZG8M_ldA1M": {
      title: "The Nervous System, Part 2: Action! Potential!: Crash Course A&P",
      creator: "Hank Green",
      source: "Crash Course Anatomy & Physiology",
      level: "Introductory",
      description: "An introduction to the electrical signaling process underlying neural communication.",
      sourceUrl: "https://www.youtube.com/watch?v=OZG8M_ldA1M"
    },
    "VitFvNvRIIY": {
      title: "The Nervous System, Part 3: Synapses!: Crash Course A&P",
      creator: "Hank Green",
      source: "Crash Course Anatomy & Physiology",
      level: "Introductory",
      description: "An introduction to synaptic transmission and communication between neurons.",
      sourceUrl: "https://www.youtube.com/watch?v=VitFvNvRIIY"
    },
    "IdxeaNdblvo": {
      title: "Science Practice 2: Research Methods and Design",
      creator: "Tim Steadman",
      source: "Get Psyched",
      level: "AP Psychology",
      description: "A review of research methods, experimental design, and scientific reasoning.",
      sourceUrl: "https://www.getpsychedlearning.com/videos/science-practice-2"
    },
    "jQG8XhKgGn4": {
      title: "AP Psychology Full Course Review",
      creator: "Tim Steadman",
      source: "Get Psyched",
      level: "AP Psychology",
      description: "A broad AP Psychology review that connects core concepts across the course.",
      sourceUrl: "https://www.getpsychedlearning.com/videos/full-course-review"
    }
  };

  const LESSON_VIDEO_ASSIGNMENTS = {
    "origins": ["vo4pMVb0R6M", "2fbrl6WoIyo", "syXplPKQb_o", "SjjGiqf96rI", "jReX7qKU2yc"],
    "physiology": ["W4N-7AlzK7s", "vHrmiy4W9C0", "SjjGiqf96rI", "-cK1og4ElKE", "qPix_X-9t7E"],
    "scientific-method": ["hFV71QPvX2I", "syXplPKQb_o", "IdxeaNdblvo", "-cK1og4ElKE", "jQG8XhKgGn4"],
    "structuralism-functionalism": ["vo4pMVb0R6M", "2fbrl6WoIyo", "qG2SwE_6uVM", "W4N-7AlzK7s", "SjjGiqf96rI"],
    "behaviorism": ["qG2SwE_6uVM", "SBrCPDC21f4", "hFV71QPvX2I", "rMHus-0wFSo", "vo4pMVb0R6M"],
    "gestalt-psychoanalytic-humanistic": ["vo4pMVb0R6M", "QvK6YdFKMY8", "jReX7qKU2yc", "gAMbkJk6gnE", "lanmHS0JwYI"],
    "cognitive-revolution": ["v4ur5mna060", "MYMYXhR2Ppw", "lBU64nfe8nM", "QvK6YdFKMY8", "76O3rulk844"],
    "modern-perspectives": ["t73rjeOj0eY", "gAMbkJk6gnE", "SXzdOK_J-xE", "lanmHS0JwYI", "bihrpOS0qtY"],
    "levels-analysis": ["SjjGiqf96rI", "-cK1og4ElKE", "W4N-7AlzK7s", "vHrmiy4W9C0", "t73rjeOj0eY"],
    "ethics-replication": ["hFV71QPvX2I", "syXplPKQb_o", "IdxeaNdblvo", "-cK1og4ElKE", "jQG8XhKgGn4"],

    "biological-bases-of-behavior": ["W4N-7AlzK7s", "vHrmiy4W9C0", "SjjGiqf96rI", "-cK1og4ElKE", "eWHH9je2zG4"],
    "genes-environment-behavior": ["9zwq8N4Ufd8", "yBYebcVw8Zk", "Qw4SkvZ03cc", "SBrCPDC21f4", "W4N-7AlzK7s"],
    "brain-systems-behavior": ["vHrmiy4W9C0", "SjjGiqf96rI", "-cK1og4ElKE", "gAMbkJk6gnE", "t73rjeOj0eY"],
    "hormones-stress-behavior": ["eWHH9je2zG4", "W4N-7AlzK7s", "t73rjeOj0eY", "gAMbkJk6gnE", "z9XQpjNgeBI"],
    "studying-the-living-brain": ["SjjGiqf96rI", "-cK1og4ElKE", "v4ur5mna060", "MYMYXhR2Ppw", "qPix_X-9t7E"],
    "biological-rhythms-sleep-behavior": ["rMHus-0wFSo", "z9XQpjNgeBI", "t73rjeOj0eY", "QvK6YdFKMY8", "W4N-7AlzK7s"],

    "cog-sensation-perception": ["unWnZvXJH2o", "v4ur5mna060", "MYMYXhR2Ppw", "lBU64nfe8nM", "QvK6YdFKMY8"],
    "cog-attention": ["lBU64nfe8nM", "QvK6YdFKMY8", "v4ur5mna060", "MYMYXhR2Ppw", "jReX7qKU2yc"],
    "cog-memory-systems": ["76O3rulk844", "kD3CswjYb2E", "SBrCPDC21f4", "rMHus-0wFSo", "qG2SwE_6uVM"],
    "cog-memory-forgetting": ["kD3CswjYb2E", "76O3rulk844", "SBrCPDC21f4", "yBYebcVw8Zk", "Qw4SkvZ03cc"],
    "cog-language": ["s9shPouRWCs", "syXplPKQb_o", "2fbrl6WoIyo", "yBYebcVw8Zk", "lBU64nfe8nM"],
    "cog-reasoning": ["bihrpOS0qtY", "SBrCPDC21f4", "lBU64nfe8nM", "QvK6YdFKMY8", "lanmHS0JwYI"],

    "dev-foundations": ["yBYebcVw8Zk", "Qw4SkvZ03cc", "9zwq8N4Ufd8", "rMHus-0wFSo", "SBrCPDC21f4"],
    "dev-theories": ["yBYebcVw8Zk", "Qw4SkvZ03cc", "9zwq8N4Ufd8", "qG2SwE_6uVM", "s9shPouRWCs"],
    "dev-infancy": ["yBYebcVw8Zk", "9zwq8N4Ufd8", "s9shPouRWCs", "qG2SwE_6uVM", "rMHus-0wFSo"],
    "dev-childhood": ["yBYebcVw8Zk", "9zwq8N4Ufd8", "s9shPouRWCs", "qG2SwE_6uVM", "UGxGDdQnC1Y"],
    "dev-adolescence": ["Qw4SkvZ03cc", "yBYebcVw8Zk", "UGxGDdQnC1Y", "rMHus-0wFSo", "gAMbkJk6gnE"],
    "dev-adulthood-aging": ["Qw4SkvZ03cc", "t73rjeOj0eY", "z9XQpjNgeBI", "rMHus-0wFSo", "bihrpOS0qtY"],

    "neuro-neuron-structure": ["qPix_X-9t7E", "OZG8M_ldA1M", "VitFvNvRIIY", "W4N-7AlzK7s", "SjjGiqf96rI"],
    "neuro-glia": ["qPix_X-9t7E", "SjjGiqf96rI", "-cK1og4ElKE", "W4N-7AlzK7s", "vHrmiy4W9C0"],
    "neuro-action-potential": ["OZG8M_ldA1M", "VitFvNvRIIY", "W4N-7AlzK7s", "qPix_X-9t7E", "SjjGiqf96rI"],
    "neuro-synapses": ["VitFvNvRIIY", "W4N-7AlzK7s", "OZG8M_ldA1M", "SjjGiqf96rI", "-cK1og4ElKE"],
    "neuro-organization": ["SjjGiqf96rI", "-cK1og4ElKE", "vHrmiy4W9C0", "qPix_X-9t7E", "t73rjeOj0eY"],
    "neuro-plasticity": ["qG2SwE_6uVM", "SBrCPDC21f4", "W4N-7AlzK7s", "OZG8M_ldA1M", "VitFvNvRIIY"],

    "research-questions": ["hFV71QPvX2I", "syXplPKQb_o", "IdxeaNdblvo", "-cK1og4ElKE", "2fbrl6WoIyo"],
    "research-designs": ["hFV71QPvX2I", "syXplPKQb_o", "IdxeaNdblvo", "-cK1og4ElKE", "SjjGiqf96rI"],
    "research-measurement": ["hFV71QPvX2I", "IdxeaNdblvo", "syXplPKQb_o", "bihrpOS0qtY", "lanmHS0JwYI"],
    "research-sampling": ["hFV71QPvX2I", "syXplPKQb_o", "IdxeaNdblvo", "lanmHS0JwYI", "yBYebcVw8Zk"],
    "research-statistics": ["hFV71QPvX2I", "syXplPKQb_o", "IdxeaNdblvo", "bihrpOS0qtY", "z9XQpjNgeBI"],
    "research-ethics-transparency": ["hFV71QPvX2I", "syXplPKQb_o", "IdxeaNdblvo", "jQG8XhKgGn4", "UGxGDdQnC1Y"]
  };

  Object.entries(LESSON_VIDEO_ASSIGNMENTS).forEach(([lessonId, videoIds]) => {
    const existing = VIDEO_LIBRARY[lessonId] || [];
    const normalized = [];
    const seenVideoIds = new Set();

    existing.forEach(resource => {
      if (!resource.videoId) {
        normalized.push(resource);
        return;
      }

      if (!seenVideoIds.has(resource.videoId)) {
        normalized.push(resource);
        seenVideoIds.add(resource.videoId);
      }
    });

    videoIds.forEach((youtubeId, index) => {
      if (seenVideoIds.has(youtubeId)) return;

      const metadata = CURATED_VIDEO_CATALOG[youtubeId];
      if (!metadata) return;

      const safeId = youtubeId.replace(/[^a-z0-9]/gi, "").toLowerCase();

      normalized.push({
        id: lessonId + "-curated-" + safeId,
        title: metadata.title,
        creator: metadata.creator,
        source: metadata.source,
        level: metadata.level,
        type: "Individual educational video",
        videoId: youtubeId,
        description: metadata.description,
        sourceUrl: metadata.sourceUrl
      });

      seenVideoIds.add(youtubeId);
    });

    VIDEO_LIBRARY[lessonId] = normalized;
  });

  /*
   * The dedicated catalogue is authoritative. It replaces all reused
   * embedded recordings after the legacy merge has run. Only non-embedded
   * supplementary links are retained from the earlier library.
   */
  if (window.PNRA_UNIQUE_VIDEO_LIBRARY) {
    Object.entries(window.PNRA_UNIQUE_VIDEO_LIBRARY).forEach(
      ([lessonId, curatedVideos]) => {
        const supplements = (VIDEO_LIBRARY[lessonId] || [])
          .filter(resource => !resource.videoId);

        VIDEO_LIBRARY[lessonId] = [
          ...curatedVideos.map(video => ({ ...video })),
          ...supplements
        ];
      }
    );
  }



  /*
   * Module collections are separate from individual lesson resources.
   * The same module collection is shown inside each lesson in that module.
   */
  const MODULE_VIDEO_LIBRARY = {
    "history": ["MIT psychology", "Crash Course Psychology", "Yale Introduction to Psychology"],
    "schools": ["MIT psychology", "Crash Course Psychology", "Yale Introduction to Psychology"],
    "modern-psychology": ["MIT psychology", "MIT human brain", "Yale Introduction to Psychology"],
    "perception-attention": ["MIT psychology", "MIT human brain", "Crash Course Psychology"],
    "memory-learning": ["MIT psychology", "MIT neuroscience", "Crash Course Psychology"],
    "language-reasoning": ["MIT psychology", "Yale Introduction to Psychology", "Crash Course Psychology"],
    "developmental-theories": ["MIT psychology", "Yale Introduction to Psychology", "Crash Course Psychology"],
    "child-development": ["MIT psychology", "Yale Introduction to Psychology", "Crash Course Psychology"],
    "lifespan-development": ["MIT psychology", "Yale Introduction to Psychology", "Crash Course Psychology"],
    "neural-cells": ["MIT neuroscience", "MIT human brain", "Crash Course Psychology"],
    "neural-signaling": ["MIT neuroscience", "MIT human brain", "Crash Course Psychology"],
    "nervous-system-organization": ["MIT human brain", "MIT neuroscience", "Crash Course Psychology"],
    "research-questions-design": ["MIT psychology", "Crash Course Psychology", "Yale Introduction to Psychology"],
    "measurement-sampling": ["MIT psychology", "Crash Course Psychology", "Yale Introduction to Psychology"],
    "statistics-ethics": ["MIT psychology", "Crash Course Psychology", "Yale Introduction to Psychology"],
    "biological-foundations": ["MIT neuroscience", "MIT human brain", "Crash Course Psychology"],
    "brain-body-regulation": ["MIT neuroscience", "MIT human brain", "Crash Course Psychology"],
    "biological-methods-rhythms": ["MIT neuroscience", "MIT human brain", "Crash Course Psychology"]
  };

  const MODULE_COLLECTION_URLS = {
    "MIT psychology": {
      url: "https://ocw.mit.edu/courses/9-00sc-introduction-to-psychology-fall-2011/resources/lecture-videos/",
      creator: "MIT OpenCourseWare",
      source: "MIT OpenCourseWare",
      level: "University",
      description: "The 24-lecture psychology collection includes brain, perception, attention, learning, memory, language, thinking, intelligence, emotion, personality, child development, adult development, stress, and social psychology."
    },
    "MIT neuroscience": {
      url: "https://ocw.mit.edu/courses/9-01-neuroscience-and-behavior-fall-2003/",
      creator: "MIT OpenCourseWare",
      source: "MIT OpenCourseWare",
      level: "University",
      description: "An undergraduate course on neuronal integration, functional neuroanatomy, neurophysiology, sensory and motor systems, sleep, motivation, emotion, and neural processes in learning and memory."
    },
    "MIT human brain": {
      url: "https://ocw.mit.edu/courses/9-13-the-human-brain-spring-2019/resources/lecture-videos/",
      creator: "MIT OpenCourseWare",
      source: "MIT OpenCourseWare",
      level: "University",
      description: "A university lecture collection on human brain structure, cognitive neuroscience, and methods for studying the brain."
    },
    "Crash Course Psychology": {
      url: "https://thecrashcourse.com/topic/psychology/",
      creator: "Crash Course",
      source: "Crash Course",
      level: "Introductory",
      description: "A broad collection of short educational psychology episodes spanning research, learning, perception, the brain, development, and other core topics."
    },
    "Yale Introduction to Psychology": {
      url: "https://oyc.yale.edu/psychology/psyc-110",
      creator: "Professor Paul Bloom",
      source: "Yale University",
      level: "University",
      description: "A full university lecture course introducing psychology, development, cognition, language, emotion, and human behavior."
    }
  };

  function getModuleVideos(moduleId) {
    const names = MODULE_VIDEO_LIBRARY[moduleId] || [];
    return names.map((name, index) => {
      const resource = MODULE_COLLECTION_URLS[name];
      if (!resource) return null;
      return {
        id: "module-" + moduleId + "-" + index,
        title: name + ": Module Video Collection",
        creator: resource.creator,
        source: resource.source,
        level: resource.level,
        type: "Video collection",
        description: resource.description,
        externalUrl: resource.url
      };
    }).filter(Boolean);
  }

  function getModuleForLesson(lessonId) {
    try {
      const result = window.CurriculumModule?.getLesson?.(lessonId);
      return result?.module || null;
    } catch (error) {
      return null;
    }
  }

  /*
   * CHECKPOINT BANK
   *
   * Times are taken from published chapter markers
   * for the individual Crash Course videos.
   *
   * These are content-aligned chapter transition points.
   *
   * Multiple-choice questions are the primary format.
   * Written responses are included for deeper application.
   */

  const CHECKPOINTS = {
    "crash-course-intro": [
      {
        id: "intro-01",
        time: 46,
        type: "multiple-choice",
        title: "Early Psychological Thinkers",
        question:
          "Which development helped establish psychology as a distinct scientific discipline?",
        answers: [
          "The establishment of systematic psychological research",
          "The replacement of all philosophy with medicine",
          "The discovery that behavior cannot be studied",
          "The rejection of observation as a research method"
        ],
        correct: 0,
        explanation:
          "Psychology developed as a distinct discipline through systematic investigation of mental processes and behavior."
      },
      {
        id: "intro-02",
        time: 141,
        type: "multiple-choice",
        title: "Freud and Psychoanalysis",
        question:
          "Which idea is most closely associated with Freud's psychoanalytic perspective?",
        answers: [
          "Behavior is shaped exclusively by reinforcement",
          "Unconscious processes can influence behavior",
          "All mental activity is consciously controlled",
          "Learning occurs only through observation"
        ],
        correct: 1,
        explanation:
          "Freud emphasized unconscious processes and their possible influence on thoughts, emotions, and behavior."
      },
      {
        id: "intro-03",
        time: 209,
        type: "multiple-choice",
        title: "Structuralism",
        question:
          "What was a central goal of structuralism?",
        answers: [
          "Understanding the basic elements of conscious experience",
          "Measuring only observable muscular movement",
          "Explaining behavior through social institutions",
          "Studying only inherited characteristics"
        ],
        correct: 0,
        explanation:
          "Structuralists attempted to identify the basic components of conscious experience."
      },
      {
        id: "intro-04",
        time: 268,
        type: "multiple-choice",
        title: "Functionalism",
        question:
          "How did functionalism differ from structuralism?",
        answers: [
          "It rejected the study of mental processes",
          "It focused on how mental processes help organisms adapt",
          "It examined only unconscious conflicts",
          "It treated all behavior as random"
        ],
        correct: 1,
        explanation:
          "Functionalism emphasized the purposes and adaptive functions of mental processes and behavior."
      },
      {
        id: "intro-05",
        time: 471,
        type: "written-response",
        title: "Connecting Historical Perspectives",
        question:
          "Choose two early psychological perspectives discussed in this lecture. Explain one important difference between their approaches to understanding behavior or mental processes.",
        instruction:
          "Use specific concepts from the lecture. Aim for a developed explanation rather than a single phrase.",
        minimumLength: 40,
        explanation:
          "Different perspectives ask different questions and emphasize different explanations. A strong response accurately identifies two perspectives and explains their distinction."
      }
    ],

    "crash-course-research": [
      {
        id: "research-01",
        time: 125,
        type: "multiple-choice",
        title: "The Scientific Method",
        question:
          "Why do researchers operationally define the variables in a study?",
        answers: [
          "To make concepts measurable and clearly testable",
          "To guarantee that every hypothesis is supported",
          "To eliminate the need for data collection",
          "To ensure that all participants behave identically"
        ],
        correct: 0,
        explanation:
          "Operational definitions specify how a variable will be measured or manipulated, making research procedures clearer and more replicable."
      },
      {
        id: "research-02",
        time: 185,
        type: "multiple-choice",
        title: "Case Studies",
        question:
          "What is an important limitation of relying on a single case study?",
        answers: [
          "It cannot provide detailed information",
          "Its findings may not generalize to a larger population",
          "It always requires random assignment",
          "It cannot generate new research questions"
        ],
        correct: 1,
        explanation:
          "Case studies provide detailed information about an individual or case, but their findings may not generalize broadly."
      },
      {
        id: "research-03",
        time: 228,
        type: "multiple-choice",
        title: "Naturalistic Observation",
        question:
          "What distinguishes naturalistic observation from an experiment?",
        answers: [
          "Researchers observe behavior in its natural setting without manipulating the situation",
          "Researchers always assign participants to treatment groups",
          "Researchers manipulate an independent variable",
          "Researchers must use laboratory equipment"
        ],
        correct: 0,
        explanation:
          "Naturalistic observation examines behavior in a natural environment without deliberately manipulating the variables being studied."
      },
      {
        id: "research-04",
        time: 315,
        type: "multiple-choice",
        title: "Correlation",
        question:
          "A study finds that two variables are associated. What can the researcher conclude from correlation alone?",
        answers: [
          "One variable definitely causes the other",
          "The variables are related, but causation has not been established",
          "The study has proven the hypothesis",
          "There are no possible third variables"
        ],
        correct: 1,
        explanation:
          "Correlation describes an association. It does not independently establish a cause-and-effect relationship."
      },
      {
        id: "research-05",
        time: 395,
        type: "multiple-choice",
        title: "Experimentation",
        question:
          "In an experiment, what is the independent variable?",
        answers: [
          "The outcome being measured",
          "The variable deliberately manipulated by the researcher",
          "The number of participants who completed the study",
          "The final interpretation of the results"
        ],
        correct: 1,
        explanation:
          "The independent variable is manipulated to investigate its possible effect on a dependent variable."
      },
      {
        id: "research-06",
        time: 468,
        type: "written-response",
        title: "Apply Research Methods",
        question:
          "A researcher wants to investigate whether background music is associated with students' concentration. Describe one research method they could use and identify one limitation of that method.",
        instruction:
          "Consider observation, surveys, correlation, or experimentation. Explain your choice.",
        minimumLength: 40,
        explanation:
          "Different research methods answer different questions. A strong response identifies a suitable method and recognizes a limitation, such as confounding variables, self-report bias, or limited generalizability."
      }
    ],

    "crash-course-chemical-mind": [
      {
        id: "chemical-01",
        time: 91,
        type: "multiple-choice",
        title: "Neurons",
        question:
          "What is the primary role of a neuron?",
        answers: [
          "To transmit and process information through electrical and chemical signaling",
          "To produce all hormones in the body",
          "To store oxygen for nearby tissues",
          "To prevent communication between brain regions"
        ],
        correct: 0,
        explanation:
          "Neurons are specialized cells that communicate through electrical signals and chemical transmission."
      },
      {
        id: "chemical-02",
        time: 127,
        type: "multiple-choice",
        title: "Neuron Structure",
        question:
          "Which neuronal structure typically receives incoming signals from other neurons?",
        answers: [
          "Dendrites",
          "Myelin sheath",
          "Axon terminals",
          "The synaptic cleft"
        ],
        correct: 0,
        explanation:
          "Dendrites receive many incoming signals and convey information toward the cell body."
      },
      {
        id: "chemical-03",
        time: 188,
        type: "multiple-choice",
        title: "Synaptic Communication",
        question:
          "What happens at a chemical synapse?",
        answers: [
          "Neurotransmitters are released and interact with receptors on another cell",
          "Two neurons permanently merge into one cell",
          "The receiving neuron stops all electrical activity",
          "Hormones are converted directly into DNA"
        ],
        correct: 0,
        explanation:
          "Chemical synaptic transmission involves neurotransmitter release and receptor binding on a receiving cell."
      },
      {
        id: "chemical-04",
        time: 238,
        type: "multiple-choice",
        title: "Neurotransmitters",
        question:
          "What is a neurotransmitter?",
        answers: [
          "A chemical messenger involved in communication between cells",
          "A type of sensory organ",
          "A structure that protects the skull",
          "A research method for measuring intelligence"
        ],
        correct: 0,
        explanation:
          "Neurotransmitters carry chemical signals between neurons and other target cells."
      },
      {
        id: "chemical-05",
        time: 368,
        type: "multiple-choice",
        title: "Nervous and Endocrine Systems",
        question:
          "Which statement best distinguishes typical nervous-system signaling from endocrine signaling?",
        answers: [
          "Nervous signaling is often rapid, while hormonal signaling can be slower and longer-lasting",
          "The endocrine system uses only electrical impulses",
          "The nervous system communicates exclusively through hormones",
          "Both systems operate at exactly the same speed"
        ],
        correct: 0,
        explanation:
          "Neural signaling is often rapid and targeted, whereas endocrine signaling through hormones can have slower and more sustained effects."
      },
      {
        id: "chemical-06",
        time: 513,
        type: "written-response",
        title: "Biological Application",
        question:
          "Explain how communication between neurons can influence a psychological process such as learning, attention, or emotion.",
        instruction:
          "Include at least one relevant biological concept from the lecture.",
        minimumLength: 40,
        explanation:
          "A strong response connects neural communication, neurotransmitters, or synaptic activity to a psychological process without reducing complex behavior to a single chemical."
      }
    ],

    "crash-course-brain": [
      {
        id: "brain-01",
        time: 61,
        type: "multiple-choice",
        title: "Localization of Function",
        question:
          "What does localization of function mean in neuroscience?",
        answers: [
          "Some brain regions are especially involved in particular functions",
          "Every brain region performs exactly the same function",
          "Only one brain region participates in all behavior",
          "Brain functions cannot be investigated scientifically"
        ],
        correct: 0,
        explanation:
          "Localization refers to specialized contributions of particular brain regions, although complex functions usually involve networks."
      },
      {
        id: "brain-02",
        time: 135,
        type: "multiple-choice",
        title: "Central Nervous System",
        question:
          "Which structures make up the central nervous system?",
        answers: [
          "The brain and spinal cord",
          "The heart and lungs",
          "The glands and muscles",
          "The sensory organs alone"
        ],
        correct: 0,
        explanation:
          "The central nervous system consists of the brain and spinal cord."
      },
      {
        id: "brain-03",
        time: 315,
        type: "multiple-choice",
        title: "Brain Structures",
        question:
          "Which structure is particularly important for coordinating movement and balance?",
        answers: [
          "Cerebellum",
          "Amygdala",
          "Hippocampus",
          "Hypothalamus"
        ],
        correct: 0,
        explanation:
          "The cerebellum contributes to movement coordination, balance, and motor learning."
      },
      {
        id: "brain-04",
        time: 451,
        type: "multiple-choice",
        title: "Limbic System",
        question:
          "Which structure is especially associated with forming new declarative memories?",
        answers: [
          "Hippocampus",
          "Medulla",
          "Occipital lobe",
          "Primary motor cortex"
        ],
        correct: 0,
        explanation:
          "The hippocampus plays a central role in forming new declarative memories."
      },
      {
        id: "brain-05",
        time: 571,
        type: "written-response",
        title: "Brain Structure Application",
        question:
          "Explain why it is inaccurate to assume that a complex psychological process is controlled by only one isolated brain structure.",
        instruction:
          "Use the idea of specialized brain regions and interconnected networks.",
        minimumLength: 40,
        explanation:
          "Complex psychological functions generally depend on interactions among multiple specialized regions and distributed neural networks."
      }
    ],

    "crash-course-perception": [
      {
        id: "perception-01",
        time: 54,
        type: "multiple-choice",
        title: "Sensation and Perception",
        question:
          "Which statement correctly distinguishes sensation from perception?",
        answers: [
          "Sensation detects incoming information; perception organizes and interprets it",
          "Sensation is memory; perception is language",
          "Sensation is voluntary; perception is always unconscious",
          "They are identical processes"
        ],
        correct: 0,
        explanation:
          "Sensation involves detecting sensory information, while perception involves organizing and interpreting that information."
      },
      {
        id: "perception-02",
        time: 103,
        type: "multiple-choice",
        title: "Sensory Thresholds",
        question:
          "What does a difference threshold describe?",
        answers: [
          "The smallest detectable difference between two stimuli",
          "The maximum amount of information stored in memory",
          "The time required to form a long-term memory",
          "The number of neurons in a sensory system"
        ],
        correct: 0,
        explanation:
          "A difference threshold concerns the smallest difference between stimuli that can be detected under specified conditions."
      },
      {
        id: "perception-03",
        time: 263,
        type: "multiple-choice",
        title: "Visual Processing",
        question:
          "Where are rods and cones located?",
        answers: [
          "The retina",
          "The cochlea",
          "The hippocampus",
          "The spinal cord"
        ],
        correct: 0,
        explanation:
          "Rods and cones are photoreceptors located in the retina."
      },
      {
        id: "perception-04",
        time: 391,
        type: "multiple-choice",
        title: "Rods and Cones",
        question:
          "Which statement about rods and cones is correct?",
        answers: [
          "Rods are especially useful in low light; cones support color and fine detail",
          "Rods detect sound; cones detect temperature",
          "Both are located in the auditory system",
          "Cones function only in complete darkness"
        ],
        correct: 0,
        explanation:
          "Rods are highly sensitive in dim light, while cones support color vision and high-acuity detail."
      },
      {
        id: "perception-05",
        time: 482,
        type: "written-response",
        title: "Perceptual Application",
        question:
          "Describe an everyday example in which the brain must interpret incoming sensory information rather than simply detect it.",
        instruction:
          "Explain the difference between the sensory information and the interpretation your brain makes.",
        minimumLength: 40,
        explanation:
          "Perception involves organizing and interpreting sensory input using context, expectations, and prior knowledge."
      }
    ]
  };

  if (window.PNRA_VIDEO_CHECKPOINT_BANKS) {
    Object.assign(CHECKPOINTS, window.PNRA_VIDEO_CHECKPOINT_BANKS);
  }

  const CHANNEL_LIBRARY = [
    {
      name: "Get Psyched with Tim Steadman",
      description:
        "AP Psychology explanations, unit reviews, and research skills.",
      level: "AP Psychology",
      url: "https://www.youtube.com/@TimSteadman"
    },
    {
      name: "Crash Course Psychology",
      description:
        "A forty-episode introductory psychology series.",
      level: "Introductory",
      url: "https://thecrashcourse.com/topic/psychology/"
    },
    {
      name: "TED Psychology",
      description:
        "Talks exploring psychological research, behavior, and the mind.",
      level: "Supplemental",
      url:
        "https://www.ted.com/playlists/173/best_ted_talks_on_psychology"
    },
    {
      name: "MIT OpenCourseWare",
      description:
        "University lectures and academic course materials.",
      level: "University",
      url: "https://ocw.mit.edu/"
    },
    {
      name: "Yale Psychology",
      description:
        "University-level introductory psychology lectures.",
      level: "University",
      url:
        "https://www.youtube.com/playlist?list=PL6A08EB4EEFF3E91F"
    },
    {
      name: "SciShow Psych",
      description:
        "Additional science and psychology explanations.",
      level: "Supplemental",
      url: "https://www.youtube.com/@SciShowPsych"
    }
  ];

  let player = null;
  let activeVideo = null;
  let activePanel = null;
  let progressTimer = null;
  let checkpointTimer = null;
  let playerReadyTimer = null;
  let apiPromise = null;
  let renderVersion = 0;
  let pendingCheckpoint = null;
  let activeCheckpointIds = new Set();

  function readStorage(key, fallback) {
    try {
      const value = localStorage.getItem(key);
      return value ? JSON.parse(value) : fallback;
    } catch (error) {
      console.warn(`[${MODULE_ID}] Storage read failed`, error);
      return fallback;
    }
  }

  function writeStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.warn(`[${MODULE_ID}] Storage write failed`, error);
    }
  }

  function getProgress() {
    return readStorage(PROGRESS_KEY, {});
  }

  function getCurrentDuration(videoId) {
    if (!player || !activeVideo || activeVideo.id !== videoId ||
        typeof player.getDuration !== "function") {
      return 0;
    }

    try {
      const duration = Number(player.getDuration());
      return Number.isFinite(duration) && duration > 0 ? duration : 0;
    } catch (error) {
      return 0;
    }
  }

  function getNotes() {
    return readStorage(NOTES_KEY, {});
  }

  function getAnswers() {
    return readStorage(ANSWERS_KEY, {});
  }

  function getVideoProgress(id) {
    return getProgress()[id] || {
      currentTime: 0,
      duration: 0,
      completed: false,
      watched: false
    };
  }

  function saveProgress(id, values) {
    const all = getProgress();

    all[id] = {
      ...getVideoProgress(id),
      ...values,
      updatedAt: new Date().toISOString()
    };

    writeStorage(PROGRESS_KEY, all);
  }

  function saveAnswer(videoId, checkpointId, answer) {
    const all = getAnswers();

    if (!all[videoId]) all[videoId] = {};

    all[videoId][checkpointId] = {
      ...answer,
      submittedAt: new Date().toISOString()
    };

    writeStorage(ANSWERS_KEY, all);
  }

  function saveNotes(id, value) {
    const all = getNotes();
    all[id] = value;
    writeStorage(NOTES_KEY, all);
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

  function getLessonVideos(lessonId) {
    return VIDEO_LIBRARY[lessonId] || [];
  }

  const CHECKPOINT_YOUTUBE_IDS = {
    "crash-course-intro": "vo4pMVb0R6M",
    "crash-course-research": "hFV71QPvX2I",
    "crash-course-chemical-mind": "W4N-7AlzK7s",
    "crash-course-brain": "vHrmiy4W9C0",
    "crash-course-perception": "unWnZvXJH2o"
  };

  function findVideoRecord(videoRecordId) {
    for (const [lessonId, videos] of Object.entries(VIDEO_LIBRARY)) {
      const record = videos.find(video => video.id === videoRecordId);
      if (record) return { lessonId, record };
    }

    return null;
  }

  function getCheckpoints(videoRecordId) {
    const direct = CHECKPOINTS[videoRecordId] || [];
    if (direct.length) return direct;

    const found = findVideoRecord(videoRecordId);
    if (!found || !found.record.videoId) return [];

    // Legacy question banks are attached only when that YouTube recording
    // occurs once in the entire lesson catalogue. This prevents a question
    // bank or answer state from being silently reused across lessons.
    const matchingRecords = Object.values(VIDEO_LIBRARY)
      .flat()
      .filter(video => video.videoId === found.record.videoId);

    if (matchingRecords.length !== 1) return [];

    const matchingBank = Object.entries(CHECKPOINT_YOUTUBE_IDS).find(
      ([, youtubeId]) => youtubeId === found.record.videoId
    );

    return matchingBank ? (CHECKPOINTS[matchingBank[0]] || []) : [];
  }

  function jumpToCheckpoint(videoRecordId, checkpointId) {
    if (!player || !activeVideo || activeVideo.id !== videoRecordId) {
      return false;
    }

    const checkpoints = getCheckpoints(videoRecordId);
    const checkpoint = checkpoints.find(item => item.id === checkpointId);
    const savedAnswer = getAnswers()[videoRecordId]?.[checkpointId];
    const container = activePanel?.querySelector(
      ".pnra-video-library.pnra-video-player"
    );
    const area = container?.querySelector(".pnra-checkpoint-area");

    if (!checkpoint || savedAnswer || !container || !area ||
        typeof player.seekTo !== "function") {
      return false;
    }

    // Replace any unanswered overlay already on screen. The requested
    // question is shown directly, so an earlier unanswered marker cannot
    // intercept a jump to a later checkpoint.
    area.querySelector(".pnra-checkpoint-overlay")?.remove();

    pendingCheckpoint = checkpoint;
    player.pauseVideo();
    player.seekTo(checkpoint.time, true);
    renderCheckpoint(checkpoint, container, checkpoints);

    return true;
  }

  function jumpToTimestamp(videoRecordId, time) {
    if (!player || !activeVideo || activeVideo.id !== videoRecordId ||
        !Number.isFinite(time) || time < 0 ||
        typeof player.seekTo !== "function") {
      return false;
    }

    try {
      player.pauseVideo();
      player.seekTo(time, true);
      player.playVideo();
      return true;
    } catch (error) {
      console.warn(`[${MODULE_ID}] Could not jump to video timestamp.`, error);
      return false;
    }
  }

  function validateVideoLibrary() {
    const occurrences = new Map();
    const lessonSummaries = [];
    const videoRecordsMissingCheckpoints = [];
    let totalIndividualVideoRecords = 0;
    let videoRecordsWithCheckpoints = 0;

    Object.entries(VIDEO_LIBRARY).forEach(([lessonId, videos]) => {
      const uniqueIds = new Set();
      const lessonVideoRecords = videos.filter(video => video.videoId);

      lessonVideoRecords.forEach(video => {
        totalIndividualVideoRecords += 1;
        uniqueIds.add(video.videoId);

        const checkpoints = getCheckpoints(video.id);
        if (checkpoints.length) {
          videoRecordsWithCheckpoints += 1;
        } else {
          videoRecordsMissingCheckpoints.push({
            lessonId,
            recordId: video.id,
            youtubeId: video.videoId,
            title: video.title
          });
        }

        if (!occurrences.has(video.videoId)) {
          occurrences.set(video.videoId, []);
        }

        occurrences.get(video.videoId).push({
          lessonId,
          recordId: video.id,
          title: video.title
        });
      });

      lessonSummaries.push({
        lessonId,
        individualVideos: uniqueIds.size,
        videoRecords: lessonVideoRecords.length,
        meetsFiveVideoMinimum: uniqueIds.size >= 5
      });
    });

    const duplicates = [...occurrences.entries()]
      .filter(([, locations]) => locations.length > 1)
      .map(([youtubeId, locations]) => ({ youtubeId, locations }));

    const uniqueRecordings = occurrences.size;
    const checkpointedUniqueRecordings = [...occurrences.entries()]
      .filter(([, locations]) =>
        locations.every(location =>
          getCheckpoints(location.recordId).length > 0
        )
      ).length;

    return {
      lessonCount: lessonSummaries.length,
      totalIndividualVideoPlacements: totalIndividualVideoRecords,
      uniqueRecordings,
      duplicateRecordingCount: duplicates.length,
      duplicates,
      videoRecordsWithCheckpoints,
      videoRecordsMissingCheckpoints,
      checkpointedUniqueRecordings,
      recordingsMissingCheckpoints: uniqueRecordings - checkpointedUniqueRecordings,
      lessonsBelowFiveVideos: lessonSummaries.filter(
        lesson => !lesson.meetsFiveVideoMinimum
      ),
      lessonSummaries
    };
  }

  function getLessonId(workspace) {
    if (workspace.dataset.lessonId) {
      return workspace.dataset.lessonId;
    }

    const heading = workspace.querySelector(".lesson-header h2");
    if (!heading) return null;

    const title = heading.textContent.trim().toLowerCase();

    return Object.entries(LESSONS).find(
      ([, value]) => value.toLowerCase() === title
    )?.[0] || null;
  }

  function createStyles() {
    if (document.getElementById("pnra-interactive-video-styles")) return;

    const style = document.createElement("style");
    style.id = "pnra-interactive-video-styles";

    style.textContent = `
      .pnra-video-library {
        display: grid;
        gap: 20px;
        margin-top: 18px;
      }

      .pnra-video-heading {
        color: #4e0000;
        font-family: Georgia, serif;
      }

      .pnra-video-intro {
        color: #62584d;
        line-height: 1.65;
      }

      .pnra-video-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit,minmax(245px,1fr));
        gap: 15px;
      }

      .pnra-video-card {
        display: flex;
        flex-direction: column;
        gap: 11px;
        padding: 18px;
        border: 1px solid #ded3c3;
        border-radius: 12px;
        background: #fffdf8;
      }

      .pnra-video-card h4 {
        margin: 0;
        color: #4e0000;
        line-height: 1.4;
      }

      .pnra-video-card p {
        margin: 0;
        color: #62584d;
        line-height: 1.55;
      }

      .pnra-video-tags {
        display: flex;
        flex-wrap: wrap;
        gap: 7px;
      }

      .pnra-video-tag {
        display: inline-block;
        padding: 5px 10px;
        border-radius: 20px;
        background: #f1e9dc;
        color: #4e0000;
        font-size: .76rem;
      }

      .pnra-video-button {
        display: inline-block;
        padding: 11px 16px;
        border: 1px solid #4e0000;
        border-radius: 7px;
        background: #4e0000;
        color: #fffdf8;
        cursor: pointer;
        font: inherit;
        text-align: center;
        text-decoration: none;
      }

      .pnra-video-button:hover {
        background: #390000;
      }

      .pnra-video-button:disabled {
        opacity: .55;
        cursor: not-allowed;
      }

      .pnra-video-secondary {
        padding: 9px 13px;
        border: 1px solid #cbbda9;
        border-radius: 7px;
        background: #fffdf8;
        color: #4e0000;
        cursor: pointer;
        font: inherit;
      }

      .pnra-video-player {
        display: grid;
        gap: 19px;
      }

      .pnra-video-frame {
        width: 100%;
        aspect-ratio: 16 / 9;
        overflow: hidden;
        border-radius: 12px;
        background: #171717;
      }

      .pnra-video-frame iframe,
      .pnra-video-frame > div {
        width: 100%;
        height: 100%;
      }

      .pnra-video-progress-track {
        height: 9px;
        overflow: hidden;
        border-radius: 20px;
        background: #e4dacb;
      }

      .pnra-video-progress-fill {
        height: 100%;
        width: 0;
        background: #4e0000;
        transition: width .2s;
      }

      .pnra-video-notes {
        width: 100%;
        min-height: 145px;
        box-sizing: border-box;
        padding: 12px;
        resize: vertical;
        border: 1px solid #cbbda9;
        border-radius: 8px;
        background: #fffdf8;
        color: #29231d;
        font: inherit;
        line-height: 1.6;
      }

      .pnra-video-status {
        color: #62584d;
        font-size: .9rem;
      }

      .pnra-video-resource {
        padding: 15px;
        border: 1px solid #ded3c3;
        border-radius: 9px;
        background: #fffdf8;
      }

      .pnra-video-resource a {
        color: #4e0000;
        font-weight: bold;
      }

      .pnra-video-resource p {
        color: #62584d;
      }

      .pnra-video-stat-row {
        display: flex;
        flex-wrap: wrap;
        gap: 10px;
      }

      .pnra-video-stat {
        flex: 1 1 115px;
        padding: 12px;
        border: 1px solid #ded3c3;
        border-radius: 9px;
        background: #fffdf8;
      }

      .pnra-video-stat strong {
        display: block;
        color: #4e0000;
        font-size: 1.2rem;
      }

      .pnra-video-stat span {
        color: #62584d;
        font-size: .8rem;
      }

      .pnra-checkpoint-timeline {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
      }

      .pnra-timeline-item {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 8px 11px;
        border: 1px solid #d5c8b7;
        border-radius: 7px;
        background: #fffdf8;
        color: #62584d;
        font: inherit;
        font-size: .82rem;
      }

      .pnra-timeline-item.is-complete {
        border-color: #789276;
        background: #edf3e9;
        color: #355333;
      }

      .pnra-timeline-item.is-current {
        border-color: #4e0000;
        box-shadow: 0 0 0 2px rgba(78,0,0,.12);
      }

      .pnra-checkpoint-overlay {
        display: grid;
        gap: 13px;
        padding: 22px;
        border: 1px solid #cbbda9;
        border-radius: 12px;
        background: #f5f0e6;
      }

      .pnra-checkpoint-overlay h4 {
        margin: 0;
        color: #4e0000;
        font-family: Georgia, serif;
      }

      .pnra-checkpoint-question {
        margin: 0;
        color: #29231d;
        font-size: 1.08rem;
        font-weight: 600;
        line-height: 1.6;
      }

      .pnra-checkpoint-option {
        display: flex;
        align-items: flex-start;
        gap: 11px;
        width: 100%;
        margin: 9px 0;
        padding: 13px;
        border: 1px solid #cbbda9;
        border-radius: 8px;
        background: #fffdf8;
        color: #29231d;
        cursor: pointer;
        text-align: left;
        font: inherit;
        line-height: 1.5;
      }

      .pnra-checkpoint-option:hover:not(:disabled) {
        border-color: #4e0000;
        background: #f9f3e9;
      }

      .pnra-checkpoint-option:disabled {
        cursor: default;
        opacity: .8;
      }

      .pnra-option-letter {
        display: inline-grid;
        flex: 0 0 25px;
        width: 25px;
        height: 25px;
        place-items: center;
        border-radius: 50%;
        background: #f1e9dc;
        color: #4e0000;
        font-weight: bold;
      }

      .pnra-checkpoint-feedback {
        padding: 14px;
        border: 1px solid #ded3c3;
        border-radius: 8px;
        background: #fffdf8;
        color: #29231d;
        line-height: 1.65;
      }

      .pnra-checkpoint-feedback strong {
        color: #4e0000;
      }

      .pnra-checkpoint-textarea {
        width: 100%;
        min-height: 125px;
        box-sizing: border-box;
        padding: 12px;
        border: 1px solid #cbbda9;
        border-radius: 8px;
        background: #fffdf8;
        font: inherit;
        line-height: 1.6;
      }

      .pnra-checkpoint-actions {
        display: flex;
        flex-wrap: wrap;
        gap: 9px;
      }

      .pnra-checkpoint-counter {
        color: #62584d;
        font-size: .85rem;
        font-weight: bold;
      }

      .pnra-video-empty {
        padding: 20px;
        border: 1px dashed #cbbda9;
        border-radius: 10px;
        background: #fffdf8;
        color: #62584d;
      }

      .pnra-review-list {
        display: grid;
        gap: 12px;
      }

      .pnra-review-item {
        padding: 14px;
        border: 1px solid #ded3c3;
        border-radius: 9px;
        background: #fffdf8;
      }

      .pnra-review-item h5 {
        margin: 0 0 8px;
        color: #4e0000;
      }

      .pnra-review-item p {
        margin: 5px 0;
        color: #62584d;
        line-height: 1.55;
        overflow-wrap: anywhere;
      }

      @media(max-width:650px) {
        .pnra-video-grid {
          grid-template-columns: 1fr;
        }

        .pnra-checkpoint-overlay {
          padding: 15px;
        }
      }
    `;

    document.head.appendChild(style);
  }

  function loadYouTubeAPI() {
    if (window.YT && window.YT.Player) {
      return Promise.resolve(window.YT);
    }

    if (apiPromise) return apiPromise;

    apiPromise = new Promise((resolve, reject) => {
      const previous = window.onYouTubeIframeAPIReady;

      const timeout = setTimeout(() => {
        apiPromise = null;
        reject(new Error("YouTube player API timed out."));
      }, 20000);

      window.onYouTubeIframeAPIReady = () => {
        if (typeof previous === "function") previous();

        clearTimeout(timeout);

        if (window.YT && window.YT.Player) {
          resolve(window.YT);
        } else {
          apiPromise = null;
          reject(new Error("YouTube player API did not initialize."));
        }
      };

      const existing = document.querySelector(
        'script[src="https://www.youtube.com/iframe_api"]'
      );

      if (!existing) {
        const script = document.createElement("script");
        script.src = "https://www.youtube.com/iframe_api";
        script.async = true;
        script.onerror = () => {
          clearTimeout(timeout);
          apiPromise = null;
          reject(new Error("Could not load YouTube player API."));
        };
        document.head.appendChild(script);
      }
    });

    return apiPromise;
  }

  function stopTimers() {
    if (progressTimer) clearInterval(progressTimer);
    if (checkpointTimer) clearInterval(checkpointTimer);
    if (playerReadyTimer) clearTimeout(playerReadyTimer);

    progressTimer = null;
    checkpointTimer = null;
    playerReadyTimer = null;
  }

  function destroyPlayer() {
    stopTimers();

    if (player) {
      try {
        player.destroy();
      } catch (error) {
        console.warn(`[${MODULE_ID}] Player cleanup failed`, error);
      }
    }

    player = null;
    activeVideo = null;
    activePanel = null;
    pendingCheckpoint = null;
  }

  function formatTime(seconds) {
    const total = Math.max(0, Math.floor(seconds || 0));
    const minutes = Math.floor(total / 60);
    const remainder = total % 60;

    return `${minutes}:${String(remainder).padStart(2, "0")}`;
  }

  function renderChannels() {
    return `
      <section>
        <h3 class="pnra-video-heading">Additional Academic Video Channels</h3>
        <p class="pnra-video-intro">
          Explore additional psychology educators, university courses,
          and research-focused video collections.
        </p>

        <div class="pnra-video-grid">
          ${CHANNEL_LIBRARY.map(channel => `
            <article class="pnra-video-resource">
              <h4>${escapeHTML(channel.name)}</h4>
              <p>${escapeHTML(channel.description)}</p>
              <span class="pnra-video-tag">
                ${escapeHTML(channel.level)}
              </span>
              <p>
                <a href="${escapeHTML(channel.url)}"
                   target="_blank"
                   rel="noopener noreferrer">
                  Explore collection
                </a>
              </p>
            </article>
          `).join("")}
        </div>
      </section>
    `;
  }

  function renderCard(video) {
    const progress = getVideoProgress(video.id);
    const checkpoints = getCheckpoints(video.id);
    const answers = getAnswers()[video.id] || {};
    const timingBasis = window.PNRA_VIDEO_CHECKPOINT_TIMING_BASIS?.[video.videoId] || "";
    const approximateTiming = /estimated|approximate/i.test(timingBasis);
    const completedQuestions = checkpoints.filter(
      checkpoint => answers[checkpoint.id]
    ).length;

    const percent = progress.duration
      ? Math.min(100, Math.round(
          progress.currentTime / progress.duration * 100
        ))
      : 0;

    return `
      <article class="pnra-video-card">
        <div class="pnra-video-tags">
          <span class="pnra-video-tag">
            ${escapeHTML(video.source)}
          </span>
          <span class="pnra-video-tag">
            ${escapeHTML(video.level)}
          </span>
          <span class="pnra-video-tag">
            ${video.videoId
              ? (checkpoints.length
                  ? (approximateTiming ? "Video with checkpoints · approximate timing" : "Video with checkpoints")
                  : "Video · checkpoints pending")
              : (video.type === "External course resource" ? "External course resource" : "Video collection")}
          </span>
        </div>

        <h4>${escapeHTML(video.title)}</h4>
        <p>${escapeHTML(video.description)}</p>

        <p class="pnra-video-status">
          ${escapeHTML(video.creator)}
          ${video.duration ? " · " + escapeHTML(video.duration) : ""}
        </p>

        ${
          video.videoId
            ? `
              <p class="pnra-video-status">
                ${progress.completed
                  ? "Video completed"
                  : percent + "% watched"}
                ${checkpoints.length
                  ? " · " + completedQuestions + "/" +
                    checkpoints.length + " checkpoints"
                  : " · Checkpoint questions are being prepared"}
              </p>
              <button class="pnra-video-button"
                data-open-video="${escapeHTML(video.id)}">
                ${checkpoints.length
                  ? (progress.currentTime > 0 && !progress.completed
                      ? "Resume interactive video"
                      : "Start interactive video")
                  : (progress.currentTime > 0 && !progress.completed
                      ? "Resume video"
                      : "Start video")}
              </button>
            `
            : `
              <a class="pnra-video-button"
                 href="${escapeHTML(video.externalUrl)}"
                 target="_blank"
                 rel="noopener noreferrer">
                 Explore academic resource
              </a>
            `
        }
      </article>
    `;
  }

  function renderLibrary(panel, lessonId) {
    destroyPlayer();

    const version = ++renderVersion;
    const videos = getLessonVideos(lessonId);
    const module = getModuleForLesson(lessonId);
    const moduleVideos = module ? getModuleVideos(module.id) : [];

    const container = document.createElement("div");
    container.className = "pnra-video-library";

    const individualVideoCount = new Set(
      videos.filter(video => video.videoId).map(video => video.videoId)
    ).size;
    const checkpointedVideoCount = videos.filter(video =>
      video.videoId && getCheckpoints(video.id).length
    ).length;
    const totalResources = videos.length + moduleVideos.length;
    const academyAudit = validateVideoLibrary();
    const academyCheckpointedCount = academyAudit.checkpointedUniqueRecordings;
    const academyVideoCount = academyAudit.uniqueRecordings;
    const academyPendingCount = academyAudit.recordingsMissingCheckpoints;
    const curriculumLessons = window.CurriculumModule?.getAllLessons?.() || [];
    const academyLessonTotal = curriculumLessons.length || academyAudit.lessonCount;
    const lessonResourceRecords = curriculumLessons.map(lesson => getLessonVideos(lesson.id));
    const academyLessonCoverage = lessonResourceRecords.filter(records => records.some(video => video.videoId)).length;
    const externalOnlyLessonCount = lessonResourceRecords.filter(records => !records.some(video => video.videoId) && records.some(video => video.externalUrl)).length;
    const lessonsWithoutResources = lessonResourceRecords.filter(records => records.length === 0).length;
    const timingBasisEntries = Object.values(window.PNRA_VIDEO_CHECKPOINT_TIMING_BASIS || {});
    const approximateTimingCount = timingBasisEntries.filter(value => /estimated|approximate/i.test(value)).length;

    container.innerHTML = `
      <section>
        <h3 class="pnra-video-heading">Interactive Video Learning</h3>
        <p class="pnra-video-intro">
          This lesson's individual recordings are listed separately from supplementary module collections and external course resources. Some lessons are supported by external academic resources rather than an embedded video with interactive checkpoints. The coverage panel distinguishes the two. Checkpoint questions appear where a question bank is attached. Checkpoint positions use published chapter markers or source-content sequencing; approximate transcript-aligned positions are explicitly labeled. Progress, answers, and lecture notes are saved to your signed-in account and cached on this device.
        </p>

        <div class="pnra-video-stat-row">
          <div class="pnra-video-stat">
            <strong>${individualVideoCount}</strong>
            <span>Individual playable videos</span>
          </div>
          <div class="pnra-video-stat">
            <strong>${checkpointedVideoCount}</strong>
            <span>Videos with checkpoint questions</span>
          </div>
          <div class="pnra-video-stat">
            <strong>${totalResources}</strong>
            <span>Lesson + module resources</span>
          </div>
          <div class="pnra-video-stat">
            <strong>${academyLessonCoverage} / ${academyLessonTotal}</strong>
            <span>Curriculum lessons with individual videos</span>
          </div>
          <div class="pnra-video-stat">
            <strong>${academyCheckpointedCount} / ${academyVideoCount}</strong>
            <span>Unique recordings with checkpoints</span>
          </div>
          <div class="pnra-video-stat">
            <strong>${academyPendingCount}</strong>
            <span>Unique recordings awaiting checkpoints</span>
          </div>
          <div class="pnra-video-stat">
            <strong>${externalOnlyLessonCount}</strong>
            <span>Lessons with external resources only</span>
          </div>
          <div class="pnra-video-stat">
            <strong>${lessonsWithoutResources}</strong>
            <span>Lessons still needing any curated resource</span>
          </div>
          <div class="pnra-video-stat">
            <strong>${approximateTimingCount}</strong>
            <span>Recordings with approximate checkpoint timing</span>
          </div>
        </div>
      </section>

      ${
        videos.length
          ? `<section>
               <h3 class="pnra-video-heading">Videos for This Lesson · ${individualVideoCount} individual videos</h3>
               <div class="pnra-video-grid">
                 ${videos.map(renderCard).join("")}
               </div>
             </section>`
          : `<div class="pnra-video-empty">
               No lesson-specific videos are currently mapped to this lesson. Use the Academy Learning Library to find related recordings while this lesson's video links are reviewed.
             </div>`
      }

      ${
        moduleVideos.length
          ? `<section>
               <h3 class="pnra-video-heading">${escapeHTML(module.title)}: Module Video Collection</h3>
               <p class="pnra-video-intro">
                 These collections extend beyond this individual lesson and support the wider module.
               </p>
               <div class="pnra-video-grid">
                 ${moduleVideos.map(renderCard).join("")}
               </div>
             </section>`
          : ""
      }

      ${renderChannels()}
    `;

    panel.replaceChildren(container);

    container.querySelectorAll("[data-open-video]").forEach(button => {
      button.addEventListener("click", () => {
        if (version !== renderVersion) return;

        const video = videos.find(
          item => item.id === button.dataset.openVideo
        );

        if (video) renderPlayer(panel, lessonId, video);
      });
    });
  }

  function renderPlayer(panel, lessonId, video) {
    destroyPlayer();

    const version = ++renderVersion;
    const saved = getVideoProgress(video.id);

    activeVideo = video;
    activePanel = panel;
    activeCheckpointIds = new Set();

    const checkpoints = getCheckpoints(video.id);
    const savedAnswers = getAnswers()[video.id] || {};

    const completedCount = checkpoints.filter(
      checkpoint => savedAnswers[checkpoint.id]
    ).length;

    checkpoints.forEach(checkpoint => {
      if (savedAnswers[checkpoint.id]) {
        activeCheckpointIds.add(checkpoint.id);
      }
    });

    const container = document.createElement("div");
    container.className = "pnra-video-library pnra-video-player";

    const playerId = "pnra-youtube-" +
      Date.now() + "-" + Math.floor(Math.random() * 10000);

    container.innerHTML = `
      <button class="pnra-video-secondary pnra-back-button" type="button">
        ← Back to video library
      </button>

      <section>
        <h3 class="pnra-video-heading">
          ${escapeHTML(video.title)}
        </h3>
        <p class="pnra-video-intro">
          ${escapeHTML(video.creator)} · ${escapeHTML(video.level)}
        </p>
      </section>

      <div class="pnra-video-frame">
        <div id="${playerId}"></div>
      </div>

      <section>
        <div class="pnra-video-status pnra-progress-label">
          ${saved.completed ? "Video completed" : "Video progress"}
        </div>
        <div class="pnra-video-progress-track">
          <div class="pnra-video-progress-fill"
            style="width:${saved.duration
              ? Math.min(100, saved.currentTime / saved.duration * 100)
              : 0}%"></div>
        </div>
      </section>

      <section>
        <h4 class="pnra-video-heading">Your Learning Progress</h4>
        <div class="pnra-video-stat-row">
          <div class="pnra-video-stat">
            <strong class="pnra-question-completed">${completedCount}</strong>
            <span>Checkpoints completed</span>
          </div>
          <div class="pnra-video-stat">
            <strong>${checkpoints.length}</strong>
            <span>Total checkpoints</span>
          </div>
          <div class="pnra-video-stat">
            <strong class="pnra-question-remaining">${Math.max(
              0, checkpoints.length - completedCount
            )}</strong>
            <span>Remaining</span>
          </div>
        </div>
      </section>

      <section>
        <h4 class="pnra-video-heading">Checkpoint Timeline</h4>
        <p class="pnra-video-intro">
          Follow your progress through the lecture. Completed
          checkpoints can be reviewed below.
        </p>
        <div class="pnra-checkpoint-timeline">
          ${
            checkpoints.length
              ? checkpoints.map((checkpoint, index) => `
                <span class="pnra-timeline-item ${
                  savedAnswers[checkpoint.id] ? "is-complete" : ""
                }">
                  ${savedAnswers[checkpoint.id] ? "✓" : index + 1}
                  ${formatTime(checkpoint.time)}
                </span>
              `).join("")
              : `<span class="pnra-video-status">
                   No timed checkpoint bank is attached to this video yet.
                 </span>`
          }
        </div>
      </section>

      <section>
        <h4 class="pnra-video-heading">Interactive Checkpoints</h4>
        <p class="pnra-video-intro">
          The video pauses automatically at each checkpoint.
          Complete the question before continuing.
        </p>
        <div class="pnra-checkpoint-area">
          ${
            checkpoints.length
              ? `<div class="pnra-video-empty">
                   Your checkpoints will appear here as you watch.
                 </div>`
              : `<div class="pnra-video-empty">
                   This video does not have an in-video checkpoint bank.
                   Use the lesson's Knowledge Check and Practice tab to
                   review the concepts covered in this recording.
                 </div>`
          }
        </div>
      </section>

      <section>
        <h4 class="pnra-video-heading">Review Your Responses</h4>
        <div class="pnra-review-list">
          ${renderAnswerReview(video.id, checkpoints)}
        </div>
      </section>

      <section>
        <h4 class="pnra-video-heading">My Lecture Notes</h4>
        <p class="pnra-video-intro">
          Notes save automatically as you type.
        </p>
        <textarea class="pnra-video-notes"
          placeholder="Write definitions, questions, important findings, examples, and connections..."></textarea>
      </section>

      <section>
        <h4 class="pnra-video-heading">About this resource</h4>
        <p class="pnra-video-intro">
          ${escapeHTML(video.description)}
        </p>
        ${
          video.sourceUrl
            ? `<a href="${escapeHTML(video.sourceUrl)}"
                 target="_blank"
                 rel="noopener noreferrer">
                 Visit original source
               </a>`
            : ""
        }
      </section>
    `;

    panel.replaceChildren(container);

    container.querySelector(".pnra-back-button")
      .addEventListener("click", () => {
        if (version === renderVersion) {
          renderLibrary(panel, lessonId);
        }
      });

    const notes = container.querySelector(".pnra-video-notes");
    notes.value = getNotes()[video.id] || "";

    notes.addEventListener("input", () => {
      saveNotes(video.id, notes.value);
    });

    loadYouTubeAPI()
      .then(YT => {
        if (version !== renderVersion) return;

        player = new YT.Player(playerId, {
          videoId: video.videoId,
          playerVars: {
            start: saved.completed ? 0 : Math.floor(saved.currentTime || 0),
            rel: 0,
            playsinline: 1
          },
          events: {
            onReady: event => {
              if (version !== renderVersion) return;
              if (playerReadyTimer) clearTimeout(playerReadyTimer);
              playerReadyTimer = null;

              if (saved.currentTime > 0 && !saved.completed) {
                event.target.seekTo(saved.currentTime, true);
              }

              startProgressTracking(video, container, version);
              startCheckpointTracking(video, container, version);

              // The player now exposes its real duration. Refresh the
              // timeline so markers appear immediately, including on
              // university videos whose catalogue duration is text-only.
              window.AcademyVideoTimeline?.refresh?.();
            },

            onStateChange: event => {
              if (version !== renderVersion) return;

              if (event.data === YT.PlayerState.ENDED) {
                const duration = event.target.getDuration();

                saveProgress(video.id, {
                  currentTime: duration,
                  duration,
                  completed: true,
                  watched: true
                });

                container.querySelector(
                  ".pnra-progress-label"
                ).textContent = "Video completed";

                container.querySelector(
                  ".pnra-video-progress-fill"
                ).style.width = "100%";
              }
            },
            onError: event => {
              if (version !== renderVersion) return;
              if (playerReadyTimer) clearTimeout(playerReadyTimer);
              playerReadyTimer = null;

              const errorMessage = document.createElement("div");
              errorMessage.className = "pnra-video-empty";
              errorMessage.setAttribute("role", "alert");
              errorMessage.textContent = event.data === 101 || event.data === 150
                ? "This video owner does not allow playback inside CorCon."
                : event.data === 100
                  ? "This video is unavailable or has been removed."
                  : "The video player could not play this recording.";

              if (video.sourceUrl) {
                const link = document.createElement("a");
                link.href = video.sourceUrl;
                link.target = "_blank";
                link.rel = "noopener noreferrer";
                link.textContent = "Open the original source";
                errorMessage.append(document.createTextNode(" "), link);
              }

              const frame = container.querySelector(".pnra-video-frame");
              if (frame) frame.replaceWith(errorMessage);
            }
          }
        });

        playerReadyTimer = setTimeout(() => {
          if (version !== renderVersion) return;
          const frame = container.querySelector(".pnra-video-frame");
          if (!frame) return;
          try { player?.destroy?.(); } catch (_) {}
          player = null;
          playerReadyTimer = null;
          const errorMessage = document.createElement("div");
          errorMessage.className = "pnra-video-empty";
          errorMessage.setAttribute("role", "alert");
          errorMessage.textContent = "The video player did not finish initializing. Your saved notes and checkpoint responses are still available.";
          if (video.sourceUrl) {
            const link = document.createElement("a");
            link.href = video.sourceUrl;
            link.target = "_blank";
            link.rel = "noopener noreferrer";
            link.textContent = "Open the original source";
            errorMessage.append(document.createTextNode(" "), link);
          }
          frame.replaceWith(errorMessage);
        }, 25000);
      })
      .catch(error => {
        console.error(`[${MODULE_ID}] YouTube player error`, error);
        if (playerReadyTimer) clearTimeout(playerReadyTimer);
        playerReadyTimer = null;

        const errorMessage = document.createElement("div");
        errorMessage.className = "pnra-video-empty";
        errorMessage.setAttribute("role", "alert");
        errorMessage.textContent =
          "The embedded video could not load. Check your connection. Your notes and saved checkpoint responses remain available.";

        if (video.sourceUrl) {
          const link = document.createElement("a");
          link.href = video.sourceUrl;
          link.target = "_blank";
          link.rel = "noopener noreferrer";
          link.textContent = "Open the original source";
          errorMessage.append(document.createTextNode(" "), link);
        }

        const frame = container.querySelector(".pnra-video-frame");
        if (frame) frame.replaceWith(errorMessage);
      });
  }

  function renderAnswerReview(videoId, checkpoints) {
    const answers = getAnswers()[videoId] || {};

    const completed = checkpoints.filter(
      checkpoint => answers[checkpoint.id]
    );

    if (!completed.length) {
      return `
        <div class="pnra-video-empty">
          Your submitted responses will appear here after you complete checkpoints.
        </div>
      `;
    }

    return completed.map(checkpoint => {
      const response = answers[checkpoint.id];

      return `
        <article class="pnra-review-item">
          <h5>${escapeHTML(checkpoint.title)}</h5>
          <p><strong>Question:</strong> ${escapeHTML(checkpoint.question)}</p>
          <p><strong>Your response:</strong> ${escapeHTML(response.answer)}</p>
          ${
            response.type === "multiple-choice"
              ? `<p><strong>Result:</strong> ${
                  response.correct ? "Correct" : "Incorrect"
                }</p>`
              : ""
          }
          <p><strong>Explanation:</strong> ${escapeHTML(checkpoint.explanation)}</p>
        </article>
      `;
    }).join("");
  }

  function startProgressTracking(video, container, version) {
    // Poll less frequently and persist progress in batches. Rewriting the
    // complete local progress object every second can compete with playback
    // on lower-powered devices and busy browsers.
    let lastSavedSecond = -1;

    progressTimer = setInterval(() => {
      if (
        version !== renderVersion ||
        !player ||
        typeof player.getCurrentTime !== "function"
      ) return;

      try {
        const currentTime = player.getCurrentTime();
        const duration = player.getDuration();

        if (!duration || !Number.isFinite(currentTime)) return;

        const percent = Math.min(
          100,
          Math.round(currentTime / duration * 100)
        );

        const fill = container.querySelector(".pnra-video-progress-fill");
        const label = container.querySelector(".pnra-progress-label");

        if (fill) fill.style.width = percent + "%";
        if (label) label.textContent = percent + "% watched";

        const elapsedSecond = Math.floor(currentTime);
        if (elapsedSecond - lastSavedSecond >= 5) {
          lastSavedSecond = elapsedSecond;
          saveProgress(video.id, {
            currentTime,
            duration,
            watched: currentTime > 0
          });
        }
      } catch (error) {
        console.warn(`[${MODULE_ID}] Progress update failed`, error);
      }
    }, 3000);
  }

  function startCheckpointTracking(video, container, version) {
    const checkpoints = getCheckpoints(video.id);

    if (!checkpoints.length) return;

    checkpointTimer = setInterval(() => {
      if (
        version !== renderVersion ||
        !player ||
        pendingCheckpoint
      ) return;

      if (
        player.getPlayerState() !== window.YT.PlayerState.PLAYING
      ) return;

      const currentTime = player.getCurrentTime();

      const checkpoint = checkpoints.find(item =>
        currentTime >= item.time &&
        !activeCheckpointIds.has(item.id)
      );

      if (!checkpoint) return;

      pendingCheckpoint = checkpoint;

      player.pauseVideo();

      renderCheckpoint(
        checkpoint,
        container,
        checkpoints
      );
    }, 1000);
  }

  function renderCheckpoint(checkpoint, container, checkpoints) {
    const area = container.querySelector(".pnra-checkpoint-area");
    const timingBasis = window.PNRA_VIDEO_CHECKPOINT_TIMING_BASIS?.[activeVideo?.videoId] || "";
    const approximateTiming = checkpoint.timingBasis === "estimated" || /estimated|approximate/i.test(timingBasis);

    const box = document.createElement("div");
    box.className = "pnra-checkpoint-overlay";

    const checkpointIndex = checkpoints.findIndex(
      item => item.id === checkpoint.id
    );

    box.innerHTML = `
      <span class="pnra-video-tag">VIDEO CHECKPOINT</span>

      <div class="pnra-checkpoint-counter">
        QUESTION ${checkpointIndex + 1} OF ${checkpoints.length}
        · ${formatTime(checkpoint.time)}
        ${approximateTiming ? " · APPROXIMATE SOURCE-ALIGNED POSITION" : ""}
      </div>

      <h4>${escapeHTML(checkpoint.title || "Knowledge Check")}</h4>

      <p class="pnra-checkpoint-question">
        ${escapeHTML(checkpoint.question)}
      </p>

      <p class="pnra-video-intro">
        ${escapeHTML(checkpoint.instruction || "")}
      </p>

      <div class="pnra-checkpoint-input"></div>
      <div class="pnra-checkpoint-feedback" hidden></div>
      <div class="pnra-checkpoint-actions"></div>
    `;

    const inputArea = box.querySelector(".pnra-checkpoint-input");
    const feedback = box.querySelector(".pnra-checkpoint-feedback");
    const actions = box.querySelector(".pnra-checkpoint-actions");

    if (checkpoint.type === "multiple-choice") {
      checkpoint.answers.forEach((answer, index) => {
        const button = document.createElement("button");
        button.className = "pnra-checkpoint-option";
        button.type = "button";

        const letter = document.createElement("span");
        letter.className = "pnra-option-letter";
        letter.textContent = String.fromCharCode(65 + index);

        const text = document.createElement("span");
        text.textContent = answer;

        button.append(letter, text);

        button.addEventListener("click", () => {
          if (box.dataset.submitted === "true") return;

          box.dataset.submitted = "true";

          const correct = index === checkpoint.correct;

          saveAnswer(activeVideo.id, checkpoint.id, {
            answer,
            correct,
            type: checkpoint.type
          });

          inputArea.querySelectorAll("button").forEach((item, i) => {
            item.disabled = true;

            if (i === checkpoint.correct) {
              item.style.borderColor = "#789276";
              item.style.background = "#edf3e9";
            }
          });

          feedback.hidden = false;

          feedback.innerHTML = `
            <strong>${correct ? "Correct!" : "Not quite."}</strong>
            <p>${escapeHTML(checkpoint.explanation)}</p>
          `;

          updateCheckpointProgress(container, checkpoints);
          addContinueButton(box, checkpoint);
        });

        inputArea.appendChild(button);
      });
    } else {
      const textarea = document.createElement("textarea");
      textarea.className = "pnra-checkpoint-textarea";
      textarea.placeholder = "Write your response here...";

      const submit = document.createElement("button");
      submit.className = "pnra-video-button";
      submit.type = "button";
      submit.textContent = "Submit response";

      submit.addEventListener("click", () => {
        if (box.dataset.submitted === "true") return;

        const response = textarea.value.trim();
        const minimum = checkpoint.minimumLength || 1;

        if (response.length < minimum) {
          feedback.hidden = false;
          feedback.textContent =
            `Please write at least ${minimum} characters before submitting.`;
          return;
        }

        box.dataset.submitted = "true";

        saveAnswer(activeVideo.id, checkpoint.id, {
          answer: response,
          type: checkpoint.type
        });

        textarea.disabled = true;
        submit.disabled = true;

        feedback.hidden = false;
        feedback.innerHTML = `
          <strong>Response saved.</strong>
          <p>${escapeHTML(checkpoint.explanation)}</p>
        `;

        updateCheckpointProgress(container, checkpoints);
        addContinueButton(box, checkpoint);
      });

      inputArea.append(textarea, submit);
    }

    area.replaceChildren(box);
    box.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  function updateCheckpointProgress(container, checkpoints) {
    const answers = getAnswers()[activeVideo.id] || {};

    const completed = checkpoints.filter(
      checkpoint => answers[checkpoint.id]
    ).length;

    const completedElement = container.querySelector(
      ".pnra-question-completed"
    );

    const remainingElement = container.querySelector(
      ".pnra-question-remaining"
    );

    if (completedElement) {
      completedElement.textContent = completed;
    }

    if (remainingElement) {
      remainingElement.textContent = Math.max(
        0,
        checkpoints.length - completed
      );
    }

    const timeline = container.querySelector(
      ".pnra-checkpoint-timeline"
    );

    if (timeline) {
      timeline.innerHTML = checkpoints.map((checkpoint, index) => `
        <span class="pnra-timeline-item ${
          answers[checkpoint.id] ? "is-complete" : ""
        }">
          ${answers[checkpoint.id] ? "✓" : index + 1}
          ${formatTime(checkpoint.time)}
        </span>
      `).join("");
    }

    const review = container.querySelector(".pnra-review-list");

    if (review) {
      review.innerHTML = renderAnswerReview(
        activeVideo.id,
        checkpoints
      );
    }
  }

  function addContinueButton(box, checkpoint) {
    const button = document.createElement("button");
    button.className = "pnra-video-button";
    button.type = "button";
    button.textContent = "Continue video";

    button.addEventListener("click", () => {
      activeCheckpointIds.add(checkpoint.id);
      pendingCheckpoint = null;

      box.remove();

      if (player) player.playVideo();
    });

    box.querySelector(".pnra-checkpoint-actions").appendChild(button);
  }

  function attachToLesson(workspace) {
    if (!workspace || !workspace.isConnected) return;

    const panel = workspace.querySelector(
      '[data-lesson-tab-panel="watch"]'
    );

    if (!panel) return;

    const lessonId = getLessonId(workspace);
    if (!lessonId) return;

    if (panel.dataset.pnraInteractiveVideoReady === "true") {
      return;
    }

    panel.dataset.pnraInteractiveVideoReady = "true";

    createStyles();
    renderLibrary(panel, lessonId);
  }

  function refresh() {
    document.querySelectorAll(".lesson-workspace").forEach(
      attachToLesson
    );
  }

  function initialize() {
    createStyles();
    refresh();

    const observer = new MutationObserver(refresh);

    observer.observe(document.body, {
      childList: true,
      subtree: true
    });

    window.AcademyLessonVideos = {
      getLessonVideos,
      getModuleVideos,
      getCheckpoints,
      jumpToCheckpoint,
      jumpToTimestamp,
      getProgress,
      getCurrentDuration,
      getNotes,
      getAnswers,
      validateVideoLibrary,
      refresh
    };

    const audit = validateVideoLibrary();

    if (audit.duplicateRecordingCount) {
      console.warn(
        `[${MODULE_ID}] Duplicate recordings detected:`,
        audit.duplicates
      );
    }

    if (audit.recordingsMissingCheckpoints) {
      console.warn(
        `[${MODULE_ID}] Unique recordings still missing checkpoint banks:`,
        audit.recordingsMissingCheckpoints
      );
    }
  }

  document.addEventListener("corcon:academy-ready", initialize, { once: true });
})();
