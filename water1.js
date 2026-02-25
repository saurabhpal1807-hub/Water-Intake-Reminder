let goal = 0;
let consumed = 0;

function setGoal() {
    goal = document.getElementById("goal").value;
    alert("Daily goal set to " + goal + " ml");
}

function addWater(amount) {
    if (goal == 0) {
        alert("Please set your daily goal first!");
        return;
    }

    consumed += amount;
    document.getElementById("consumed").innerText = consumed;

    let percentage = (consumed / goal) * 100;
    document.getElementById("progress-bar").style.width = percentage + "%";

    if (consumed >= goal) {
        document.getElementById("message").innerText =
            "🎉 Goal Completed! Stay Hydrated!";
    }
}
// Reminder every 1 hour
setTimeout(() => {

    alert("dehydrated");
}, 20000);