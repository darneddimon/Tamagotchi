const foodFeelings = document.getElementById("food_pecentage");
const sleepFeelings = document.getElementById("sleep_percentage");
const hapinessFeelings = document.getElementById("hapiness_percentage");
const wcFeelings = document.getElementById("wc_percentage");


let stats = {
    food: 100,
    sleep: 100,
    hapiness: 100,
    wc: 100,
};

function countDown(type, sec) {         //коректно
    setInterval(function() {
        if (stats[type] > 0) {
            stats[type]--;
            console.log(stats[type])
        }
        
    }, 1000 * sec)
}

countDown("food", 1)

console.log(stats)

