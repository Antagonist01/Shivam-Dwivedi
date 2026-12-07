import { profile, projects, galleryProjects, flow, validTheme, filterProjects, searchPortfolio, contactLink } from './content.js';
import { createSculpture } from './sculpture.js';

const root = document.documentElement;
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const themeKey = 'shivam.portfolio.theme.v1';
const motionKey = 'shivam.portfolio.motion.v1';
const all = (selector, parent = document) => [...parent.querySelectorAll(selector)];
const one = (selector, parent = document) => parent.querySelector(selector);
const make = (tag, text, className) => {
  const element = document.createElement(tag);
  if (text !== undefined) element.textContent = text;
  if (className) element.className = className;
  return element;
};
function remember(key, value) {
  try { localStorage.setItem(key, value); } catch { /* Preferences still work in this visit when storage is unavailable. */ }
}

all('[data-project], [data-open-search], #copy-email, #motion-toggle, [data-motion-toggle], .menu-toggle').forEach(button => { button.hidden = false; });
one('#year').textContent = String(new Date().getFullYear());

function setTheme(value) {
  const theme = validTheme(value);
  root.dataset.theme = theme;
  all('input[name="theme"]').forEach(input => { input.checked = input.value === theme; });
  one('meta[name="theme-color"]').content = getComputedStyle(root).getPropertyValue('--bg').trim();
  return theme;
}
setTheme(root.dataset.theme);
const themePicker = one('.theme-picker');
all('input[name="theme"]').forEach(input => input.addEventListener('change', () => {
  remember(themeKey, setTheme(input.value));
  themePicker.open = false;
  one('summary', themePicker).focus();
}));
document.addEventListener('pointerdown', event => { if (!themePicker.contains(event.target)) themePicker.open = false; });

const motionButtons = all('#motion-toggle, [data-motion-toggle]');
function updateMotionButton() {
  const paused = root.dataset.motion === 'paused';
  motionButtons.forEach(button => {
    button.setAttribute('aria-pressed', String(paused));
    button.setAttribute('aria-label', paused ? 'Resume motion' : 'Pause motion');
    const label = one('span', button);
    if (label) label.textContent = paused ? 'Resume motion' : 'Pause motion';
    one('use', button).setAttribute('href', paused ? '#i-play' : '#i-pause');
  });
}
updateMotionButton();
motionButtons.forEach(button => button.addEventListener('click', () => {
  root.dataset.motion = root.dataset.motion === 'paused' ? 'running' : 'paused';
  remember(motionKey, root.dataset.motion);
  updateMotionButton();
}));

const menuButton = one('.menu-toggle');
const mobileNav = one('#mobile-nav');
function closeMenu() { mobileNav.hidden = true; menuButton.setAttribute('aria-expanded', 'false'); menuButton.setAttribute('aria-label', 'Open navigation'); }
menuButton.addEventListener('click', () => {
  const open = mobileNav.hidden;
  mobileNav.hidden = !open;
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
});
all('a', mobileNav).forEach(link => link.addEventListener('click', closeMenu));
window.matchMedia('(min-width: 1001px)').addEventListener('change', event => { if (event.matches) closeMenu(); });

const sculpture = createSculpture(one('#system-sculpture'), root, reducedMotion);
all('[data-flow]').forEach((button, index) => button.addEventListener('click', () => {
  const stage = flow[button.dataset.flow];
  if (!stage) return;
  all('[data-flow]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  one('.system-map').dataset.flowActive = button.dataset.flow;
  one('#sculpture-stage').textContent = `0${index + 1} / ${button.dataset.flow.toUpperCase()}`;
  sculpture.setStage(button.dataset.flow);
  one('#flow-title').textContent = stage.title;
  one('#flow-text').textContent = stage.text;
  one('#flow-tools').textContent = stage.tools;
}));

function showProjects(category) {
  const selected = ['all', 'web', 'data'].includes(category) ? category : 'all';
  const visible = filterProjects(selected);
  all('[data-project-card]').forEach(card => {
    card.hidden = !visible.some(project => project.id === card.dataset.projectCard);
    card.classList.add('is-visible');
  });
  all('[data-filter]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === selected)));
  one('.work-grid').classList.toggle('is-filtered', selected !== 'all');
  one('#project-count').textContent = visible.length + (visible.length === 1 ? ' project' : ' projects');
}
all('[data-filter]').forEach(button => button.addEventListener('click', () => showProjects(button.dataset.filter)));
all('[data-show-filter]').forEach(link => link.addEventListener('click', () => showProjects(link.dataset.showFilter)));

const capabilityTabs = all('[data-capability]');
function setCapability(button, focus = false) {
  capabilityTabs.forEach(tab => {
    const selected = tab === button;
    tab.setAttribute('aria-selected', String(selected));
    tab.tabIndex = selected ? 0 : -1;
    one('#' + tab.getAttribute('aria-controls')).hidden = !selected;
  });
  if (focus) button.focus();
}
capabilityTabs.forEach((button, index) => {
  button.addEventListener('click', () => setCapability(button));
  button.addEventListener('keydown', event => {
    const steps = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
    if (!(event.key in steps) && event.key !== 'Home' && event.key !== 'End') return;
    event.preventDefault();
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? capabilityTabs.length - 1 : (index + steps[event.key] + capabilityTabs.length) % capabilityTabs.length;
    setCapability(capabilityTabs[next], true);
  });
});

const projectDialog = one('#project-dialog');
const searchDialog = one('#search-dialog');
function syncDialogScroll() { document.body.classList.toggle('modal-open', all('dialog').some(dialog => dialog.open)); }
function openDialog(dialog) {
  all('dialog').forEach(other => { if (other !== dialog && other.open) other.close(); });
  if (!dialog.open) dialog.showModal();
  syncDialogScroll();
}
all('dialog').forEach(dialog => {
  let backdropPress = false;
  const outside = event => {
    const bounds = dialog.getBoundingClientRect();
    return event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom;
  };
  dialog.addEventListener('pointerdown', event => { backdropPress = event.target === dialog && outside(event); });
  dialog.addEventListener('click', event => {
    if (event.target === dialog && backdropPress && outside(event)) dialog.close();
    backdropPress = false;
  });
  dialog.addEventListener('close', syncDialogScroll);
  one('[data-close-dialog]', dialog).addEventListener('click', () => dialog.close());
});
function projectSection(title, text) {
  const section = make('section', undefined, 'case-section');
  section.append(make('h3', title), make('p', text));
  return section;
}
function openProject(id) {
  const project = [...projects, ...galleryProjects].find(item => item.id === id);
  if (!project) return;
  one('#project-dialog-label').textContent = project.label;
  const content = one('#project-dialog-content');
  content.replaceChildren();
  const heading = make('h2', project.title, 'case-title');
  heading.id = 'project-dialog-title';
  content.append(heading, make('p', project.intro, 'case-intro'));
  if (project.screenshot) {
    const figure = make('figure', undefined, 'case-preview');
    const preview = make('img'); preview.src = './' + project.screenshot; preview.alt = project.alt; preview.width = 1080; preview.height = 720;
    figure.append(preview, make('figcaption', project.screenshotCaption || 'Captured from the public website · December 2026'));
    content.append(figure);
  }
  const stack = make('div', undefined, 'case-stack');
  project.stack.forEach(item => stack.append(make('span', item)));
  content.append(stack);
  if (project.challenge) content.append(projectSection('The problem', project.challenge), projectSection('The approach', project.approach));
  const decisions = make('section', undefined, 'case-section');
  const list = make('ul');
  (project.decisions || []).forEach(item => list.append(make('li', item)));
  decisions.append(make('h3', 'A few decisions behind it'), list);
  if (project.decisions) content.append(decisions, projectSection('What it demonstrates', project.outcome));
  content.append(make('p', project.note, 'case-note'));
  const links = make('div', undefined, 'case-links');
  if (project.source) {
    const source = make('a', 'Explore the source', 'button button-primary');
    source.href = project.source;
    source.target = '_blank'; source.rel = 'noopener noreferrer';
    links.append(source);
  }
  if (project.live) {
    const live = make('a', 'Visit the project', project.source ? 'button button-outline' : 'button button-primary');
    live.href = project.live; live.target = '_blank'; live.rel = 'noopener noreferrer';
    links.append(live);
  }
  content.append(links);
  openDialog(projectDialog);
  projectDialog.scrollTop = 0;
}
all('[data-project]').forEach(button => button.addEventListener('click', () => openProject(button.dataset.project)));

const searchInput = one('#portfolio-search');
const searchResults = one('#search-results');
function renderSearch() {
  const results = searchPortfolio(searchInput.value);
  searchResults.replaceChildren();
  one('#search-count').textContent = results.length ? results.length + ' matches' : 'No matches. Try a project name, technology, or section.';
  results.forEach(item => {
    const result = make(item.type === 'section' ? 'a' : 'button', undefined, 'search-result');
    const label = make('span');
    label.append(make('strong', item.title), make('small', item.detail));
    result.append(label, make('span', item.type === 'project' ? 'Project' : 'Section'));
    if (item.type === 'section') result.href = '#' + item.id;
    else result.type = 'button';
    result.addEventListener('click', event => {
      event.preventDefault();
      searchDialog.close();
      if (item.type === 'project') {
        requestAnimationFrame(() => openProject(item.id));
      } else {
        const section = one('#' + item.id);
        section.tabIndex = -1;
        section.focus({ preventScroll: true });
        section.scrollIntoView({ behavior: reducedMotion.matches ? 'auto' : 'smooth', block: 'start' });
      }
    });
    searchResults.append(result);
  });
}
function openSearch() { searchInput.value = ''; renderSearch(); openDialog(searchDialog); searchInput.focus(); }
all('[data-open-search]').forEach(button => button.addEventListener('click', openSearch));
searchInput.addEventListener('input', renderSearch);
searchDialog.addEventListener('keydown', event => {
  if (!['ArrowDown', 'ArrowUp'].includes(event.key)) return;
  const results = all('.search-result', searchResults);
  if (!results.length) return;
  event.preventDefault();
  const current = results.indexOf(document.activeElement);
  const next = event.key === 'ArrowDown' ? (current + 1) % results.length : current < 0 ? results.length - 1 : (current - 1 + results.length) % results.length;
  results[next].focus();
});
document.addEventListener('keydown', event => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault();
    if (searchDialog.open) searchDialog.close(); else openSearch();
  }
  if (event.key === 'Escape') {
    if (themePicker.open) { themePicker.open = false; one('summary', themePicker).focus(); }
    if (!mobileNav.hidden) { closeMenu(); menuButton.focus(); }
  }
});

one('#copy-email').addEventListener('click', async () => {
  const status = one('#copy-status');
  try { await navigator.clipboard.writeText(profile.email); status.textContent = 'Email address copied.'; }
  catch { status.textContent = 'Copy is unavailable. Use the email link above.'; }
});
const contactForm = one('#contact-form');
all('input,textarea', contactForm).forEach(field => field.addEventListener('input', () => field.setCustomValidity('')));
contactForm.addEventListener('submit', event => {
  event.preventDefault();
  const name = one('#contact-name');
  const message = one('#contact-message');
  if (!name.value.trim()) name.setCustomValidity('Please enter your name.');
  if (!message.value.trim()) message.setCustomValidity('Please add a little context for your message.');
  if (!contactForm.reportValidity()) return;
  window.location.href = contactLink(name.value, message.value);
});

if ('IntersectionObserver' in window && !reducedMotion.matches && root.dataset.motion !== 'paused') {
  root.classList.add('has-reveal');
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
  }), { threshold: .08 });
  all('[data-reveal]').forEach(element => observer.observe(element));
}
const navigation = all('.desktop-nav a');
let scrollQueued = false;
function updateScroll() {
  const remaining = document.documentElement.scrollHeight - innerHeight;
  one('#reading-progress').style.transform = 'scaleX(' + (remaining > 0 ? Math.min(1, Math.max(0, scrollY / remaining)) : 0) + ')';
  let active = '';
  navigation.forEach(link => { if (one(link.hash).getBoundingClientRect().top < 200) active = link.hash; });
  navigation.forEach(link => { if (link.hash === active) link.setAttribute('aria-current', 'location'); else link.removeAttribute('aria-current'); });
  scrollQueued = false;
}
addEventListener('scroll', () => { if (!scrollQueued) { scrollQueued = true; requestAnimationFrame(updateScroll); } }, { passive: true });
updateScroll();
