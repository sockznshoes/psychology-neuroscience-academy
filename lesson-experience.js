
"use strict";

/*
 * Psychology & Neuroscience Research Academy
 * Lesson Assessment Engine
 * Version: 1.0.0
 *
 * Features:
 * - Lesson-specific question banks
 * - Multiple-question assessments
 * - Immediate answer feedback
 * - Explanations for every question
 * - Score and percentage calculations
 * - Assessment retakes
 * - Persistent assessment history
 * - Integration with the Practice lesson tab
 * - Expandable question architecture
 */

(() => {
  const MODULE_ID = "pnra-lesson-quizzes";
  const STORAGE_KEY = "pnra_lesson_quiz_results_v1";

  const lessonTitleMap = {
    "The Origins of Psychological Inquiry": "origins",
    "The Development of Experimental Psychology": "physiology",
    "Psychology as a Scientific Discipline": "scientific-method",
    "Structuralism and Functionalism": "structuralism-functionalism",
    "Behaviorism and Learning": "behaviorism",
    "Gestalt, Psychoanalytic, and Humanistic Psychology":
      "gestalt-psychoanalytic-humanistic",
    "The Cognitive Revolution": "cognitive-revolution",
    "Contemporary Perspectives": "modern-perspectives",
    "Levels of Analysis": "levels-analysis",
    "Research Ethics and Replication": "ethics-replication"
  };

  const questionBanks = {
    "origins": [
      {
        question: "Which statement best describes the subject matter of psychology?",
        options: [
          "The study of behavior and mental processes",
          "The study of biological structures alone",
          "The study of social institutions exclusively",
          "The study of philosophical arguments without empirical investigation"
        ],
        answer: 0,
        explanation: "Psychology scientifically investigates behavior and mental processes, drawing on multiple levels of explanation."
      },
      {
        question: "What most clearly distinguishes modern scientific psychology?",
        options: [
          "Its reliance on personal intuition",
          "Its use of systematic empirical investigation",
          "Its rejection of biological explanations",
          "Its exclusive focus on conscious experience"
        ],
        answer: 1,
        explanation: "Modern psychology uses systematic observation, measurement, research methods, and evidence to evaluate explanations."
      },
      {
        question: "Why is psychology considered interdisciplinary?",
        options: [
          "It avoids collaboration with other sciences",
          "It studies only the nervous system",
          "It draws on multiple disciplines to understand complex phenomena",
          "It uses identical methods in every research area"
        ],
        answer: 2,
        explanation: "Psychological questions often require insights from biology, neuroscience, sociology, philosophy, and other disciplines."
      },
      {
        question: "Which approach provides the strongest basis for evaluating a scientific psychological claim?",
        options: [
          "Accepting a claim because it sounds reasonable",
          "Relying on a single personal experience",
          "Evaluating relevant empirical evidence and research methods",
          "Assuming that an established belief cannot be challenged"
        ],
        answer: 2,
        explanation: "Scientific claims should be evaluated through evidence, methodological quality, and the possibility of independent scrutiny."
      },
      {
        question: "What is the primary purpose of studying psychology's historical development?",
        options: [
          "To identify how questions, theories, and methods have changed",
          "To establish that older theories are always correct",
          "To eliminate the need for contemporary research",
          "To prove that psychology has one universal explanation"
        ],
        answer: 0,
        explanation: "Historical study reveals how psychological ideas developed and how scientific methods and explanations changed over time."
      }
    ],

    "physiology": [
      {
        question: "What does biological psychology investigate?",
        options: [
          "The relationship between biological processes and behavior",
          "The classification of literary genres",
          "The history of political institutions",
          "The structure of economic markets"
        ],
        answer: 0,
        explanation: "Biological psychology investigates how nervous system activity, genetics, hormones, and other biological processes relate to behavior and mental activity."
      },
      {
        question: "Which structure is primarily responsible for transmitting information through the nervous system?",
        options: [
          "Neuron",
          "Alveolus",
          "Platelet",
          "Osteocyte"
        ],
        answer: 0,
        explanation: "Neurons are specialized cells that receive, process, and transmit information through electrical and chemical signaling."
      },
      {
        question: "What is the central function of the central nervous system?",
        options: [
          "Producing digestive enzymes",
          "Processing information and coordinating responses",
          "Transporting oxygen in the bloodstream",
          "Regulating bone growth exclusively"
        ],
        answer: 1,
        explanation: "The central nervous system, consisting of the brain and spinal cord, processes information and coordinates many bodily and behavioral responses."
      },
      {
        question: "Which statement best describes communication between neurons?",
        options: [
          "Neurons communicate exclusively through direct physical contact",
          "Neurons communicate through electrical and chemical processes",
          "Neurons communicate only through hormones in the bloodstream",
          "Neurons do not exchange information"
        ],
        answer: 1,
        explanation: "Neural communication involves electrical signaling within neurons and chemical signaling at many synapses."
      },
      {
        question: "Why is studying physiology relevant to psychological research?",
        options: [
          "It demonstrates that environmental influences never matter",
          "It helps researchers investigate biological contributions to behavior",
          "It replaces the need to study cognition",
          "It establishes that all behavior has one biological cause"
        ],
        answer: 1,
        explanation: "Physiological research helps explain biological contributions while allowing psychological and environmental influences to be considered."
      }
    ],

    "scientific-method": [
      {
        question: "What is an operational definition?",
        options: [
          "A general opinion about a research topic",
          "A precise description of how a variable is measured or manipulated",
          "A conclusion written before data collection",
          "A list of unrelated research interests"
        ],
        answer: 1,
        explanation: "Operational definitions specify exactly how researchers define and measure or manipulate variables."
      },
      {
        question: "Which characteristic is essential for a scientific hypothesis?",
        options: [
          "It must be impossible to evaluate",
          "It must be supported by personal preference",
          "It must generate a testable prediction",
          "It must already be accepted by every researcher"
        ],
        answer: 2,
        explanation: "A scientific hypothesis must be testable through observations or experiments that could provide evidence against it."
      },
      {
        question: "What is the independent variable in an experiment?",
        options: [
          "The variable measured as the outcome",
          "The variable manipulated by the researcher",
          "The variable that is never recorded",
          "The participant's final research score"
        ],
        answer: 1,
        explanation: "In an experiment, the independent variable is manipulated to investigate its relationship with an outcome."
      },
      {
        question: "What is replication?",
        options: [
          "Changing results to match a prediction",
          "Repeating research to evaluate the consistency of findings",
          "Removing inconvenient observations",
          "Publishing a hypothesis without testing it"
        ],
        answer: 1,
        explanation: "Replication evaluates whether findings can be observed again under repeated or appropriately varied research conditions."
      },
      {
        question: "Why is random assignment useful in experimental research?",
        options: [
          "It guarantees identical participants",
          "It helps distribute participant characteristics across conditions",
          "It eliminates every possible source of bias",
          "It guarantees a statistically significant result"
        ],
        answer: 1,
        explanation: "Random assignment helps reduce systematic differences between experimental groups, although it does not eliminate every limitation."
      }
    ],

    "structuralism-functionalism": [
      {
        question: "What was the central objective of structuralism?",
        options: [
          "Investigating the basic components of conscious experience",
          "Studying only observable reinforcement",
          "Examining organizational productivity",
          "Rejecting the study of mental experience"
        ],
        answer: 0,
        explanation: "Structuralism attempted to identify the basic elements and structures of conscious experience."
      },
      {
        question: "What question was especially important to functionalism?",
        options: [
          "How do mental processes contribute to adaptation?",
          "How can consciousness be eliminated from psychology?",
          "How do researchers avoid collecting evidence?",
          "Why should behavior be studied without context?"
        ],
        answer: 0,
        explanation: "Functionalism emphasized the purposes of mental processes and behavior, especially their contributions to adaptation."
      },
      {
        question: "Which researcher is closely associated with functionalism?",
        options: [
          "William James",
          "Wilhelm Wundt",
          "Ivan Pavlov",
          "B. F. Skinner"
        ],
        answer: 0,
        explanation: "William James was a major figure in American functionalism and emphasized the functions of consciousness."
      },
      {
        question: "Which comparison best distinguishes structuralism from functionalism?",
        options: [
          "Structuralism examined components; functionalism examined purposes",
          "Structuralism studied animals; functionalism studied planets",
          "Structuralism rejected consciousness; functionalism rejected behavior",
          "Both approaches were identical in their central questions"
        ],
        answer: 0,
        explanation: "Structuralism focused on the elements of experience, whereas functionalism examined what mental processes do and how they support adaptation."
      }
    ],

    "behaviorism": [
      {
        question: "What is the central emphasis of behaviorism?",
        options: [
          "Observable behavior and learning",
          "Dream interpretation exclusively",
          "Unmeasurable personal intuition",
          "The rejection of environmental influences"
        ],
        answer: 0,
        explanation: "Behaviorism emphasized observable behavior and the ways environmental conditions influence learning."
      },
      {
        question: "What is classical conditioning?",
        options: [
          "Learning through associations between stimuli",
          "Learning exclusively through verbal instruction",
          "Learning through biological maturation alone",
          "Learning through conscious problem solving only"
        ],
        answer: 0,
        explanation: "Classical conditioning involves learning associations between stimuli, allowing one stimulus to predict another."
      },
      {
        question: "What is operant conditioning?",
        options: [
          "Learning through the consequences of behavior",
          "Learning through stimulus association alone",
          "Learning without environmental influence",
          "Learning through inherited traits exclusively"
        ],
        answer: 0,
        explanation: "Operant conditioning examines how consequences, including reinforcement and punishment, influence the likelihood of behavior."
      },
      {
        question: "Which researcher is strongly associated with operant conditioning?",
        options: [
          "B. F. Skinner",
          "William James",
          "Jean Piaget",
          "Carl Rogers"
        ],
        answer: 0,
        explanation: "B. F. Skinner made major contributions to the experimental analysis of behavior and operant conditioning."
      },
      {
        question: "A researcher investigates how feedback changes the frequency of a learned response. Which framework is most directly relevant?",
        options: [
          "Operant conditioning",
          "Structuralism",
          "Psychoanalytic theory",
          "Gestalt psychology"
        ],
        answer: 0,
        explanation: "Operant conditioning examines how consequences and feedback influence the future probability of responses."
      }
    ],

    "gestalt-psychoanalytic-humanistic": [
      {
        question: "What is a central principle of Gestalt psychology?",
        options: [
          "Experience is organized into meaningful wholes",
          "All behavior is explained by reinforcement",
          "Mental processes cannot be investigated",
          "Biological processes are irrelevant to perception"
        ],
        answer: 0,
        explanation: "Gestalt psychology emphasizes how people organize elements of experience into structured and meaningful wholes."
      },
      {
        question: "What does psychoanalytic theory historically emphasize?",
        options: [
          "Unconscious processes and psychological conflict",
          "Observable behavior exclusively",
          "Statistical sampling procedures",
          "The absence of internal psychological processes"
        ],
        answer: 0,
        explanation: "Classical psychoanalytic theory emphasizes unconscious processes, conflict, and early experiences."
      },
      {
        question: "Which concept is especially associated with humanistic psychology?",
        options: [
          "Personal agency and human potential",
          "The exclusive role of reinforcement schedules",
          "The rejection of subjective experience",
          "The elimination of personal meaning"
        ],
        answer: 0,
        explanation: "Humanistic psychology emphasizes personal meaning, agency, growth, and the potential for development."
      },
      {
        question: "Which researcher is associated with person-centered therapy?",
        options: [
          "Carl Rogers",
          "Ivan Pavlov",
          "Edward Titchener",
          "John B. Watson"
        ],
        answer: 0,
        explanation: "Carl Rogers developed person-centered therapy and emphasized empathy, acceptance, and the therapeutic relationship."
      }
    ],

    "cognitive-revolution": [
      {
        question: "What was a major contribution of the cognitive revolution?",
        options: [
          "Renewed scientific investigation of internal mental processes",
          "The complete rejection of experimental research",
          "The elimination of memory research",
          "The replacement of psychology with anatomy"
        ],
        answer: 0,
        explanation: "The cognitive revolution brought renewed attention to processes such as memory, attention, language, and problem solving."
      },
      {
        question: "What does cognition refer to?",
        options: [
          "Processes involved in acquiring, processing, storing, and using information",
          "Only involuntary muscular activity",
          "Only hormone production",
          "The structure of the skeletal system"
        ],
        answer: 0,
        explanation: "Cognition includes mental processes involved in information processing, including perception, memory, reasoning, and decision-making."
      },
      {
        question: "Which research question is most clearly cognitive?",
        options: [
          "How does working memory influence reasoning?",
          "How does bone density change with age?",
          "How does blood clotting occur?",
          "How does muscle tissue repair itself?"
        ],
        answer: 0,
        explanation: "Working memory and reasoning are cognitive processes and central subjects of cognitive psychology."
      },
      {
        question: "What is attention?",
        options: [
          "The selective allocation of processing resources",
          "The permanent storage of every sensory input",
          "A process unrelated to cognition",
          "A biological structure in the spinal cord"
        ],
        answer: 0,
        explanation: "Attention involves selecting and prioritizing information for further processing."
      }
    ],

    "modern-perspectives": [
      {
        question: "What does the biopsychosocial perspective integrate?",
        options: [
          "Biological, psychological, and social influences",
          "Only genetic influences",
          "Only individual beliefs",
          "Only cultural traditions"
        ],
        answer: 0,
        explanation: "The biopsychosocial perspective considers interacting biological, psychological, and social contributors to behavior and health."
      },
      {
        question: "What does cognitive neuroscience investigate?",
        options: [
          "Neural mechanisms underlying cognitive processes",
          "The economic effects of industrialization",
          "The classification of personality types exclusively",
          "The history of educational institutions"
        ],
        answer: 0,
        explanation: "Cognitive neuroscience connects cognitive functions, such as memory and attention, with brain systems and neural activity."
      },
      {
        question: "Why are multiple contemporary perspectives valuable?",
        options: [
          "They provide complementary explanations of complex phenomena",
          "They guarantee that every theory is equally supported",
          "They eliminate the need to evaluate evidence",
          "They prevent researchers from using different methods"
        ],
        answer: 0,
        explanation: "Different perspectives can illuminate distinct mechanisms and levels of explanation, although each must be evaluated using evidence."
      },
      {
        question: "Which example best reflects an integrative psychological explanation?",
        options: [
          "Considering neural activity, individual cognition, and social context",
          "Attributing every outcome to one isolated factor",
          "Ignoring environmental conditions",
          "Using one theory to explain every possible behavior"
        ],
        answer: 0,
        explanation: "Integrative explanations examine how multiple influences may interact rather than assuming a single cause."
      }
    ],

    "levels-analysis": [
      {
        question: "What are levels of analysis?",
        options: [
          "Different explanatory levels used to investigate a phenomenon",
          "Different grades assigned to students",
          "A ranking of researchers by popularity",
          "A classification of laboratory equipment"
        ],
        answer: 0,
        explanation: "Levels of analysis refer to different ways of explaining phenomena, such as biological, psychological, and social explanations."
      },
      {
        question: "Which is an example of a biological level of analysis?",
        options: [
          "Examining neural activity associated with memory",
          "Examining cultural expectations",
          "Examining personal interpretations",
          "Examining group norms"
        ],
        answer: 0,
        explanation: "Neural activity is a biological mechanism that can be investigated at a biological level."
      },
      {
        question: "Which is an example of a social level of analysis?",
        options: [
          "Investigating how group norms influence behavior",
          "Measuring neurotransmitter activity",
          "Examining individual neural circuits",
          "Recording electrical activity in neurons"
        ],
        answer: 0,
        explanation: "Group norms and social relationships are social influences on behavior."
      },
      {
        question: "Why can multiple levels of analysis be necessary?",
        options: [
          "Complex phenomena may involve interacting mechanisms",
          "One level always provides an incomplete answer",
          "All levels produce identical explanations",
          "Researchers should avoid combining evidence"
        ],
        answer: 0,
        explanation: "Biological, psychological, and social processes can interact, making multiple levels useful for a fuller explanation."
      }
    ],

    "ethics-replication": [
      {
        question: "What is the primary purpose of informed consent?",
        options: [
          "Supporting voluntary participation through relevant research information",
          "Guaranteeing that every participant completes a study",
          "Ensuring that every hypothesis is supported",
          "Allowing researchers to avoid ethical review"
        ],
        answer: 0,
        explanation: "Informed consent supports voluntary participation by communicating relevant information about a study and its requirements."
      },
      {
        question: "Why is confidentiality important in psychological research?",
        options: [
          "It protects participants' private information",
          "It guarantees statistically significant results",
          "It eliminates the need for informed consent",
          "It prevents independent research evaluation"
        ],
        answer: 0,
        explanation: "Confidentiality safeguards identifiable participant information and helps protect research participants' privacy."
      },
      {
        question: "What is replication?",
        options: [
          "Repeating research to evaluate the consistency of findings",
          "Changing observations to support a theory",
          "Publishing results without methods",
          "Removing unexpected findings"
        ],
        answer: 0,
        explanation: "Replication evaluates whether findings can be observed again, strengthening understanding of their reliability and limitations."
      },
      {
        question: "Why is research transparency valuable?",
        options: [
          "It allows methods and findings to be evaluated",
          "It prevents researchers from questioning conclusions",
          "It guarantees that all studies reach identical results",
          "It removes the need for peer evaluation"
        ],
        answer: 0,
        explanation: "Transparency makes research methods, decisions, and findings more open to scrutiny and independent evaluation."
      },
      {
        question: "What does the term reproducibility generally refer to in research?",
        options: [
          "Obtaining consistent computational results using the same data and analysis procedures",
          "Repeating an experiment with entirely new participants",
          "Publishing a study without sharing methods",
          "Obtaining the exact same numerical result in every future study"
        ],
        answer: 0,
        explanation: "Reproducibility commonly concerns obtaining consistent results from the same data and computational procedures. Replication typically involves new data."
      }
    ]
  };

  function loadResults() {
    try {
      const stored = JSON.parse(localStorage.getItem(STORAGE_KEY));
      return stored && typeof stored === "object" ? stored : {};
    } catch (error) {
      console.warn("Quiz results could not be loaded.", error);
      return {};
    }
  }

  const results = loadResults();

  function saveResults() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(results));
    } catch (error) {
      console.error("Quiz results could not be saved.", error);
    }
  }

  function createElement(tag, className, content) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (content !== undefined) element.textContent = content;
    return element;
  }

  function getLessonId(workspace) {
    if (workspace.dataset.lessonId) {
      return workspace.dataset.lessonId;
    }

    const title = workspace.querySelector(".lesson-header h2");
    return title ? lessonTitleMap[title.textContent.trim()] || null : null;
  }

  function getHistory(lessonId) {
    return results[lessonId] || [];
  }

  function getBestScore(lessonId) {
    const history = getHistory(lessonId);
    if (!history.length) return null;

    return Math.max(...history.map(result => result.percentage));
  }

  function addStyles() {
    if (document.getElementById(`${MODULE_ID}-styles`)) return;

    const style = document.createElement("style");
    style.id = `${MODULE_ID}-styles`;

    style.textContent = `
      .lesson-quiz-engine {
        display: grid;
        gap: 18px;
      }

      .lesson-quiz-header,
      .lesson-quiz-question,
      .lesson-quiz-result {
        padding: 20px;
        border: 1px solid #ded3c5;
        border-radius: 10px;
        background: #fffdf8;
      }

      .lesson-quiz-header {
        background: #f5f0e6;
      }

      .lesson-quiz-header h3,
      .lesson-quiz-question h3,
      .lesson-quiz-result h3 {
        margin-top: 0;
        color: #4e0000;
        font-family: "Book Antiqua", Georgia, serif;
      }

      .lesson-quiz-meta,
      .lesson-quiz-history {
        color: #766c63;
        font-size: .9rem;
        line-height: 1.7;
      }

      .lesson-quiz-progress-track {
        height: 9px;
        overflow: hidden;
        border-radius: 20px;
        background: #eee6d9;
      }

      .lesson-quiz-progress-fill {
        width: 0;
        height: 100%;
        background: #4e0000;
        transition: width .2s ease;
      }

      .lesson-quiz-options {
        display: grid;
        gap: 10px;
        margin-top: 18px;
      }

      .lesson-quiz-option {
        display: flex;
        align-items: flex-start;
        gap: 10px;
        padding: 13px;
        border: 1px solid #ded3c5;
        border-radius: 8px;
        background: #fffdf8;
        cursor: pointer;
        line-height: 1.5;
      }

      .lesson-quiz-option:hover {
        background: #f5f0e6;
      }

      .lesson-quiz-option input {
        margin-top: 5px;
        accent-color: #4e0000;
      }

      .lesson-quiz-option.correct {
        border-color: #527a50;
        background: #edf5eb;
      }

      .lesson-quiz-option.incorrect {
        border-color: #a45b51;
        background: #f8ece9;
      }

      .lesson-quiz-feedback {
        margin-top: 18px;
        padding: 14px;
        border-radius: 8px;
        background: #f5f0e6;
        line-height: 1.7;
      }

      .lesson-quiz-feedback strong {
        color: #4e0000;
      }

      .lesson-quiz-controls {
        display: flex;
        flex-wrap: wrap;
        gap: 10px;
        margin-top: 18px;
      }

      .lesson-quiz-button {
        padding: 11px 18px;
        border: 1px solid #ded3c5;
        border-radius: 7px;
        background: #fffdf8;
        color: #4e0000;
        font: inherit;
        font-weight: 600;
        cursor: pointer;
      }

      .lesson-quiz-button.primary {
        background: #4e0000;
        color: #fffdf8;
        border-color: #4e0000;
      }

      .lesson-quiz-button:disabled {
        opacity: .45;
        cursor: not-allowed;
      }

      .lesson-quiz-score {
        margin: 12px 0;
        color: #4e0000;
        font-family: "Book Antiqua", Georgia, serif;
        font-size: 2rem;
        font-weight: 700;
      }

      .lesson-quiz-result-list {
        display: grid;
        gap: 9px;
        margin-top: 16px;
      }

      .lesson-quiz-result-item {
        padding: 12px;
        border: 1px solid #ded3c5;
        border-radius: 7px;
        line-height: 1.6;
      }

      .lesson-quiz-history {
        padding: 14px;
        border: 1px solid #ded3c5;
        border-radius: 8px;
        background: #f5f0e6;
      }

      @media (prefers-reduced-motion: reduce) {
        .lesson-quiz-progress-fill {
          transition: none;
        }
      }
    `;

    document.head.appendChild(style);
  }

  function createButton(label, primary, callback) {
    const button = createElement(
      "button",
      `lesson-quiz-button${primary ? " primary" : ""}`,
      label
    );

    button.type = "button";
    button.addEventListener("click", callback);

    return button;
  }

  function createQuizInterface(lessonId) {
    const questions = questionBanks[lessonId] || [];
    const container = createElement("div", "lesson-quiz-engine");

    if (!questions.length) {
      container.appendChild(createElement(
        "div",
        "lesson-quiz-question",
        "An assessment for this lesson is being developed."
      ));
      return container;
    }

    let currentIndex = 0;
    let selectedAnswer = null;
    let submitted = false;
    let answers = [];

    const header = createElement("section", "lesson-quiz-header");
    const title = createElement("h3", "", "Lesson Assessment");
    const description = createElement(
      "p",
      "",
      "Evaluate your understanding of this lesson through an academic knowledge assessment."
    );
    const meta = createElement("p", "lesson-quiz-meta");
    const progressTrack = createElement("div", "lesson-quiz-progress-track");
    const progressFill = createElement("div", "lesson-quiz-progress-fill");

    progressTrack.appendChild(progressFill);
    header.append(title, description, meta, progressTrack);

    const questionPanel = createElement("section", "lesson-quiz-question");
    const questionCounter = createElement("p", "lesson-quiz-meta");
    const questionHeading = createElement("h3");
    const optionsContainer = createElement("div", "lesson-quiz-options");
    const feedback = createElement("div", "lesson-quiz-feedback");
    feedback.hidden = true;

    questionPanel.append(
      questionCounter,
      questionHeading,
      optionsContainer,
      feedback
    );

    const controls = createElement("div", "lesson-quiz-controls");
    const submitButton = createButton("Submit answer", true, submitAnswer);
    const nextButton = createButton("Next question", true, nextQuestion);
    const restartButton = createButton("Retake assessment", true, restartQuiz);

    const historyPanel = createElement("section", "lesson-quiz-history");

    function updateHistory() {
      const history = getHistory(lessonId);
      const best = getBestScore(lessonId);

      if (!history.length) {
        historyPanel.textContent = "No previous attempts recorded. Your results will appear here after your first assessment.";
        return;
      }

      historyPanel.replaceChildren();

      historyPanel.appendChild(createElement(
        "strong",
        "",
        `Previous attempts: ${history.length}`
      ));

      historyPanel.appendChild(createElement(
        "p",
        "",
        `Personal best: ${best}%`
      ));

      const latest = history[history.length - 1];

      historyPanel.appendChild(createElement(
        "p",
        "",
        `Most recent attempt: ${latest.percentage}% (${latest.score}/${latest.total})`
      ));
    }

    function updateMeta() {
      meta.textContent = `${questions.length} questions · Multiple choice · Lesson-specific assessment`;
    }

    function renderQuestion() {
      const question = questions[currentIndex];

      selectedAnswer = null;
      submitted = false;

      questionCounter.textContent =
        `Question ${currentIndex + 1} of ${questions.length}`;

      questionHeading.textContent = question.question;

      progressFill.style.width =
        `${(currentIndex / questions.length) * 100}%`;

      optionsContainer.replaceChildren();
      feedback.replaceChildren();
      feedback.hidden = true;

      question.options.forEach((option, index) => {
        const label = createElement("label", "lesson-quiz-option");
        const input = document.createElement("input");

        input.type = "radio";
        input.name = `${MODULE_ID}-${lessonId}-${currentIndex}`;
        input.value = String(index);

        input.addEventListener("change", () => {
          selectedAnswer = index;
        });

        label.append(input, document.createTextNode(option));
        optionsContainer.appendChild(label);
      });

      submitButton.disabled = false;
      nextButton.hidden = true;
      submitButton.hidden = false;

      controls.replaceChildren(submitButton);

      updateMeta();
    }

    function submitAnswer() {
      if (submitted || selectedAnswer === null) return;

      submitted = true;

      const question = questions[currentIndex];
      const correct = selectedAnswer === question.answer;

      answers[currentIndex] = {
        selected: selectedAnswer,
        correct,
        correctAnswer: question.answer
      };

      const optionLabels = optionsContainer.querySelectorAll(
        ".lesson-quiz-option"
      );

      optionLabels.forEach((label, index) => {
        const input = label.querySelector("input");
        input.disabled = true;

        if (index === question.answer) {
          label.classList.add("correct");
        } else if (index === selectedAnswer) {
          label.classList.add("incorrect");
        }
      });

      feedback.hidden = false;

      feedback.replaceChildren(
        createElement(
          "strong",
          "",
          correct ? "Correct." : "Not quite."
        ),
        createElement(
          "p",
          "",
          question.explanation
        ),
        createElement(
          "p",
          "",
          `Correct answer: ${question.options[question.answer]}`
        )
      );

      submitButton.hidden = true;
      nextButton.hidden = false;

      controls.replaceChildren(nextButton);
    }

    function nextQuestion() {
      if (!submitted) return;

      if (currentIndex < questions.length - 1) {
        currentIndex += 1;
        renderQuestion();
      } else {
        finishQuiz();
      }
    }

    function finishQuiz() {
      const score = answers.filter(answer => answer && answer.correct).length;
      const percentage = Math.round((score / questions.length) * 100);

      const attempt = {
        score,
        total: questions.length,
        percentage,
        date: new Date().toISOString(),
        answers: answers.map(answer => ({ ...answer }))
      };

      if (!results[lessonId]) {
        results[lessonId] = [];
      }

      results[lessonId].push(attempt);
      saveResults();

      showResults(attempt);
    }

    function showResults(attempt) {
      questionPanel.replaceChildren();

      const heading = createElement("h3", "", "Assessment complete");
      const score = createElement(
        "div",
        "lesson-quiz-score",
        `${attempt.percentage}%`
      );

      const summary = createElement(
        "p",
        "",
        `You answered ${attempt.score} out of ${attempt.total} questions correctly.`
      );

      const details = createElement("div", "lesson-quiz-result-list");

      attempt.answers.forEach((answer, index) => {
        const question = questions[index];

        const item = createElement("div", "lesson-quiz-result-item");

        item.appendChild(createElement(
          "strong",
          "",
          `${index + 1}. ${question.question}`
        ));

        item.appendChild(createElement(
          "p",
          "",
          answer.correct
            ? "Your answer was correct."
            : `Your answer: ${question.options[answer.selected]}`
        ));

        if (!answer.correct) {
          item.appendChild(createElement(
            "p",
            "",
            `Correct answer: ${question.options[question.answer]}`
          ));
        }

        item.appendChild(createElement(
          "p",
          "",
          `Explanation: ${question.explanation}`
        ));

        details.appendChild(item);
      });

      questionPanel.append(heading, score, summary, details);

      progressFill.style.width = "100%";

      controls.replaceChildren(restartButton);

      updateHistory();
    }

    function restartQuiz() {
      currentIndex = 0;
      selectedAnswer = null;
      submitted = false;
      answers = [];

      questionPanel.replaceChildren(
        questionCounter,
        questionHeading,
        optionsContainer,
        feedback
      );

      renderQuestion();
    }

    updateHistory();
    renderQuestion();

    container.append(header, questionPanel, controls, historyPanel);

    return container;
  }

  function attachToLesson(workspace) {
    if (workspace.dataset.lessonQuizReady === "true") return;

    const practicePanel = workspace.querySelector(
      '[data-lesson-tab-panel="practice"]'
    );

    if (!practicePanel) return;

    const lessonId = getLessonId(workspace);

    if (!lessonId) return;

    const heading = createElement("h3", "", "Lesson Quiz");

    const description = createElement(
      "p",
      "",
      "Complete this lesson-specific assessment to evaluate your understanding and receive detailed feedback."
    );

    const quiz = createQuizInterface(lessonId);

    practicePanel.append(heading, description, quiz);

    workspace.dataset.lessonQuizReady = "true";

    console.info(`Quiz connected to lesson: ${lessonId}`);
  }

  function initialize() {
    addStyles();

    const curriculum = document.getElementById("curriculum");

    if (!curriculum) {
      console.warn("Quiz Engine: Curriculum section not found.");
      return;
    }

    function scan() {
      curriculum.querySelectorAll(".lesson-workspace").forEach(attachToLesson);
    }

    scan();

    const observer = new MutationObserver(scan);

    observer.observe(curriculum, {
      childList: true,
      subtree: true
    });

    window.AcademyLessonQuizzes = {
      getQuestionBanks: () => questionBanks,
      getHistory,
      getBestScore,
      createQuizInterface,
      refresh: scan
    };

    console.info("Lesson Quiz Engine initialized successfully.");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialize);
  } else {
    initialize();
  }
})();
