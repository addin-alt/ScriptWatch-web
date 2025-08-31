let hrs = 0, mins = 0, secs = 0, sub = 0;
let timerInterval;

function updateDisplay() {
  // Format time
  const formatted =
    String(hrs).padStart(2, '0') + ":" +
    String(mins).padStart(2, '0') + ":" +
    String(secs).padStart(2, '0') + ":" +
    String(sub).padStart(3, '0');

  document.getElementById("display").textContent = formatted;

  // Increment sub-seconds
  sub++;
  if (sub > 100) {   // rollover after 100
    sub = 0;
    secs++;
  }
  if (secs >= 60) {
    secs = 0;
    mins++;
  }
  if (mins >= 60) {
    mins = 0;
    hrs++;
  }
}

function start() {
  if (!timerInterval) {
    timerInterval = setInterval(updateDisplay, 10); // ~100 counts per sec
  }
}

function stop() {
  clearInterval(timerInterval);
  timerInterval = null;
}

function reset() {
  clearInterval(timerInterval);
  hrs = 0;
  mins = 0;
  secs = 0;
  sub = 0;
  timerInterval = null;
  document.getElementById("display").textContent = "00:00:00:000";
}
