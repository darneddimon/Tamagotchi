const gameDiv = document.getElementById("gameIcon");
//gameMenu
const miniGameDiv = document.getElementById("mini_game_div");
const exitBtnMiniGame = document.getElementById("exit_button_mini_game");


gameDiv.addEventListener("click", function() {
    gameMenu.classList.add("hidden")
    miniGameDiv.classList.remove("hidden")
})

exitBtnMiniGame.addEventListener("click", function() {
    gameMenu.classList.remove("hidden")
    miniGameDiv.classList.add("hidden")
})


let holes = document.getElementById("game_field");
const items = [...holes.children]; // ... перебирают детей ,массив автоматом ставит ключи по индексу

console.log(items);





