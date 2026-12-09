const gameDiv = document.getElementById("gameIcon");
//gameMenu
const miniGameDiv = document.getElementById("mini_game_div");
const exitBtnMiniGame = document.getElementById("exit_button_mini_game");

const difficultyDiv = document.querySelector(".difficulty_selection");

gameDiv.addEventListener("click", function() {
    gameMenu.classList.add("hidden")
    miniGameDiv.classList.remove("hidden")
    //miniGame()
})


const difficultyButtons = {
    easy: document.getElementById("easy_button"),
    medium: document.getElementById("medium_button"),
    hard: document.getElementById("hard_button"),
};

for(const values of Object.values(difficultyButtons)) {
    values.addEventListener("click", function() {
        difficultyDiv.classList.add("hidden")
        console.log(values.textContent)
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

function miniGame() {
    setInterval(function() {
        clearField();
        const hole = Math.floor(Math.random() * items.length);

        function percentageBomb(percentage) {
            if(random(100) >= percentage) {
                //Mouse
                return "imgMouse";
            } else {
                //Bomb 
                return "imgBomb";
            }
        }

        if(percentageBomb(10) === "imgMouse") {
            items[hole].insertAdjacentElement("beforeend", imgMouse);
        } else {
            items[hole].insertAdjacentElement("beforeend", imgBomb);
        }

        console.log("выпал индекс:", hole, items[hole]);
}, 1000)
};










