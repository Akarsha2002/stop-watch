// Variables for displaying time
let [seconds, minutes, hours] = [0, 0, 0];
let displayTime = document.getElementById("displayTime");
let timer = null;

// Variables for buttons of stopwatch
const startBtn = document.querySelector("#start");
const stopBtn = document.getElementById("stop");
const resetBtn = document.querySelector("#reset");

// function for stop watch
const stopwatch = () => {
  seconds++;

  if (seconds == 60) {
    seconds = 0;
    minutes++;
    if (minutes == 60) {
      minutes = 0;
      hours++;
    }
  }

  // maintain double digit in stop watch
  let h = hours < 10 ? "0" + hours : hours;
  let m = minutes < 10 ? "0" + minutes : minutes;
  let s = seconds < 10 ? "0" + seconds : seconds;

  return (displayTime.innerHTML = h + ":" + m + ":" + s);
};

// start the watch time
const watchStart = function () {
  if (timer != null) {
    clearInterval(timer);
  }
  timer = setInterval(stopwatch, 1000); // change time for 1 seconds
};

// Adding eventlistener for each buttons of stopwatch
startBtn.addEventListener("click", watchStart);
stopBtn.addEventListener("click", () => clearInterval(timer));
resetBtn.addEventListener("click", () => {
  clearInterval(timer);
  [seconds, minutes, hours] = [0, 0, 0];
  displayTime.innerHTML = "00:00:00";
});
