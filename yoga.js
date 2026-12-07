const yogaPoses = [
  { name: 'Mountain Pose', symbol: '✺', image: 'https://upload.wikimedia.org/wikipedia/commons/4/45/Tadasana_Yoga-Asana_Nina-Mel.jpg', alt: 'Mountain Pose — Tadasana', source: 'https://commons.wikimedia.org/wiki/File:Tadasana_Yoga-Asana_Nina-Mel.jpg', cue: 'Stand with your feet grounded and knees soft. Let your shoulders relax, and feel the support of the earth beneath you.', breath: 'Take three unhurried breaths. Imagine your spine growing tall without becoming rigid.' },
  { name: 'Cat–Cow', symbol: '≈', image: 'https://upload.wikimedia.org/wikipedia/commons/3/3c/Marjariasana.JPG', alt: 'Cat Pose — Marjariasana', source: 'https://commons.wikimedia.org/wiki/File:Marjariasana.JPG', cue: 'Come onto hands and knees, with hands under shoulders. If this is uncomfortable, stay seated and make small, easy movements through your spine.', breath: 'As you breathe in, gently broaden your chest. As you breathe out, softly round your back. Move only within a comfortable range.' },
  { name: 'Child’s Pose', symbol: '☾', image: 'https://upload.wikimedia.org/wikipedia/commons/0/09/Balasana.JPG', alt: 'Child’s Pose — Balasana', source: 'https://commons.wikimedia.org/wiki/File:Balasana.JPG', cue: 'From hands and knees, ease your hips back only as far as feels good. Rest your head on a cushion, or choose a comfortable seated position instead.', breath: 'Let your breath move naturally. This is a resting pose—feel free to remain here or come out at any time.' },
  { name: 'Low Lunge', symbol: '⌁', image: 'https://upload.wikimedia.org/wikipedia/commons/8/89/Anjaneyasana_Low_Lunge_Yoga.jpg', alt: 'Low Lunge — Anjaneyasana', source: 'https://commons.wikimedia.org/wiki/File:Anjaneyasana_Low_Lunge_Yoga.jpg', cue: 'From hands and knees, bring one foot forward between your hands. Pad the back knee and keep your hands supported. Stay upright if lowering feels uncomfortable.', breath: 'Breathe gently for a few moments, then return to hands and knees and switch sides. Skip this pose if it does not feel right.' },
  { name: 'Seated Twist', symbol: '◉', image: 'https://upload.wikimedia.org/wikipedia/commons/d/d1/Ardha_matsyendrasana.JPG', alt: 'Seated Twist — Ardha Matsyendrasana', source: 'https://commons.wikimedia.org/wiki/File:Ardha_matsyendrasana.JPG', cue: 'Sit comfortably with your spine easy and tall. Turn your chest just a little to one side, using your hands for light support—not leverage.', breath: 'Take a few soft breaths, return to center, and try the other side. Keep the movement small and comfortable.' },
  { name: 'Rest', symbol: '✧', image: 'https://upload.wikimedia.org/wikipedia/commons/5/57/Shavasana-Dead-Body_Yoga_Pose_Asana.jpg', alt: 'Rest — Savasana', source: 'https://commons.wikimedia.org/wiki/File:Shavasana-Dead-Body_Yoga_Pose_Asana.jpg', cue: 'Settle in a comfortable seated or lying position. Let your hands rest wherever they feel at ease.', breath: 'Release the effort of the practice. Notice the ground beneath you and let your breathing return to its own rhythm.' }
];

const poseName = document.querySelector('#pose-name');
const poseCue = document.querySelector('#pose-cue');
const poseBreath = document.querySelector('#pose-breath');
const poseNumber = document.querySelector('#pose-number');
const poseTimer = document.querySelector('#pose-timer');
const poseImage = document.querySelector('#pose-image');
const posePhotoCredit = document.querySelector('#pose-photo-credit');
const progress = document.querySelector('#session-progress');
const progressFill = document.querySelector('#progress-fill');
const poseListItems = [...document.querySelectorAll('#pose-list li')];
const sessionToggle = document.querySelector('#session-toggle');
const sessionStatus = document.querySelector('#session-status');
const skipButton = document.querySelector('#skip-pose');
const resetButton = document.querySelector('#reset-session');
const poseDuration = 45;
let poseIndex = 0;
let secondsLeft = poseDuration;
let timerId = null;
let isRunning = false;
let isComplete = false;

function formatTime(seconds) { const minutes = Math.floor(seconds / 60); return `${minutes}:${String(seconds % 60).padStart(2, '0')}`; }

function renderPose() {
  const pose = yogaPoses[poseIndex];
  poseName.textContent = pose.name;
  poseCue.textContent = pose.cue;
  poseBreath.textContent = pose.breath;
  poseNumber.textContent = `${String(poseIndex + 1).padStart(2, '0')} / ${String(yogaPoses.length).padStart(2, '0')}`;
  poseTimer.textContent = formatTime(secondsLeft);
  poseImage.src = pose.image;
  poseImage.alt = pose.alt;
  posePhotoCredit.href = pose.source;
  progress.setAttribute('aria-valuenow', String(poseIndex + 1));
  progressFill.style.width = `${((poseIndex + 1) / yogaPoses.length) * 100}%`;
  poseListItems.forEach((item, index) => {
    item.classList.toggle('is-current', index === poseIndex);
    if (index === poseIndex) item.setAttribute('aria-current', 'step'); else item.removeAttribute('aria-current');
  });
}

function setRunning(running) { isRunning = running; sessionToggle.setAttribute('aria-pressed', String(running)); sessionToggle.innerHTML = running ? 'Pause session <span aria-hidden="true">Ⅱ</span>' : 'Resume session <span aria-hidden="true">▶</span>'; }
function stopTimer() { if (timerId !== null) { window.clearInterval(timerId); timerId = null; } }
function finishSession() { stopTimer(); isRunning = false; isComplete = true; sessionToggle.setAttribute('aria-pressed', 'false'); sessionToggle.innerHTML = 'Begin again <span aria-hidden="true">↻</span>'; sessionStatus.textContent = 'Your flow is complete. Take a moment to notice how you feel.'; }
function advancePose() { if (poseIndex >= yogaPoses.length - 1) { finishSession(); return; } poseIndex += 1; secondsLeft = poseDuration; renderPose(); sessionStatus.textContent = `${yogaPoses[poseIndex].name}. Move into the pose in your own time.`; }
function startTimer() { if (isComplete) { poseIndex = 0; secondsLeft = poseDuration; isComplete = false; renderPose(); } setRunning(true); sessionStatus.textContent = `In ${yogaPoses[poseIndex].name}. Follow the cue, and keep everything comfortable.`; timerId = window.setInterval(() => { secondsLeft -= 1; poseTimer.textContent = formatTime(secondsLeft); if (secondsLeft <= 0) advancePose(); }, 1000); }

sessionToggle.addEventListener('click', () => { if (isRunning) { stopTimer(); setRunning(false); sessionStatus.textContent = 'Session paused. Resume whenever you feel ready.'; return; } startTimer(); });
skipButton.addEventListener('click', () => { if (isComplete) return; if (poseIndex === yogaPoses.length - 1) { finishSession(); return; } advancePose(); });
resetButton.addEventListener('click', () => { stopTimer(); poseIndex = 0; secondsLeft = poseDuration; isComplete = false; setRunning(false); sessionToggle.innerHTML = 'Begin session <span aria-hidden="true">▶</span>'; sessionStatus.textContent = 'Whenever you’re ready. Press begin to start the gentle timer.'; renderPose(); });

const menuToggle = document.querySelector('.menu-toggle');
const primaryNav = document.querySelector('#primary-nav');
menuToggle.addEventListener('click', () => { const expanded = menuToggle.getAttribute('aria-expanded') === 'true'; menuToggle.setAttribute('aria-expanded', String(!expanded)); menuToggle.setAttribute('aria-label', expanded ? 'Open navigation' : 'Close navigation'); primaryNav.classList.toggle('open', !expanded); });
primaryNav.addEventListener('click', (event) => { if (event.target.closest('a')) { menuToggle.setAttribute('aria-expanded', 'false'); menuToggle.setAttribute('aria-label', 'Open navigation'); primaryNav.classList.remove('open'); } });

document.querySelector('#year').textContent = new Date().getFullYear();
renderPose();
