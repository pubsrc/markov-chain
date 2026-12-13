// Everything that writes to the page. It displays values and calculates nothing.
// Shares and probabilities are passed in as fractions (0..1).
// Pairs and arrows are named by their two states: 'vv', 'vc', 'cv', 'cc'.
const MarkovUI = (() => {
  const byId = (id) => document.getElementById(id);
  const setText = (id, text) => { byId(id).textContent = text; };

  const percent = (share) => `${(share * 100).toFixed(1)}%`;
  const decimal = (value) => value.toFixed(2);

  function showLetterCounts(vowels, consonants) {
    const total = vowels + consonants;
    setText('actual-total', total);
    setText('actual-vowels', `${vowels} (${percent(vowels / total)})`);
    setText('actual-consonants', `${consonants} (${percent(consonants / total)})`);
  }

  // One table row.
  function showPair(pair, theoryShare, count, actualShare) {
    setText(`theory-${pair}`, percent(theoryShare));
    setText(`actual-${pair}`, `${count} (${percent(actualShare)})`);
  }

  // The number on an arrow, and the values that went into its formula.
  function showArrow(arrow, probability, formula) {
    setText(`label-${arrow}`, decimal(probability));
    setText(`formula-${arrow}`, formula);
  }

  // Bar chart: 'actual' (the book) or 'machine' (the state machine).
  function showShares(chart, vowelShare, consonantShare) {
    const root = byId(`chart-${chart}`);
    for (const [kind, share] of [['vowels', vowelShare], ['consonants', consonantShare]]) {
      root.querySelector(`.fill-${kind}`).style.width = percent(share);
      root.querySelector(`.value-${kind}`).textContent = percent(share);
    }
  }

  function showTrials(count) {
    setText('trials', `${count} ${count === 1 ? 'trial' : 'trials'}`);
  }

  // Number line: where vowel ends and consonant begins.
  function showSplit(split) {
    byId('picker').style.setProperty('--split', split);
    setText('picker-split', decimal(split));
  }

  // The random number above the number line.
  function showNumber(number) {
    setText('picker-value', decimal(number));
  }

  // Turns one arrow green and blinking, or none if no arrow is given. The blink
  // restarts on every call, so taking the same arrow twice in a row is visible.
  function highlight(arrow, blinkMs) {
    document.querySelector('.arrow.active')?.classList.remove('active');
    if (!arrow) return;
    const element = byId(`arrow-${arrow}`);
    element.style.setProperty('--blink', `${blinkMs}ms`);
    element.getBoundingClientRect(); // forces a reflow so the animation starts again
    element.classList.add('active');
  }

  return {
    percent, decimal,
    showLetterCounts, showPair, showArrow, showShares,
    showTrials, showSplit, showNumber, highlight,
  };
})();
