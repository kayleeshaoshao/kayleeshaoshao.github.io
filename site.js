const publicationSwitch = document.querySelector('.publication-switch');
const tabButtons = Array.from(publicationSwitch.querySelectorAll('button[data-panel]'));

function selectPanel(button) {
  for (const tab of tabButtons) {
    const selected = tab === button;
    tab.setAttribute('aria-selected', String(selected));
    tab.tabIndex = selected ? 0 : -1;
    document.getElementById(tab.dataset.panel).hidden = !selected;
  }
}

publicationSwitch.setAttribute('role', 'tablist');
publicationSwitch.setAttribute('aria-label', 'Publication status');
for (const [index, button] of tabButtons.entries()) {
  const panel = document.getElementById(button.dataset.panel);
  button.setAttribute('role', 'tab');
  button.setAttribute('aria-controls', panel.id);
  panel.setAttribute('role', 'tabpanel');
  panel.setAttribute('aria-labelledby', button.id);
  panel.tabIndex = 0;
  panel.querySelector('.panel-title').classList.add('visually-hidden');
  button.addEventListener('click', () => selectPanel(button));
  button.addEventListener('keydown', event => {
    const keys = {
      ArrowRight: (index + 1) % tabButtons.length,
      ArrowLeft: (index - 1 + tabButtons.length) % tabButtons.length,
      Home: 0,
      End: tabButtons.length - 1
    };
    if (!Object.hasOwn(keys, event.key)) return;
    event.preventDefault();
    const next = tabButtons[keys[event.key]];
    selectPanel(next);
    next.focus();
  });
}
selectPanel(tabButtons[0]);
publicationSwitch.hidden = false;

const navLinks = Array.from(document.querySelectorAll('.site-header nav a'));
const sections = navLinks.map(link => document.querySelector(link.hash));
let needsUpdate = false;

function updateNavigation() {
  const threshold = document.querySelector('.site-header').offsetHeight + 60;
  const atEnd = Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight;
  const current = atEnd ? sections[sections.length - 1]
    : sections.filter(section => section.getBoundingClientRect().top <= threshold).pop() || sections[0];
  for (const link of navLinks) {
    if (link.hash === '#' + current.id) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
  needsUpdate = false;
}

function requestNavigationUpdate() {
  if (needsUpdate) return;
  needsUpdate = true;
  requestAnimationFrame(updateNavigation);
}
window.addEventListener('scroll', requestNavigationUpdate, {passive: true});
window.addEventListener('resize', requestNavigationUpdate);
window.addEventListener('load', requestNavigationUpdate);
updateNavigation();
