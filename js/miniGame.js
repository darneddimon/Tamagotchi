const gameDiv = document.getElementById("gameIcon");
//gameMenu
const miniGameDiv = document.getElementById("mini_game_div");
const exitBtnMiniGame = document.getElementById("exit_button_mini_game");

const difficultyDiv = document.querySelector(".difficulty_selection");

gameDiv.addEventListener("click", function() {
    gameMenu.classList.add("hidden")
    miniGameDiv.classList.remove("hidden")
})

let coinsAmount = 0;

const difficultyButtons = {
    easy: document.getElementById("easy_button"),
    medium: document.getElementById("medium_button"),
    hard: document.getElementById("hard_button"),
};

for(const values of Object.values(difficultyButtons)) {
    values.addEventListener("click", function() {
        difficultyDiv.classList.add("hidden")
        console.log(`user choosed difficult: ${values.textContent}`)
        if(values.textContent === "Makkelijk") {
            miniGame(2000, 10)
            coinsAmount = 1;
        } else if(values.textContent === "Gemiddelde") {
            coinsAmount = 2;
            miniGame(1300, 30)
        } else if(values.textContent === "Moelijk") {
            miniGame(700, 40)
            coinsAmount = 3;
        }
    })
}

exitBtnMiniGame.addEventListener("click", function() {
    gameMenu.classList.remove("hidden")
    miniGameDiv.classList.add("hidden")
})


const holes = document.getElementById("game_field");
let items = [...holes.children]; // ... перебирают детей, массив автоматом ставит ключи по индексу

const imgMouse = document.createElement("img");
imgMouse.src = "img/mouse.png";
imgMouse.alt = "hole with mouse";
imgMouse.className = "mouse";

const imgBomb = document.createElement("img");
imgBomb.src = "img/bomb.png";
imgBomb.alt = "hole with bomb";
imgBomb.className = "bomb";

function random(amount) {
    return Math.floor(Math.random() * amount);
}

function clearField() {
    imgMouse.remove();
    imgBomb.remove();
}

/*
This function launches a mini game with two parameters (time, chance) time in ms, chance here means the chance of a bomb spawning, 
that are needed to adjust the difficulty depending on the chosen level. In short, this function spawns either a bomb or a mouse in 
a random position and order. Hitting a mouse gives coins depending on the difficulty, but if the player clicks on a bomb, they lose 
and earn nothing.
*/
let coins = 0;
let inter = null;
let lives = 3;
let statusMouse = false;
let caughtMouse = false;

function miniGame(time, chance) {
    inter = setInterval(function() {
        if(statusMouse && !caughtMouse){
            lives--;
        } 
        
        if(lives <= 0) {
            clearInterval(inter)
            clearField()
            alert("Loooose");
            return;
        }
        resetMouseStats();
        clearField();
        imgMouse.classList.remove("hidden")
        const hole = Math.floor(Math.random() * items.length);

        function percentageBomb() {
            if(random(100) >= chance) {
                //Mouse
                items[hole].insertAdjacentElement("beforeend", imgMouse);
                return "imgMouse";
            } else {
                //Bomb 
                return "imgBomb";
            }
        }

        imgStatus = percentageBomb(chance);
        
        function MouseOrBomb() {
            if(imgStatus === "imgMouse") {
                items[hole].insertAdjacentElement("beforeend", imgMouse);
                statusMouse = true;
            } else if(imgStatus === "imgBomb") {
                items[hole].insertAdjacentElement("beforeend", imgBomb);
            }
        }

        MouseOrBomb()

        console.log("выпал индекс:", hole, items[hole]);
        console.log(`Score: ${coins}`)

        
        console.log(lives)
    }, time)
};

imgMouse.addEventListener("click", function() {
    coins += coinsAmount;
    imgMouse.classList.add("hidden");
    updateScore();
    caughtMouse = true;
})


        
const scoreDiv = document.getElementById("score_div");

function updateScore() {
    scoreDiv.textContent = `Score: ${coins}`;
}

imgBomb.addEventListener("click", function() {
        coins = 0;
        clearInterval(inter);
});

function resetMouseStats() {
    statusMouse = false;
    caughtMouse = false;
}

let hearts = document.querySelector(".hearts");
/*hearts = [...hearts.children];
console.log(hearts)*/

