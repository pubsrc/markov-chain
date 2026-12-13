// The Markov state machine. States are 'v' (vowel) and 'c' (consonant), so the
// arrow taken is simply current state + next state.
const MarkovSimulation = (() => {
  // For each state: a random number BELOW this value means the next letter is a vowel.
  // These are the numbers shown on the V -> V and C -> V arrows.
  let vowelBelow;
  let state;
  let counts;
  let timer;

  // Two decimals, the same precision as the numbers on screen.
  const round2 = (x) => Math.round(x * 100) / 100;
  const randomNumber = () => Math.floor(Math.random() * 100) / 100; // 0.00 to 0.99

  function step() {
    const number = randomNumber();
    const next = number < vowelBelow[state] ? 'v' : 'c';
    const delay = MarkovControls.getDelay(); // read each time, so the slider works while running

    MarkovUI.showSplit(vowelBelow[state]);
    MarkovUI.showNumber(number);
    MarkovUI.highlight(state + next, Math.min(delay, 600));

    state = next;
    counts[next]++;
    const trials = counts.v + counts.c; // one letter per random number
    MarkovUI.showTrials(trials);
    MarkovUI.showShares('machine', counts.v / trials, counts.c / trials);

    timer = setTimeout(step, delay);
  }

  MarkovControls.bind({
    // Every Start is a new run: begin at a vowel with both counts at zero.
    onStart() {
      state = 'v';
      counts = { v: 0, c: 0 };
      step();
    },
    onStop() {
      clearTimeout(timer);
      MarkovUI.highlight(null);
    },
  });

  return {
    // Called once the book has been analysed, with unrounded probabilities.
    setProbabilities({ vv, cv }) {
      vowelBelow = { v: round2(vv), c: round2(cv) };
      MarkovUI.showSplit(vowelBelow.v);
      MarkovControls.enableStart();
    },
  };
})();
