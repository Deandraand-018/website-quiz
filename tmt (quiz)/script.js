/**
 * QUIZ DUEL — Logika Permainan, Timer, Skor, dan Efek Suara
 */

const GAME_CONFIG = {
  QUESTION_TIME_SECONDS: 15,
  BASE_POINTS: 100,
  MAX_SPEED_BONUS: 50,
  FEEDBACK_DELAY_MS: 1650
};

const TIMER_RADIUS = 96;
const TIMER_CIRCUMFERENCE = 2 * Math.PI * TIMER_RADIUS;

/**
 * Pengelola efek suara berbasis Web Audio API (tanpa file audio eksternal).
 */
class SoundManager {
  constructor() {
    this.muted = false;
    this.ctx = null;
  }

  ensureContext() {
    if (this.muted) return null;
    if (!this.ctx && typeof window !== "undefined") {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  setMuted(muted) {
    this.muted = Boolean(muted);
  }

  toggleMute() {
    this.muted = !this.muted;
    if (!this.muted) {
      this.ensureContext();
      this.playTone(587.33, 0.08, "sine", 0.12);
    }
    return this.muted;
  }

  playTone(freq, duration, type = "sine", volume = 0.16, delay = 0) {
    const ctx = this.ensureContext();
    if (!ctx || this.muted) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playCorrect() {
    this.playTone(523.25, 0.12, "triangle", 0.18, 0);
    this.playTone(659.25, 0.12, "triangle", 0.18, 0.09);
    this.playTone(783.99, 0.24, "triangle", 0.2, 0.18);
  }

  playWrong() {
    this.playTone(233.08, 0.16, "sawtooth", 0.13, 0);
    this.playTone(174.61, 0.26, "sawtooth", 0.13, 0.14);
  }

  playTimeout() {
    this.playTone(440, 0.12, "square", 0.11, 0);
    this.playTone(440, 0.18, "square", 0.11, 0.16);
  }

  playTick() {
    this.playTone(880, 0.04, "sine", 0.05, 0);
  }

  playFinish(isTie) {
    if (isTie) {
      this.playTone(440, 0.16, "triangle", 0.15, 0);
      this.playTone(523.25, 0.16, "triangle", 0.15, 0.16);
      this.playTone(440, 0.28, "triangle", 0.15, 0.32);
      return;
    }
    this.playTone(523.25, 0.14, "triangle", 0.18, 0);
    this.playTone(659.25, 0.14, "triangle", 0.18, 0.13);
    this.playTone(783.99, 0.14, "triangle", 0.18, 0.26);
    this.playTone(1046.5, 0.38, "triangle", 0.22, 0.39);
  }
}

/**
 * Mengacak salinan array dengan algoritma Fisher-Yates (tanpa mutasi array asli).
 */
function shuffleArray(items) {
  const copy = items.slice();
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = copy[i];
    copy[i] = copy[j];
    copy[j] = temp;
  }
  return copy;
}

/**
 * Menyaring soal berdasarkan kategori dan tingkat kesulitan.
 */
function filterQuestions(questions, category, difficulty) {
  return questions.filter((item) => {
    const matchCategory = category === "Semua" || item.category === category;
    const matchDifficulty = difficulty === "Semua" || item.difficulty === difficulty;
    return matchCategory && matchDifficulty;
  });
}

/**
 * Menghitung bonus kecepatan proporsional terhadap sisa waktu (maks 50 poin).
 */
function calculateSpeedBonus(remainingMs, totalMs, maxBonus = GAME_CONFIG.MAX_SPEED_BONUS) {
  if (totalMs <= 0 || remainingMs <= 0) return 0;
  const ratio = Math.min(1, Math.max(0, remainingMs / totalMs));
  return Math.round(ratio * maxBonus);
}

/**
 * Menentukan daftar soal sesi secara acak dan unik.
 */
function buildSessionQuestions(allQuestions, category, difficulty, requestedCount) {
  const filtered = filterQuestions(allQuestions, category, difficulty);
  const shuffled = shuffleArray(filtered);
  const finalCount = Math.min(requestedCount, shuffled.length);
  return shuffled.slice(0, finalCount);
}

// ==================== INISIALISASI APLIKASI BROWSER ====================
if (typeof document !== "undefined") {
  const soundManager = new SoundManager();

  const state = {
    players: [],
    settings: {
      player1Name: "",
      player2Name: "",
      category: "Semua",
      difficulty: "Semua",
      requestedCount: 10
    },
    questions: [],
    currentIndex: 0,
    isQuestionLocked: false,
    questionStartTime: 0,
    lastDisplayedSecond: GAME_CONFIG.QUESTION_TIME_SECONDS,
    timerInterval: null,
    advanceTimeout: null
  };

  // Elemen Layar
  const screens = {
    start: document.getElementById("start-screen"),
    game: document.getElementById("game-screen"),
    result: document.getElementById("result-screen")
  };

  // Elemen Halaman Awal
  const setupForm = document.getElementById("setup-form");
  const player1Input = document.getElementById("player1-input");
  const player2Input = document.getElementById("player2-input");
  const categorySelect = document.getElementById("category-select");
  const difficultySelect = document.getElementById("difficulty-select");
  const countSelect = document.getElementById("count-select");
  const poolAvailability = document.getElementById("pool-availability");
  const formError = document.getElementById("form-error");

  // Elemen Suara
  const soundButtons = document.querySelectorAll(".sound-btn");

  // Elemen Halaman Permainan
  const questionNumberEl = document.getElementById("question-number");
  const questionCategoryEl = document.getElementById("question-category");
  const questionDifficultyEl = document.getElementById("question-difficulty");
  const turnPlayerNameEl = document.getElementById("turn-player-name");
  const questionTextEl = document.getElementById("question-text");
  const answerFeedbackEl = document.getElementById("answer-feedback");
  const feedbackTextEl = document.getElementById("feedback-text");
  const answerButtons = Array.from(document.querySelectorAll(".answer-btn"));

  const p1ScoreCard = document.getElementById("player1-score-card");
  const p2ScoreCard = document.getElementById("player2-score-card");
  const p1BoardName = document.getElementById("p1-board-name");
  const p2BoardName = document.getElementById("p2-board-name");
  const p1BoardScore = document.getElementById("p1-board-score");
  const p2BoardScore = document.getElementById("p2-board-score");
  const p1BoardStats = document.getElementById("p1-board-stats");
  const p2BoardStats = document.getElementById("p2-board-stats");

  const timerClockEl = document.getElementById("timer-clock");
  const timerProgressRing = document.getElementById("timer-progress-ring");
  const timerHand = document.getElementById("timer-hand");
  const timerValueEl = document.getElementById("timer-value");
  const nextPlayerNameEl = document.getElementById("next-player-name");
  const quitBtn = document.getElementById("quit-btn");

  // Elemen Layar Pemenang & Hasil Akhir
  const winnerPanel = document.getElementById("winner-panel");
  const winnerHeading = document.getElementById("winner-heading");
  const winnerNameEl = document.getElementById("winner-name");
  const winnerScoreSummary = document.getElementById("winner-score-summary");

  const recapEls = [
    {
      card: document.getElementById("recap-p1"),
      name: document.getElementById("recap-p1-name"),
      status: document.getElementById("recap-p1-status"),
      score: document.getElementById("recap-p1-score"),
      correct: document.getElementById("recap-p1-correct"),
      wrong: document.getElementById("recap-p1-wrong"),
      unanswered: document.getElementById("recap-p1-unanswered"),
      bonus: document.getElementById("recap-p1-bonus")
    },
    {
      card: document.getElementById("recap-p2"),
      name: document.getElementById("recap-p2-name"),
      status: document.getElementById("recap-p2-status"),
      score: document.getElementById("recap-p2-score"),
      correct: document.getElementById("recap-p2-correct"),
      wrong: document.getElementById("recap-p2-wrong"),
      unanswered: document.getElementById("recap-p2-unanswered"),
      bonus: document.getElementById("recap-p2-bonus")
    }
  ];

  const playAgainBtn = document.getElementById("play-again-btn");
  const backMenuBtn = document.getElementById("back-menu-btn");

  function showScreen(targetKey) {
    Object.entries(screens).forEach(([key, section]) => {
      const isTarget = key === targetKey;
      section.hidden = !isTarget;
      section.classList.toggle("screen--active", isTarget);
    });
  }

  function updateSoundUI() {
    soundButtons.forEach((btn) => {
      btn.setAttribute("aria-pressed", String(soundManager.muted));
      btn.classList.toggle("sound-btn--muted", soundManager.muted);
      const label = btn.querySelector(".sound-label");
      if (label) {
        label.textContent = soundManager.muted ? "Suara: Bisu" : "Suara: Aktif";
      }
    });
  }

  function clearActiveTimers() {
    if (state.timerInterval) {
      clearInterval(state.timerInterval);
      state.timerInterval = null;
    }
    if (state.advanceTimeout) {
      clearTimeout(state.advanceTimeout);
      state.advanceTimeout = null;
    }
  }

  function updateAvailableQuestionPool() {
    const category = categorySelect.value;
    const difficulty = difficultySelect.value;
    const available = filterQuestions(QUIZ_QUESTIONS, category, difficulty).length;

    poolAvailability.textContent = `Tersedia ${available} soal unik untuk kombinasi filter ini.`;

    // Pastikan pilihan jumlah soal selalu valid tanpa pengulangan
    const standardOptions = [6, 8, 10, 12, 16];
    const previousValue = Number(countSelect.value) || 10;
    countSelect.innerHTML = "";

    const validCounts = standardOptions.filter((n) => n <= available);
    if (validCounts.length === 0 && available > 0) {
      const opt = document.createElement("option");
      opt.value = String(available);
      opt.textContent = `${available} Soal (Semua Tersedia)`;
      countSelect.appendChild(opt);
      return;
    }

    validCounts.forEach((n) => {
      const opt = document.createElement("option");
      opt.value = String(n);
      const perPlayer = n / 2;
      opt.textContent = `${n} Soal (${perPlayer} / Pemain)`;
      countSelect.appendChild(opt);
    });

    if (available > 0 && !validCounts.includes(available) && available > 16) {
      const maxOpt = document.createElement("option");
      maxOpt.value = String(available);
      maxOpt.textContent = `${available} Soal (Semua Tersedia)`;
      countSelect.appendChild(maxOpt);
    }

    const bestMatch = validCounts.includes(previousValue)
      ? previousValue
      : validCounts[Math.min(1, validCounts.length - 1)] || available;
    countSelect.value = String(bestMatch);
  }

  function createPlayerState(name) {
    return {
      name,
      score: 0,
      correct: 0,
      wrong: 0,
      unanswered: 0,
      speedBonus: 0
    };
  }

  function startNewDuel(settings) {
    clearActiveTimers();

    const sessionQuestions = buildSessionQuestions(
      QUIZ_QUESTIONS,
      settings.category,
      settings.difficulty,
      settings.requestedCount
    );

    if (sessionQuestions.length === 0) {
      formError.textContent = "Tidak ada soal yang cocok dengan filter tersebut.";
      formError.hidden = false;
      return;
    }

    state.settings = { ...settings };
    state.players = [
      createPlayerState(settings.player1Name),
      createPlayerState(settings.player2Name)
    ];
    state.questions = sessionQuestions;
    state.currentIndex = 0;

    p1BoardName.textContent = state.players[0].name;
    p2BoardName.textContent = state.players[1].name;

    showScreen("game");
    renderCurrentQuestion();
  }

  function updateScoreBoardUI() {
    const activePlayerIdx = state.currentIndex % 2;

    p1BoardScore.textContent = String(state.players[0].score);
    p2BoardScore.textContent = String(state.players[1].score);
    p1BoardStats.textContent = `Benar: ${state.players[0].correct}`;
    p2BoardStats.textContent = `Benar: ${state.players[1].correct}`;

    p1ScoreCard.classList.toggle("player-score-card--active", activePlayerIdx === 0);
    p2ScoreCard.classList.toggle("player-score-card--active", activePlayerIdx === 1);
  }

  function updateTimerVisual(remainingMs, totalMs) {
    const displaySeconds = Math.ceil(remainingMs / 1000);
    timerValueEl.textContent = String(displaySeconds);

    const progress = Math.max(0, Math.min(1, remainingMs / totalMs));
    const dashOffset = TIMER_CIRCUMFERENCE * (1 - progress);
    timerProgressRing.setAttribute("stroke-dasharray", TIMER_CIRCUMFERENCE.toFixed(2));
    timerProgressRing.setAttribute("stroke-dashoffset", dashOffset.toFixed(2));

    const elapsedRatio = 1 - progress;
    const angle = elapsedRatio * 360;
    timerHand.setAttribute("transform", `rotate(${angle.toFixed(1)} 110 110)`);

    const isUrgent = displaySeconds <= 5 && displaySeconds > 0;
    timerClockEl.classList.toggle("timer-clock--urgent", isUrgent);

    if (displaySeconds < state.lastDisplayedSecond && displaySeconds > 0 && displaySeconds <= 3) {
      soundManager.playTick();
    }
    state.lastDisplayedSecond = displaySeconds;
  }

  function startQuestionTimer() {
    const totalMs = GAME_CONFIG.QUESTION_TIME_SECONDS * 1000;
    state.questionStartTime = performance.now();
    state.lastDisplayedSecond = GAME_CONFIG.QUESTION_TIME_SECONDS;
    updateTimerVisual(totalMs, totalMs);

    state.timerInterval = setInterval(() => {
      if (state.isQuestionLocked) return;

      const elapsedMs = performance.now() - state.questionStartTime;
      const remainingMs = Math.max(0, totalMs - elapsedMs);
      updateTimerVisual(remainingMs, totalMs);

      if (remainingMs <= 0) {
        handleTimeOut();
      }
    }, 50);
  }

  function renderCurrentQuestion() {
    clearActiveTimers();
    state.isQuestionLocked = false;

    const currentQuestion = state.questions[state.currentIndex];
    const activePlayerIdx = state.currentIndex % 2;
    const nextPlayerIdx = (activePlayerIdx + 1) % 2;
    const activePlayer = state.players[activePlayerIdx];
    const nextPlayer = state.players[nextPlayerIdx];

    questionNumberEl.textContent = `Soal ${state.currentIndex + 1} / ${state.questions.length}`;
    questionCategoryEl.textContent = currentQuestion.category;
    questionDifficultyEl.textContent = currentQuestion.difficulty;
    turnPlayerNameEl.textContent = `Giliran: ${activePlayer.name}`;
    questionTextEl.textContent = currentQuestion.question;

    if (state.currentIndex + 1 < state.questions.length) {
      nextPlayerNameEl.textContent = nextPlayer.name;
    } else {
      nextPlayerNameEl.textContent = "Soal Terakhir";
    }

    answerFeedbackEl.hidden = true;
    answerFeedbackEl.className = "answer-feedback";
    feedbackTextEl.textContent = "";

    answerButtons.forEach((btn) => {
      const optionKey = btn.dataset.option;
      const textEl = btn.querySelector(".answer-text");
      textEl.textContent = currentQuestion.options[optionKey];
      btn.disabled = false;
      btn.className = "answer-btn";
    });

    updateScoreBoardUI();
    startQuestionTimer();
  }

  function showAnswerFeedback(type, message) {
    answerFeedbackEl.hidden = false;
    answerFeedbackEl.className = `answer-feedback answer-feedback--${type}`;
    feedbackTextEl.textContent = message;
  }

  function highlightButtons(chosenOption, correctOption) {
    answerButtons.forEach((btn) => {
      const key = btn.dataset.option;
      btn.disabled = true;

      if (key === correctOption) {
        btn.classList.add("answer-btn--correct");
      } else if (chosenOption && key === chosenOption) {
        btn.classList.add("answer-btn--wrong");
      } else {
        btn.classList.add("answer-btn--dimmed");
      }
    });
  }

  function scheduleNextTurn() {
    state.advanceTimeout = setTimeout(() => {
      state.currentIndex += 1;
      if (state.currentIndex >= state.questions.length) {
        finishGame();
      } else {
        renderCurrentQuestion();
      }
    }, GAME_CONFIG.FEEDBACK_DELAY_MS);
  }

  function handleAnswerSelection(chosenOption) {
    if (state.isQuestionLocked) return;
    state.isQuestionLocked = true;

    const totalMs = GAME_CONFIG.QUESTION_TIME_SECONDS * 1000;
    const elapsedMs = performance.now() - state.questionStartTime;
    const remainingMs = Math.max(0, totalMs - elapsedMs);

    clearInterval(state.timerInterval);
    state.timerInterval = null;

    const question = state.questions[state.currentIndex];
    const activePlayer = state.players[state.currentIndex % 2];
    const isCorrect = chosenOption === question.answer;

    highlightButtons(chosenOption, question.answer);

    if (isCorrect) {
      const bonus = calculateSpeedBonus(remainingMs, totalMs);
      const earned = GAME_CONFIG.BASE_POINTS + bonus;
      activePlayer.score += earned;
      activePlayer.correct += 1;
      activePlayer.speedBonus += bonus;

      soundManager.playCorrect();
      showAnswerFeedback(
        "correct",
        `Benar! +${earned} poin (${GAME_CONFIG.BASE_POINTS} + ${bonus} bonus kecepatan)`
      );
    } else {
      activePlayer.wrong += 1;
      soundManager.playWrong();
      showAnswerFeedback(
        "wrong",
        `Salah! Jawaban benar: ${question.answer}. (+0 poin)`
      );
    }

    updateScoreBoardUI();
    scheduleNextTurn();
  }

  function handleTimeOut() {
    if (state.isQuestionLocked) return;
    state.isQuestionLocked = true;

    clearInterval(state.timerInterval);
    state.timerInterval = null;
    timerClockEl.classList.remove("timer-clock--urgent");

    const question = state.questions[state.currentIndex];
    const activePlayer = state.players[state.currentIndex % 2];
    activePlayer.unanswered += 1;

    highlightButtons(null, question.answer);
    soundManager.playTimeout();
    showAnswerFeedback(
      "timeout",
      `Waktu habis! Soal tidak terjawab. Jawaban benar: ${question.answer}.`
    );

    updateScoreBoardUI();
    scheduleNextTurn();
  }

  function finishGame() {
    clearActiveTimers();
    const [p1, p2] = state.players;
    const isTie = p1.score === p2.score;

    winnerPanel.classList.toggle("winner-panel--tie", isTie);

    if (isTie) {
      winnerHeading.textContent = "SERI";
      winnerNameEl.textContent = `${p1.name} & ${p2.name}`;
      winnerScoreSummary.textContent = `Kedua pemain imbang dengan skor ${p1.score} poin`;
    } else {
      const winner = p1.score > p2.score ? p1 : p2;
      const diff = Math.abs(p1.score - p2.score);
      winnerHeading.textContent = "PEMENANG";
      winnerNameEl.textContent = winner.name;
      winnerScoreSummary.textContent = `Total Skor: ${winner.score} Poin (Unggul ${diff} Poin)`;
    }

    state.players.forEach((player, idx) => {
      const el = recapEls[idx];
      const other = state.players[idx === 0 ? 1 : 0];
      const isWinner = !isTie && player.score > other.score;
      const isLoser = !isTie && player.score < other.score;

      el.name.textContent = player.name;
      el.score.textContent = String(player.score);
      el.correct.textContent = String(player.correct);
      el.wrong.textContent = String(player.wrong);
      el.unanswered.textContent = String(player.unanswered);
      el.bonus.textContent = `+${player.speedBonus}`;

      el.card.classList.toggle("recap-card--winner", isWinner || isTie);
      el.status.className = "recap-status";

      if (isTie) {
        el.status.textContent = "SERI";
        el.status.classList.add("recap-status--winner");
      } else if (isWinner) {
        el.status.textContent = "MENANG";
        el.status.classList.add("recap-status--winner");
      } else if (isLoser) {
        el.status.textContent = "KALAH";
        el.status.classList.add("recap-status--loser");
      }
    });

    soundManager.playFinish(isTie);
    showScreen("result");
  }

  // ==================== EVENT LISTENERS ====================
  categorySelect.addEventListener("change", updateAvailableQuestionPool);
  difficultySelect.addEventListener("change", updateAvailableQuestionPool);

  soundButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      soundManager.toggleMute();
      updateSoundUI();
    });
  });

  setupForm.addEventListener("submit", (event) => {
    event.preventDefault();
    formError.hidden = true;

    const p1Name = player1Input.value.trim();
    const p2Name = player2Input.value.trim();

    if (!p1Name || !p2Name) {
      formError.textContent = "Nama Pemain 1 dan Pemain 2 wajib diisi sebelum memulai.";
      formError.hidden = false;
      if (!p1Name) {
        player1Input.focus();
      } else {
        player2Input.focus();
      }
      return;
    }

    if (p1Name.toLowerCase() === p2Name.toLowerCase()) {
      formError.textContent = "Nama Pemain 1 dan Pemain 2 harus berbeda agar giliran terlihat jelas.";
      formError.hidden = false;
      player2Input.focus();
      return;
    }

    soundManager.ensureContext();
    startNewDuel({
      player1Name: p1Name,
      player2Name: p2Name,
      category: categorySelect.value,
      difficulty: difficultySelect.value,
      requestedCount: Number(countSelect.value) || 10
    });
  });

  answerButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      handleAnswerSelection(btn.dataset.option);
    });
  });

  document.addEventListener("keydown", (event) => {
    if (screens.game.hidden || state.isQuestionLocked) return;
    const keyMap = {
      a: "A",
      b: "B",
      c: "C",
      d: "D",
      1: "A",
      2: "B",
      3: "C",
      4: "D"
    };
    const mapped = keyMap[event.key.toLowerCase()];
    if (mapped) {
      handleAnswerSelection(mapped);
    }
  });

  quitBtn.addEventListener("click", () => {
    clearActiveTimers();
    showScreen("start");
  });

  playAgainBtn.addEventListener("click", () => {
    startNewDuel(state.settings);
  });

  backMenuBtn.addEventListener("click", () => {
    clearActiveTimers();
    showScreen("start");
  });

  // Setup awal saat halaman dimuat
  updateSoundUI();
  updateAvailableQuestionPool();
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    GAME_CONFIG,
    shuffleArray,
    filterQuestions,
    calculateSpeedBonus,
    buildSessionQuestions
  };
}
