const letters = ["a", "b", "c", "d", "e", "f", "g", "u", "w", "l"];


function randomLetters(amount) {
    let result = "";
    for(let i = 0; i < amount; i++) {
        const random = Math.floor(Math.random() * letters.length);
        const text = letters[random];
        result += text;
    }
    return result;
}


const buttons = [
    {el: document.getElementById("nieuwe_spel_btn"), finalText: "Nieuwe spel"},
    {el: document.getElementById("doorgaan_btn"), finalText: "Doorgaan"},
    {el: document.getElementById("instellingen_btn"), finalText: "Instellingen"},
];

for (let i = 0; i < buttons.length; i++) {
    const btn = buttons[i].el;
    const text = buttons[i].finalText;
    console.log(btn, text)

    let interval = null;

    function intervalF() {
        interval = setInterval(function() {
        btn.textContent = randomLetters(10);
        }, 50)
    }
    
    intervalF();
        btn.addEventListener("mouseover", function() {
            clearInterval(interval);
            btn.textContent = text;
            btn.classList.toggle("active");
        })

        btn.addEventListener("mouseout", function() {
            intervalF();
            btn.textContent = randomLetters(10);
            btn.classList.toggle("active");
        })
    }

const nieuweSpelBtn = document.getElementById("nieuwe_spel_btn");

const instellingenBtn = document.getElementById("instellingen_btn");

const popUpName = document.getElementById("pop_up_name");
popUpName.classList.add("hidden");

const submitBtn = document.getElementById("submit_button");



nieuweSpelBtn.addEventListener("click", function() {
    popUpName.classList.remove("hidden") // Shows PopUp

    const exitBtn = document.getElementById("exit_button");
    
    exitBtn.addEventListener("click", function() { // exit button
        popUpName.classList.add("hidden")
    })

})

const mainMenu = document.getElementById("main_menu");
const exitBtnSaves = document.getElementById("exit_button_saves");
const popUpSaves = document.getElementById("pop_up_saves");
const doorgaanBtn = document.getElementById("doorgaan_btn");

popUpSaves.classList.add("hidden")

doorgaanBtn.addEventListener("click", function() {
    popUpSaves.classList.remove("hidden")
})

exitBtnSaves.addEventListener("click", function() {
    popUpSaves.classList.add("hidden")
})

const gameMenu = document.getElementById("game_menu");
gameMenu.classList.add("hidden")

submitBtn.addEventListener("click", function() {// Надо еще отрисовать другую страницу  
    const katsNameInput = document.getElementById("kats_name_input").value;

    if (katsNameInput.length === 0) {
        console.log("er is niets in het invoerveld ingevoerd")
        alert("De naam kan niet leeg")
    } else {
        localStorage.setItem("katsName", katsNameInput);
        mainMenu.classList.add("hidden");
        popUpName.classList.add("hidden");
        gameMenu.classList.remove("hidden")
    }
})








    





