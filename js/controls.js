// The Start and Stop buttons and the delay slider.
const MarkovControls = (() => {
  const startButton = document.getElementById('btn-start');
  const stopButton = document.getElementById('btn-stop');
  const slider = document.getElementById('delay');
  const sliderValue = document.getElementById('delay-value');

  const showDelay = () => { sliderValue.textContent = `${slider.value} ms`; };
  slider.addEventListener('input', showDelay);
  showDelay(); // the browser may restore an earlier slider position on reload

  function setRunning(running) {
    startButton.disabled = running;
    stopButton.disabled = !running;
  }

  return {
    getDelay: () => Number(slider.value), // milliseconds
    enableStart: () => { startButton.disabled = false; },
    bind({ onStart, onStop }) {
      startButton.addEventListener('click', () => { setRunning(true); onStart(); });
      stopButton.addEventListener('click', () => { setRunning(false); onStop(); });
    },
  };
})();
