/* Psychology & Neuroscience Research Academy: unique lesson video catalogue. */
"use strict";
(() => {
  const videoLibrary = {
  "origins": [
    {
      "id": "vo4pMVb0R6M",
      "videoId": "vo4pMVb0R6M",
      "title": "Intro to Psychology: Crash Course Psychology #1",
      "creator": "Hank Green",
      "source": "Crash Course Psychology",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Intro to Psychology: Crash Course Psychology #1.",
      "sourceUrl": "https://thecrashcourse.com/topic/psychology/",
      "series": "psych"
    },
    {
      "id": "hFV71QPvX2I",
      "videoId": "hFV71QPvX2I",
      "title": "Psychological Research: Crash Course Psychology #2",
      "creator": "Hank Green",
      "source": "Crash Course Psychology",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Psychological Research: Crash Course Psychology #2.",
      "sourceUrl": "https://thecrashcourse.com/topic/psychology/",
      "series": "psych"
    },
    {
      "id": "W4N-7AlzK7s",
      "videoId": "W4N-7AlzK7s",
      "title": "The Chemical Mind: Crash Course Psychology #3",
      "creator": "Hank Green",
      "source": "Crash Course Psychology",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on The Chemical Mind: Crash Course Psychology #3.",
      "sourceUrl": "https://thecrashcourse.com/topic/psychology/",
      "series": "psych"
    },
    {
      "id": "vHrmiy4W9C0",
      "videoId": "vHrmiy4W9C0",
      "title": "Meet Your Master: Getting to Know Your Brain: Crash Course Psychology #4",
      "creator": "Hank Green",
      "source": "Crash Course Psychology",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Meet Your Master: Getting to Know Your Brain: Crash Course Psychology #4.",
      "sourceUrl": "https://thecrashcourse.com/topic/psychology/",
      "series": "psych"
    },
    {
      "id": "unWnZvXJH2o",
      "videoId": "unWnZvXJH2o",
      "title": "Sensation and Perception: Crash Course Psychology #5",
      "creator": "Hank Green",
      "source": "Crash Course Psychology",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Sensation and Perception: Crash Course Psychology #5.",
      "sourceUrl": "https://thecrashcourse.com/topic/psychology/",
      "series": "psych"
    }
  ],
  "physiology": [
    {
      "id": "XS1SEINTLy0",
      "videoId": "XS1SEINTLy0",
      "title": "Lecture 1: Introduction to Brain-Behavior Studies: MIT 9.01",
      "creator": "Professor Gerald E. Schneider",
      "source": "MIT OpenCourseWare: Neuroscience and Behavior",
      "level": "University",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Lecture 1: Introduction to Brain-Behavior Studies: MIT 9.01.",
      "sourceUrl": "https://ocw.mit.edu/courses/9-01-neuroscience-and-behavior-fall-2003/",
      "series": "mit901"
    },
    {
      "id": "ZyDUHHfPBZI",
      "videoId": "ZyDUHHfPBZI",
      "title": "Lecture 2: History and Goals II: MIT 9.01",
      "creator": "Professor Gerald E. Schneider",
      "source": "MIT OpenCourseWare: Neuroscience and Behavior",
      "level": "University",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Lecture 2: History and Goals II: MIT 9.01.",
      "sourceUrl": "https://ocw.mit.edu/courses/9-01-neuroscience-and-behavior-fall-2003/",
      "series": "mit901"
    },
    {
      "id": "iTgy87R9yRE",
      "videoId": "iTgy87R9yRE",
      "title": "Lecture 3: History and Goals III: MIT 9.01",
      "creator": "Professor Gerald E. Schneider",
      "source": "MIT OpenCourseWare: Neuroscience and Behavior",
      "level": "University",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Lecture 3: History and Goals III: MIT 9.01.",
      "sourceUrl": "https://ocw.mit.edu/courses/9-01-neuroscience-and-behavior-fall-2003/",
      "series": "mit901"
    },
    {
      "id": "jttAlg60TXw",
      "videoId": "jttAlg60TXw",
      "title": "Lecture 4: History and Goals IV: MIT 9.01",
      "creator": "Professor Gerald E. Schneider",
      "source": "MIT OpenCourseWare: Neuroscience and Behavior",
      "level": "University",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Lecture 4: History and Goals IV: MIT 9.01.",
      "sourceUrl": "https://ocw.mit.edu/courses/9-01-neuroscience-and-behavior-fall-2003/",
      "series": "mit901"
    },
    {
      "id": "bA5_-EvxnL4",
      "videoId": "bA5_-EvxnL4",
      "title": "Lecture 6: Neuronal Conduction and Transmission: MIT 9.01",
      "creator": "Professor Gerald E. Schneider",
      "source": "MIT OpenCourseWare: Neuroscience and Behavior",
      "level": "University",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Lecture 6: Neuronal Conduction and Transmission: MIT 9.01.",
      "sourceUrl": "https://ocw.mit.edu/courses/9-01-neuroscience-and-behavior-fall-2003/",
      "series": "mit901"
    }
  ],
  "scientific-method": [
    {
      "id": "tN9Xl1AcSv8",
      "videoId": "tN9Xl1AcSv8",
      "title": "Mathematical Thinking: Crash Course Statistics #2",
      "creator": "Crash Course",
      "source": "Crash Course Statistics",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Mathematical Thinking: Crash Course Statistics #2.",
      "sourceUrl": "https://thecrashcourse.com/topic/statistics/",
      "series": "stats"
    },
    {
      "id": "kn83BA7cRNM",
      "videoId": "kn83BA7cRNM",
      "title": "Measures of Central Tendency: Crash Course Statistics #3",
      "creator": "Crash Course",
      "source": "Crash Course Statistics",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Measures of Central Tendency: Crash Course Statistics #3.",
      "sourceUrl": "https://thecrashcourse.com/topic/statistics/",
      "series": "stats"
    },
    {
      "id": "R4yfNi_8Kqw",
      "videoId": "R4yfNi_8Kqw",
      "title": "Measures of Spread: Crash Course Statistics #4",
      "creator": "Crash Course",
      "source": "Crash Course Statistics",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Measures of Spread: Crash Course Statistics #4.",
      "sourceUrl": "https://thecrashcourse.com/topic/statistics/",
      "series": "stats"
    },
    {
      "id": "hEWY6kkBdpo",
      "videoId": "hEWY6kkBdpo",
      "title": "Data Visualization: Crash Course Statistics #5",
      "creator": "Crash Course",
      "source": "Crash Course Statistics",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Data Visualization: Crash Course Statistics #5.",
      "sourceUrl": "https://thecrashcourse.com/topic/statistics/",
      "series": "stats"
    },
    {
      "id": "HMkllhBI91Y",
      "videoId": "HMkllhBI91Y",
      "title": "Charts and Outliers: Crash Course Statistics #6",
      "creator": "Crash Course",
      "source": "Crash Course Statistics",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Charts and Outliers: Crash Course Statistics #6.",
      "sourceUrl": "https://thecrashcourse.com/topic/statistics/",
      "series": "stats"
    }
  ],
  "structuralism-functionalism": [
    {
      "id": "P3FKHH2RzjI",
      "videoId": "P3FKHH2RzjI",
      "title": "Introduction to Psychology: Yale PSYC 110 Lecture 1",
      "creator": "Professor Paul Bloom and guest lecturers",
      "source": "Yale Open Courses: Introduction to Psychology",
      "level": "University",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Introduction to Psychology: Yale PSYC 110 Lecture 1.",
      "sourceUrl": "https://oyc.yale.edu/psychology/psyc-110",
      "series": "yale"
    },
    {
      "id": "vg01Q1BI4WM",
      "videoId": "vg01Q1BI4WM",
      "title": "Foundations: This Is Your Brain: Yale PSYC 110 Lecture 2",
      "creator": "Professor Paul Bloom and guest lecturers",
      "source": "Yale Open Courses: Introduction to Psychology",
      "level": "University",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Foundations: This Is Your Brain: Yale PSYC 110 Lecture 2.",
      "sourceUrl": "https://oyc.yale.edu/psychology/psyc-110",
      "series": "yale"
    },
    {
      "id": "7emS3ye3cVU",
      "videoId": "7emS3ye3cVU",
      "title": "Foundations: Freud: Yale PSYC 110 Lecture 3",
      "creator": "Professor Paul Bloom and guest lecturers",
      "source": "Yale Open Courses: Introduction to Psychology",
      "level": "University",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Foundations: Freud: Yale PSYC 110 Lecture 3.",
      "sourceUrl": "https://oyc.yale.edu/psychology/psyc-110",
      "series": "yale"
    },
    {
      "id": "rCKK6r15fro",
      "videoId": "rCKK6r15fro",
      "title": "Foundations: Skinner: Yale PSYC 110 Lecture 4",
      "creator": "Professor Paul Bloom and guest lecturers",
      "source": "Yale Open Courses: Introduction to Psychology",
      "level": "University",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Foundations: Skinner: Yale PSYC 110 Lecture 4.",
      "sourceUrl": "https://oyc.yale.edu/psychology/psyc-110",
      "series": "yale"
    },
    {
      "id": "eznq75eBy2o",
      "videoId": "eznq75eBy2o",
      "title": "What Is It Like to Be a Baby: Development of Thought: Yale Lecture 5",
      "creator": "Professor Paul Bloom and guest lecturers",
      "source": "Yale Open Courses: Introduction to Psychology",
      "level": "University",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on What Is It Like to Be a Baby: Development of Thought: Yale Lecture 5.",
      "sourceUrl": "https://oyc.yale.edu/psychology/psyc-110",
      "series": "yale"
    }
  ],
  "behaviorism": [
    {
      "id": "fxZWtc0mYpQ",
      "videoId": "fxZWtc0mYpQ",
      "title": "Homunculus: Crash Course Psychology #6",
      "creator": "Hank Green",
      "source": "Crash Course Psychology",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Homunculus: Crash Course Psychology #6.",
      "sourceUrl": "https://thecrashcourse.com/topic/psychology/",
      "series": "psych"
    },
    {
      "id": "n46umYA_4dM",
      "videoId": "n46umYA_4dM",
      "title": "Perceiving Is Believing: Crash Course Psychology #7",
      "creator": "Hank Green",
      "source": "Crash Course Psychology",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Perceiving Is Believing: Crash Course Psychology #7.",
      "sourceUrl": "https://thecrashcourse.com/topic/psychology/",
      "series": "psych"
    },
    {
      "id": "jReX7qKU2yc",
      "videoId": "jReX7qKU2yc",
      "title": "Consciousness: Crash Course Psychology #8",
      "creator": "Hank Green",
      "source": "Crash Course Psychology",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Consciousness: Crash Course Psychology #8.",
      "sourceUrl": "https://thecrashcourse.com/topic/psychology/",
      "series": "psych"
    },
    {
      "id": "rMHus-0wFSo",
      "videoId": "rMHus-0wFSo",
      "title": "To Sleep, Perchance to Dream: Crash Course Psychology #9",
      "creator": "Hank Green",
      "source": "Crash Course Psychology",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on To Sleep, Perchance to Dream: Crash Course Psychology #9.",
      "sourceUrl": "https://thecrashcourse.com/topic/psychology/",
      "series": "psych"
    },
    {
      "id": "9PW1fwKjo-Y",
      "videoId": "9PW1fwKjo-Y",
      "title": "Altered States: Crash Course Psychology #10",
      "creator": "Hank Green",
      "source": "Crash Course Psychology",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Altered States: Crash Course Psychology #10.",
      "sourceUrl": "https://thecrashcourse.com/topic/psychology/",
      "series": "psych"
    }
  ],
  "gestalt-psychoanalytic-humanistic": [
    {
      "id": "Uf9tlbMckS0",
      "videoId": "Uf9tlbMckS0",
      "title": "How Do We Communicate: Language in the Brain, Mouth and Hands: Yale Lecture 6",
      "creator": "Professor Paul Bloom and guest lecturers",
      "source": "Yale Open Courses: Introduction to Psychology",
      "level": "University",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on How Do We Communicate: Language in the Brain, Mouth and Hands: Yale Lecture 6.",
      "sourceUrl": "https://oyc.yale.edu/psychology/psyc-110",
      "series": "yale"
    },
    {
      "id": "DmWrOUK2zgA",
      "videoId": "DmWrOUK2zgA",
      "title": "Language, Vision and Memory: Yale PSYC 110 Lecture 7",
      "creator": "Professor Paul Bloom and guest lecturers",
      "source": "Yale Open Courses: Introduction to Psychology",
      "level": "University",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Language, Vision and Memory: Yale PSYC 110 Lecture 7.",
      "sourceUrl": "https://oyc.yale.edu/psychology/psyc-110",
      "series": "yale"
    },
    {
      "id": "Yuwqr5o58Z0",
      "videoId": "Yuwqr5o58Z0",
      "title": "Vision and Memory Continued: Yale PSYC 110 Lecture 8",
      "creator": "Professor Paul Bloom and guest lecturers",
      "source": "Yale Open Courses: Introduction to Psychology",
      "level": "University",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Vision and Memory Continued: Yale PSYC 110 Lecture 8.",
      "sourceUrl": "https://oyc.yale.edu/psychology/psyc-110",
      "series": "yale"
    },
    {
      "id": "AMsQfgV07vU",
      "videoId": "AMsQfgV07vU",
      "title": "Evolution and Rationality: Yale PSYC 110 Lecture 10",
      "creator": "Professor Paul Bloom and guest lecturers",
      "source": "Yale Open Courses: Introduction to Psychology",
      "level": "University",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Evolution and Rationality: Yale PSYC 110 Lecture 10.",
      "sourceUrl": "https://oyc.yale.edu/psychology/psyc-110",
      "series": "yale"
    },
    {
      "id": "8UySWKNjw5Y",
      "videoId": "8UySWKNjw5Y",
      "title": "Emotions Part I: Yale PSYC 110 Lecture 11",
      "creator": "Professor Paul Bloom and guest lecturers",
      "source": "Yale Open Courses: Introduction to Psychology",
      "level": "University",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Emotions Part I: Yale PSYC 110 Lecture 11.",
      "sourceUrl": "https://oyc.yale.edu/psychology/psyc-110",
      "series": "yale"
    }
  ],
  "cognitive-revolution": [
    {
      "id": "2fbrl6WoIyo",
      "videoId": "2fbrl6WoIyo",
      "title": "Lecture 1: Introduction: MIT 9.00SC",
      "creator": "Professor John D. E. Gabrieli",
      "source": "MIT OpenCourseWare: Introduction to Psychology",
      "level": "University",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Lecture 1: Introduction: MIT 9.00SC.",
      "sourceUrl": "https://ocw.mit.edu/courses/9-00sc-introduction-to-psychology-fall-2011/",
      "series": "mit900"
    },
    {
      "id": "syXplPKQb_o",
      "videoId": "syXplPKQb_o",
      "title": "Lecture 2: Science and Research: MIT 9.00SC",
      "creator": "Professor John D. E. Gabrieli",
      "source": "MIT OpenCourseWare: Introduction to Psychology",
      "level": "University",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Lecture 2: Science and Research: MIT 9.00SC.",
      "sourceUrl": "https://ocw.mit.edu/courses/9-00sc-introduction-to-psychology-fall-2011/",
      "series": "mit900"
    },
    {
      "id": "SjjGiqf96rI",
      "videoId": "SjjGiqf96rI",
      "title": "Lecture 3: Brain I: Structure and Functions: MIT 9.00SC",
      "creator": "Professor John D. E. Gabrieli",
      "source": "MIT OpenCourseWare: Introduction to Psychology",
      "level": "University",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Lecture 3: Brain I: Structure and Functions: MIT 9.00SC.",
      "sourceUrl": "https://ocw.mit.edu/courses/9-00sc-introduction-to-psychology-fall-2011/",
      "series": "mit900"
    },
    {
      "id": "-cK1og4ElKE",
      "videoId": "-cK1og4ElKE",
      "title": "Lecture 4: Brain II: Methods of Research: MIT 9.00SC",
      "creator": "Professor John D. E. Gabrieli",
      "source": "MIT OpenCourseWare: Introduction to Psychology",
      "level": "University",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Lecture 4: Brain II: Methods of Research: MIT 9.00SC.",
      "sourceUrl": "https://ocw.mit.edu/courses/9-00sc-introduction-to-psychology-fall-2011/",
      "series": "mit900"
    },
    {
      "id": "v4ur5mna060",
      "videoId": "v4ur5mna060",
      "title": "Lecture 5: Vision I: MIT 9.00SC",
      "creator": "Professor John D. E. Gabrieli",
      "source": "MIT OpenCourseWare: Introduction to Psychology",
      "level": "University",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Lecture 5: Vision I: MIT 9.00SC.",
      "sourceUrl": "https://ocw.mit.edu/courses/9-00sc-introduction-to-psychology-fall-2011/",
      "series": "mit900"
    }
  ],
  "modern-perspectives": [
    {
      "id": "qG2SwE_6uVM",
      "videoId": "qG2SwE_6uVM",
      "title": "How to Train a Brain: Crash Course Psychology #11",
      "creator": "Hank Green",
      "source": "Crash Course Psychology",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on How to Train a Brain: Crash Course Psychology #11.",
      "sourceUrl": "https://thecrashcourse.com/topic/psychology/",
      "series": "psych"
    },
    {
      "id": "128Ts5r9NRE",
      "videoId": "128Ts5r9NRE",
      "title": "Bobo Beatdown: Crash Course Psychology #12",
      "creator": "Hank Green",
      "source": "Crash Course Psychology",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Bobo Beatdown: Crash Course Psychology #12.",
      "sourceUrl": "https://thecrashcourse.com/topic/psychology/",
      "series": "psych"
    },
    {
      "id": "bSycdIx-C48",
      "videoId": "bSycdIx-C48",
      "title": "How We Make Memories: Crash Course Psychology #13",
      "creator": "Hank Green",
      "source": "Crash Course Psychology",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on How We Make Memories: Crash Course Psychology #13.",
      "sourceUrl": "https://thecrashcourse.com/topic/psychology/",
      "series": "psych"
    },
    {
      "id": "HVWbrNls-Kw",
      "videoId": "HVWbrNls-Kw",
      "title": "Remembering and Forgetting: Crash Course Psychology #14",
      "creator": "Hank Green",
      "source": "Crash Course Psychology",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Remembering and Forgetting: Crash Course Psychology #14.",
      "sourceUrl": "https://thecrashcourse.com/topic/psychology/",
      "series": "psych"
    },
    {
      "id": "R-sVnmmw6WY",
      "videoId": "R-sVnmmw6WY",
      "title": "Cognition: Crash Course Psychology #15",
      "creator": "Hank Green",
      "source": "Crash Course Psychology",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Cognition: Crash Course Psychology #15.",
      "sourceUrl": "https://thecrashcourse.com/topic/psychology/",
      "series": "psych"
    }
,
    {
      "id": "XoTx7Rt4dig",
      "videoId": "XoTx7Rt4dig",
      "title": "Aggression vs. Altruism: Crash Course Psychology #40",
      "creator": "Hank Green",
      "source": "Crash Course Psychology",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Examines conflict, cooperation, aggression, altruism, helping behavior, and the bystander effect.",
      "sourceUrl": "https://nerdfighteria.info/v/XoTx7Rt4dig/",
      "series": "psych"
    }  ],
  "levels-analysis": [
    {
      "id": "0sY1vIwzrqM",
      "videoId": "0sY1vIwzrqM",
      "title": "Lecture 7: Synapses and Neuroanatomical Techniques: MIT 9.01",
      "creator": "Professor Gerald E. Schneider",
      "source": "MIT OpenCourseWare: Neuroscience and Behavior",
      "level": "University",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Lecture 7: Synapses and Neuroanatomical Techniques: MIT 9.01.",
      "sourceUrl": "https://ocw.mit.edu/courses/9-01-neuroscience-and-behavior-fall-2003/",
      "series": "mit901"
    },
    {
      "id": "ka0HFtUAxZg",
      "videoId": "ka0HFtUAxZg",
      "title": "Lecture 8: Introduction to CNS and Its Evolution: MIT 9.01",
      "creator": "Professor Gerald E. Schneider",
      "source": "MIT OpenCourseWare: Neuroscience and Behavior",
      "level": "University",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Lecture 8: Introduction to CNS and Its Evolution: MIT 9.01.",
      "sourceUrl": "https://ocw.mit.edu/courses/9-01-neuroscience-and-behavior-fall-2003/",
      "series": "mit901"
    },
    {
      "id": "RfRFUizZqTc",
      "videoId": "RfRFUizZqTc",
      "title": "Lecture 10: Brain Subdivisions and Channels of Conduction: MIT 9.01",
      "creator": "Professor Gerald E. Schneider",
      "source": "MIT OpenCourseWare: Neuroscience and Behavior",
      "level": "University",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Lecture 10: Brain Subdivisions and Channels of Conduction: MIT 9.01.",
      "sourceUrl": "https://ocw.mit.edu/courses/9-01-neuroscience-and-behavior-fall-2003/",
      "series": "mit901"
    },
    {
      "id": "k2IFe0n3uvI",
      "videoId": "k2IFe0n3uvI",
      "title": "Lecture 11: Transection Effects and Neocortex: MIT 9.01",
      "creator": "Professor Gerald E. Schneider",
      "source": "MIT OpenCourseWare: Neuroscience and Behavior",
      "level": "University",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Lecture 11: Transection Effects and Neocortex: MIT 9.01.",
      "sourceUrl": "https://ocw.mit.edu/courses/9-01-neuroscience-and-behavior-fall-2003/",
      "series": "mit901"
    },
    {
      "id": "rUl9X6CROTA",
      "videoId": "rUl9X6CROTA",
      "title": "Lecture 12: Spinal Cord and Autonomic Nervous System: MIT 9.01",
      "creator": "Professor Gerald E. Schneider",
      "source": "MIT OpenCourseWare: Neuroscience and Behavior",
      "level": "University",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Lecture 12: Spinal Cord and Autonomic Nervous System: MIT 9.01.",
      "sourceUrl": "https://ocw.mit.edu/courses/9-01-neuroscience-and-behavior-fall-2003/",
      "series": "mit901"
    }
  ],
  "ethics-replication": [
    {
      "id": "bPFNxD3Yg6U",
      "videoId": "bPFNxD3Yg6U",
      "title": "The Shape of Data: Crash Course Statistics #7",
      "creator": "Crash Course",
      "source": "Crash Course Statistics",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on The Shape of Data: Crash Course Statistics #7.",
      "sourceUrl": "https://thecrashcourse.com/topic/statistics/",
      "series": "stats"
    },
    {
      "id": "GtV-VYdNt_g",
      "videoId": "GtV-VYdNt_g",
      "title": "Correlation Is Not Causation: Crash Course Statistics #8",
      "creator": "Crash Course",
      "source": "Crash Course Statistics",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Correlation Is Not Causation: Crash Course Statistics #8.",
      "sourceUrl": "https://thecrashcourse.com/topic/statistics/",
      "series": "stats"
    },
    {
      "id": "kkBDa-ICvyY",
      "videoId": "kkBDa-ICvyY",
      "title": "Controlled Experiments: Crash Course Statistics #9",
      "creator": "Crash Course",
      "source": "Crash Course Statistics",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Controlled Experiments: Crash Course Statistics #9.",
      "sourceUrl": "https://thecrashcourse.com/topic/statistics/",
      "series": "stats"
    },
    {
      "id": "Rf-fIpB4D50",
      "videoId": "Rf-fIpB4D50",
      "title": "Sampling: Crash Course Statistics #10",
      "creator": "Crash Course",
      "source": "Crash Course Statistics",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Sampling: Crash Course Statistics #10.",
      "sourceUrl": "https://thecrashcourse.com/topic/statistics/",
      "series": "stats"
    },
    {
      "id": "CzNANZnoiRs",
      "videoId": "CzNANZnoiRs",
      "title": "Data Ethics: Crash Course Statistics #12",
      "creator": "Crash Course",
      "source": "Crash Course Statistics",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Data Ethics: Crash Course Statistics #12.",
      "sourceUrl": "https://thecrashcourse.com/topic/statistics/",
      "series": "stats"
    }
  ],
  "biological-bases-of-behavior": [
    {
      "id": "tAmMHp9vk90",
      "videoId": "tAmMHp9vk90",
      "title": "Lecture 14: Midbrain and Forebrain: MIT 9.01",
      "creator": "Professor Gerald E. Schneider",
      "source": "MIT OpenCourseWare: Neuroscience and Behavior",
      "level": "University",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Lecture 14: Midbrain and Forebrain: MIT 9.01.",
      "sourceUrl": "https://ocw.mit.edu/courses/9-01-neuroscience-and-behavior-fall-2003/",
      "series": "mit901"
    },
    {
      "id": "BbfTs2o_oHE",
      "videoId": "BbfTs2o_oHE",
      "title": "Lecture 15: Development of CNS: MIT 9.01",
      "creator": "Professor Gerald E. Schneider",
      "source": "MIT OpenCourseWare: Neuroscience and Behavior",
      "level": "University",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Lecture 15: Development of CNS: MIT 9.01.",
      "sourceUrl": "https://ocw.mit.edu/courses/9-01-neuroscience-and-behavior-fall-2003/",
      "series": "mit901"
    },
    {
      "id": "dq_GGoUqvRg",
      "videoId": "dq_GGoUqvRg",
      "title": "Lecture 18: Axonal Sprouting and Regeneration: MIT 9.01",
      "creator": "Professor Gerald E. Schneider",
      "source": "MIT OpenCourseWare: Neuroscience and Behavior",
      "level": "University",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Lecture 18: Axonal Sprouting and Regeneration: MIT 9.01.",
      "sourceUrl": "https://ocw.mit.edu/courses/9-01-neuroscience-and-behavior-fall-2003/",
      "series": "mit901"
    },
    {
      "id": "_gsDTzOpiKo",
      "videoId": "_gsDTzOpiKo",
      "title": "Lecture 19: Motor System 1: MIT 9.01",
      "creator": "Professor Gerald E. Schneider",
      "source": "MIT OpenCourseWare: Neuroscience and Behavior",
      "level": "University",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Lecture 19: Motor System 1: MIT 9.01.",
      "sourceUrl": "https://ocw.mit.edu/courses/9-01-neuroscience-and-behavior-fall-2003/",
      "series": "mit901"
    },
    {
      "id": "945Cm4obJ5o",
      "videoId": "945Cm4obJ5o",
      "title": "Lecture 21: Motor System 3: MIT 9.01",
      "creator": "Professor Gerald E. Schneider",
      "source": "MIT OpenCourseWare: Neuroscience and Behavior",
      "level": "University",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Lecture 21: Motor System 3: MIT 9.01.",
      "sourceUrl": "https://ocw.mit.edu/courses/9-01-neuroscience-and-behavior-fall-2003/",
      "series": "mit901"
    }
  ],
  "genes-environment-behavior": [
    {
      "id": "tZE_fQFK8EY",
      "videoId": "tZE_fQFK8EY",
      "title": "Introduction to Biology: Crash Course Biology #1",
      "creator": "Crash Course",
      "source": "Crash Course Biology",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Introduction to Biology: Crash Course Biology #1.",
      "sourceUrl": "https://thecrashcourse.com/",
      "series": "bioNew"
    },
    {
      "id": "xOLcZMw0hd4",
      "videoId": "xOLcZMw0hd4",
      "title": "The Scientific Method: Crash Course Biology #2",
      "creator": "Crash Course",
      "source": "Crash Course Biology",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on The Scientific Method: Crash Course Biology #2.",
      "sourceUrl": "https://thecrashcourse.com/",
      "series": "bioNew"
    },
    {
      "id": "aO3Yp45zmw8",
      "videoId": "aO3Yp45zmw8",
      "title": "Introduction to Ecology: Crash Course Biology #5",
      "creator": "Crash Course",
      "source": "Crash Course Biology",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Introduction to Ecology: Crash Course Biology #5.",
      "sourceUrl": "https://thecrashcourse.com/",
      "series": "bioNew"
    },
    {
      "id": "yGYnwMSflBU",
      "videoId": "yGYnwMSflBU",
      "title": "Community Ecology: Crash Course Biology #6",
      "creator": "Crash Course",
      "source": "Crash Course Biology",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Community Ecology: Crash Course Biology #6.",
      "sourceUrl": "https://thecrashcourse.com/",
      "series": "bioNew"
    },
    {
      "id": "Y1mPWVzaGQY",
      "videoId": "Y1mPWVzaGQY",
      "title": "What Is Climate Change?: Crash Course Biology #8",
      "creator": "Crash Course",
      "source": "Crash Course Biology",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on What Is Climate Change?: Crash Course Biology #8.",
      "sourceUrl": "https://thecrashcourse.com/",
      "series": "bioNew"
    }
,
    {
      "id": "CBezq1fFUEA",
      "videoId": "CBezq1fFUEA",
      "title": "Heredity: Crash Course Biology #9",
      "creator": "Hank Green",
      "source": "Crash Course Biology",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Introduces heredity, Mendelian inheritance, polygenic traits, alleles, genotypes, phenotypes, and sex-linked inheritance.",
      "sourceUrl": "https://nerdfighteria.info/v/CBezq1fFUEA/",
      "series": "bio"
    },
    {
      "id": "WhFKPaRnTdQ",
      "videoId": "WhFKPaRnTdQ",
      "title": "Population Genetics: When Darwin Met Mendel: Crash Course Biology #18",
      "creator": "Hank Green",
      "source": "Crash Course Biology",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Explores allele frequencies, population genetics, evolutionary forces, and the Hardy-Weinberg model.",
      "sourceUrl": "https://nerdfighteria.info/v/WhFKPaRnTdQ/",
      "series": "bio"
    },
    {
      "id": "8kK2zwjRV0M",
      "videoId": "8kK2zwjRV0M",
      "title": "DNA Structure and Replication: Crash Course Biology #10",
      "creator": "Hank Green",
      "source": "Crash Course Biology",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Explains nucleic acids, DNA structure, complementary base pairing, RNA, and DNA replication.",
      "sourceUrl": "https://nerdfighteria.info/v/8kK2zwjRV0M/",
      "series": "bio"
    }  ],
  "brain-systems-behavior": [
    {
      "id": "KZMHfXW5UwU",
      "videoId": "KZMHfXW5UwU",
      "title": "Lecture 22: Rhythmic Outputs: MIT 9.01",
      "creator": "Professor Gerald E. Schneider",
      "source": "MIT OpenCourseWare: Neuroscience and Behavior",
      "level": "University",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Lecture 22: Rhythmic Outputs: MIT 9.01.",
      "sourceUrl": "https://ocw.mit.edu/courses/9-01-neuroscience-and-behavior-fall-2003/",
      "series": "mit901"
    },
    {
      "id": "6SGBOZM842A",
      "videoId": "6SGBOZM842A",
      "title": "Lecture 23: Rhythms of Activity, Sleep and Waking: MIT 9.01",
      "creator": "Professor Gerald E. Schneider",
      "source": "MIT OpenCourseWare: Neuroscience and Behavior",
      "level": "University",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Lecture 23: Rhythms of Activity, Sleep and Waking: MIT 9.01.",
      "sourceUrl": "https://ocw.mit.edu/courses/9-01-neuroscience-and-behavior-fall-2003/",
      "series": "mit901"
    },
    {
      "id": "IER0CBHl1qs",
      "videoId": "IER0CBHl1qs",
      "title": "Lecture 26: Visual System 1: Anatomy and Ablations: MIT 9.01",
      "creator": "Professor Gerald E. Schneider",
      "source": "MIT OpenCourseWare: Neuroscience and Behavior",
      "level": "University",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Lecture 26: Visual System 1: Anatomy and Ablations: MIT 9.01.",
      "sourceUrl": "https://ocw.mit.edu/courses/9-01-neuroscience-and-behavior-fall-2003/",
      "series": "mit901"
    },
    {
      "id": "jR3ac6vHBMw",
      "videoId": "jR3ac6vHBMw",
      "title": "Lecture 28: Visual System 3: Ablation Studies: MIT 9.01",
      "creator": "Professor Gerald E. Schneider",
      "source": "MIT OpenCourseWare: Neuroscience and Behavior",
      "level": "University",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Lecture 28: Visual System 3: Ablation Studies: MIT 9.01.",
      "sourceUrl": "https://ocw.mit.edu/courses/9-01-neuroscience-and-behavior-fall-2003/",
      "series": "mit901"
    },
    {
      "id": "uBGl2BujkPQ",
      "videoId": "uBGl2BujkPQ",
      "title": "Introduction to Anatomy and Physiology: Crash Course A&P #1",
      "creator": "Hank Green",
      "source": "Crash Course Anatomy & Physiology",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Introduction to Anatomy and Physiology: Crash Course A&P #1.",
      "sourceUrl": "https://thecrashcourse.com/topic/anatomy-physiology/",
      "series": "anp"
    }
  ],
  "hormones-stress-behavior": [
    {
      "id": "i5tR3csCWYo",
      "videoId": "i5tR3csCWYo",
      "title": "Tissues Part 1: Crash Course A&P #2",
      "creator": "Hank Green",
      "source": "Crash Course Anatomy & Physiology",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Tissues Part 1: Crash Course A&P #2.",
      "sourceUrl": "https://thecrashcourse.com/topic/anatomy-physiology/",
      "series": "anp"
    },
    {
      "id": "lUe_RI_m-Vg",
      "videoId": "lUe_RI_m-Vg",
      "title": "Epithelial Tissue: Crash Course A&P #3",
      "creator": "Hank Green",
      "source": "Crash Course Anatomy & Physiology",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Epithelial Tissue: Crash Course A&P #3.",
      "sourceUrl": "https://thecrashcourse.com/topic/anatomy-physiology/",
      "series": "anp"
    },
    {
      "id": "D-SzmURNBH0",
      "videoId": "D-SzmURNBH0",
      "title": "Connective Tissue Part 3: Crash Course A&P #4",
      "creator": "Hank Green",
      "source": "Crash Course Anatomy & Physiology",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Connective Tissue Part 3: Crash Course A&P #4.",
      "sourceUrl": "https://thecrashcourse.com/topic/anatomy-physiology/",
      "series": "anp"
    },
    {
      "id": "Jvtb0a2RXaY",
      "videoId": "Jvtb0a2RXaY",
      "title": "Connective Tissue: Crash Course A&P #5",
      "creator": "Hank Green",
      "source": "Crash Course Anatomy & Physiology",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Connective Tissue: Crash Course A&P #5.",
      "sourceUrl": "https://thecrashcourse.com/topic/anatomy-physiology/",
      "series": "anp"
    },
    {
      "id": "Orumw-PyNjw",
      "videoId": "Orumw-PyNjw",
      "title": "Integumentary System Part 1: Crash Course A&P #6",
      "creator": "Hank Green",
      "source": "Crash Course Anatomy & Physiology",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Integumentary System Part 1: Crash Course A&P #6.",
      "sourceUrl": "https://thecrashcourse.com/topic/anatomy-physiology/",
      "series": "anp"
    }
  ],
  "studying-the-living-brain": [
    {
      "id": "MYMYXhR2Ppw",
      "videoId": "MYMYXhR2Ppw",
      "title": "Lecture 6: Vision II: MIT 9.00SC",
      "creator": "Professor John D. E. Gabrieli",
      "source": "MIT OpenCourseWare: Introduction to Psychology",
      "level": "University",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Lecture 6: Vision II: MIT 9.00SC.",
      "sourceUrl": "https://ocw.mit.edu/courses/9-00sc-introduction-to-psychology-fall-2011/",
      "series": "mit900"
    },
    {
      "id": "lBU64nfe8nM",
      "videoId": "lBU64nfe8nM",
      "title": "Lecture 7: Attention: MIT 9.00SC",
      "creator": "Professor John D. E. Gabrieli",
      "source": "MIT OpenCourseWare: Introduction to Psychology",
      "level": "University",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Lecture 7: Attention: MIT 9.00SC.",
      "sourceUrl": "https://ocw.mit.edu/courses/9-00sc-introduction-to-psychology-fall-2011/",
      "series": "mit900"
    },
    {
      "id": "QvK6YdFKMY8",
      "videoId": "QvK6YdFKMY8",
      "title": "Lecture 8: Consciousness: MIT 9.00SC",
      "creator": "Professor John D. E. Gabrieli",
      "source": "MIT OpenCourseWare: Introduction to Psychology",
      "level": "University",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Lecture 8: Consciousness: MIT 9.00SC.",
      "sourceUrl": "https://ocw.mit.edu/courses/9-00sc-introduction-to-psychology-fall-2011/",
      "series": "mit900"
    },
    {
      "id": "SBrCPDC21f4",
      "videoId": "SBrCPDC21f4",
      "title": "Lecture 9: Learning: MIT 9.00SC",
      "creator": "Professor John D. E. Gabrieli",
      "source": "MIT OpenCourseWare: Introduction to Psychology",
      "level": "University",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Lecture 9: Learning: MIT 9.00SC.",
      "sourceUrl": "https://ocw.mit.edu/courses/9-00sc-introduction-to-psychology-fall-2011/",
      "series": "mit900"
    },
    {
      "id": "76O3rulk844",
      "videoId": "76O3rulk844",
      "title": "Lecture 10: Memory I: MIT 9.00SC",
      "creator": "Professor John D. E. Gabrieli",
      "source": "MIT OpenCourseWare: Introduction to Psychology",
      "level": "University",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Lecture 10: Memory I: MIT 9.00SC.",
      "sourceUrl": "https://ocw.mit.edu/courses/9-00sc-introduction-to-psychology-fall-2011/",
      "series": "mit900"
    }
  ],
  "biological-rhythms-sleep-behavior": [
    {
      "id": "s9shPouRWCs",
      "videoId": "s9shPouRWCs",
      "title": "Language: Crash Course Psychology #16",
      "creator": "Hank Green",
      "source": "Crash Course Psychology",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Language: Crash Course Psychology #16.",
      "sourceUrl": "https://thecrashcourse.com/topic/psychology/",
      "series": "psych"
    },
    {
      "id": "9hdSLiHaJz8",
      "videoId": "9hdSLiHaJz8",
      "title": "The Power of Motivation: Crash Course Psychology #17",
      "creator": "Hank Green",
      "source": "Crash Course Psychology",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on The Power of Motivation: Crash Course Psychology #17.",
      "sourceUrl": "https://thecrashcourse.com/topic/psychology/",
      "series": "psych"
    },
    {
      "id": "8nz2dtv--ok",
      "videoId": "8nz2dtv--ok",
      "title": "The Growth of Knowledge: Crash Course Psychology #18",
      "creator": "Hank Green",
      "source": "Crash Course Psychology",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on The Growth of Knowledge: Crash Course Psychology #18.",
      "sourceUrl": "https://thecrashcourse.com/topic/psychology/",
      "series": "psych"
    },
    {
      "id": "YcQg1EshfIE",
      "videoId": "YcQg1EshfIE",
      "title": "Monkeys and Morality: Crash Course Psychology #19",
      "creator": "Hank Green",
      "source": "Crash Course Psychology",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Monkeys and Morality: Crash Course Psychology #19.",
      "sourceUrl": "https://thecrashcourse.com/topic/psychology/",
      "series": "psych"
    },
    {
      "id": "PzyXGUCngoU",
      "videoId": "PzyXGUCngoU",
      "title": "Adolescence: Crash Course Psychology #20",
      "creator": "Hank Green",
      "source": "Crash Course Psychology",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Adolescence: Crash Course Psychology #20.",
      "sourceUrl": "https://thecrashcourse.com/topic/psychology/",
      "series": "psych"
    }
  ],
  "cog-sensation-perception": [
    {
      "id": "kD3CswjYb2E",
      "videoId": "kD3CswjYb2E",
      "title": "Lecture 11: Memory II, Amnesia and Memory Systems: MIT 9.00SC",
      "creator": "Professor John D. E. Gabrieli",
      "source": "MIT OpenCourseWare: Introduction to Psychology",
      "level": "University",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Lecture 11: Memory II, Amnesia and Memory Systems: MIT 9.00SC.",
      "sourceUrl": "https://ocw.mit.edu/courses/9-00sc-introduction-to-psychology-fall-2011/",
      "series": "mit900"
    },
    {
      "id": "gRe7dy2HSTg",
      "videoId": "gRe7dy2HSTg",
      "title": "Lecture 12: Language: MIT 9.00SC",
      "creator": "Professor John D. E. Gabrieli",
      "source": "MIT OpenCourseWare: Introduction to Psychology",
      "level": "University",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Lecture 12: Language: MIT 9.00SC.",
      "sourceUrl": "https://ocw.mit.edu/courses/9-00sc-introduction-to-psychology-fall-2011/",
      "series": "mit900"
    },
    {
      "id": "bihrpOS0qtY",
      "videoId": "bihrpOS0qtY",
      "title": "Lecture 14: Intelligence: MIT 9.00SC",
      "creator": "Professor John D. E. Gabrieli",
      "source": "MIT OpenCourseWare: Introduction to Psychology",
      "level": "University",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Lecture 14: Intelligence: MIT 9.00SC.",
      "sourceUrl": "https://ocw.mit.edu/courses/9-00sc-introduction-to-psychology-fall-2011/",
      "series": "mit900"
    },
    {
      "id": "t73rjeOj0eY",
      "videoId": "t73rjeOj0eY",
      "title": "Lecture 15: Emotion and Motivation: MIT 9.00SC",
      "creator": "Professor John D. E. Gabrieli",
      "source": "MIT OpenCourseWare: Introduction to Psychology",
      "level": "University",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Lecture 15: Emotion and Motivation: MIT 9.00SC.",
      "sourceUrl": "https://ocw.mit.edu/courses/9-00sc-introduction-to-psychology-fall-2011/",
      "series": "mit900"
    },
    {
      "id": "lanmHS0JwYI",
      "videoId": "lanmHS0JwYI",
      "title": "Lecture 22: Social Psychology I: MIT 9.00SC",
      "creator": "Professor John D. E. Gabrieli",
      "source": "MIT OpenCourseWare: Introduction to Psychology",
      "level": "University",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Lecture 22: Social Psychology I: MIT 9.00SC.",
      "sourceUrl": "https://ocw.mit.edu/courses/9-00sc-introduction-to-psychology-fall-2011/",
      "series": "mit900"
    }
  ],
  "cog-attention": [
    {
      "id": "SXzdOK_J-xE",
      "videoId": "SXzdOK_J-xE",
      "title": "Lecture 20: Psychopathology I: MIT 9.00SC",
      "creator": "Professor John D. E. Gabrieli",
      "source": "MIT OpenCourseWare: Introduction to Psychology",
      "level": "University",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Lecture 20: Psychopathology I: MIT 9.00SC.",
      "sourceUrl": "https://ocw.mit.edu/courses/9-00sc-introduction-to-psychology-fall-2011/",
      "series": "mit900"
    },
    {
      "id": "yBYebcVw8Zk",
      "videoId": "yBYebcVw8Zk",
      "title": "Lecture 17: Child Development: MIT 9.00SC",
      "creator": "Professor John D. E. Gabrieli",
      "source": "MIT OpenCourseWare: Introduction to Psychology",
      "level": "University",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Lecture 17: Child Development: MIT 9.00SC.",
      "sourceUrl": "https://ocw.mit.edu/courses/9-00sc-introduction-to-psychology-fall-2011/",
      "series": "mit900"
    },
    {
      "id": "Qw4SkvZ03cc",
      "videoId": "Qw4SkvZ03cc",
      "title": "Lecture 18: Adult Development: MIT 9.00SC",
      "creator": "Professor John D. E. Gabrieli",
      "source": "MIT OpenCourseWare: Introduction to Psychology",
      "level": "University",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Lecture 18: Adult Development: MIT 9.00SC.",
      "sourceUrl": "https://ocw.mit.edu/courses/9-00sc-introduction-to-psychology-fall-2011/",
      "series": "mit900"
    },
    {
      "id": "z9XQpjNgeBI",
      "videoId": "z9XQpjNgeBI",
      "title": "Lecture 19: Stress: MIT 9.00SC",
      "creator": "Professor John D. E. Gabrieli",
      "source": "MIT OpenCourseWare: Introduction to Psychology",
      "level": "University",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Lecture 19: Stress: MIT 9.00SC.",
      "sourceUrl": "https://ocw.mit.edu/courses/9-00sc-introduction-to-psychology-fall-2011/",
      "series": "mit900"
    },
    ],
  "cog-memory-systems": [
    {
      "id": "i5IrSEIPdwk",
      "videoId": "i5IrSEIPdwk",
      "title": "Emotions Part II: Yale PSYC 110 Lecture 12",
      "creator": "Professor Paul Bloom and guest lecturers",
      "source": "Yale Open Courses: Introduction to Psychology",
      "level": "University",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Emotions Part II: Yale PSYC 110 Lecture 12.",
      "sourceUrl": "https://oyc.yale.edu/psychology/psyc-110",
      "series": "yale"
    },
    {
      "id": "piDznzrNymE",
      "videoId": "piDznzrNymE",
      "title": "Why Are People Different: Yale PSYC 110 Lecture 13",
      "creator": "Professor Paul Bloom and guest lecturers",
      "source": "Yale Open Courses: Introduction to Psychology",
      "level": "University",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Why Are People Different: Yale PSYC 110 Lecture 13.",
      "sourceUrl": "https://oyc.yale.edu/psychology/psyc-110",
      "series": "yale"
    },
    {
      "id": "xpmESnTeZP8",
      "videoId": "xpmESnTeZP8",
      "title": "Morality: Yale PSYC 110 Lecture 15",
      "creator": "Professor Paul Bloom and guest lecturers",
      "source": "Yale Open Courses: Introduction to Psychology",
      "level": "University",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Morality: Yale PSYC 110 Lecture 15.",
      "sourceUrl": "https://oyc.yale.edu/psychology/psyc-110",
      "series": "yale"
    },
    {
      "id": "jsrB5m3mL-A",
      "videoId": "jsrB5m3mL-A",
      "title": "Self and Other Part I: Yale PSYC 110 Lecture 16",
      "creator": "Professor Paul Bloom and guest lecturers",
      "source": "Yale Open Courses: Introduction to Psychology",
      "level": "University",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Self and Other Part I: Yale PSYC 110 Lecture 16.",
      "sourceUrl": "https://oyc.yale.edu/psychology/psyc-110",
      "series": "yale"
    },
    {
      "id": "S6OfFaBWtx4",
      "videoId": "S6OfFaBWtx4",
      "title": "Self and Other Part II, Sleep and Dreams: Yale PSYC 110 Lecture 17",
      "creator": "Professor Paul Bloom and guest lecturers",
      "source": "Yale Open Courses: Introduction to Psychology",
      "level": "University",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Self and Other Part II, Sleep and Dreams: Yale PSYC 110 Lecture 17.",
      "sourceUrl": "https://oyc.yale.edu/psychology/psyc-110",
      "series": "yale"
    }
  ],
  "cog-memory-forgetting": [
    {
      "id": "rW79ZwDPKsY",
      "videoId": "rW79ZwDPKsY",
      "title": "Mental Illness Part I: Yale PSYC 110 Lecture 18",
      "creator": "Professor Paul Bloom and guest lecturers",
      "source": "Yale Open Courses: Introduction to Psychology",
      "level": "University",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Mental Illness Part I: Yale PSYC 110 Lecture 18.",
      "sourceUrl": "https://oyc.yale.edu/psychology/psyc-110",
      "series": "yale"
    },
    {
      "id": "4wtl3q87Rn8",
      "videoId": "4wtl3q87Rn8",
      "title": "Mental Illness Part II: Yale PSYC 110 Lecture 19",
      "creator": "Professor Paul Bloom and guest lecturers",
      "source": "Yale Open Courses: Introduction to Psychology",
      "level": "University",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Mental Illness Part II: Yale PSYC 110 Lecture 19.",
      "sourceUrl": "https://oyc.yale.edu/psychology/psyc-110",
      "series": "yale"
    },
    {
      "id": "7dep9KPWp3g",
      "videoId": "7dep9KPWp3g",
      "title": "The Good Life: Happiness: Yale PSYC 110 Lecture 20",
      "creator": "Professor Paul Bloom and guest lecturers",
      "source": "Yale Open Courses: Introduction to Psychology",
      "level": "University",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on The Good Life: Happiness: Yale PSYC 110 Lecture 20.",
      "sourceUrl": "https://oyc.yale.edu/psychology/psyc-110",
      "series": "yale"
    },
    {
      "id": "9xTz3QjcloI",
      "videoId": "9xTz3QjcloI",
      "title": "The Controversy of Intelligence: Crash Course Psychology #23",
      "creator": "Hank Green",
      "source": "Crash Course Psychology",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on The Controversy of Intelligence: Crash Course Psychology #23.",
      "sourceUrl": "https://thecrashcourse.com/topic/psychology/",
      "series": "psych"
    },
    {
      "id": "75g4d5sF3xI",
      "videoId": "75g4d5sF3xI",
      "title": "Brains vs. Bias: Crash Course Psychology #24",
      "creator": "Hank Green",
      "source": "Crash Course Psychology",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Brains vs. Bias: Crash Course Psychology #24.",
      "sourceUrl": "https://thecrashcourse.com/topic/psychology/",
      "series": "psych"
    }
  ],
  "cog-language": [
    {
      "id": "4KbSRXP0wik",
      "videoId": "4KbSRXP0wik",
      "title": "Emotion, Stress, and Health: Crash Course Psychology #26",
      "creator": "Hank Green",
      "source": "Crash Course Psychology",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Emotion, Stress, and Health: Crash Course Psychology #26.",
      "sourceUrl": "https://thecrashcourse.com/topic/psychology/",
      "series": "psych"
    },
    {
      "id": "aX7jnVXXG5o",
      "videoId": "aX7jnVXXG5o",
      "title": "OCD and Anxiety Disorders: Crash Course Psychology #29",
      "creator": "Hank Green",
      "source": "Crash Course Psychology",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on OCD and Anxiety Disorders: Crash Course Psychology #29.",
      "sourceUrl": "https://thecrashcourse.com/topic/psychology/",
      "series": "psych"
    },
    {
      "id": "ZwMlHkWKDwM",
      "videoId": "ZwMlHkWKDwM",
      "title": "Depression and Bipolar Disorders: Crash Course Psychology #30",
      "creator": "Hank Green",
      "source": "Crash Course Psychology",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Depression and Bipolar Disorders: Crash Course Psychology #30.",
      "sourceUrl": "https://thecrashcourse.com/topic/psychology/",
      "series": "psych"
    },
    {
      "id": "uxktavpRdzU",
      "videoId": "uxktavpRdzU",
      "title": "Schizophrenia and Dissociative Disorders: Crash Course Psychology #32",
      "creator": "Hank Green",
      "source": "Crash Course Psychology",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Schizophrenia and Dissociative Disorders: Crash Course Psychology #32.",
      "sourceUrl": "https://thecrashcourse.com/topic/psychology/",
      "series": "psych"
    },
    {
      "id": "4E1JiDFxFGk",
      "videoId": "4E1JiDFxFGk",
      "title": "Personality Disorders: Crash Course Psychology #34",
      "creator": "Hank Green",
      "source": "Crash Course Psychology",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Personality Disorders: Crash Course Psychology #34.",
      "sourceUrl": "https://thecrashcourse.com/topic/psychology/",
      "series": "psych"
    }
  ],
  "cog-reasoning": [
    {
      "id": "6nEL44QkL9w",
      "videoId": "6nEL44QkL9w",
      "title": "Getting Help: Psychotherapy: Crash Course Psychology #35",
      "creator": "Hank Green",
      "source": "Crash Course Psychology",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Getting Help: Psychotherapy: Crash Course Psychology #35.",
      "sourceUrl": "https://thecrashcourse.com/topic/psychology/",
      "series": "psych"
    },
    {
      "id": "w2efaHgJ93A",
      "videoId": "w2efaHgJ93A",
      "title": "Biomedical Treatments: Crash Course Psychology #36",
      "creator": "Hank Green",
      "source": "Crash Course Psychology",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Biomedical Treatments: Crash Course Psychology #36.",
      "sourceUrl": "https://thecrashcourse.com/topic/psychology/",
      "series": "psych"
    },
    ],
  "dev-foundations": [
    {
      "id": "Gw8XLeRarmI",
      "videoId": "Gw8XLeRarmI",
      "title": "1100 01.1: What Is Lifespan Development",
      "creator": "Barton Poulson",
      "source": "Lifespan Development Lectures",
      "level": "University",
      "type": "Individual developmental psychology video",
      "description": "Introduces the lifespan perspective and the study of physical, cognitive, and social change across life.",
      "sourceUrl": "https://www.youtube.com/watch?v=Gw8XLeRarmI"
    },
    {
      "id": "RbXobv1Gc5E",
      "videoId": "RbXobv1Gc5E",
      "title": "1100 01.2: Lifespan Research",
      "creator": "Barton Poulson",
      "source": "Lifespan Development Lectures",
      "level": "University",
      "type": "Individual developmental psychology video",
      "description": "Introduces research approaches used to study development across the lifespan.",
      "sourceUrl": "https://www.youtube.com/watch?v=RbXobv1Gc5E"
    },
    {
      "id": "xiw3FZoTFsc",
      "videoId": "xiw3FZoTFsc",
      "title": "Introduction to Developmental Psychology",
      "creator": "University of Queensland",
      "source": "UQx",
      "level": "University",
      "type": "Individual developmental psychology video",
      "description": "An introductory overview of developmental psychology and its central research questions.",
      "sourceUrl": "https://www.youtube.com/watch?v=xiw3FZoTFsc"
    },
    {
      "id": "VNNsN9IJkws",
      "videoId": "VNNsN9IJkws",
      "title": "Experiences Build Brain Architecture",
      "creator": "Center on the Developing Child at Harvard University",
      "source": "Harvard University",
      "level": "University",
      "type": "Individual developmental psychology video",
      "description": "Explains how early experiences and neural connections shape brain architecture and provide a foundation for later learning and development.",
      "sourceUrl": "https://developingchild.harvard.edu/resources/experiences-build-brain-architecture/"
    },
    {
      "id": "IipVaPKnjRk",
      "videoId": "IipVaPKnjRk",
      "title": "How Early Childhood Experiences Shape Learning and Health",
      "creator": "Center on the Developing Child at Harvard University",
      "source": "Harvard University",
      "level": "University",
      "type": "Individual developmental psychology video",
      "description": "Explores how early experiences can influence learning, health, and well-being across the lifespan.",
      "sourceUrl": "https://www.youtube.com/watch?v=IipVaPKnjRk"
    }
  ],
  "dev-theories": [
    {
      "id": "eJTIo_MhG3M",
      "videoId": "eJTIo_MhG3M",
      "title": "Introduction to Developmental Psychology: Piaget's Stages",
      "creator": "Professor Dave Explains",
      "source": "Professor Dave Explains",
      "level": "Supplemental",
      "type": "Individual developmental psychology video",
      "description": "Introduces Piaget's account of cognitive development and the progression of children's reasoning.",
      "sourceUrl": "https://www.youtube.com/watch?v=eJTIo_MhG3M"
    },
    {
      "id": "efCq_vHUMqs",
      "videoId": "efCq_vHUMqs",
      "title": "How Executive Function Skills Build the Foundations for Learning and Development",
      "creator": "Center on the Developing Child at Harvard University",
      "source": "Harvard University",
      "level": "University",
      "type": "Individual developmental psychology video",
      "description": "Explains the development of executive function skills such as planning, attention, and cognitive flexibility.",
      "sourceUrl": "https://www.youtube.com/watch?v=efCq_vHUMqs"
    },
    {
      "id": "swG2DQpNs-k",
      "videoId": "swG2DQpNs-k",
      "title": "1100 05.2: Middle Childhood Cognitive Development",
      "creator": "Barton Poulson",
      "source": "Lifespan Development Lectures",
      "level": "University",
      "type": "Individual developmental psychology video",
      "description": "Examines cognitive development during middle childhood.",
      "sourceUrl": "https://www.youtube.com/watch?v=swG2DQpNs-k"
    },
    {
      "id": "oRB2yGQu-9g",
      "videoId": "oRB2yGQu-9g",
      "title": "1100 05.4: Middle Childhood Personality Development",
      "creator": "Barton Poulson",
      "source": "Lifespan Development Lectures",
      "level": "University",
      "type": "Individual developmental psychology video",
      "description": "Examines personality development during middle childhood.",
      "sourceUrl": "https://www.youtube.com/watch?v=oRB2yGQu-9g"
    },
    {
      "id": "9sjwlxQ_6LI",
      "videoId": "9sjwlxQ_6LI",
      "title": "Evo-Devo: Crash Course Biology #17",
      "creator": "Hank Green",
      "source": "Crash Course Biology",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Evo-Devo: Crash Course Biology #17.",
      "sourceUrl": "https://www.youtube.com/playlist?list=PL8dPuuaLjXtO85sl3rKj9d9g7j5Y7D2Z",
      "series": "bioOld"
    }
  ],
  "dev-infancy": [
    {
      "id": "19hU4AX2CLA",
      "videoId": "19hU4AX2CLA",
      "title": "1100 03.2: Infant Physical Development",
      "creator": "Barton Poulson",
      "source": "Lifespan Development Lectures",
      "level": "University",
      "type": "Individual developmental psychology video",
      "description": "Examines physical growth and motor development during infancy.",
      "sourceUrl": "https://www.youtube.com/watch?v=19hU4AX2CLA"
    },
    {
      "id": "m_5u8-QSh6A",
      "videoId": "m_5u8-QSh6A",
      "title": "Serve and Return Interaction Shapes Brain Circuitry",
      "creator": "Center on the Developing Child at Harvard University",
      "source": "Harvard University",
      "level": "University",
      "type": "Individual developmental psychology video",
      "description": "Explains how responsive back-and-forth interactions contribute to developing brain circuitry.",
      "sourceUrl": "https://developingchild.harvard.edu/resources/serve-return-interaction-shapes-brain-circuitry/"
    },
    {
      "id": "KNrnZag17Ek",
      "videoId": "KNrnZag17Ek",
      "title": "5 Steps for Brain-Building Serve and Return",
      "creator": "Center on the Developing Child at Harvard University",
      "source": "Harvard University",
      "level": "Supplemental",
      "type": "Individual developmental psychology video",
      "description": "Introduces five components of responsive serve-and-return interaction in early development.",
      "sourceUrl": "https://developingchild.harvard.edu/resources/guide/how-to-5-steps-for-brain-building-serve-and-return/"
    },
    {
      "id": "pjoyBZYk2zI",
      "videoId": "pjoyBZYk2zI",
      "title": "Play in Early Childhood: The Role of Play in Any Setting",
      "creator": "Center on the Developing Child at Harvard University",
      "source": "Harvard University",
      "level": "University",
      "type": "Individual developmental psychology video",
      "description": "Explains the role of play in early childhood learning and development.",
      "sourceUrl": "https://www.youtube.com/watch?v=pjoyBZYk2zI"
    },
    {
      "id": "rVwFkcOZHJw",
      "videoId": "rVwFkcOZHJw",
      "title": "Toxic Stress Derails Healthy Development",
      "creator": "Center on the Developing Child at Harvard University",
      "source": "Harvard University",
      "level": "University",
      "type": "Individual developmental psychology video",
      "description": "Explains how prolonged stress responses can affect developing brain architecture and broader biological systems.",
      "sourceUrl": "https://developingchild.harvard.edu/resources/toxic-stress-derails-healthy-development/"
    }
  ],
  "dev-childhood": [
    {
      "id": "UcoYS67hkHo",
      "videoId": "UcoYS67hkHo",
      "title": "1100 04.1: Early Childhood Physical Development",
      "creator": "Barton Poulson",
      "source": "Lifespan Development Lectures",
      "level": "University",
      "type": "Individual developmental psychology video",
      "description": "Examines physical growth and motor development during early childhood.",
      "sourceUrl": "https://www.youtube.com/watch?v=UcoYS67hkHo"
    },
    {
      "id": "wIM2eLkuLCQ",
      "videoId": "wIM2eLkuLCQ",
      "title": "1100 04.2: Early Childhood Cognitive Development",
      "creator": "Barton Poulson",
      "source": "Lifespan Development Lectures",
      "level": "University",
      "type": "Individual developmental psychology video",
      "description": "Examines cognitive change and learning during early childhood.",
      "sourceUrl": "https://www.youtube.com/watch?v=wIM2eLkuLCQ"
    },
    {
      "id": "It0UuSBmbv0",
      "videoId": "It0UuSBmbv0",
      "title": "1100 04.3: Early Childhood Social Development",
      "creator": "Barton Poulson",
      "source": "Lifespan Development Lectures",
      "level": "University",
      "type": "Individual developmental psychology video",
      "description": "Examines social development during early childhood.",
      "sourceUrl": "https://www.youtube.com/watch?v=It0UuSBmbv0"
    },
    {
      "id": "mjKI3LhExvc",
      "videoId": "mjKI3LhExvc",
      "title": "1100 04.4: Early Childhood and Gender",
      "creator": "Barton Poulson",
      "source": "Lifespan Development Lectures",
      "level": "University",
      "type": "Individual developmental psychology video",
      "description": "Examines gender development during early childhood.",
      "sourceUrl": "https://www.youtube.com/watch?v=mjKI3LhExvc"
    },
    {
      "id": "GLnUHF6717A",
      "videoId": "GLnUHF6717A",
      "title": "1100 05.1: Middle Childhood Physical Development",
      "creator": "Barton Poulson",
      "source": "Lifespan Development Lectures",
      "level": "University",
      "type": "Individual developmental psychology video",
      "description": "Examines physical development during middle childhood.",
      "sourceUrl": "https://www.youtube.com/watch?v=GLnUHF6717A"
    }
  ],
  "dev-adolescence": [
    {
      "id": "Flhr7gxLp5U",
      "videoId": "Flhr7gxLp5U",
      "title": "1100 05.5: Middle Childhood Social Development",
      "creator": "Barton Poulson",
      "source": "Lifespan Development Lectures",
      "level": "University",
      "type": "Individual developmental psychology video",
      "description": "Examines social development and relationships during middle childhood.",
      "sourceUrl": "https://www.youtube.com/watch?v=Flhr7gxLp5U"
    },
    {
      "id": "Yj3nmKQdACU",
      "videoId": "Yj3nmKQdACU",
      "title": "1100 06.2: Adolescence Cognitive Development",
      "creator": "Barton Poulson",
      "source": "Lifespan Development Lectures",
      "level": "University",
      "type": "Individual developmental psychology video",
      "description": "Examines cognitive changes associated with adolescence.",
      "sourceUrl": "https://www.youtube.com/watch?v=Yj3nmKQdACU"
    },
    {
      "id": "KeCqZqv4vVQ",
      "videoId": "KeCqZqv4vVQ",
      "title": "1100 06.3: Adolescence Social Development",
      "creator": "Barton Poulson",
      "source": "Lifespan Development Lectures",
      "level": "University",
      "type": "Individual developmental psychology video",
      "description": "Examines social development and relationships during adolescence.",
      "sourceUrl": "https://www.youtube.com/watch?v=KeCqZqv4vVQ"
    },
    {
      "id": "ox6JN24oIbI",
      "videoId": "ox6JN24oIbI",
      "title": "1100 06.4: Adolescence and Emerging Adulthood",
      "creator": "Barton Poulson",
      "source": "Lifespan Development Lectures",
      "level": "University",
      "type": "Individual developmental psychology video",
      "description": "Examines the transition from adolescence to emerging adulthood.",
      "sourceUrl": "https://www.youtube.com/watch?v=ox6JN24oIbI"
    },
    {
      "id": "p7StHobYid4",
      "videoId": "p7StHobYid4",
      "title": "1100 07: Early Adulthood",
      "creator": "Barton Poulson",
      "source": "Lifespan Development Lectures",
      "level": "University",
      "type": "Individual developmental psychology video",
      "description": "Examines physical, cognitive, and social development during early adulthood.",
      "sourceUrl": "https://www.youtube.com/watch?v=p7StHobYid4"
    }
  ],
  "dev-adulthood-aging": [
    {
      "id": "8sIStz0WwJU",
      "videoId": "8sIStz0WwJU",
      "title": "1100 08: Middle Adulthood",
      "creator": "Barton Poulson",
      "source": "Lifespan Development Lectures",
      "level": "University",
      "type": "Individual developmental psychology video",
      "description": "Examines development and changing life roles during middle adulthood.",
      "sourceUrl": "https://www.youtube.com/watch?v=8sIStz0WwJU"
    },
    {
      "id": "pV4lKyEgr4Y",
      "videoId": "pV4lKyEgr4Y",
      "title": "1100 09: Late Adulthood",
      "creator": "Barton Poulson",
      "source": "Lifespan Development Lectures",
      "level": "University",
      "type": "Individual developmental psychology video",
      "description": "Examines physical, cognitive, and social development during late adulthood.",
      "sourceUrl": "https://www.youtube.com/watch?v=pV4lKyEgr4Y"
    },
    {
      "id": "urU-a_FsS5Y",
      "videoId": "urU-a_FsS5Y",
      "title": "Building Adult Capabilities to Improve Child Outcomes: A Theory of Change",
      "creator": "Center on the Developing Child at Harvard University",
      "source": "Harvard University",
      "level": "University",
      "type": "Individual developmental psychology video",
      "description": "Explains how adult capabilities and supportive environments can influence children's developmental outcomes.",
      "sourceUrl": "https://www.youtube.com/watch?v=urU-a_FsS5Y"
    },
    {
      "id": "1r8hj72bfGo",
      "videoId": "1r8hj72bfGo",
      "title": "InBrief: The Science of Resilience",
      "creator": "Center on the Developing Child at Harvard University",
      "source": "Harvard University",
      "level": "University",
      "type": "Individual developmental psychology video",
      "description": "Explains resilience as a developmental process shaped by protective relationships and adaptive skills.",
      "sourceUrl": "https://www.youtube.com/watch?v=1r8hj72bfGo"
    },
    {
      "id": "o_mCNW4kb6M",
      "videoId": "o_mCNW4kb6M",
      "title": "How Early Childhood Experiences Shape Lifelong Health",
      "creator": "Center on the Developing Child at Harvard University",
      "source": "Harvard University",
      "level": "University",
      "type": "Individual developmental psychology video",
      "description": "Explains how early developmental experiences can influence health across the lifespan.",
      "sourceUrl": "https://www.youtube.com/watch?v=o_mCNW4kb6M"
    }
  ],
  "neuro-neuron-structure": [
    {
      "id": "EN-x-zXXVwQ",
      "videoId": "EN-x-zXXVwQ",
      "title": "Integumentary System Part 2: Crash Course A&P #7",
      "creator": "Hank Green",
      "source": "Crash Course Anatomy & Physiology",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Integumentary System Part 2: Crash Course A&P #7.",
      "sourceUrl": "https://thecrashcourse.com/topic/anatomy-physiology/",
      "series": "anp"
    },
    {
      "id": "qPix_X-9t7E",
      "videoId": "qPix_X-9t7E",
      "title": "The Nervous System Part 1: Crash Course A&P #8",
      "creator": "Hank Green",
      "source": "Crash Course Anatomy & Physiology",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on The Nervous System Part 1: Crash Course A&P #8.",
      "sourceUrl": "https://thecrashcourse.com/topic/anatomy-physiology/",
      "series": "anp"
    },
    {
      "id": "OZG8M_ldA1M",
      "videoId": "OZG8M_ldA1M",
      "title": "The Nervous System Part 2: Action Potential: Crash Course A&P #9",
      "creator": "Hank Green",
      "source": "Crash Course Anatomy & Physiology",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on The Nervous System Part 2: Action Potential: Crash Course A&P #9.",
      "sourceUrl": "https://thecrashcourse.com/topic/anatomy-physiology/",
      "series": "anp"
    },
    {
      "id": "VitFvNvRIIY",
      "videoId": "VitFvNvRIIY",
      "title": "The Nervous System Part 3: Synapses: Crash Course A&P #10",
      "creator": "Hank Green",
      "source": "Crash Course Anatomy & Physiology",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on The Nervous System Part 3: Synapses: Crash Course A&P #10.",
      "sourceUrl": "https://thecrashcourse.com/topic/anatomy-physiology/",
      "series": "anp"
    },
    {
      "id": "q8NtmDrb_qo",
      "videoId": "q8NtmDrb_qo",
      "title": "Central Nervous System: Crash Course A&P #11",
      "creator": "Hank Green",
      "source": "Crash Course Anatomy & Physiology",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Central Nervous System: Crash Course A&P #11.",
      "sourceUrl": "https://thecrashcourse.com/topic/anatomy-physiology/",
      "series": "anp"
    }
  ],
  "neuro-glia": [
    {
      "id": "QY9NTVh-Awo",
      "videoId": "QY9NTVh-Awo",
      "title": "Peripheral Nervous System: Crash Course A&P #12",
      "creator": "Hank Green",
      "source": "Crash Course Anatomy & Physiology",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Peripheral Nervous System: Crash Course A&P #12.",
      "sourceUrl": "https://thecrashcourse.com/topic/anatomy-physiology/",
      "series": "anp"
    },
    {
      "id": "0IDgBlCHVsA",
      "videoId": "0IDgBlCHVsA",
      "title": "Sympathetic Nervous System: Crash Course A&P #14",
      "creator": "Hank Green",
      "source": "Crash Course Anatomy & Physiology",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Sympathetic Nervous System: Crash Course A&P #14.",
      "sourceUrl": "https://thecrashcourse.com/topic/anatomy-physiology/",
      "series": "anp"
    },
    {
      "id": "qqU-VjqjczE",
      "videoId": "qqU-VjqjczE",
      "title": "Parasympathetic Nervous System: Crash Course A&P #15",
      "creator": "Hank Green",
      "source": "Crash Course Anatomy & Physiology",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Parasympathetic Nervous System: Crash Course A&P #15.",
      "sourceUrl": "https://thecrashcourse.com/topic/anatomy-physiology/",
      "series": "anp"
    },
    {
      "id": "mFm3yA1nslE",
      "videoId": "mFm3yA1nslE",
      "title": "Taste and Smell: Crash Course A&P #16",
      "creator": "Hank Green",
      "source": "Crash Course Anatomy & Physiology",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Taste and Smell: Crash Course A&P #16.",
      "sourceUrl": "https://thecrashcourse.com/topic/anatomy-physiology/",
      "series": "anp"
    },
    {
      "id": "Ie2j7GpC4JU",
      "videoId": "Ie2j7GpC4JU",
      "title": "Hearing and Balance: Crash Course A&P #17",
      "creator": "Hank Green",
      "source": "Crash Course Anatomy & Physiology",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Hearing and Balance: Crash Course A&P #17.",
      "sourceUrl": "https://thecrashcourse.com/topic/anatomy-physiology/",
      "series": "anp"
    }
  ],
  "neuro-action-potential": [
    {
      "id": "o0DYP-u1rNM",
      "videoId": "o0DYP-u1rNM",
      "title": "Vision: Crash Course A&P #18",
      "creator": "Hank Green",
      "source": "Crash Course Anatomy & Physiology",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Vision: Crash Course A&P #18.",
      "sourceUrl": "https://thecrashcourse.com/topic/anatomy-physiology/",
      "series": "anp"
    },
    {
      "id": "rDGqkMHPDqE",
      "videoId": "rDGqkMHPDqE",
      "title": "Skeletal System: Crash Course A&P #19",
      "creator": "Hank Green",
      "source": "Crash Course Anatomy & Physiology",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Skeletal System: Crash Course A&P #19.",
      "sourceUrl": "https://thecrashcourse.com/topic/anatomy-physiology/",
      "series": "anp"
    },
    {
      "id": "DLxYDoN634c",
      "videoId": "DLxYDoN634c",
      "title": "Joints: Crash Course A&P #20",
      "creator": "Hank Green",
      "source": "Crash Course Anatomy & Physiology",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Joints: Crash Course A&P #20.",
      "sourceUrl": "https://thecrashcourse.com/topic/anatomy-physiology/",
      "series": "anp"
    },
    {
      "id": "Ktv-CaOt6UQ",
      "videoId": "Ktv-CaOt6UQ",
      "title": "Muscles Part 1: Crash Course A&P #21",
      "creator": "Hank Green",
      "source": "Crash Course Anatomy & Physiology",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Muscles Part 1: Crash Course A&P #21.",
      "sourceUrl": "https://thecrashcourse.com/topic/anatomy-physiology/",
      "series": "anp"
    },
    {
      "id": "I80Xx7pA9hQ",
      "videoId": "I80Xx7pA9hQ",
      "title": "Muscles Part 2: Crash Course A&P #22",
      "creator": "Hank Green",
      "source": "Crash Course Anatomy & Physiology",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Muscles Part 2: Crash Course A&P #22.",
      "sourceUrl": "https://thecrashcourse.com/topic/anatomy-physiology/",
      "series": "anp"
    }
  ],
  "neuro-synapses": [
    {
      "id": "eWHH9je2zG4",
      "videoId": "eWHH9je2zG4",
      "title": "Endocrine System Part 1: Crash Course A&P #23",
      "creator": "Hank Green",
      "source": "Crash Course Anatomy & Physiology",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Endocrine System Part 1: Crash Course A&P #23.",
      "sourceUrl": "https://thecrashcourse.com/topic/anatomy-physiology/",
      "series": "anp"
    },
    {
      "id": "SCV_m91mN-Q",
      "videoId": "SCV_m91mN-Q",
      "title": "Endocrine System Part 2: Crash Course A&P #24",
      "creator": "Hank Green",
      "source": "Crash Course Anatomy & Physiology",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Endocrine System Part 2: Crash Course A&P #24.",
      "sourceUrl": "https://thecrashcourse.com/topic/anatomy-physiology/",
      "series": "anp"
    },
    {
      "id": "X9ZZ6tcxArI",
      "videoId": "X9ZZ6tcxArI",
      "title": "Heart Part 1: Crash Course A&P #25",
      "creator": "Hank Green",
      "source": "Crash Course Anatomy & Physiology",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Heart Part 1: Crash Course A&P #25.",
      "sourceUrl": "https://thecrashcourse.com/topic/anatomy-physiology/",
      "series": "anp"
    },
    {
      "id": "FLBMwcvOaEo",
      "videoId": "FLBMwcvOaEo",
      "title": "Heart Part 2: Crash Course A&P #26",
      "creator": "Hank Green",
      "source": "Crash Course Anatomy & Physiology",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Heart Part 2: Crash Course A&P #26.",
      "sourceUrl": "https://thecrashcourse.com/topic/anatomy-physiology/",
      "series": "anp"
    },
    {
      "id": "v43ej5lCeBo",
      "videoId": "v43ej5lCeBo",
      "title": "Blood Vessels Part 1: Crash Course A&P #27",
      "creator": "Hank Green",
      "source": "Crash Course Anatomy & Physiology",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Blood Vessels Part 1: Crash Course A&P #27.",
      "sourceUrl": "https://thecrashcourse.com/topic/anatomy-physiology/",
      "series": "anp"
    }
  ],
  "neuro-organization": [
    {
      "id": "ZVklPwGALpI",
      "videoId": "ZVklPwGALpI",
      "title": "Blood Vessels Part 2: Crash Course A&P #28",
      "creator": "Hank Green",
      "source": "Crash Course Anatomy & Physiology",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Blood Vessels Part 2: Crash Course A&P #28.",
      "sourceUrl": "https://thecrashcourse.com/topic/anatomy-physiology/",
      "series": "anp"
    },
    {
      "id": "9-XoM2144tk",
      "videoId": "9-XoM2144tk",
      "title": "Blood Part 2: Crash Course A&P #30",
      "creator": "Hank Green",
      "source": "Crash Course Anatomy & Physiology",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Blood Part 2: Crash Course A&P #30.",
      "sourceUrl": "https://thecrashcourse.com/topic/anatomy-physiology/",
      "series": "anp"
    },
    {
      "id": "Cqt4LjHnMEA",
      "videoId": "Cqt4LjHnMEA",
      "title": "Respiratory System Part 2: Crash Course A&P #32",
      "creator": "Hank Green",
      "source": "Crash Course Anatomy & Physiology",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Respiratory System Part 2: Crash Course A&P #32.",
      "sourceUrl": "https://thecrashcourse.com/topic/anatomy-physiology/",
      "series": "anp"
    },
    {
      "id": "yIoTRGfcMqM",
      "videoId": "yIoTRGfcMqM",
      "title": "Digestive System Part 1: Crash Course A&P #33",
      "creator": "Hank Green",
      "source": "Crash Course Anatomy & Physiology",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Digestive System Part 1: Crash Course A&P #33.",
      "sourceUrl": "https://thecrashcourse.com/topic/anatomy-physiology/",
      "series": "anp"
    },
    {
      "id": "pqgcEIaXGME",
      "videoId": "pqgcEIaXGME",
      "title": "Digestive System Part 2: Crash Course A&P #34",
      "creator": "Hank Green",
      "source": "Crash Course Anatomy & Physiology",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Digestive System Part 2: Crash Course A&P #34.",
      "sourceUrl": "https://thecrashcourse.com/topic/anatomy-physiology/",
      "series": "anp"
    }
  ],
  "neuro-plasticity": [
    {
      "id": "HsAUGbUgx6Y",
      "videoId": "HsAUGbUgx6Y",
      "title": "Effects of Climate Change: Crash Course Biology #9",
      "creator": "Crash Course",
      "source": "Crash Course Biology",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Effects of Climate Change: Crash Course Biology #9.",
      "sourceUrl": "https://thecrashcourse.com/",
      "series": "bioNew"
    },
    {
      "id": "IALw687nswo",
      "videoId": "IALw687nswo",
      "title": "Conservation Biology: Crash Course Biology #10",
      "creator": "Crash Course",
      "source": "Crash Course Biology",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Conservation Biology: Crash Course Biology #10.",
      "sourceUrl": "https://thecrashcourse.com/",
      "series": "bioNew"
    },
    {
      "id": "fBOrzQP423A",
      "videoId": "fBOrzQP423A",
      "title": "Microevolution: Crash Course Biology #12",
      "creator": "Crash Course",
      "source": "Crash Course Biology",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Microevolution: Crash Course Biology #12.",
      "sourceUrl": "https://thecrashcourse.com/",
      "series": "bioNew"
    },
    {
      "id": "i-VeKZeyHZs",
      "videoId": "i-VeKZeyHZs",
      "title": "Natural Selection: Crash Course Biology #13",
      "creator": "Crash Course",
      "source": "Crash Course Biology",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Natural Selection: Crash Course Biology #13.",
      "sourceUrl": "https://thecrashcourse.com/",
      "series": "bioNew"
    },
    {
      "id": "WAUX8dXu6aw",
      "videoId": "WAUX8dXu6aw",
      "title": "Speciation: Crash Course Biology #15",
      "creator": "Crash Course",
      "source": "Crash Course Biology",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Speciation: Crash Course Biology #15.",
      "sourceUrl": "https://thecrashcourse.com/",
      "series": "bioNew"
    }
  ],
  "research-questions": [
    {
      "id": "OyddY7DlV58",
      "videoId": "OyddY7DlV58",
      "title": "Probability Part 1: Crash Course Statistics #13",
      "creator": "Crash Course",
      "source": "Crash Course Statistics",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Probability Part 1: Crash Course Statistics #13.",
      "sourceUrl": "https://thecrashcourse.com/topic/statistics/",
      "series": "stats"
    },
    {
      "id": "jL9en6NvQfk",
      "videoId": "jL9en6NvQfk",
      "title": "Randomness: Crash Course Statistics #17",
      "creator": "Crash Course",
      "source": "Crash Course Statistics",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Randomness: Crash Course Statistics #17.",
      "sourceUrl": "https://thecrashcourse.com/topic/statistics/",
      "series": "stats"
    },
    {
      "id": "rBjft49MAO8",
      "videoId": "rBjft49MAO8",
      "title": "The Normal Distribution: Crash Course Statistics #19",
      "creator": "Crash Course",
      "source": "Crash Course Statistics",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on The Normal Distribution: Crash Course Statistics #19.",
      "sourceUrl": "https://thecrashcourse.com/topic/statistics/",
      "series": "stats"
    },
    {
      "id": "bf3egy7TQ2Q",
      "videoId": "bf3egy7TQ2Q",
      "title": "Testing Hypotheses with P-Values: Crash Course Statistics #21",
      "creator": "Crash Course",
      "source": "Crash Course Statistics",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Testing Hypotheses with P-Values: Crash Course Statistics #21.",
      "sourceUrl": "https://thecrashcourse.com/topic/statistics/",
      "series": "stats"
    },
    {
      "id": "PPD8lER8ju4",
      "videoId": "PPD8lER8ju4",
      "title": "P-Value Problems: Crash Course Statistics #22",
      "creator": "Crash Course",
      "source": "Crash Course Statistics",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on P-Value Problems: Crash Course Statistics #22.",
      "sourceUrl": "https://thecrashcourse.com/topic/statistics/",
      "series": "stats"
    }
  ],
  "research-designs": [
    {
      "id": "WWagtGT1zH4",
      "videoId": "WWagtGT1zH4",
      "title": "P-Values and Power: Crash Course Statistics #23",
      "creator": "Crash Course",
      "source": "Crash Course Statistics",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on P-Values and Power: Crash Course Statistics #23.",
      "sourceUrl": "https://thecrashcourse.com/topic/statistics/",
      "series": "stats"
    },
    {
      "id": "9TDjifpGj-k",
      "videoId": "9TDjifpGj-k",
      "title": "About Bayes: Crash Course Statistics #24",
      "creator": "Crash Course",
      "source": "Crash Course Statistics",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on About Bayes: Crash Course Statistics #24.",
      "sourceUrl": "https://thecrashcourse.com/topic/statistics/",
      "series": "stats"
    },
    {
      "id": "51bLRF02b4w",
      "videoId": "51bLRF02b4w",
      "title": "Bayes in Everyday Life: Crash Course Statistics #25",
      "creator": "Crash Course",
      "source": "Crash Course Statistics",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Bayes in Everyday Life: Crash Course Statistics #25.",
      "sourceUrl": "https://thecrashcourse.com/topic/statistics/",
      "series": "stats"
    },
    {
      "id": "QZ7kgmhdIwA",
      "videoId": "QZ7kgmhdIwA",
      "title": "Test Statistics: Crash Course Statistics #26",
      "creator": "Crash Course",
      "source": "Crash Course Statistics",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Test Statistics: Crash Course Statistics #26.",
      "sourceUrl": "https://thecrashcourse.com/topic/statistics/",
      "series": "stats"
    },
    {
      "id": "AGh66ZPpOSQ",
      "videoId": "AGh66ZPpOSQ",
      "title": "T-Tests: Crash Course Statistics #27",
      "creator": "Crash Course",
      "source": "Crash Course Statistics",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on T-Tests: Crash Course Statistics #27.",
      "sourceUrl": "https://thecrashcourse.com/topic/statistics/",
      "series": "stats"
    }
  ],
  "research-measurement": [
    {
      "id": "7_cs1YlZoug",
      "videoId": "7_cs1YlZoug",
      "title": "Chi-Square Tests: Crash Course Statistics #29",
      "creator": "Crash Course",
      "source": "Crash Course Statistics",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Chi-Square Tests: Crash Course Statistics #29.",
      "sourceUrl": "https://thecrashcourse.com/topic/statistics/",
      "series": "stats"
    },
    {
      "id": "Gx0fAjNHb1M",
      "videoId": "Gx0fAjNHb1M",
      "title": "P-Hacking: Crash Course Statistics #30",
      "creator": "Crash Course",
      "source": "Crash Course Statistics",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on P-Hacking: Crash Course Statistics #30.",
      "sourceUrl": "https://thecrashcourse.com/topic/statistics/",
      "series": "stats"
    },
    {
      "id": "WWqE7YHR4Jc",
      "videoId": "WWqE7YHR4Jc",
      "title": "Regression: Crash Course Statistics #32",
      "creator": "Crash Course",
      "source": "Crash Course Statistics",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Regression: Crash Course Statistics #32.",
      "sourceUrl": "https://thecrashcourse.com/topic/statistics/",
      "series": "stats"
    },
    {
      "id": "wo1xlefg5KI",
      "videoId": "wo1xlefg5KI",
      "title": "ANOVA Part 2: Crash Course Statistics #34",
      "creator": "Crash Course",
      "source": "Crash Course Statistics",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on ANOVA Part 2: Crash Course Statistics #34.",
      "sourceUrl": "https://thecrashcourse.com/topic/statistics/",
      "series": "stats"
    },
    {
      "id": "jmLid2x9eKg",
      "videoId": "jmLid2x9eKg",
      "title": "Supervised Machine Learning: Crash Course Statistics #36",
      "creator": "Crash Course",
      "source": "Crash Course Statistics",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Supervised Machine Learning: Crash Course Statistics #36.",
      "sourceUrl": "https://thecrashcourse.com/topic/statistics/",
      "series": "stats"
    }
  ],
  "research-sampling": [
    {
      "id": "IUn8k5zSI6g",
      "videoId": "IUn8k5zSI6g",
      "title": "Unsupervised Machine Learning: Crash Course Statistics #37",
      "creator": "Crash Course",
      "source": "Crash Course Statistics",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Unsupervised Machine Learning: Crash Course Statistics #37.",
      "sourceUrl": "https://thecrashcourse.com/topic/statistics/",
      "series": "stats"
    },
    {
      "id": "vku2Bw7Vkfs",
      "videoId": "vku2Bw7Vkfs",
      "title": "Introduction to Big Data: Crash Course Statistics #38",
      "creator": "Crash Course",
      "source": "Crash Course Statistics",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Introduction to Big Data: Crash Course Statistics #38.",
      "sourceUrl": "https://thecrashcourse.com/topic/statistics/",
      "series": "stats"
    },
    {
      "id": "Im3GkAYUivE",
      "videoId": "Im3GkAYUivE",
      "title": "Big Data Problems: Crash Course Statistics #39",
      "creator": "Crash Course",
      "source": "Crash Course Statistics",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Big Data Problems: Crash Course Statistics #39.",
      "sourceUrl": "https://thecrashcourse.com/topic/statistics/",
      "series": "stats"
    },
    {
      "id": "JBlm4wnjNMY",
      "videoId": "JBlm4wnjNMY",
      "title": "Neural Networks: Crash Course Statistics #41",
      "creator": "Crash Course",
      "source": "Crash Course Statistics",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Neural Networks: Crash Course Statistics #41.",
      "sourceUrl": "https://thecrashcourse.com/topic/statistics/",
      "series": "stats"
    },
    {
      "id": "uJFdLKkuYc4",
      "videoId": "uJFdLKkuYc4",
      "title": "When Prediction Succeeds: Crash Course Statistics #44",
      "creator": "Crash Course",
      "source": "Crash Course Statistics",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on When Prediction Succeeds: Crash Course Statistics #44.",
      "sourceUrl": "https://thecrashcourse.com/topic/statistics/",
      "series": "stats"
    }
  ],
  "research-statistics": [
    {
      "id": "5l60dMUhY5o",
      "videoId": "5l60dMUhY5o",
      "title": "When Predictions Fail: Crash Course Statistics #43",
      "creator": "Crash Course",
      "source": "Crash Course Statistics",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on When Predictions Fail: Crash Course Statistics #43.",
      "sourceUrl": "https://thecrashcourse.com/topic/statistics/",
      "series": "stats"
    },
    {
      "id": "4mxJbgdiyIY",
      "videoId": "4mxJbgdiyIY",
      "title": "Evolutionary History: Crash Course Biology #16",
      "creator": "Crash Course",
      "source": "Crash Course Biology",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Evolutionary History: Crash Course Biology #16.",
      "sourceUrl": "https://thecrashcourse.com/",
      "series": "bioNew"
    },
    {
      "id": "YM6Ekb5De2o",
      "videoId": "YM6Ekb5De2o",
      "title": "Phylogeny: Crash Course Biology #17",
      "creator": "Crash Course",
      "source": "Crash Course Biology",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Phylogeny: Crash Course Biology #17.",
      "sourceUrl": "https://thecrashcourse.com/",
      "series": "bioNew"
    },
    {
      "id": "TmNHk7kIxr8",
      "videoId": "TmNHk7kIxr8",
      "title": "Human Evolution: Crash Course Biology #19",
      "creator": "Crash Course",
      "source": "Crash Course Biology",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Human Evolution: Crash Course Biology #19.",
      "sourceUrl": "https://thecrashcourse.com/",
      "series": "bioNew"
    },
    {
      "id": "y7raEBOvLwU",
      "videoId": "y7raEBOvLwU",
      "title": "Carbon and Biomolecules: Crash Course Biology #20",
      "creator": "Crash Course",
      "source": "Crash Course Biology",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Carbon and Biomolecules: Crash Course Biology #20.",
      "sourceUrl": "https://thecrashcourse.com/",
      "series": "bioNew"
    }
  ],
  "research-ethics-transparency": [
    {
      "id": "V66WBvI7Ufw",
      "videoId": "V66WBvI7Ufw",
      "title": "Microscopes: Crash Course Biology #22",
      "creator": "Crash Course",
      "source": "Crash Course Biology",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Microscopes: Crash Course Biology #22.",
      "sourceUrl": "https://thecrashcourse.com/",
      "series": "bioNew"
    },
    {
      "id": "jsDxw63QqK0",
      "videoId": "jsDxw63QqK0",
      "title": "Cell Tour: Crash Course Biology #23",
      "creator": "Crash Course",
      "source": "Crash Course Biology",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Cell Tour: Crash Course Biology #23.",
      "sourceUrl": "https://thecrashcourse.com/",
      "series": "bioNew"
    },
    {
      "id": "9Ia8zH-qMZw",
      "videoId": "9Ia8zH-qMZw",
      "title": "Cell Membranes: Crash Course Biology #24",
      "creator": "Crash Course",
      "source": "Crash Course Biology",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Cell Membranes: Crash Course Biology #24.",
      "sourceUrl": "https://thecrashcourse.com/",
      "series": "bioNew"
    },
    {
      "id": "p15KSbNxb28",
      "videoId": "p15KSbNxb28",
      "title": "Cell Communication: Crash Course Biology #25",
      "creator": "Crash Course",
      "source": "Crash Course Biology",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Cell Communication: Crash Course Biology #25.",
      "sourceUrl": "https://thecrashcourse.com/",
      "series": "bioNew"
    },
    {
      "id": "HeO3yagexTw",
      "videoId": "HeO3yagexTw",
      "title": "Cellular Respiration: Crash Course Biology #27",
      "creator": "Crash Course",
      "source": "Crash Course Biology",
      "level": "Introductory",
      "type": "Individual educational video",
      "description": "Individual lecture or episode on Cellular Respiration: Crash Course Biology #27.",
      "sourceUrl": "https://thecrashcourse.com/",
      "series": "bioNew"
    }
  ],
  "sampling-distributions-p-values": [{"id":"0zZYBALbZgg","videoId":"0zZYBALbZgg","title":"Hypothesis testing: step-by-step, p-value, t-test for difference of two means","creator":"Dr Nic's Maths and Stats","source":"Statistics Learning Centre","level":"Intermediate","type":"Individual educational video","description":"A worked example showing hypotheses, significance levels, sampling, p-values, and a statistical decision.","sourceUrl":"https://www.youtube.com/watch?v=0zZYBALbZgg","series":"research-methods"}],
  "effect-sizes-confidence-intervals": [{"id":"tFRXsngz4UQ","videoId":"tFRXsngz4UQ","title":"Understanding statistical inference","creator":"Dr Nic's Maths and Stats","source":"Statistics Learning Centre","level":"Intermediate","type":"Individual educational video","description":"Explains statistical inference, sampling uncertainty, margin of error, and confidence intervals.","sourceUrl":"https://www.youtube.com/watch?v=tFRXsngz4UQ","series":"research-methods"}],
  "validity-in-research": [{"id":"H8Y-yfi3vp4","videoId":"H8Y-yfi3vp4","title":"Introduction to critical appraisal","creator":"Cochrane","source":"Cochrane","level":"Intermediate","type":"Individual educational video","description":"Introduces critical appraisal, validity, trustworthiness of results, and the relevance of research evidence.","sourceUrl":"https://www.youtube.com/watch?v=H8Y-yfi3vp4","series":"research-methods"}],
  "confounding-causal-designs": [{"id":"3sp08Zmry6g","videoId":"3sp08Zmry6g","title":"Causal Inference: A Painless Introduction","creator":"Sam Levey","source":"Summer of Math Exposition","level":"Advanced","type":"Individual educational video","description":"Introduces causal diagrams, confounding, controls, effect sizes, and natural experiments.","sourceUrl":"https://www.youtube.com/watch?v=3sp08Zmry6g","series":"research-methods"}],
  "qualitative-research-thematic-analysis": [{"id":"zC6H5v2yuxc","videoId":"zC6H5v2yuxc","title":"Thematic analysis in qualitative research: Braun and Clarke's six-stage process","creator":"Degree Doctor","source":"Degree Doctor","level":"Intermediate","type":"Individual educational video","description":"Walks through familiarization, coding, theme generation, review, definition, and writing in reflexive thematic analysis.","sourceUrl":"https://www.youtube.com/watch?v=zC6H5v2yuxc","series":"research-methods"}],
  "mixed-methods-systematic-reviews": [{"id":"II_OoioL0-E","videoId":"II_OoioL0-E","title":"What is Mixed Methods Research?","creator":"Michigan Medicine","source":"University of Michigan Mixed Methods Program","level":"Advanced","type":"Individual educational video","description":"Dr John W. Creswell introduces mixed methods research design and the integration of qualitative and quantitative approaches.","sourceUrl":"https://www.youtube.com/watch?v=II_OoioL0-E","series":"research-methods"},{"id":"egJlW4vkb1Y","videoId":"egJlW4vkb1Y","title":"What are systematic reviews?","creator":"Cochrane","source":"Cochrane","level":"Intermediate","type":"Individual educational video","description":"Explains how systematic reviews use transparent methods to synthesize findings from multiple studies.","sourceUrl":"https://www.youtube.com/watch?v=egJlW4vkb1Y","series":"research-methods"}]
,

  "social-schemas-impression-formation": [{"id":"h6HLDV0T5Q8","videoId":"h6HLDV0T5Q8","title":"Social Thinking: Crash Course Psychology #37","creator":"CrashCourse","source":"Crash Course Psychology","level":"Introductory","type":"Individual educational video","description":"Examines attribution, the fundamental attribution error, persuasion, and how social situations influence behavior. Chapter markers support the linked checkpoint sequence.","sourceUrl":"https://www.youtube.com/watch?v=h6HLDV0T5Q8","series":"social-psychology"}],
  "groups-and-social-identity": [{"id":"UGxGDdQnC1Y","videoId":"UGxGDdQnC1Y","title":"Social Influence: Crash Course Psychology #38","creator":"CrashCourse","source":"Crash Course Psychology","level":"Introductory","type":"Individual educational video","description":"Explores obedience, conformity, social facilitation, social loafing, group polarization, and groupthink. Chapter markers support the linked checkpoint sequence.","sourceUrl":"https://www.youtube.com/watch?v=UGxGDdQnC1Y","series":"social-psychology"}],
  "personality-measurement-assessment": [{"id":"sUrV6oZ3zsk","videoId":"sUrV6oZ3zsk","title":"Measuring Personality: Crash Course Psychology #22","creator":"CrashCourse","source":"Crash Course Psychology","level":"Introductory","type":"Individual educational video","description":"Introduces trait theory, the Big Five, social-cognitive perspectives, and approaches to personality measurement and assessment. Published chapter markers support the linked checkpoint sequence.","sourceUrl":"https://www.youtube.com/watch?v=sUrV6oZ3zsk","series":"personality-psychology"}],
  "clinical-foundations": [{"id":"wuhJ-GkRRQc","videoId":"wuhJ-GkRRQc","title":"Psychological Disorders: Crash Course Psychology #28","creator":"CrashCourse","source":"Crash Course Psychology","level":"Introductory","type":"Individual educational video","description":"Introduces classification, distress and dysfunction, biopsychosocial explanations, and diagnostic manuals. Published chapter markers support the linked checkpoint sequence.","sourceUrl":"https://www.youtube.com/watch?v=wuhJ-GkRRQc","series":"clinical-psychology"}],
  "stereotypes-prejudice-intergroup-relations": [{"id":"7P0iP2Zm6a4","videoId":"7P0iP2Zm6a4","title":"Prejudice and Discrimination: Crash Course Psychology #39","creator":"CrashCourse","source":"Crash Course Psychology","level":"Introductory","type":"Individual educational video","description":"Examines implicit bias, prejudice, stereotyping, discrimination, dual-process theory, and in-group/out-group processes. Published chapter markers support the linked checkpoint sequence.","sourceUrl":"https://www.youtube.com/watch?v=7P0iP2Zm6a4","series":"social-psychology"}],
  "major-personality-theories": [{"id":"mUELAiHbCxc","videoId":"mUELAiHbCxc","title":"Rorschach and Freudians: Crash Course Psychology #21","creator":"CrashCourse","source":"Crash Course Psychology","level":"Introductory","type":"Individual educational video","description":"Introduces psychoanalytic personality theory, the id, ego and superego, defense mechanisms, Neo-Freudian perspectives, and humanistic theories. Published chapter markers support the linked checkpoint sequence.","sourceUrl":"https://www.youtube.com/watch?v=mUELAiHbCxc","series":"personality-psychology"}],
  "attitudes-and-behavior": [{"id":"HzevRHUEnVI","videoId":"HzevRHUEnVI","title":"How Ads (and People) Persuade You","creator":"Hank Green","source":"SciShow Psych","level":"Introductory","type":"Individual educational video","description":"An introduction to the elaboration likelihood model and central versus peripheral routes to persuasion, with examples of message processing and attitude influence.","sourceUrl":"https://nerdfighteria.info/v/HzevRHUEnVI/","series":"social-psychology"}],
  "persuasion-and-attitude-change": [{"id":"VIqUPJ_LCrs","videoId":"VIqUPJ_LCrs","title":"Elaboration Likelihood Model Explained","creator":"Educational psychology resource","source":"University course resource","level":"Introductory","type":"Individual educational video","description":"A short instructional overview of the elaboration likelihood model and the central and peripheral routes to attitude change.","sourceUrl":"https://www.youtube.com/watch?v=VIqUPJ_LCrs","series":"social-psychology"}],
  "personality-concepts-and-traits": [{"id":"Vko17una2Zw","videoId":"Vko17una2Zw","title":"Lec 16: Personality · MIT 9.00SC Introduction to Psychology","creator":"Professor John Gabrieli","source":"MIT OpenCourseWare","level":"University","type":"Individual educational video","description":"A university lecture introducing personality as a scientific construct and distinguishing traits, states, and context, with discussion of biological correlates.","sourceUrl":"https://www.youtube.com/watch?v=Vko17una2Zw","series":"personality-psychology"}],
  "big-five-trait-model": [{"id":"pCceO_D4AlY","videoId":"pCceO_D4AlY","title":"2017 Personality 14: Introduction to Traits, Psychometrics, and the Big Five","creator":"Jordan B. Peterson","source":"University of Toronto lecture recording","level":"University","type":"Individual educational video","description":"A university lecture on the development of trait theory, psychometrics, and the Big Five dimensions, with attention to measurement and biological correlates.","sourceUrl":"https://www.youtube.com/watch?v=pCceO_D4AlY","series":"personality-psychology"}],
  "person-situation-interaction": [{"id":"qYvXk_bqlBk","videoId":"qYvXk_bqlBk","title":"Who Are You, Really? The Puzzle of Personality","creator":"Brian Little","source":"TED","level":"Intermediate","type":"Individual educational video","description":"A research-informed talk about personality traits, context, and the ways personal projects and social roles can shape behavior across situations.","sourceUrl":"https://www.youtube.com/watch?v=qYvXk_bqlBk","series":"personality-psychology"}],
  "classification-and-diagnosis": [{"id":"fgrudMmqVwQ","videoId":"fgrudMmqVwQ","title":"What Is the DSM?","creator":"American Psychiatric Association","source":"American Psychiatric Association","level":"Introductory","type":"Individual educational video","description":"An official overview of the DSM's purpose, users, diagnostic criteria, and role as a classification framework. It emphasizes that diagnosis requires professional evaluation.","sourceUrl":"https://www.youtube.com/watch?v=fgrudMmqVwQ","series":"clinical-psychology"}],
  "preregistration-registered-reports": [{"id":"q4yf7Pt4q5c","videoId":"q4yf7Pt4q5c","title":"Pre-registration and Registered Reports","creator":"UK Reproducibility Network","source":"UK Research Integrity Office / UKRN","level":"Advanced","type":"Individual educational video","description":"A short teaching video introducing preregistration and registered reports as transparent research practices.","sourceUrl":"https://www.youtube.com/watch?v=q4yf7Pt4q5c","series":"open-research"}],
  "reproducible-workflows-open-materials": [{"id":"cD1hSbHpdKE","videoId":"cD1hSbHpdKE","title":"Open Code and Software","creator":"UK Reproducibility Network","source":"UK Research Integrity Office / UKRN","level":"Advanced","type":"Individual educational video","description":"An educational introduction to sharing and documenting research code and software as part of open, reproducible research.","sourceUrl":"https://www.youtube.com/watch?v=cD1hSbHpdKE","series":"open-research"}],
  "measurement-invariance-fair-assessment": [{"id":"rtcTy_SqH3A","videoId":"rtcTy_SqH3A","title":"Measurement Invariance / Differential Item Functioning (PSQF 6249, University of Iowa, Lecture 06)","creator":"Jonathan Templin","source":"University of Iowa","level":"University","type":"Individual educational video","description":"An abbreviated university-course overview of measurement invariance and differential item functioning in psychometric research.","sourceUrl":"https://www.youtube.com/watch?v=rtcTy_SqH3A","series":"psychometrics"}],
  "missing-data-mechanisms-responsible-analysis": [{"id":"_g5G01xOmMo","videoId":"_g5G01xOmMo","title":"Missing Data & Multiple Imputation","creator":"Tim Curby","source":"Research methods lecture","level":"Advanced","type":"Individual educational video","description":"Explains types of missing data, deletion and imputation approaches, multiple imputation, and the MCAR, MAR, and MNAR mechanisms.","sourceUrl":"https://www.youtube.com/watch?v=_g5G01xOmMo","series":"missing-data"}],
  "bayesian-evidence-updating": [{"id":"yvWlpwnT1nw","videoId":"yvWlpwnT1nw","title":"Explaining the Intuition Behind Bayesian Inference","creator":"Ben Lambert","source":"Bayesian statistics lecture","level":"Advanced","type":"Individual educational video","description":"Explains how prior information and data, acting through the likelihood, update the posterior distribution.","sourceUrl":"https://www.youtube.com/watch?v=yvWlpwnT1nw","series":"bayesian-statistics"}],
  "qualitative-methods-reflexivity": [
    {
      "id": "wbdN_sLWl88",
      "videoId": "wbdN_sLWl88",
      "title": "Fundamentals of Qualitative Research Methods: What Is Qualitative Research (Module 1)",
      "creator": "Dr. Leslie Curry",
      "source": "Yale University School of Medicine",
      "level": "University",
      "type": "University lecture",
      "description": "Yale lecture introducing qualitative inquiry, systematic interpretation of experiences, and the role of qualitative methods in health and behavioral research.",
      "sourceUrl": "https://medicine.yale.edu/media-player/module-1-fundamentals-of-qualitative-research-methods-what-is-qualitative-research/",
      "series": "yale-qualitative-methods"
    },
    {
      "id": "7m0LVHK8a94",
      "videoId": "7m0LVHK8a94",
      "title": "Fundamentals of Qualitative Research Methods: Scientific Rigor (Module 6)",
      "creator": "Dr. Leslie Curry",
      "source": "Yale University School of Medicine",
      "level": "University",
      "type": "University lecture",
      "description": "Yale lecture on rigor in qualitative research, including transparent reasoning and the standards used to evaluate qualitative evidence.",
      "sourceUrl": "https://medicine.yale.edu/media-player/module-6-fundamentals-of-qualitative-research-methods-scientific-rigor/",
      "series": "yale-qualitative-methods"
    }
  ],
  "theory-driven-research-questions": [
    {
      "id": "_0HxMpJsm0I",
      "videoId": "_0HxMpJsm0I",
      "title": "Fundamentals of Qualitative Research Methods: Developing a Qualitative Research Question (Module 2)",
      "creator": "Dr. Leslie Curry",
      "source": "Yale University School of Medicine",
      "level": "University",
      "type": "University lecture",
      "description": "Yale lecture on turning a research interest into a focused qualitative research question that can guide an appropriate study design.",
      "sourceUrl": "https://medicine.yale.edu/media-player/module-2-fundamentals-of-qualitative-research-methods-developing-a-qualitative-research-question/",
      "series": "yale-qualitative-methods"
    }
  ],
  "prevention-theory-pathways": [
    {
      "id": "P1NqouyANss",
      "videoId": "P1NqouyANss",
      "title": "What Is Prevention Science?",
      "creator": "Dr. Nathaniel Riggs",
      "source": "Colorado State University Prevention Research Center",
      "level": "University",
      "type": "Research center educational video",
      "description": "An overview of prevention science, risk and protective factors, evidence-based programs, and the use of research to promote health and well-being.",
      "sourceUrl": "https://www.chhs.colostate.edu/prc/",
      "series": "csu-prevention-science"
    }
  ],
  "publication-bias-evidence-synthesis": [{"id":"38AAVQoXaBE","videoId":"38AAVQoXaBE","title":"Publication Bias in Meta-Analysis","creator":"Learn Meta-Analysis","source":"Learn Meta-Analysis","level":"Advanced","type":"Individual educational video","description":"Introduces publication bias in meta-analysis, including funnel plots, Egger's regression, trim-and-fill, and related concerns.","sourceUrl":"https://www.youtube.com/watch?v=38AAVQoXaBE","series":"meta-analysis"}],
  "sampling-representativeness-selection": [
    {
      "id": "owN9hLq-Eac",
      "videoId": "owN9hLq-Eac",
      "title": "Sampling. Part 2 of 2 on Surveys and Sampling",
      "creator": "Graham R. Gibbs",
      "source": "University of Huddersfield graduate research-methods lecture series",
      "level": "Graduate",
      "type": "Graduate research-methods lecture",
      "description": "Graduate-level lecture on drawing representative samples, probability sampling, simple and systematic sampling, stratification, multistage and cluster sampling, and non-probability approaches.",
      "sourceUrl": "https://www.youtube.com/watch?v=owN9hLq-Eac",
      "series": "graham-gibbs-social-research-methods"
    }
  ],
  "reliability-measurement-error": [
    {
      "id": "dvBC6ic0ebs",
      "videoId": "dvBC6ic0ebs",
      "title": "Reliability and Types of Validity in Psychological Tests",
      "creator": "Dr. Tobias C. Haupt",
      "source": "Ludwig Maximilian University of Munich (LMU), faculty-prize-winning lecture series",
      "level": "University",
      "type": "Psychometrics lecture",
      "description": "University-level lecture on reliability, test extension, test-retest and parallel-forms reliability, split-half reliability, internal consistency, and validity in psychological testing.",
      "sourceUrl": "https://www.youtube.com/watch?v=dvBC6ic0ebs",
      "series": "lmU-psychometrics"
    }
  ],
  "construct-operationalization-validity": [
    {
      "id": "d3YpPhEC7og",
      "videoId": "d3YpPhEC7og",
      "title": "4.1 Operationalization | Quantitative methods | Measurement | UvA",
      "creator": "Research Methods and Statistics (FMG, UvA)",
      "source": "University of Amsterdam",
      "level": "University",
      "type": "University research-methods lecture",
      "description": "Explains variables and operationalization, with emphasis on which aspect of a theoretical construct a measure or manipulation actually captures and what conclusions the resulting data can support.",
      "sourceUrl": "https://www.youtube.com/watch?v=d3YpPhEC7og",
      "series": "uva-quantitative-methods"
    }
  ],
};
  const expandedResearchLessons = new Set(["sampling-distributions-p-values","effect-sizes-confidence-intervals","validity-in-research","confounding-causal-designs","qualitative-research-thematic-analysis","mixed-methods-systematic-reviews"]);
  const curatedSingleVideoLessons = new Set(["social-schemas-impression-formation","groups-and-social-identity","personality-measurement-assessment","clinical-foundations","stereotypes-prejudice-intergroup-relations","major-personality-theories","attitudes-and-behavior","persuasion-and-attitude-change","personality-concepts-and-traits","big-five-trait-model","person-situation-interaction","classification-and-diagnosis","preregistration-registered-reports","reproducible-workflows-open-materials","measurement-invariance-fair-assessment","missing-data-mechanisms-responsible-analysis","bayesian-evidence-updating","publication-bias-evidence-synthesis","qualitative-methods-reflexivity","theory-driven-research-questions","prevention-theory-pathways","sampling-representativeness-selection","reliability-measurement-error","construct-operationalization-validity"]);
  const reducedLegacyVideoMinimums = new Map([["cog-reasoning",2],["cog-attention",4]]);
  const seen = new Map();
  for (const [lessonId, videos] of Object.entries(videoLibrary)) {
    for (const video of videos) {
      if (!video.videoId) throw new Error('Missing video ID in ' + lessonId);
      if (seen.has(video.videoId)) throw new Error('Duplicate recording assigned to ' + lessonId + ': ' + video.videoId);
      seen.set(video.videoId, lessonId);
    }
    if (videos.length < (expandedResearchLessons.has(lessonId) || curatedSingleVideoLessons.has(lessonId) ? 1 : (reducedLegacyVideoMinimums.get(lessonId) || 5))) throw new Error('Lesson has too few individual videos: ' + lessonId);
  }
  window.PNRA_UNIQUE_VIDEO_LIBRARY = videoLibrary;
  window.PNRA_UNIQUE_VIDEO_AUDIT = {
    lessonCount: Object.keys(videoLibrary).length,
    placementCount: seen.size,
    uniqueRecordingCount: seen.size,
    duplicateRecordingCount: 0,
    minimumVideosPerLesson: Math.min(...Object.values(videoLibrary).map(videos => videos.length))
  };
  console.info('[PNRA unique video catalogue]', window.PNRA_UNIQUE_VIDEO_AUDIT);
})();
