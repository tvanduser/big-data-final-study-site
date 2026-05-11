// ===== TAB NAVIGATION =====
const tabBtns = document.querySelectorAll('.tab-btn');
const sections = document.querySelectorAll('.section');

tabBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const target = btn.dataset.target;
    tabBtns.forEach(b => { b.classList.remove('tab-btn--active'); b.setAttribute('aria-selected', 'false'); });
    sections.forEach(s => s.classList.remove('section--active'));
    btn.classList.add('tab-btn--active');
    btn.setAttribute('aria-selected', 'true');
    document.getElementById(target).classList.add('section--active');
  });
});


// ===== FLASHCARD MODULE =====
let fcState = { cards: [], filtered: [], currentIndex: 0, flipped: false };

function initFlashcards() {
  fcState.cards = FLASHCARDS;
  applyFilter('all');
  document.querySelectorAll('#flashcards .filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#flashcards .filter-btn').forEach(b => b.classList.remove('filter-btn--active'));
      btn.classList.add('filter-btn--active');
      applyFilter(btn.dataset.unit);
    });
  });
  document.getElementById('prev-card').addEventListener('click', () => navigate(-1));
  document.getElementById('next-card').addEventListener('click', () => navigate(1));
  document.getElementById('flip-card').addEventListener('click', flipCard);
  const card = document.getElementById('flashcard');
  card.addEventListener('click', flipCard);
  card.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flipCard(); }
    if (e.key === 'ArrowLeft') navigate(-1);
    if (e.key === 'ArrowRight') navigate(1);
  });
  document.addEventListener('keydown', e => {
    if (!document.getElementById('flashcards').classList.contains('section--active')) return;
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
    if (e.key === 'ArrowLeft') navigate(-1);
    if (e.key === 'ArrowRight') navigate(1);
    if (e.key === ' ') { e.preventDefault(); flipCard(); }
  });
}

function applyFilter(unit) {
  fcState.filtered = unit === 'all' ? [...fcState.cards] : fcState.cards.filter(c => c.unit === parseInt(unit));
  fcState.currentIndex = 0;
  fcState.flipped = false;
  renderCard();
}

function renderCard() {
  const card = fcState.filtered[fcState.currentIndex];
  if (!card) return;
  const el = document.getElementById('flashcard');
  el.classList.remove('flipped');
  fcState.flipped = false;
  document.getElementById('card-question').textContent = card.question;
  document.getElementById('card-answer').textContent = card.answer;
  const badge = document.getElementById('card-unit-badge');
  badge.textContent = `Unit ${card.unit}`;
  badge.className = `card-unit-badge badge-${card.unit}`;
  document.getElementById('card-counter').textContent = `Card ${fcState.currentIndex + 1} of ${fcState.filtered.length}`;
}

function flipCard() {
  fcState.flipped = !fcState.flipped;
  document.getElementById('flashcard').classList.toggle('flipped', fcState.flipped);
}

function navigate(dir) {
  const total = fcState.filtered.length;
  fcState.currentIndex = (fcState.currentIndex + dir + total) % total;
  renderCard();
}


// ===== QUIZ MODULE =====
let quizState = { shuffled: [], currentIndex: 0, answers: [], answered: false, selectedUnit: 'all' };

function shuffleArray(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function initQuiz() {
  document.querySelectorAll('#quiz-start .filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#quiz-start .filter-btn').forEach(b => b.classList.remove('filter-btn--active'));
      btn.classList.add('filter-btn--active');
      quizState.selectedUnit = btn.dataset.quizUnit;
    });
  });
  document.getElementById('start-quiz-btn').addEventListener('click', startQuiz);
  document.getElementById('quiz-submit-btn').addEventListener('click', submitAnswer);
  document.getElementById('quiz-next-btn').addEventListener('click', nextQuestion);
  document.getElementById('retry-btn').addEventListener('click', resetQuiz);
}

function startQuiz() {
  const pool = quizState.selectedUnit === 'all'
    ? QUIZ_QUESTIONS
    : QUIZ_QUESTIONS.filter(q => q.unit === parseInt(quizState.selectedUnit));
  quizState.shuffled = shuffleArray(pool);
  quizState.currentIndex = 0;
  quizState.answers = new Array(quizState.shuffled.length).fill(null);
  quizState.answered = false;
  document.getElementById('quiz-start').classList.add('hidden');
  document.getElementById('quiz-results').classList.add('hidden');
  document.getElementById('quiz-active').classList.remove('hidden');
  renderQuestion();
}

function renderQuestion() {
  const q = quizState.shuffled[quizState.currentIndex];
  const total = quizState.shuffled.length;
  quizState.answered = false;
  document.getElementById('quiz-progress-bar').style.width = `${(quizState.currentIndex / total) * 100}%`;
  document.getElementById('quiz-progress-label').textContent = `Question ${quizState.currentIndex + 1} of ${total}`;
  document.getElementById('quiz-question-text').textContent = q.question;
  const feedback = document.getElementById('quiz-feedback');
  feedback.className = 'quiz-feedback hidden';
  feedback.textContent = '';
  document.getElementById('quiz-submit-btn').classList.remove('hidden');
  const nextBtn = document.getElementById('quiz-next-btn');
  nextBtn.classList.add('hidden');
  nextBtn.textContent = 'Next Question →';

  // Build choices with shuffled order (track original indices)
  const choiceOrder = shuffleArray([0, 1, 2, 3]);
  const choicesEl = document.getElementById('quiz-choices');
  choicesEl.innerHTML = '';
  choicesEl.dataset.choiceOrder = JSON.stringify(choiceOrder);
  choiceOrder.forEach((origIdx, displayIdx) => {
    const label = document.createElement('label');
    label.className = 'choice-label';
    label.dataset.origIdx = origIdx;
    label.innerHTML = `<input type="radio" name="quiz-choice" value="${origIdx}" /> ${q.choices[origIdx]}`;
    choicesEl.appendChild(label);
  });
}

function submitAnswer() {
  if (quizState.answered) return;
  const selected = document.querySelector('input[name="quiz-choice"]:checked');
  if (!selected) return;
  quizState.answered = true;
  const choiceIndex = parseInt(selected.value);
  const q = quizState.shuffled[quizState.currentIndex];
  quizState.answers[quizState.currentIndex] = choiceIndex;
  document.querySelectorAll('.choice-label').forEach(label => {
    const orig = parseInt(label.dataset.origIdx);
    label.classList.add('disabled');
    if (orig === q.correctIndex) label.classList.add('correct');
    else if (orig === choiceIndex && choiceIndex !== q.correctIndex) label.classList.add('incorrect');
  });
  const feedback = document.getElementById('quiz-feedback');
  if (choiceIndex === q.correctIndex) {
    feedback.className = 'quiz-feedback correct';
    feedback.textContent = `✓ Correct! ${q.explanation}`;
  } else {
    feedback.className = 'quiz-feedback incorrect';
    feedback.textContent = `✗ Incorrect. ${q.explanation}`;
  }
  document.getElementById('quiz-submit-btn').classList.add('hidden');
  const isLast = quizState.currentIndex === quizState.shuffled.length - 1;
  const nextBtn = document.getElementById('quiz-next-btn');
  if (isLast) nextBtn.textContent = 'See Results →';
  nextBtn.classList.remove('hidden');
}

function nextQuestion() {
  if (quizState.currentIndex < quizState.shuffled.length - 1) {
    quizState.currentIndex++;
    renderQuestion();
  } else {
    showResults();
  }
}

function showResults() {
  document.getElementById('quiz-active').classList.add('hidden');
  document.getElementById('quiz-results').classList.remove('hidden');
  const correct = quizState.answers.filter((a, i) => a === quizState.shuffled[i].correctIndex).length;
  const total = quizState.shuffled.length;
  const pct = Math.round((correct / total) * 100);
  document.getElementById('results-score').textContent = `${correct} / ${total} (${pct}%)`;
  let msg, trophy;
  if (pct >= 90) { msg = "Excellent! You're well prepared for this final."; trophy = '🏆'; }
  else if (pct >= 75) { msg = "Good job! Review the questions you missed and you'll be ready."; trophy = '🎯'; }
  else if (pct >= 60) { msg = "Keep going — re-read the explanations for the ones you got wrong."; trophy = '📚'; }
  else { msg = "More practice needed. Try the flashcards for the topics that tripped you up."; trophy = '💪'; }
  document.getElementById('results-message').textContent = msg;
  document.getElementById('results-trophy').textContent = trophy;
  document.getElementById('quiz-progress-bar').style.width = '100%';
}

function resetQuiz() {
  document.getElementById('quiz-results').classList.add('hidden');
  document.getElementById('quiz-active').classList.add('hidden');
  document.getElementById('quiz-start').classList.remove('hidden');
}


// ===== STUDY GUIDE MODULE =====
let guideObserver = null;

function initStudyGuide() {
  const container = document.getElementById('guide-content');
  const sidebarInner = document.getElementById('guide-sidebar-inner');

  [6, 7, 8].forEach(unitNum => {
    const unit = STUDY_GUIDE[unitNum];
    const unitId = `unit-${unitNum}`;

    // Build sidebar unit label
    const unitLabel = document.createElement('div');
    unitLabel.className = `sidebar-unit-label label-${unitNum}`;
    unitLabel.textContent = `Unit ${unitNum}`;
    sidebarInner.appendChild(unitLabel);

    // Build accordion unit
    const unitEl = document.createElement('div');
    unitEl.className = 'guide-unit';
    unitEl.id = unitId;

    const header = document.createElement('div');
    header.className = 'guide-unit-header';
    header.innerHTML = `
      <div class="unit-header-left">
        <span class="unit-color-dot dot-${unitNum}"></span>
        <span class="guide-unit-title">${unit.title}</span>
      </div>
      <span class="guide-unit-chevron">▼</span>`;
    header.addEventListener('click', () => unitEl.classList.toggle('open'));

    const body = document.createElement('div');
    body.className = 'guide-unit-body';

    unit.sections.forEach((section, idx) => {
      const topicId = `topic-${unitNum}-${idx}`;
      const topicEl = document.createElement('div');
      topicEl.className = 'guide-topic';
      topicEl.id = topicId;
      topicEl.innerHTML = `<h3>${section.heading}</h3><ul>${section.bullets.map(b => `<li>${b}</li>`).join('')}</ul>`;
      body.appendChild(topicEl);

      // Build sidebar link
      const link = document.createElement('button');
      link.className = 'sidebar-link';
      link.dataset.topicId = topicId;
      link.dataset.unitId = unitId;
      link.textContent = section.heading;
      link.addEventListener('click', () => {
        // Open the accordion if closed
        if (!unitEl.classList.contains('open')) unitEl.classList.add('open');
        // Slight delay so the body is visible before scrolling
        setTimeout(() => {
          topicEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, unitEl.classList.contains('open') ? 0 : 60);
        // Set active link immediately
        setActiveSidebarLink(topicId);
      });
      sidebarInner.appendChild(link);
    });

    unitEl.appendChild(header);
    unitEl.appendChild(body);
    container.appendChild(unitEl);
  });

  // Open all units by default on desktop
  if (window.innerWidth >= 641) {
    document.querySelectorAll('.guide-unit').forEach(u => u.classList.add('open'));
  }

  // Expand / Collapse All buttons
  document.getElementById('expand-all-btn').addEventListener('click', () => {
    document.querySelectorAll('.guide-unit').forEach(u => u.classList.add('open'));
  });
  document.getElementById('collapse-all-btn').addEventListener('click', () => {
    document.querySelectorAll('.guide-unit').forEach(u => u.classList.remove('open'));
  });

  // Scroll spy using IntersectionObserver
  const allTopics = document.querySelectorAll('.guide-topic');
  guideObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) setActiveSidebarLink(entry.target.id);
    });
  }, { rootMargin: '-10% 0px -80% 0px', threshold: 0 });
  allTopics.forEach(t => guideObserver.observe(t));
}

function setActiveSidebarLink(topicId) {
  document.querySelectorAll('.sidebar-link').forEach(l => {
    l.classList.toggle('active', l.dataset.topicId === topicId);
  });
  // Scroll the active link into view within the sidebar
  const activeLink = document.querySelector(`.sidebar-link[data-topic-id="${topicId}"]`);
  if (activeLink) activeLink.scrollIntoView({ block: 'nearest' });
}


// ===== INIT =====
initFlashcards();
initQuiz();
initStudyGuide();
