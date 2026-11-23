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

const nieuweSpelBtn = document.getElementById("nieuwe_spel_btn");
const doorgaanBtn = document.getElementById("doorgaan_btn");
const instellingenBtn = document.getElementById("instellingen_btn");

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




