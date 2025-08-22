// ====== marquee.js ======
// Все в DOMContentLoaded, щоб елемент #quoteTrack точно існував
document.addEventListener('DOMContentLoaded', () => {
  // Короткі смішні цитати — редагуй під себе
  const QUOTES = [
    "Morning throne, evening profit",
    "Flush FUD, not your bags",
    "Glasses on, FUD off",
    "Throne analytics, daily",
    "Charts in paw, fear in bin",
    "One dip = one sip",
    "Throne signals only",
    "Stonks are just vibes",
    "To the moon, from the bathroom",
    "Early sitter gets the profit"
  ];

  // Емоджі-розділювачі між фразами
  const SEPS = ["🦔","🚽","🚀"," 💸","🧻","😎","🐾"];

  const track = document.getElementById('quoteTrack');
  if (!track) return; // захист від дублювань/інших сторінок

  // Допоміжна функція: один «прохід» фраз
  const buildPass = () => {
    const frag = document.createDocumentFragment();
    QUOTES.forEach((q, i) => {
      const item = document.createElement('span');
      item.className = 'q-item';
      item.innerHTML = `<span class="q-sep">${SEPS[i % SEPS.length]}</span> ${q}`;
      frag.appendChild(item);
    });
    return frag;
  };

  // Щоб анімація була безшовною: двічі один і той самий контент
  if (track.childElementCount === 0) {
    track.appendChild(buildPass());
    track.appendChild(buildPass());
  }

  // Якщо екран дуже широкий — підлити ще контенту
  const ensureLength = () => {
    const parentW = track.parentElement?.offsetWidth || 0;
    while (track.scrollWidth < parentW * 1.5) {
      track.appendChild(buildPass());
    }
  };
  ensureLength();
  window.addEventListener('resize', ensureLength);
});
