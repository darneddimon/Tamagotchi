const foodFeelings = document.getElementById("food_percentage");
const sleepFeelings = document.getElementById("sleep_percentage");
const hapinessFeelings = document.getElementById("hapiness_percentage");
const wcFeelings = document.getElementById("wc_percentage");

let stats;
let time = localStorage.getItem("date");
time = Math.floor((Date.now() - time) / 1000);

if (localStorage.getItem("myStats") === null) {
    stats = {
    food: 100,
    sleep: 100,
    hapiness: 100,
    wc: 100,
};
} else {
    stats = localStorage.getItem("myStats");
    stats = JSON.parse(stats);
    stats["food"] = Math.floor(stats["food"] - (time / 60));
    stats["sleep"] = Math.floor(stats["sleep"] - (time / 180));
    stats["hapiness"] = Math.floor(stats["hapiness"] - (time / 120));
    stats["wc"] = Math.floor(stats["wc"] - (time / 45));
}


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
countDown("hapiness", 120);
countDown("wc", 45);

function countDownInt() {
    setInterval(function() {
        foodFeelings.textContent = `${stats["food"]}%`
        sleepFeelings.textContent = `${stats["sleep"]}%`
        hapinessFeelings.textContent = `${stats["hapiness"]}%`
        wcFeelings.textContent = `${stats["wc"]}%`
    }, 1000)
}

countDownInt()

window.addEventListener("pagehide", function() {
    localStorage.setItem("myStats", JSON.stringify(stats));
    localStorage.setItem("date", Number(new Date()));
})


