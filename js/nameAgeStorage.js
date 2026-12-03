let name_ = document.getElementById("name");

submitBtn.addEventListener("click", function() {
    let katsNameInput = document.getElementById("kats_name_input").value;
    katsNameInput = katsNameInput[0].toUpperCase() + katsNameInput.slice(1).toLowerCase();
    
    if (katsNameInput.length > 6) {
        
        katsNameInput = katsNameInput.slice(0, 6) + "...";
        localStorage.setItem("katsName", katsNameInput);
        name_.textContent = localStorage.getItem("katsName");
    } else {
        localStorage.setItem("katsName", katsNameInput);
        name_.textContent = localStorage.getItem("katsName");
    }
})

name_.textContent = localStorage.getItem("katsName");

// Age

const ageDiv = document.getElementById("age");

submitBtn.addEventListener("click", function() {
    const timeStart = Date.now();
    localStorage.setItem("timeStart", timeStart);
})

setInterval( function() {
    const timeNow = Number(new Date());
    const timeStart = localStorage.getItem("timeStart");
    const timeDiff = timeNow - timeStart;
    const age = Math.floor(timeDiff / 1000 / 60 / 60 / 24) + 1;
    ageDiv.textContent = `Age: ${age}`;
} , 1000);
