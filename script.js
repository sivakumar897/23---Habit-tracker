const habitInput = document.getElementById("habitInput");
const habitList = document.getElementById("habitList");

let habits = JSON.parse(localStorage.getItem("habits")) || [];

function renderHabits() {
    habitList.innerHTML = "";
    habits.forEach((habit, index) => {
        const li = document.createElement("li");
        li.textContent = habit.name;
        if (habit.completed) li.classList.add("completed");

        li.onclick = () => {
            habits[index].completed = !habits[index].completed;
            localStorage.setItem("habits", JSON.stringify(habits));
            renderHabits();
        };

        habitList.appendChild(li);
    });
}

function addHabit() {
    if (habitInput.value.trim() === "") return;

    habits.push({
        name: habitInput.value,
        completed: false
    });

    localStorage.setItem("habits", JSON.stringify(habits));
    habitInput.value = "";
    renderHabits();
}

renderHabits();
