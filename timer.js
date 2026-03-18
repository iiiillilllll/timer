let startTime = null;
let timerInterval = null;
let elapsedBeforePause = 0;
let isRunning = false;



// 일정 세트 정의 (초 단위)(배경색)
/* const schedules = {
  weekday: [
    { start: 0, end: 3600, label: "일", color: "#2c3e50" },
    { start: 3600, end: 7200, label: "씻기 / 간식", color: "#8e44ad" },
    { start: 7200, end: 9600, label: "일", color: "#16a085" },
    { start: 9600, end: 11400, label: "휴식", color: "#f39c12" },
    { start: 11400, end: 14400, label: "일", color: "#2980b9" },
    { start: 14400, end: 25200, label: "운동", color: "#c0392b" },
    { start: 25200, end: 28800, label: "식사", color: "#d35400" },
    { start: 28800, end: 34200, label: "공부", color: "#27ae60" }
  ],
  weekend: [
    { start: 0, end: 7200, label: "자유시간", color: "#34495e" },
    { start: 7200, end: 10800, label: "외출", color: "#9b59b6" }
  ]
}; */

// 일정 세트 정의 (초 단위)(배경이미지
const schedules = {
  weekday: [
    { start: 0, end: 3600, label: "00:00 - 01:00 : WORK 1", bg: "images/work1.JPEG" },
    { start: 3600, end: 7200, label: "01:00 - 02:00 : SHOWER / SNACK", bg: "images/snack.jpg" },
    { start: 7200, end: 9600, label: "02:00 - 02:40 : WORK 2", bg: "images/work2.jpg" },
    { start: 9600, end: 11400, label: "02:40 - 03:00 : REST", bg: "images/rest.jpg" },
    { start: 11400, end: 14400, label: "03:00 - 04:00 : WORK 3", bg: "images/work3.jpg" },
    { start: 14400, end: 25200, label: "04:00 - 07:00 : EXERCISE", bg: "images/workout.jpg" },
    { start: 25200, end: 28800, label: "07:00 - 08:00 : MEAL", bg: "images/meal.jpg" },
    { start: 28800, end: 34200, label: "08:00 - 09:30 : STUDY", bg:  "images/study.jpg" }
  ],
  weekend: [
    { start: 0, end: 7200, label: "00:00 - 01:00 : 자유시간", bg: "images/free.jpg" },
    { start: 7200, end: 10800, label: "00:00 - 01:00 : 외출", bg: "images/outside.jpg" }
  ]
};

function formatTime(seconds) {
  const h = String(Math.floor(seconds / 3600)).padStart(2, "0");
  const m = String(Math.floor((seconds % 3600) / 60)).padStart(2, "0");
  const s = String(seconds % 60).padStart(2, "0");
  return `${h}:${m}:${s}`;
}

function getCurrentSchedule(elapsed, setName) {
  const set = schedules[setName];
  return set.find(item => elapsed >= item.start && elapsed < item.end);
}

function getElapsedSeconds() {
  if (!isRunning) return elapsedBeforePause;
  return Math.floor((Date.now() - startTime) / 1000) + elapsedBeforePause;
}

function getScheduleInfo(elapsed, setName) {
  const set = schedules[setName];

  let currentIndex = set.findIndex(
    item => elapsed >= item.start && elapsed < item.end
  );

  return {
    prev: set[currentIndex - 1] || null,
    current: set[currentIndex] || null,
    next: set[currentIndex + 1] || null
  };
}

function update() {
  const elapsed = getElapsedSeconds();

  document.getElementById("time").textContent = formatTime(elapsed);

  const setName = document.getElementById("setSelector").value;
  const info = getScheduleInfo(elapsed, setName);

  if (info.current) {
    // document.getElementById("task").textContent = info.current.label;
    document.body.style.backgroundImage = `url(${info.current.bg})`;
  } else {
    document.getElementById("task").textContent = "종료";
    document.body.style.backgroundImage = "none";
    document.body.style.backgroundColor = "#000";
  }

  document.getElementById("prev").textContent =
    "PREV : " + (info.prev ? info.prev.label : "-");

  document.getElementById("current").textContent =
    "" + (info.current ? info.current.label : "-");

  document.getElementById("next").textContent =
    "NEXT : " + (info.next ? info.next.label : "-");
}

document.getElementById("startBtn").addEventListener("click", () => {
  if (isRunning) return;

  startTime = Date.now();
    isRunning = true;
    saveState();

  timerInterval = setInterval(update, 1000);
});

document.getElementById("pauseBtn").addEventListener("click", () => {
  if (!isRunning) return;

  elapsedBeforePause = getElapsedSeconds();
  clearInterval(timerInterval);
    isRunning = false;
    saveState();
});

document.getElementById("resetBtn").addEventListener("click", () => {
  clearInterval(timerInterval);

  startTime = null;
  elapsedBeforePause = 0;
    isRunning = false;
    localStorage.removeItem("timerState");

  document.getElementById("time").textContent = "00:00:00";
  /* document.getElementById("task").textContent = "LET'S START!"; */

  document.getElementById("prev").textContent = "이전: -";
  document.getElementById("current").textContent = "-";
  document.getElementById("next").textContent = "다음: -";
    
  document.body.style.backgroundImage = "none";
  document.body.style.backgroundColor = "#222";
});

//저장함수
function saveState() {
  const state = {
    startTime,
    elapsedBeforePause,
    isRunning,
    setName: document.getElementById("setSelector").value
  };
  localStorage.setItem("timerState", JSON.stringify(state));
}

//불러오기 함수
function loadState() {
  const saved = localStorage.getItem("timerState");
  if (!saved) return;

  const state = JSON.parse(saved);

  startTime = state.startTime;
  elapsedBeforePause = state.elapsedBeforePause;
  isRunning = state.isRunning;

  document.getElementById("setSelector").value = state.setName;

  if (isRunning) {
    timerInterval = setInterval(update, 1000);
  }

  update();
}

//페이지 로드 시 상태 불러오기
window.addEventListener("load", loadState);



