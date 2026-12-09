const foodFeelings = document.getElementById("food_percentage");
const sleepFeelings = document.getElementById("sleep_percentage");
const happinessFeelings = document.getElementById("hapiness_percentage");
const wcFeelings = document.getElementById("wc_percentage");

let stats;
let time = localStorage.getItem("date");
time = Math.floor((Date.now() - time) / 1000);

const maxValue = 100;




if (localStorage.getItem("myStats") === null) {
    stats = {
    food: 100,
    sleep: 100,
    happiness: 100,
    wc: 100,
};
} else {
    stats = localStorage.getItem("myStats");
    stats = JSON.parse(stats);
    stats["food"] = Math.floor(stats["food"] - (time / 60))
    stats["sleep"] = Math.floor(stats["sleep"] - (time / 180))
    stats["happiness"] = Math.floor(stats["happiness"] - (time / 120));
    stats["wc"] = Math.floor(stats["wc"] - (time / 45));

    console.log(stats)

    for (const key of Object.keys(stats)) { //Выводит ключи ЗАПОМНИТЬ 
        if (stats[key] < 0) {
            stats[key] = 0;
        }
    }
}

console.log(stats["food"])

function countDown(type, sec) {        
    setInterval(function() {
        if (stats[type] > 0) {
            stats[type]--;
            console.log(stats[type])
        }
    }, 1000 * sec)
};

countDown("food", 60);
countDown("sleep", 180);
countDown("happiness", 120);
countDown("wc", 45);

function countDownInt() {
    setInterval(function() {
        foodFeelings.textContent = `${stats["food"]}%`
        sleepFeelings.textContent = `${stats["sleep"]}%`
        happinessFeelings.textContent = `${stats["happiness"]}%`
        wcFeelings.textContent = `${stats["wc"]}%`
    }, 1000)
}

countDownInt()

window.addEventListener("pagehide", function() {
    localStorage.setItem("myStats", JSON.stringify(stats));
    localStorage.setItem("date", Number(new Date()));
})

