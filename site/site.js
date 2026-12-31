// Shows the description that goes with the button somebody picks.
const buttons = document.querySelectorAll('.who');
function pick(who) {
  for (const b of buttons) b.setAttribute('aria-pressed', String(b.dataset.who === who));
  for (const p of document.querySelectorAll('[data-panel]')) p.hidden = p.dataset.panel !== who;
}
for (const b of buttons) b.addEventListener('click', () => pick(b.dataset.who));
pick('new');
