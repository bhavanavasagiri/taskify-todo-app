
  const daysContainer = document.getElementById("days");
  const monthYear = document.getElementById("monthYear");
  
  const date = new Date();
  
  const year = date.getFullYear();
  const month = date.getMonth();
  const today = date.getDate();
  
  const months = [
    "January","February","March","April","May","June",
    "July","August","September","October","November","December"
  ];
  
  monthYear.innerText = `${months[month]} ${year}`;
  
  const firstDay = new Date(year, month, 1).getDay();
  const totalDays = new Date(year, month + 1, 0).getDate();
  
  // empty slots before 1st day
  for (let i = 0; i < firstDay; i++) {
    daysContainer.innerHTML += "<span></span>";
  }
  
  // days
  for (let day = 1; day <= totalDays; day++) {
    if (day === today) {
      daysContainer.innerHTML += `<span class="today">${day}</span>`;
    } else {
      daysContainer.innerHTML += `<span>${day}</span>`;
    }
  }

  let tasks = [];

  /* ---------- ADD TASK ---------- */
  function addTask() {
    const input = document.getElementById("taskInput");
    const taskText = input.value.trim();
  
    if (taskText === "") {
      alert("Please enter a task");
      return;
    }
  
    const todayDate = new Date().toISOString().split("T")[0];
  
    tasks.push({
      id: Date.now(),
      title: taskText,
      date: todayDate,
      completed: false
    });
  
    input.value = "";
  
    renderMyTasks();
    renderTodayTasks();
  }
  
  /* ---------- MY TASKS ---------- */
  function renderMyTasks() {
    const taskList = document.getElementById("myTaskList");
    taskList.innerHTML = "";
  
    tasks.forEach(task => {
      const div = document.createElement("div");
      div.className = "task-card" + (task.completed ? " completed" : "");
  
      div.innerHTML = `
        <input type="checkbox" ${task.completed ? "checked" : ""}>
        <span class="task-title">${task.title}</span>
        <span class="task-date">${task.date}</span>
        <button class="delete-btn">🗑</button>
      `;
  
      // Checkbox toggle
      div.querySelector("input").addEventListener("change", () => {
        task.completed = !task.completed;
        renderMyTasks();
        renderTodayTasks();
      });
  
      // Delete task
      div.querySelector(".delete-btn").addEventListener("click", () => {
        tasks = tasks.filter(t => t.id !== task.id);
        renderMyTasks();
        renderTodayTasks();
      });
  
      taskList.appendChild(div);
    });
  }
  
  /* ---------- TODAY TASKS ---------- */
  function renderTodayTasks() {
    const todayTaskList = document.getElementById("todayTaskList");
    if (!todayTaskList) return;
  
    todayTaskList.innerHTML = "";
  
    const todayDate = new Date().toISOString().split("T")[0];
    const todaysTasks = tasks.filter(
      task => task.date === todayDate && !task.completed
    );
  
    if (todaysTasks.length === 0) {
      todayTaskList.innerHTML = `
        <div class="no-task">No tasks for today, enjoy ✨</div>
      `;
      return;
    }
  
    todaysTasks.forEach(task => {
      const div = document.createElement("div");
      div.className = "task-item";
      div.textContent = "• " + task.title;
      todayTaskList.appendChild(div);
    });
  }
  
  /* ---------- INIT ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    renderMyTasks();
    renderTodayTasks();
  });
  

let time = 25 * 60; // 25 minutes
let timerInterval = null;

function updateDisplay() {
  const minutes = Math.floor(time / 60);
  const seconds = time % 60;
  document.getElementById("timeDisplay").textContent =
    `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
}

function startTimer() {
  if (timerInterval) return;

  timerInterval = setInterval(() => {
    if (time > 0) {
      time--;
      updateDisplay();
    } else {
      clearInterval(timerInterval);
      timerInterval = null;
      alert("Time's up! 🎉 Take a break.");
    }
  }, 1000);
}

function pauseTimer() {
  clearInterval(timerInterval);
  timerInterval = null;
}

function resetTimer() {
  clearInterval(timerInterval);
  timerInterval = null;
  time = 25 * 60;
  updateDisplay();
}

