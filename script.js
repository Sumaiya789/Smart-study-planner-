let subjects = [];
let totalSeconds = 0;
let timer;
let sessionTime = 1500; // 25 min

// Show current date
document.getElementById("currentDate").innerText = new Date().toDateString();

// ✅ ADD SUBJECT
function addSubject() {
    let name = document.getElementById("subjectInput").value;
    let difficulty = parseInt(document.getElementById("difficultySelect").value);

    if (name === "") return;

    subjects.push({ name, difficulty });

    document.getElementById("subjectInput").value = "";
    displaySubjects();
    updateSubjectDropdown();
}

// ✅ DISPLAY SUBJECTS
function displaySubjects() {
    let container = document.getElementById("subjectsContainer");
    container.innerHTML = "";

    subjects.forEach((sub, index) => {
        container.innerHTML += `
            <div>
                ${sub.name} ⭐${sub.difficulty}
                <button onclick="removeSubject(${index})">❌</button>
            </div>
        `;
    });
}

// ❌ REMOVE SUBJECT
function removeSubject(index) {
    subjects.splice(index, 1);
    displaySubjects();
    updateSubjectDropdown();
}

// 🔽 DROPDOWN UPDATE
function updateSubjectDropdown() {
    let select = document.getElementById("currentSubject");
    select.innerHTML = "";

    subjects.forEach(sub => {
        select.innerHTML += `<option>${sub.name}</option>`;
    });
}

// ⏱️ START TIMER
function startTimer() {
    document.getElementById("timerDisplay").classList.remove("hidden");
    document.getElementById("sessionControls").classList.remove("hidden");

    let timeLeft = sessionTime;

    timer = setInterval(() => {
        let min = Math.floor(timeLeft / 60);
        let sec = timeLeft % 60;

        document.getElementById("timerDisplay").innerText =
            `${String(min).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;

        timeLeft--;

        if (timeLeft < 0) {
            totalSeconds += sessionTime;
            updateStats();
            clearInterval(timer);
            alert("Session Complete 🎉");
        }
    }, 1000);
}

// ⏸️ PAUSE
function pauseTimer() {
    clearInterval(timer);
}

// ⏹️ STOP
function stopTimer() {
    clearInterval(timerInterval);
    isRunning = false;

    const subjectName = document.getElementById('currentSubject').value;

    // calculate studied time
    const studiedSeconds = (25 * 60 - timeLeft);

    if (studiedSeconds <= 0) return;

    // update subject time
    const subject = subjects.find(s => s.name === subjectName);
    if (subject) {
        subject.totalTime += studiedSeconds;
    }

    totalStudiedToday += studiedSeconds;

    saveSubjects();
    saveDailyData();

    updateStats();
    loadSubjects();
    updateChart();

    // 🔥 RESET TIMER PROPERLY
    timeLeft = 25 * 60;
    document.getElementById('timerDisplay').textContent = "25:00";

    // 🔥 FIX UI
    document.getElementById('startBtn').classList.remove('hidden');
    document.getElementById('timerDisplay').classList.add('hidden');
    document.getElementById('sessionControls').classList.add('hidden');
}

// 📊 UPDATE STATS
function updateStats() {
    let hrs = Math.floor(totalSeconds / 3600);
    let mins = Math.floor((totalSeconds % 3600) / 60);

    document.getElementById("totalTime").innerText =
        `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}`;

    let goal = 4 * 3600;
    let percent = Math.min((totalSeconds / goal) * 100, 100);

    document.getElementById("progress").innerText =
        `${Math.floor(percent)}%`;
}

// 🧠 SMART TIMETABLE (FIXED 🔥)
function generateTimetable() {
    let container = document.getElementById("timetableDisplay");

    if (subjects.length === 0) {
        alert("Add subjects first 😭");
        return;
    }

    let days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    let times = [
        "9:00 - 10:20",
        "10:30 - 11:50",
        "12:00 - 1:20",
        "2:00 - 3:20",
        "3:30 - 4:50"
    ];

    container.classList.remove("hidden");

    let table = `<table border="1" style="width:100%; text-align:center;">`;

    table += `<tr>
        <th>Time</th>
        ${days.map(d => `<th>${d}</th>`).join("")}
    </tr>`;

    times.forEach(time => {
        table += `<tr>`;
        table += `<td>${time}</td>`;

        days.forEach(() => {
            let sub = subjects[Math.floor(Math.random() * subjects.length)];
            table += `<td>${sub.name}</td>`;
        });

        table += `</tr>`;
    });

    table += `</table>`;

    container.innerHTML = table;
}
    
