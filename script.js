const prompts = [
  'What is one thing your body is asking for today?',
  'When did you feel most like yourself this week?',
  'What can you gently let go of for now?',
  'What is something small that brought you comfort recently?',
  'If you could offer yourself one kind sentence, what would it be?',
  'What part of your day would you like to experience more slowly?',
  'What are you ready to give yourself permission to do?'
];

const promptText = document.querySelector('#prompt-text');
const promptButton = document.querySelector('#new-prompt');
let previousPrompt = 0;

promptButton.addEventListener('click', () => {
  let nextPrompt = Math.floor(Math.random() * prompts.length);
  if (prompts.length > 1 && nextPrompt === previousPrompt) {
    nextPrompt = (nextPrompt + 1 + Math.floor(Math.random() * (prompts.length - 1))) % prompts.length;
  }
  previousPrompt = nextPrompt;
  promptText.textContent = prompts[nextPrompt];
});

const breathButton = document.querySelector('#breath-button');
const breathOrbit = document.querySelector('#breath-orbit');
const breathCue = document.querySelector('#breath-cue');
let breathing = false;
let breathTimeout;
let breathCount = 0;
const breathPhases = [
  { name: 'Breathe in', className: 'inhale', duration: 4000 },
  { name: 'Breathe out', className: 'exhale', duration: 6000 }
];

function runBreathPhase() {
  if (!breathing) return;
  const phase = breathPhases[breathCount % breathPhases.length];
  breathOrbit.classList.remove('inhale', 'exhale');
  breathOrbit.classList.add(phase.className);
  breathCue.textContent = phase.name;
  breathCount += 1;
  breathTimeout = window.setTimeout(runBreathPhase, phase.duration);
}

function stopBreathing() {
  breathing = false;
  window.clearTimeout(breathTimeout);
  breathOrbit.classList.remove('inhale', 'exhale');
  breathCue.textContent = 'Ready when you are';
  breathButton.innerHTML = 'Begin breathing <span aria-hidden="true">→</span>';
  breathButton.setAttribute('aria-pressed', 'false');
}

breathButton.addEventListener('click', () => {
  if (breathing) {
    stopBreathing();
    return;
  }
  breathing = true;
  breathCount = 0;
  breathButton.innerHTML = 'End practice <span aria-hidden="true">×</span>';
  breathButton.setAttribute('aria-pressed', 'true');
  runBreathPhase();
});

const journalForm = document.querySelector('#journal-form');
const journalEntry = document.querySelector('#journal-entry');
const saveStatus = document.querySelector('#save-status');
const journalKey = 'still-and-becoming-journal';

try {
  const savedEntry = localStorage.getItem(journalKey);
  if (savedEntry) {
    journalEntry.value = savedEntry;
    saveStatus.textContent = 'Your last note is here when you need it.';
  }
} catch {
  saveStatus.textContent = 'Your note will stay here while this page is open.';
}

journalForm.addEventListener('submit', (event) => {
  event.preventDefault();
  try {
    localStorage.setItem(journalKey, journalEntry.value);
    saveStatus.textContent = 'Saved with care.';
  } catch {
    saveStatus.textContent = 'Could not save in this browser. Your note is still here for now.';
  }
});

journalEntry.addEventListener('input', () => {
  saveStatus.textContent = 'Your space is ready.';
});

const menuToggle = document.querySelector('.menu-toggle');
const primaryNav = document.querySelector('#primary-nav');
menuToggle.addEventListener('click', () => {
  const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isExpanded));
  menuToggle.setAttribute('aria-label', isExpanded ? 'Open navigation' : 'Close navigation');
  primaryNav.classList.toggle('open', !isExpanded);
});

primaryNav.addEventListener('click', (event) => {
  if (event.target.closest('a')) {
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation');
    primaryNav.classList.remove('open');
  }
});

document.querySelector('#year').textContent = new Date().getFullYear();
