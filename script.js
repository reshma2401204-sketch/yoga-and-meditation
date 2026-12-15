
// ======================================
// THE YOGA SANCTUARY
// COMPLETE JAVASCRIPT
// ======================================


// COMMON STORAGE FUNCTIONS

function getData(key, fallback) {
    try {
        const value = localStorage.getItem(key);
        return value === null ? fallback : JSON.parse(value);
    } catch (error) {
        return fallback;
    }
}

function saveData(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}


// ======================================
// 1. MOOD-TO-MEDITATION MATCHER
// ======================================

const moodData = {
    happy: {
        title: "Keep Your Positive Energy Alive! 🌞",
        message: "Celebrate your happiness and nurture your positive energy.",
        yoga: "Power Yoga - 15 minutes",
        meditation: "Gratitude Meditation - 5 minutes",
        breathing: "Deep Breathing - 3 minutes"
    },
    stressed: {
        title: "It's Time to Slow Down 🌿",
        message: "Take a gentle pause and give yourself some space.",
        yoga: "Gentle Yoga - 10 minutes",
        meditation: "Relaxation Meditation - 10 minutes",
        breathing: "Slow Comfortable Breathing - 5 minutes"
    },
    sad: {
        title: "Be Kind to Yourself 💚",
        message: "You deserve patience, care and a little kindness.",
        yoga: "Restorative Yoga - 10 minutes",
        meditation: "Self-Compassion Meditation - 8 minutes",
        breathing: "Gentle Breathing - 3 minutes"
    },
    tired: {
        title: "Recharge Your Energy 🌸",
        message: "Choose rest and gentle movement instead of pressure.",
        yoga: "Gentle Stretching - 10 minutes",
        meditation: "Rest Meditation - 5 minutes",
        breathing: "Natural Breathing - 3 minutes"
    },
    anxious: {
        title: "Find Your Calm Again 🕊️",
        message: "Ground yourself in the present moment. Go slowly.",
        yoga: "Slow Hatha Yoga - 10 minutes",
        meditation: "Mindfulness Meditation - 10 minutes",
        breathing: "Comfortable Slow Breathing - 5 minutes"
    },
    calm: {
        title: "Enjoy Your Inner Peace ✨",
        message: "Continue nurturing your peaceful state of mind.",
        yoga: "Mindful Yoga - 15 minutes",
        meditation: "Silent Meditation - 10 minutes",
        breathing: "Natural Breathing - 5 minutes"
    }
};

let selectedRoutine = null;

function matchMood(mood) {

    selectedRoutine = moodData[mood];

    document.getElementById("resultTitle").textContent =
        selectedRoutine.title;

    document.getElementById("resultMessage").textContent =
        selectedRoutine.message;

    document.getElementById("resultYoga").textContent =
        selectedRoutine.yoga;

    document.getElementById("resultMeditation").textContent =
        selectedRoutine.meditation;

    document.getElementById("resultBreathing").textContent =
        selectedRoutine.breathing;

    document.getElementById("moodResult").classList.remove("hidden");

    saveData("selectedMood", mood);
}

function startMyRoutine() {
    if (!selectedRoutine) return;

    document.getElementById("yoga").scrollIntoView({
        behavior: "smooth"
    });
}


// ======================================
// 2. GROW YOUR PEACE GARDEN
// ======================================

let gardenCount = getData("gardenCount", 0);

function displayGarden() {

    let plants = ["🌱", "🌿", "🪴", "🌷", "🌻", "🌳"];

    let garden = "";

    for (let i = 0; i < Math.min(gardenCount, 12); i++) {
        garden += plants[Math.min(i, plants.length - 1)] + " ";
    }

    document.getElementById("gardenVisual").textContent =
        garden || "🌱";

    document.getElementById("gardenCount").textContent =
        gardenCount + " wellness activities completed";

    document.getElementById("gardenLevel").textContent =
        gardenCount < 3 ? "Your garden is growing!" :
        gardenCount < 7 ? "Your garden is blooming!" :
        "Welcome to your peaceful garden!";
}

function completeSession() {

    gardenCount++;

    saveData("gardenCount", gardenCount);

    addPeacePoints(10);

    displayGarden();
    updateUniverse();

    alert("Wonderful! Your garden has grown. 🌱");
}


// ======================================
// 3. EMOTION-TO-COLOR JOURNAL
// ======================================

const emotionColors = {
    happy: "#f5d76e",
    calm: "#79a982",
    sad: "#79a9d1",
    stressed: "#e5a05b",
    peaceful: "#b7a2d3"
};

const journalMood = document.getElementById("journalMood");

function updateEmotionColor() {

    document.getElementById("emotionColor").style.background =
        emotionColors[journalMood.value];
}

journalMood.addEventListener("change", updateEmotionColor);

function displayJournal() {

    const entries = getData("journalEntries", []);

    document.getElementById("journalHistory").innerHTML = "";

    entries.slice().reverse().forEach(function(entry) {

        const div = document.createElement("div");

        div.className = "journal-entry";

        const title = document.createElement("strong");
        title.textContent = entry.mood + " - " + entry.date;

        const content = document.createElement("p");
        content.textContent = entry.text;

        div.appendChild(title);
        div.appendChild(content);

        document.getElementById("journalHistory").appendChild(div);
    });
}

function saveJournal() {

    const text = document.getElementById("journalEntry").value.trim();

    if (!text) {
        alert("Please write something in your journal.");
        return;
    }

    const entries = getData("journalEntries", []);

    entries.push({
        mood: journalMood.value,
        text: text,
        date: new Date().toLocaleDateString()
    });

    saveData("journalEntries", entries);

    document.getElementById("journalEntry").value = "";

    document.getElementById("journalMessage").textContent =
        "Your thoughts have been saved. 💚";

    displayJournal();
}

updateEmotionColor();
displayJournal();


// ======================================
// 4. SOUND HEALING STUDIO
// ======================================

// Creates simple relaxing sounds using Web Audio.
// No external audio file is needed.

let audioContext = null;
let soundNodes = [];
let soundGain = null;

function playSound(type) {

    stopSound();

    const AudioContextClass =
        window.AudioContext || window.webkitAudioContext;

    if (!AudioContextClass) {
        alert("Your browser does not support Web Audio.");
        return;
    }

    if (!audioContext) {
        audioContext = new AudioContextClass();
    }

    audioContext.resume();

    soundGain = audioContext.createGain();

    soundGain.gain.value =
        Number(document.getElementById("volumeControl").value) * 0.08;

    soundGain.connect(audioContext.destination);

    const frequencies = {
        rain: 220,
        ocean: 110,
        forest: 330,
        birds: 660
    };

    let frequency = frequencies[type];

    let oscillator = audioContext.createOscillator();
    let lfo = audioContext.createOscillator();
    let lfoGain = audioContext.createGain();

    oscillator.type = type === "birds" ? "sine" : "triangle";
    oscillator.frequency.value = frequency;

    lfo.frequency.value = type === "ocean" ? 0.15 : 0.5;
    lfoGain.gain.value = type === "ocean" ? 35 : 8;

    lfo.connect(lfoGain);
    lfoGain.connect(oscillator.frequency);

    oscillator.connect(soundGain);

    oscillator.start();
    lfo.start();

    soundNodes = [oscillator, lfo];

    const names = {
        rain: "Rain-inspired ambient tone",
        ocean: "Ocean-inspired ambient tone",
        forest: "Forest-inspired ambient tone",
        birds: "Bird-inspired ambient tone"
    };

    document.getElementById("soundStatus").textContent =
        "Now playing: " + names[type];
}

function stopSound() {

    soundNodes.forEach(function(node) {
        try {
            node.stop();
        } catch (error) {}
    });

    soundNodes = [];

    document.getElementById("soundStatus").textContent =
        "Sound stopped. Enjoy the silence.";
}

document.getElementById("volumeControl").addEventListener("input", function() {
    if (soundGain) {
        soundGain.gain.value = Number(this.value) * 0.08;
    }
});


// ======================================
// 5. FUTURE SELF 30-DAY JOURNEY
// ======================================

let futureGoal = getData("futureGoal", "");
let futureDays = getData("futureDays", 0);
let lastFutureDay = getData("lastFutureDay", "");

function displayFutureGoal() {

    document.getElementById("futureGoal").value = futureGoal;

    document.getElementById("goalDisplay").textContent =
        futureGoal || "Your journey starts today.";

    document.getElementById("goalDays").textContent =
        "Day " + futureDays + " of 30";

    document.getElementById("goalProgress").style.width =
        Math.min(futureDays / 30 * 100, 100) + "%";
}

function saveGoal() {

    const value = document.getElementById("futureGoal").value.trim();

    if (!value) {
        alert("Please enter your wellness goal.");
        return;
    }

    futureGoal = value;

    saveData("futureGoal", futureGoal);

    displayFutureGoal();

    alert("Your 30-day goal has been saved!");
}

function completeFutureDay() {

    if (!futureGoal) {
        alert("Please set your wellness goal first.");
        return;
    }

    if (futureDays >= 30) {
        alert("Congratulations! You completed your 30-day journey!");
        return;
    }

    const today = new Date().toDateString();

    if (lastFutureDay === today) {
        alert("You have already completed today's step!");
        return;
    }

    futureDays++;
    lastFutureDay = today;

    saveData("futureDays", futureDays);
    saveData("lastFutureDay", lastFutureDay);

    addPeacePoints(10);

    displayFutureGoal();
    updateUniverse();
}

displayFutureGoal();


// ======================================
// 6. YOGA POSE EXPLORER
// ======================================

const poses = {

    back: {
        emoji: "🐈",
        name: "Cat-Cow Pose",
        description: "A gentle movement that improves spinal mobility.",
        level: "Beginner"
    },

    shoulders: {
        emoji: "🙆",
        name: "Eagle Arms",
        description: "A gentle shoulder stretch. Avoid forcing the stretch.",
        level: "Beginner"
    },

    legs: {
        emoji: "🌳",
        name: "Tree Pose",
        description: "Practice balance while standing comfortably.",
        level: "Beginner"
    },

    whole: {
        emoji: "🧘",
        name: "Mountain Pose",
        description: "Stand tall and focus on comfortable posture.",
        level: "Beginner"
    }
};

function explorePose() {

    const area = document.getElementById("bodyArea").value;

    const pose = poses[area];

    document.getElementById("poseEmoji").textContent = pose.emoji;
    document.getElementById("poseName").textContent = pose.name;
    document.getElementById("poseDescription").textContent =
        pose.description;
    document.getElementById("poseLevel").textContent = pose.level;
}

explorePose();


// ======================================
// 7. MINDFULNESS MYSTERY CHALLENGE
// ======================================

const challenges = [
    {
        emoji: "🌸",
        title: "Gratitude Moment",
        description: "Write down three things you are grateful for."
    },
    {
        emoji: "🌿",
        title: "Nature Connection",
        description: "Spend five minutes observing nature."
    },
    {
        emoji: "💚",
        title: "Self-Love Challenge",
        description: "Write one kind thing about yourself."
    },
    {
        emoji: "🧘",
        title: "Silent Moment",
        description: "Spend five minutes without distractions."
    },
    {
        emoji: "🌞",
        title: "Mindful Morning",
        description: "Start your morning with a gentle stretch."
    },
    {
        emoji: "🌙",
        title: "Digital Break",
        description: "Take a short break from your phone."
    }
];

let todayChallenge = getData("todayChallenge", null);
let challengeDate = getData("challengeDate", "");

function getTodayChallenge() {

    const today = new Date().toDateString();

    if (challengeDate !== today || !todayChallenge) {

        const index = Math.floor(Math.random() * challenges.length);

        todayChallenge = challenges[index];
        challengeDate = today;

        saveData("todayChallenge", todayChallenge);
        saveData("challengeDate", challengeDate);
    }
}

function revealChallenge() {

    getTodayChallenge();

    document.getElementById("challengeEmoji").textContent =
        todayChallenge.emoji;

    document.getElementById("challengeTitle").textContent =
        todayChallenge.title;

    document.getElementById("challengeDescription").textContent =
        todayChallenge.description;
}

function completeChallenge() {

    if (!todayChallenge) {
        alert("Reveal your challenge first!");
        return;
    }

    const today = new Date().toDateString();

    if (getData("completedChallengeDate", "") === today) {
        alert("Today's challenge is already completed!");
        return;
    }

    saveData("completedChallengeDate", today);

    addPeacePoints(15);

    document.getElementById("challengeMessage").textContent =
        "Challenge completed! You earned 15 Peace Points! 🌟";

    updateUniverse();
}


// ======================================
// 8. PEACE POINTS AND ACHIEVEMENTS
// ======================================

let peacePoints = getData("peacePoints", 0);

function addPeacePoints(points) {

    peacePoints += points;

    saveData("peacePoints", peacePoints);

    displayPoints();
}

function displayPoints() {

    document.getElementById("peacePoints").textContent =
        peacePoints;

    let badge;
    let message;

    if (peacePoints >= 100) {
        badge = "🌸 Mindful Master";
        message = "You have achieved an amazing milestone!";
    } else if (peacePoints >= 50) {
        badge = "🌳 Peace Keeper";
        message = "Your wellness journey is flourishing!";
    } else if (peacePoints >= 20) {
        badge = "🌿 Growing Mind";
        message = "Keep nurturing your healthy habits!";
    } else {
        badge = "🌱 Beginner of Peace";
        message = "Every small step matters. Keep going!";
    }

    document.getElementById("badgeTitle").textContent = badge;
    document.getElementById("badgeMessage").textContent = message;
}

displayPoints();


// ======================================
// 9. SLEEP PREPARATION MODE
// ======================================

function toggleSleep() {

    document.body.classList.toggle("night");

    const active = document.body.classList.contains("night");

    document.getElementById("sleepMessage").textContent =
        active
        ? "Night mode is active. Take a peaceful break. 🌙"
        : "Welcome back to daytime mode.";

    document.getElementById("sleepToggle").textContent =
        active ? "☀️ Day Mode" : "🌙 Night Mode";
}

document.getElementById("sleepToggle").addEventListener("click", toggleSleep);


// ======================================
// 10. MINDFUL UNIVERSE
// ======================================

function updateUniverse() {

    let stars = getData("universeStars", 0);

    document.getElementById("universeStars").textContent =
        "⭐ ".repeat(Math.min(stars, 30)) || "⭐";

    document.getElementById("universeMessage").textContent =
        stars === 0
        ? "Your universe is waiting to grow."
        : "Your universe now has " + stars + " stars. Keep shining!";

}

function addUniverseStar() {

    let stars = getData("universeStars", 0);

    stars++;

    saveData("universeStars", stars);

    updateUniverse();
}

updateUniverse();


// ======================================
// WEEKLY PLANNER
// ======================================

const tasks = document.querySelectorAll(".plan-task");

function updateProgress() {

    let completed = 0;

    tasks.forEach(function(task, index) {

        localStorage.setItem("yogaTask" + index, task.checked);

        if (task.checked) completed++;

    });

    document.getElementById("completedCount").textContent =
        completed + " / 7 completed";

    document.getElementById("progressFill").style.width =
        (completed / 7 * 100) + "%";

    document.getElementById("progressText").textContent =
        Math.round(completed / 7 * 100) + "% completed";
}

tasks.forEach(function(task, index) {

    task.checked =
        localStorage.getItem("yogaTask" + index) === "true";

    task.addEventListener("change", function() {

        updateProgress();

        if (task.checked) {
            addPeacePoints(5);
            addUniverseStar();
        }
    });

});

updateProgress();


// ======================================
// MEDITATION TIMER
// ======================================

let time = 300;
let timerInterval = null;

function updateTimer() {

    let minutes = Math.floor(time / 60);
    let seconds = time % 60;

    document.getElementById("timer").textContent =
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0");
}

function startTimer() {

    if (timerInterval !== null || time <= 0) return;

    document.getElementById("timerMessage").textContent =
        "Relax and focus on your breathing.";

    timerInterval = setInterval(function() {

        time--;
        updateTimer();

        if (time <= 0) {

            clearInterval(timerInterval);
            timerInterval = null;

            document.getElementById("timerMessage").textContent =
                "Meditation completed! Well done! 🌸";

            addPeacePoints(10);
            addUniverseStar();

            totalMinutes += 5;
            localStorage.setItem("totalMinutes", totalMinutes);
            displayMinutes();
        }

    }, 1000);
}

function pauseTimer() {

    clearInterval(timerInterval);
    timerInterval = null;

    document.getElementById("timerMessage").textContent =
        "Timer paused. Resume whenever you are ready.";
}

function resetTimer() {

    clearInterval(timerInterval);
    timerInterval = null;

    time = 300;

    updateTimer();

    document.getElementById("timerMessage").textContent =
        "Ready to find your peace?";
}

updateTimer();


// ======================================
// BREATHING EXERCISE
// ======================================

let breathingTimer = null;
let breathStep = 0;

const breathingSteps = [
    {
        text: "Breathe In",
        instruction: "Gently breathe in.",
        duration: 4000,
        expand: true
    },
    {
        text: "Hold",
        instruction: "Pause comfortably.",
        duration: 2000,
        expand: true
    },
    {
        text: "Breathe Out",
        instruction: "Slowly breathe out.",
        duration: 4000,
        expand: false
    }
];

function runBreathingStep() {

    const step = breathingSteps[breathStep];

    const circle = document.getElementById("breathingCircle");

    document.getElementById("breathText").textContent = step.text;

    document.getElementById("breathInstruction").textContent =
        step.instruction;

    circle.classList.toggle("expand", step.expand);

    breathingTimer = setTimeout(function() {

        breathingTimer = null;

        breathStep = (breathStep + 1) % breathingSteps.length;

        runBreathingStep();

    }, step.duration);
}

function startBreathing() {

    if (breathingTimer !== null) return;

    runBreathingStep();
}

function stopBreathing() {

    clearTimeout(breathingTimer);
    breathingTimer = null;

    breathStep = 0;

    document.getElementById("breathText").textContent = "Ready?";

    document.getElementById("breathInstruction").textContent =
        "Press start to begin.";

    document.getElementById("breathingCircle").classList.remove("expand");
}


// ======================================
// MEDITATION MINUTES TRACKER
// ======================================

let totalMinutes = getData("totalMinutes", 0);

function displayMinutes() {

    document.getElementById("minuteCount").textContent =
        totalMinutes + " minutes completed";
}

function addMinutes() {

    const input = document.getElementById("minutesInput");

    const minutes = Number(input.value);

    if (!Number.isInteger(minutes) || minutes <= 0) {
        alert("Enter a valid positive number of minutes.");
        return;
    }

    totalMinutes += minutes;

    saveData("totalMinutes", totalMinutes);

    displayMinutes();

    input.value = "";

    addPeacePoints(5);
    addUniverseStar();

    alert("Your meditation minutes have been added!");
}

displayMinutes();


// ======================================
// INITIALIZATION
// ======================================

const savedMood = getData("selectedMood", "");

if (savedMood && moodData[savedMood]) {
    matchMood(savedMood);
}

getTodayChallenge();
