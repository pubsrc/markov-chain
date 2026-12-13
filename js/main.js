// Reads the book, counts its letters and hands the results to the page and the simulation.
(() => {
  const BOOK_FILE = 'Alices_Adventures_in_Wonderland.txt';
  const VOWELS = 'AEIOU'; // Y counts as a consonant

  // Counts vowels (v), consonants (c) and every neighbouring pair (vv, vc, cv, cc).
  // Only A-Z is counted: "ABC" has the letters A, B, C and the pairs AB and BC.
  function countBook(text) {
    const counts = { v: 0, c: 0, vv: 0, vc: 0, cv: 0, cc: 0 };
    let previous = '';

    for (const letter of text.toUpperCase().replace(/[^A-Z]/g, '')) {
      const type = VOWELS.includes(letter) ? 'v' : 'c';
      counts[type]++;
      if (previous) counts[previous + type]++;
      previous = type;
    }
    return counts;
  }

  // Returns false if the text cannot be used.
  function analyzeBook(text) {
    const counts = countBook(text);
    const vowelCount = counts.v;
    const consonantCount = counts.c;
    if (!vowelCount || !consonantCount) return false;

    const totalCharacters = vowelCount + consonantCount;
    const share = { v: vowelCount / totalCharacters, c: consonantCount / totalCharacters };
    const pairShare = (pair) => counts[pair] / (totalCharacters - 1);

    MarkovUI.showLetterCounts(vowelCount, consonantCount);
    MarkovUI.showShares('actual', share.v, share.c);

    for (const pair of ['vv', 'cc', 'vc', 'cv']) {
      const independent = share[pair[0]] * share[pair[1]]; // Nekrasov's theory
      MarkovUI.showPair(pair, independent, counts[pair], pairShare(pair));
    }

    // Chance of staying in the same state; switching is the rest.
    const vv = pairShare('vv') / share.v;
    const cc = pairShare('cc') / share.c;
    const { percent, decimal, showArrow } = MarkovUI;
    showArrow('vv', vv, `${percent(pairShare('vv'))} ÷ ${percent(share.v)}`);
    showArrow('vc', 1 - vv, `1 − ${decimal(vv)}`);
    showArrow('cc', cc, `${percent(pairShare('cc'))} ÷ ${percent(share.c)}`);
    showArrow('cv', 1 - cc, `1 − ${decimal(cc)}`);

    MarkovSimulation.setProbabilities({ vv, cv: 1 - cc });
    return true;
  }

  const notice = document.getElementById('load-notice');

  async function loadBook() {
    try {
      const response = await fetch(BOOK_FILE);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      analyzeBook(await response.text());
    } catch (error) {
      // Browsers block fetch() on file:// pages, so ask for the file instead.
      console.warn(`Could not load ${BOOK_FILE}:`, error);
      notice.hidden = false;
    }
  }

  document.getElementById('book-file').addEventListener('change', async (event) => {
    const file = event.target.files[0];
    if (file) notice.hidden = analyzeBook(await file.text());
  });

  loadBook();
})();
