// Main App - Hindi Seekho
import { getProgress, saveProgress, isLevelUnlocked, getTotalStars, resetProgress, completeLevel } from './utils/storage.js';
import { initAudio, speakHindi, stopSpeaking, playEffect } from './utils/audio.js';
import { showConfetti } from './utils/confetti.js';
import { generateQuizForLevel } from './utils/quiz.js';
import { levels, getLevel, getNextLevel, difficultyGroups, firstLevelForDifficulty } from './data/levels.js';
import { swarLevels } from './data/swar.js';
import { vyanjanLevels } from './data/vyanjan.js';
import { matraLevels, matraWords } from './data/matras.js';
import { wordLevels } from './data/words.js';
import { numberLevels } from './data/numbers.js';
import { sentenceLevels, phrases } from './data/sentences.js';
import { badges, getUnlockedBadges, checkNewBadges } from './data/badges.js';

// ===== App State =====
const state = {
  page: 'welcome', // welcome, levels, learn, quiz, quiz-result, rewards
  progress: getProgress(),
  currentLevelId: null,
  currentLetterIndex: 0,
  currentLevelData: [],
  // Quiz state
  quizQuestions: [],
  quizIndex: 0,
  quizScore: 0,
  quizAnswered: false,
  // UI
  newBadge: null,
};

// ===== Initialize =====
function init() {
  initAudio();
  // If user has progress, potentially show continue option
  if (state.progress.settings.difficulty) {
    state.page = 'welcome'; // still show welcome but with continue option
  }
  render();
}

// ===== Navigation =====
function navigate(page, data = {}) {
  stopSpeaking();
  Object.assign(state, data);
  state.page = page;
  render();
  // Scroll to top
  const content = document.querySelector('.page, .learn-content, .level-content, .rewards-content, .quiz-content');
  if (content) content.scrollTop = 0;
}

// ===== Get level content data =====
function getLevelData(levelId) {
  if (swarLevels[levelId]) return swarLevels[levelId];
  if (vyanjanLevels[levelId]) return vyanjanLevels[levelId];
  if (matraLevels[levelId]) {
    return matraLevels[levelId].map(m => ({
      character: m.matra || m.swarChar,
      transliteration: m.transliteration,
      pronunciation: m.name,
      exampleWord: m.example,
      exampleMeaning: '',
      emoji: '\u{270D}\u{FE0F}',
      id: 'matra_' + m.transliteration,
    }));
  }
  if (wordLevels[levelId]) {
    return wordLevels[levelId].map(w => ({
      character: w.word,
      transliteration: w.transliteration,
      pronunciation: w.meaning,
      exampleWord: '',
      exampleMeaning: w.meaning,
      emoji: w.emoji,
      id: 'word_' + w.transliteration,
    }));
  }
  if (numberLevels[levelId]) {
    return numberLevels[levelId].map(n => ({
      character: n.hindi + ' ' + n.word,
      transliteration: n.transliteration,
      pronunciation: `Number ${n.digit}`,
      exampleWord: n.word,
      exampleMeaning: String(n.digit),
      emoji: n.emoji,
      id: 'num_' + n.digit,
    }));
  }
  if (sentenceLevels[levelId]) {
    return sentenceLevels[levelId].map((s, i) => ({
      character: s.hindi,
      transliteration: s.transliteration,
      pronunciation: s.english,
      exampleWord: '',
      exampleMeaning: s.english,
      emoji: '\u{1F4AC}',
      id: 'sent_' + i,
    }));
  }
  // Phrases (10a, 10b)
  if (levelId === '10a') {
    const data = phrases['10a'];
    const all = [...data.greetings, ...data.colors, ...data.animals];
    return all.map((p, i) => ({
      character: p.hindi,
      transliteration: p.transliteration,
      pronunciation: p.english,
      exampleWord: '',
      exampleMeaning: p.english,
      emoji: p.emoji,
      id: 'phrase_' + i,
    }));
  }
  if (levelId === '10b') {
    const data = phrases['10b'];
    const all = [...data.bodyParts, ...data.familyRelations, ...data.conversations];
    return all.map((p, i) => ({
      character: p.hindi,
      transliteration: p.transliteration,
      pronunciation: p.english,
      exampleWord: '',
      exampleMeaning: p.english,
      emoji: p.emoji || '\u{1F4AC}',
      id: 'conv_' + i,
    }));
  }
  return [];
}

// ===== Mascot SVG =====
function getMascotSVG(mood = 'happy', size = 150) {
  // Cute elephant mascot "Golu"
  const colors = {
    body: '#A8D8EA',
    ear: '#7EC8E3',
    cheek: '#FFB5B5',
  };

  let expression = '';
  if (mood === 'happy') {
    expression = `<circle cx="62" cy="48" r="3" fill="#333"/>
      <circle cx="88" cy="48" r="3" fill="#333"/>
      <path d="M 65 60 Q 75 70 85 60" stroke="#333" stroke-width="2.5" fill="none" stroke-linecap="round"/>`;
  } else if (mood === 'celebrating') {
    expression = `<circle cx="62" cy="48" r="3" fill="#333"/>
      <circle cx="88" cy="48" r="3" fill="#333"/>
      <path d="M 63 58 Q 75 72 87 58" stroke="#333" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <text x="95" y="35" font-size="14">\u{2B50}</text>`;
  } else if (mood === 'encouraging') {
    expression = `<circle cx="62" cy="48" r="3" fill="#333"/>
      <circle cx="88" cy="48" r="3" fill="#333"/>
      <path d="M 67 62 Q 75 66 83 62" stroke="#333" stroke-width="2.5" fill="none" stroke-linecap="round"/>`;
  } else if (mood === 'idle') {
    expression = `<circle cx="62" cy="48" r="3" fill="#333"/>
      <circle cx="88" cy="48" r="3" fill="#333"/>
      <path d="M 67 62 L 83 62" stroke="#333" stroke-width="2" stroke-linecap="round"/>`;
  }

  return `<svg viewBox="0 0 150 150" width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg">
    <!-- Ears -->
    <ellipse cx="38" cy="55" rx="22" ry="28" fill="${colors.ear}" opacity="0.8"/>
    <ellipse cx="112" cy="55" rx="22" ry="28" fill="${colors.ear}" opacity="0.8"/>
    <ellipse cx="38" cy="55" rx="15" ry="20" fill="#C8E6F0" opacity="0.5"/>
    <ellipse cx="112" cy="55" rx="15" ry="20" fill="#C8E6F0" opacity="0.5"/>
    <!-- Body/Head -->
    <ellipse cx="75" cy="62" rx="35" ry="38" fill="${colors.body}"/>
    <!-- Trunk -->
    <path d="M 75 75 Q 75 95 68 110 Q 65 118 72 118 Q 78 118 78 112 Q 78 100 78 85" fill="${colors.body}" stroke="${colors.ear}" stroke-width="1"/>
    <!-- Cheeks -->
    <circle cx="55" cy="62" r="8" fill="${colors.cheek}" opacity="0.4"/>
    <circle cx="95" cy="62" r="8" fill="${colors.cheek}" opacity="0.4"/>
    <!-- Eyes & Expression -->
    ${expression}
    <!-- Crown/Hat -->
    <path d="M 58 28 L 65 18 L 72 26 L 78 14 L 85 26 L 92 20 L 92 32 L 58 32 Z" fill="#FFD93D"/>
  </svg>`;
}

// ===== RENDER FUNCTIONS =====

function render() {
  const app = document.getElementById('app');

  switch (state.page) {
    case 'welcome':
      renderWelcome(app);
      break;
    case 'levels':
      renderLevelSelect(app);
      break;
    case 'learn':
      renderLearnScreen(app);
      break;
    case 'quiz':
      renderQuizScreen(app);
      break;
    case 'quiz-result':
      renderQuizResult(app);
      break;
    case 'rewards':
      renderRewardsScreen(app);
      break;
    default:
      renderWelcome(app);
  }
}

// ===== WELCOME SCREEN =====
function renderWelcome(app) {
  const hasSavedProgress = state.progress.settings.difficulty !== null;

  app.innerHTML = `
    <div class="welcome-page">
      <div class="welcome-deco hindi">\u{0905}</div>
      <div class="welcome-deco hindi">\u{0915}</div>
      <div class="welcome-deco hindi">\u{0917}</div>
      <div class="welcome-deco hindi">\u{092E}</div>

      <div class="welcome-mascot anim-float">
        ${getMascotSVG('happy', 180)}
      </div>

      <h1 class="welcome-title hindi">\u{0939}\u{093F}\u{0902}\u{0926}\u{0940} \u{0938}\u{0940}\u{0916}\u{094B}</h1>
      <p class="welcome-subtitle">Learn Hindi with Golu!</p>
      <p class="welcome-tagline">Pick where you want to start</p>

      <div class="difficulty-section">
        <div class="difficulty-buttons stagger">
          <button class="difficulty-btn beginner anim-fade-in-up" data-diff="beginner">
            <div class="diff-icon">\u{1F331}</div>
            <div class="diff-text">
              <h3>Beginner</h3>
              <p>Vowels & Consonants</p>
            </div>
          </button>
          <button class="difficulty-btn intermediate anim-fade-in-up" data-diff="intermediate">
            <div class="diff-icon">\u{1F4DA}</div>
            <div class="diff-text">
              <h3>Intermediate</h3>
              <p>Matras & Words</p>
            </div>
          </button>
          <button class="difficulty-btn advanced anim-fade-in-up" data-diff="advanced">
            <div class="diff-icon">\u{1F680}</div>
            <div class="diff-text">
              <h3>Advanced</h3>
              <p>Sentences & Phrases</p>
            </div>
          </button>
        </div>
      </div>

      ${hasSavedProgress ? `
        <div class="continue-btn">
          <button class="btn btn-orange btn-lg" id="continue-btn">
            \u{25B6}\u{FE0F} Continue Learning
          </button>
        </div>
      ` : ''}
    </div>
  `;

  // Event listeners
  app.querySelectorAll('.difficulty-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      playEffect('click');
      const diff = btn.dataset.diff;
      state.progress.settings.difficulty = diff;
      saveProgress(state.progress);
      navigate('levels');
    });
  });

  const continueBtn = document.getElementById('continue-btn');
  if (continueBtn) {
    continueBtn.addEventListener('click', () => {
      playEffect('click');
      navigate('levels');
    });
  }
}

// ===== LEVEL SELECT SCREEN =====
function renderLevelSelect(app) {
  const progress = state.progress;
  const totalStars = getTotalStars(progress);
  const completedCount = progress.completedLevels.length;
  const totalLevels = levels.length;
  const progressPercent = Math.round((completedCount / totalLevels) * 100);

  const renderLevelCard = (level) => {
    const unlocked = isLevelUnlocked(level.id, progress);
    const completed = progress.completedLevels.includes(level.id);
    const isCurrent = unlocked && !completed;
    const starCount = progress.stars[level.id] || 0;

    let statusClass = '';
    if (!unlocked) statusClass = 'locked';
    else if (completed) statusClass = 'completed';
    else if (isCurrent) statusClass = 'current';

    return `
      <div class="level-card ${statusClass}" data-level="${level.id}" ${!unlocked ? '' : ''}>
        ${!unlocked ? '<span class="lock-icon">\u{1F512}</span>' : ''}
        <span class="level-emoji">${level.emoji}</span>
        <div class="level-id">Level ${level.id}</div>
        <div class="level-name">${level.name}</div>
        <div class="level-name-hindi hindi">${level.nameHindi}</div>
        <div class="level-stars">
          ${[1, 2, 3].map(i => `<span class="star ${i <= starCount ? 'filled' : ''}">\u{2B50}</span>`).join('')}
        </div>
      </div>
    `;
  };

  app.innerHTML = `
    <div class="level-page">
      <div class="header">
        <button class="header-back" id="back-home">\u{2190}</button>
        <span class="header-title hindi">\u{0938}\u{094D}\u{0924}\u{0930} \u{091A}\u{0941}\u{0928}\u{0947}\u{0902}</span>
        <button class="header-back" id="go-rewards">\u{1F3C6}</button>
      </div>

      <div class="level-content">
        <div class="level-summary anim-fade-in">
          <div class="summary-stars">
            <span class="star-icon">\u{2B50}</span>
            <span>${totalStars}</span>
          </div>
          <div class="summary-progress">
            <div class="progress-text">${completedCount}/${totalLevels} levels completed (${progressPercent}%)</div>
            <div class="progress-bar">
              <div class="progress-fill" style="width: ${progressPercent}%"></div>
            </div>
          </div>
        </div>

        <div class="level-group anim-fade-in-up">
          <div class="level-group-title">
            <span class="group-badge beginner">Beginner</span>
            <h2>Letters & Sounds</h2>
          </div>
          <div class="level-grid stagger">
            ${difficultyGroups.beginner.map(renderLevelCard).join('')}
          </div>
        </div>

        <div class="level-group anim-fade-in-up">
          <div class="level-group-title">
            <span class="group-badge intermediate">Intermediate</span>
            <h2>Matras & Words</h2>
          </div>
          <div class="level-grid stagger">
            ${difficultyGroups.intermediate.map(renderLevelCard).join('')}
          </div>
        </div>

        <div class="level-group anim-fade-in-up">
          <div class="level-group-title">
            <span class="group-badge advanced">Advanced</span>
            <h2>Sentences & Conversations</h2>
          </div>
          <div class="level-grid stagger">
            ${difficultyGroups.advanced.map(renderLevelCard).join('')}
          </div>
        </div>
      </div>

      <nav class="bottom-nav">
        <button class="nav-item" id="nav-home">
          <span class="nav-icon">\u{1F3E0}</span>
          <span>Home</span>
        </button>
        <button class="nav-item active" id="nav-learn">
          <span class="nav-icon">\u{1F4D6}</span>
          <span>Learn</span>
        </button>
        <button class="nav-item" id="nav-rewards">
          <span class="nav-icon">\u{1F3C6}</span>
          <span>Rewards</span>
        </button>
      </nav>
    </div>
  `;

  // Event listeners
  document.getElementById('back-home').addEventListener('click', () => {
    playEffect('click');
    navigate('welcome');
  });

  document.getElementById('go-rewards').addEventListener('click', () => {
    playEffect('click');
    navigate('rewards');
  });

  document.getElementById('nav-home').addEventListener('click', () => navigate('welcome'));
  document.getElementById('nav-learn').addEventListener('click', () => navigate('levels'));
  document.getElementById('nav-rewards').addEventListener('click', () => navigate('rewards'));

  app.querySelectorAll('.level-card:not(.locked)').forEach(card => {
    card.addEventListener('click', () => {
      playEffect('click');
      const levelId = card.dataset.level;
      const data = getLevelData(levelId);
      navigate('learn', {
        currentLevelId: levelId,
        currentLetterIndex: 0,
        currentLevelData: data,
      });
    });
  });
}

// ===== LEARN SCREEN =====
function renderLearnScreen(app) {
  const level = getLevel(state.currentLevelId);
  const data = state.currentLevelData;
  const idx = state.currentLetterIndex;
  const item = data[idx];

  if (!item || !level) {
    navigate('levels');
    return;
  }

  const isFirst = idx === 0;
  const isLast = idx === data.length - 1;
  const isSmallChar = item.character.length <= 3; // single letter vs word/sentence

  app.innerHTML = `
    <div class="learn-page">
      <div class="header">
        <button class="header-back" id="back-levels">\u{2190}</button>
        <span class="header-title">${level.name} <span class="hindi">${level.nameHindi}</span></span>
        <div class="header-action"></div>
      </div>

      <div class="learn-content">
        <div class="letter-card anim-bounce-in" id="letter-card">
          <div class="letter-main hindi" id="letter-speak" style="font-size: ${isSmallChar ? '8rem' : (item.character.length > 10 ? '1.8rem' : '2.8rem')}">
            ${item.character}
          </div>
          <div class="letter-translit">${item.transliteration}</div>
          <div class="letter-pronunciation">${item.pronunciation}</div>

          ${item.exampleWord ? `
            <div class="letter-example">
              <span class="example-emoji">${item.emoji}</span>
              <div class="example-text">
                <div class="example-word hindi">${item.exampleWord}</div>
                <div class="example-meaning">${item.exampleMeaning || ''}</div>
              </div>
            </div>
          ` : (item.emoji ? `
            <div class="letter-example">
              <span class="example-emoji">${item.emoji}</span>
              <div class="example-text">
                <div class="example-meaning">${item.exampleMeaning || item.pronunciation}</div>
              </div>
            </div>
          ` : '')}

          <button class="audio-btn" id="audio-btn">\u{1F50A}</button>
        </div>

        <div class="learn-nav">
          <button class="nav-arrow" id="prev-btn" ${isFirst ? 'disabled' : ''}>\u{2190}</button>
          <div class="learn-dots">
            ${data.map((_, i) => `
              <button class="learn-dot ${i === idx ? 'active' : (i < idx ? 'visited' : '')}" data-idx="${i}"></button>
            `).join('')}
          </div>
          <button class="nav-arrow" id="next-btn" ${isLast ? 'disabled' : ''}>\u{2192}</button>
        </div>

        ${isLast ? `
          <div class="start-quiz-section anim-fade-in-up">
            ${level.hasQuiz ? `
              <button class="btn btn-orange btn-lg" id="start-quiz">\u{1F3AF} Take the Quiz!</button>
            ` : `
              <button class="btn btn-green btn-lg" id="complete-level">\u{2705} Complete & Continue</button>
            `}
          </div>
        ` : ''}
      </div>
    </div>
  `;

  // Event listeners
  document.getElementById('back-levels').addEventListener('click', () => {
    playEffect('click');
    navigate('levels');
  });

  document.getElementById('audio-btn').addEventListener('click', () => {
    const btn = document.getElementById('audio-btn');
    btn.classList.add('playing');
    speakHindi(item.character, () => {
      btn.classList.remove('playing');
    });
  });

  document.getElementById('letter-speak').addEventListener('click', () => {
    speakHindi(item.character);
  });

  document.getElementById('prev-btn')?.addEventListener('click', () => {
    if (state.currentLetterIndex > 0) {
      playEffect('click');
      state.currentLetterIndex--;
      render();
    }
  });

  document.getElementById('next-btn')?.addEventListener('click', () => {
    if (state.currentLetterIndex < data.length - 1) {
      playEffect('click');
      state.currentLetterIndex++;
      render();
    }
  });

  // Dot navigation
  app.querySelectorAll('.learn-dot').forEach(dot => {
    dot.addEventListener('click', () => {
      playEffect('click');
      state.currentLetterIndex = parseInt(dot.dataset.idx);
      render();
    });
  });

  // Quiz / Complete button
  const quizBtn = document.getElementById('start-quiz');
  if (quizBtn) {
    quizBtn.addEventListener('click', () => {
      playEffect('click');
      const questions = generateQuizForLevel(state.currentLevelId);
      navigate('quiz', {
        quizQuestions: questions,
        quizIndex: 0,
        quizScore: 0,
        quizAnswered: false,
      });
    });
  }

  const completeBtn = document.getElementById('complete-level');
  if (completeBtn) {
    completeBtn.addEventListener('click', () => {
      // Complete without quiz - give 2 stars
      const progress = completeLevel(state.currentLevelId, 2);
      state.progress = progress;
      playEffect('levelup');
      showConfetti(30);

      // Check for new badges
      const newBadges = checkNewBadges(progress, progress.badges);
      if (newBadges.length > 0) {
        progress.badges = [...new Set([...progress.badges, ...newBadges])];
        saveProgress(progress);
      }

      const next = getNextLevel(state.currentLevelId);
      if (next) {
        const nextData = getLevelData(next.id);
        setTimeout(() => {
          navigate('learn', {
            currentLevelId: next.id,
            currentLetterIndex: 0,
            currentLevelData: nextData,
          });
        }, 1000);
      } else {
        setTimeout(() => navigate('levels'), 1000);
      }
    });
  }

  // Swipe support
  let touchStartX = 0;
  const card = document.getElementById('letter-card');
  card.addEventListener('touchstart', (e) => {
    touchStartX = e.touches[0].clientX;
  }, { passive: true });

  card.addEventListener('touchend', (e) => {
    const diff = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(diff) > 50) {
      if (diff < 0 && state.currentLetterIndex < data.length - 1) {
        state.currentLetterIndex++;
        render();
      } else if (diff > 0 && state.currentLetterIndex > 0) {
        state.currentLetterIndex--;
        render();
      }
    }
  }, { passive: true });
}

// ===== QUIZ SCREEN =====
function renderQuizScreen(app) {
  const questions = state.quizQuestions;
  const idx = state.quizIndex;
  const q = questions[idx];
  const total = questions.length;
  const progressPercent = ((idx) / total) * 100;

  if (!q) {
    navigate('levels');
    return;
  }

  let questionHTML = '';
  let optionsHTML = '';

  if (q.type === 'match_sound') {
    questionHTML = `
      <div class="q-instruction">${q.instruction}</div>
      <div class="q-audio-hint">
        <button class="audio-btn" id="quiz-audio">\u{1F50A}</button>
        <p style="margin-top:8px;color:var(--text-secondary);font-weight:600;">Tap to hear the letter</p>
      </div>
    `;
  } else if (q.type === 'identify') {
    questionHTML = `
      <div class="q-instruction">What letter is this?</div>
      <div class="q-prompt hindi">${q.question}</div>
    `;
  } else if (q.type === 'word_match') {
    questionHTML = `
      <div class="q-instruction">${q.instruction}</div>
      <div style="display:flex;align-items:center;justify-content:center;gap:12px;margin-top:8px;">
        <span style="font-size:3rem;">${q.questionEmoji}</span>
        <span class="hindi" style="font-size:2.5rem;font-weight:800;">${q.questionWord}</span>
      </div>
      <div class="q-prompt-english">${q.questionMeaning}</div>
    `;
  } else if (q.type === 'fill_blank') {
    questionHTML = `
      <div class="q-instruction">${q.instruction}</div>
      <div style="display:flex;align-items:center;justify-content:center;gap:12px;">
        <span style="font-size:2rem;">${q.emoji || ''}</span>
        <div class="fill-blank-word hindi">${q.displayWord}</div>
      </div>
      <div class="q-prompt-english">${q.meaning}</div>
    `;
  }

  optionsHTML = q.options.map((opt, i) => `
    <button class="quiz-option" data-idx="${i}" data-answer="${opt.character}">
      <span class="opt-hindi hindi">${opt.character}</span>
      ${opt.transliteration ? `<span class="opt-text">${opt.transliteration}</span>` : ''}
    </button>
  `).join('');

  app.innerHTML = `
    <div class="quiz-page">
      <div class="header">
        <button class="header-back" id="quiz-back">\u{2190}</button>
        <span class="header-title">Quiz - Level ${state.currentLevelId}</span>
        <div class="header-action"></div>
      </div>

      <div class="quiz-progress">
        <span class="q-count">${idx + 1}/${total}</span>
        <div class="progress-bar" style="flex:1">
          <div class="progress-fill" style="width: ${progressPercent}%"></div>
        </div>
      </div>

      <div class="quiz-content">
        <div class="quiz-question anim-fade-in">
          ${questionHTML}
        </div>

        <div class="quiz-options stagger">
          ${optionsHTML}
        </div>

        <div class="quiz-feedback" id="quiz-feedback"></div>
      </div>
    </div>
  `;

  // Play audio for sound quizzes
  if (q.type === 'match_sound') {
    setTimeout(() => speakHindi(q.questionAudio), 500);
  }

  // Event listeners
  document.getElementById('quiz-back').addEventListener('click', () => {
    playEffect('click');
    navigate('levels');
  });

  const audioBtn = document.getElementById('quiz-audio');
  if (audioBtn) {
    audioBtn.addEventListener('click', () => {
      speakHindi(q.questionAudio);
    });
  }

  // Answer options
  if (!state.quizAnswered) {
    app.querySelectorAll('.quiz-option').forEach(opt => {
      opt.addEventListener('click', () => handleQuizAnswer(opt, q));
    });
  }
}

function handleQuizAnswer(optElement, question) {
  if (state.quizAnswered) return;
  state.quizAnswered = true;

  const answer = optElement.dataset.answer;
  const isCorrect = answer === question.correctAnswer;
  const feedback = document.getElementById('quiz-feedback');

  // Disable all options
  document.querySelectorAll('.quiz-option').forEach(o => {
    o.setAttribute('disabled', 'true');
    if (o.dataset.answer === question.correctAnswer) {
      o.classList.add('correct');
    }
  });

  if (isCorrect) {
    optElement.classList.add('correct');
    state.quizScore++;
    playEffect('correct');
    feedback.innerHTML = `
      <div class="feedback-text correct">Correct! \u{1F389}</div>
      ${getMascotSVG('celebrating', 60)}
    `;
  } else {
    optElement.classList.add('wrong');
    playEffect('wrong');
    feedback.innerHTML = `
      <div class="feedback-text wrong">Not quite! \u{1F60A}</div>
      <div class="feedback-detail">The answer is <span class="hindi" style="font-weight:800;font-size:1.2rem;">${question.correctAnswer}</span></div>
      ${getMascotSVG('encouraging', 60)}
    `;
  }

  // Auto advance after delay
  setTimeout(() => {
    state.quizAnswered = false;
    if (state.quizIndex < state.quizQuestions.length - 1) {
      state.quizIndex++;
      render();
    } else {
      // Quiz complete!
      navigate('quiz-result');
    }
  }, isCorrect ? 1200 : 2000);
}

// ===== QUIZ RESULT SCREEN =====
function renderQuizResult(app) {
  const score = state.quizScore;
  const total = state.quizQuestions.length;
  const percent = Math.round((score / total) * 100);

  let starCount = 1;
  if (percent >= 90) starCount = 3;
  else if (percent >= 60) starCount = 2;

  let title = 'Good Try!';
  let titleClass = 'good';
  let mascotMood = 'encouraging';

  if (percent >= 90) {
    title = 'Perfect! \u{1F389}';
    titleClass = 'perfect';
    mascotMood = 'celebrating';
  } else if (percent >= 60) {
    title = 'Great Job! \u{1F44F}';
    titleClass = 'great';
    mascotMood = 'happy';
  }

  // Save progress
  const prevBadges = [...state.progress.badges];
  const progress = completeLevel(state.currentLevelId, starCount);
  state.progress = progress;

  // Check new badges
  const newBadges = checkNewBadges(progress, prevBadges);
  if (newBadges.length > 0) {
    progress.badges = [...new Set([...progress.badges, ...newBadges])];
    saveProgress(progress);
  }

  if (percent >= 60) {
    showConfetti(percent >= 90 ? 80 : 40);
    playEffect('levelup');
  }

  const nextLevel = getNextLevel(state.currentLevelId);

  app.innerHTML = `
    <div class="quiz-page">
      <div class="quiz-result">
        <div class="result-mascot">${getMascotSVG(mascotMood, 120)}</div>
        <h2 class="result-title ${titleClass}">${title}</h2>
        <p class="result-score">You got ${score} out of ${total} correct!</p>

        <div class="result-stars">
          ${[1, 2, 3].map(i => `<span class="star ${i <= starCount ? 'filled' : ''}">\u{2B50}</span>`).join('')}
        </div>

        ${newBadges.length > 0 ? `
          <div style="margin-bottom:24px;" class="anim-bounce-in">
            <p style="font-weight:700;color:var(--color-purple);margin-bottom:8px;">New Badge Earned!</p>
            ${newBadges.map(bId => {
              const b = badges.find(x => x.id === bId);
              return b ? `<span style="font-size:3rem;">${b.icon}</span> <span style="font-weight:700;">${b.name}</span>` : '';
            }).join('')}
          </div>
        ` : ''}

        <div class="result-actions">
          ${starCount < 3 ? `
            <button class="btn btn-outline" id="retry-quiz">\u{1F504} Try Again</button>
          ` : ''}
          ${nextLevel ? `
            <button class="btn btn-orange btn-lg" id="next-level">\u{27A1}\u{FE0F} Next: ${nextLevel.name}</button>
          ` : `
            <button class="btn btn-orange btn-lg" id="back-levels">\u{1F3E0} Back to Levels</button>
          `}
          <button class="btn btn-teal" id="go-rewards">\u{1F3C6} View Rewards</button>
        </div>
      </div>
    </div>
  `;

  // Event listeners
  document.getElementById('retry-quiz')?.addEventListener('click', () => {
    playEffect('click');
    const questions = generateQuizForLevel(state.currentLevelId);
    navigate('quiz', {
      quizQuestions: questions,
      quizIndex: 0,
      quizScore: 0,
      quizAnswered: false,
    });
  });

  document.getElementById('next-level')?.addEventListener('click', () => {
    playEffect('click');
    const data = getLevelData(nextLevel.id);
    navigate('learn', {
      currentLevelId: nextLevel.id,
      currentLetterIndex: 0,
      currentLevelData: data,
    });
  });

  document.getElementById('back-levels')?.addEventListener('click', () => {
    playEffect('click');
    navigate('levels');
  });

  document.getElementById('go-rewards')?.addEventListener('click', () => {
    playEffect('click');
    navigate('rewards');
  });
}

// ===== REWARDS SCREEN =====
function renderRewardsScreen(app) {
  const progress = state.progress;
  const totalStars = getTotalStars(progress);
  const completedCount = progress.completedLevels.length;
  const unlockedBadges = getUnlockedBadges(progress);

  // Day labels for streak
  const dayLabels = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

  app.innerHTML = `
    <div class="rewards-page">
      <div class="header">
        <button class="header-back" id="back-levels">\u{2190}</button>
        <span class="header-title">\u{1F3C6} Rewards</span>
        <div class="header-action"></div>
      </div>

      <div class="rewards-content">
        <!-- Streak -->
        <div class="streak-card anim-fade-in">
          <span class="streak-icon">\u{1F525}</span>
          <div class="streak-count">${progress.streakDays}</div>
          <div class="streak-label">Day Streak</div>
          <div class="streak-days">
            ${dayLabels.map((d, i) => `
              <div class="streak-day ${i < Math.min(progress.streakDays, 7) ? 'done' : ''}">${d}</div>
            `).join('')}
          </div>
        </div>

        <!-- Stats -->
        <div class="rewards-stats anim-fade-in-up">
          <div class="stat-card">
            <span class="stat-icon">\u{2B50}</span>
            <div class="stat-value">${totalStars}</div>
            <div class="stat-label">Stars</div>
          </div>
          <div class="stat-card">
            <span class="stat-icon">\u{1F4DA}</span>
            <div class="stat-value">${completedCount}</div>
            <div class="stat-label">Levels</div>
          </div>
          <div class="stat-card">
            <span class="stat-icon">\u{1F3C5}</span>
            <div class="stat-value">${unlockedBadges.length}</div>
            <div class="stat-label">Badges</div>
          </div>
        </div>

        <!-- Badges -->
        <div class="badge-section">
          <h2>\u{1F396}\u{FE0F} Badge Collection</h2>
          <div class="badge-grid stagger">
            ${badges.map(b => {
              const isUnlocked = unlockedBadges.includes(b.id);
              return `
                <div class="badge-card ${isUnlocked ? 'unlocked' : 'locked'}">
                  <span class="badge-icon">${b.icon}</span>
                  <div class="badge-name">${b.name}</div>
                  <div class="badge-desc">${isUnlocked ? b.nameHindi : b.description}</div>
                </div>
              `;
            }).join('')}
          </div>
        </div>

        <!-- Settings -->
        <div class="settings-section">
          <h2>\u{2699}\u{FE0F} Settings</h2>
          <div class="setting-row">
            <span class="setting-label">\u{1F50A} Audio</span>
            <button class="toggle ${progress.settings.audioEnabled ? 'on' : ''}" id="toggle-audio">
              <div class="toggle-knob"></div>
            </button>
          </div>
          <div class="setting-row">
            <span class="setting-label">\u{1F5D1}\u{FE0F} Reset Progress</span>
            <button class="reset-btn" id="reset-btn">Reset</button>
          </div>
        </div>
      </div>

      <nav class="bottom-nav">
        <button class="nav-item" id="nav-home">
          <span class="nav-icon">\u{1F3E0}</span>
          <span>Home</span>
        </button>
        <button class="nav-item" id="nav-learn">
          <span class="nav-icon">\u{1F4D6}</span>
          <span>Learn</span>
        </button>
        <button class="nav-item active" id="nav-rewards">
          <span class="nav-icon">\u{1F3C6}</span>
          <span>Rewards</span>
        </button>
      </nav>
    </div>
  `;

  // Event listeners
  document.getElementById('back-levels').addEventListener('click', () => {
    playEffect('click');
    navigate('levels');
  });

  document.getElementById('nav-home').addEventListener('click', () => navigate('welcome'));
  document.getElementById('nav-learn').addEventListener('click', () => navigate('levels'));
  document.getElementById('nav-rewards').addEventListener('click', () => navigate('rewards'));

  document.getElementById('toggle-audio').addEventListener('click', () => {
    state.progress.settings.audioEnabled = !state.progress.settings.audioEnabled;
    saveProgress(state.progress);
    render();
  });

  document.getElementById('reset-btn').addEventListener('click', () => {
    if (confirm('Are you sure you want to reset all progress? This cannot be undone!')) {
      state.progress = resetProgress();
      navigate('welcome');
    }
  });
}

// ===== Start the app =====
init();
