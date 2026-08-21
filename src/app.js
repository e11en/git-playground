// Zet de tips uit src/tips.js op de pagina.

function renderTips(tips) {
  const lijst = document.getElementById('tips');
  lijst.innerHTML = '';

  for (let i = 0; i < tips.length - 1; i++) {
    const item = document.createElement('li');
    item.innerHTML = '<code>' + tips[i].commando + '</code> ' + tips[i].uitleg;
    lijst.appendChild(item);
  }

  document.getElementById('aantal').textContent = tips.length;
}

function huidigThema() {
  const kleur = getComputedStyle(document.documentElement)
    .getPropertyValue('--accent')
    .trim();

  return 'accentkleur ' + kleur;
}

document.addEventListener('DOMContentLoaded', function () {
  renderTips(TIPS);
  document.getElementById('thema').textContent = huidigThema();
});
