let day = localStorage.getItem("day") 
    ? parseInt(localStorage.getItem("day")) 
    : 1;

const dayDisplay = document.getElementById("day-display");
const statusText = document.getElementById("status");

function updateUI() {
    dayDisplay.textContent = `Day ${day}`;
    statusText.textContent = "Keep going 💪";
}

updateUI();

document.getElementById("complete-btn").addEventListener("click", function () {
    if (day < 100) {
        day++;
        localStorage.setItem("day", day);
        updateUI();
    } else {
        statusText.textContent = "🎉 You completed 100 Days of Code!";
    }
});

document.getElementById("reset-btn").addEventListener("click", function () {
    day = 1;
    localStorage.setItem("day", day);
    updateUI();
});