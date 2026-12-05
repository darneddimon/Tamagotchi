const inventoryBtn = document.getElementById("inventory");
const inventoryDiv = document.getElementById("inventory_div");
const inventoryCloseBtn = document.getElementById("inventory_close_button");

inventoryBtn.addEventListener("click", function() {
    inventoryDiv.classList.toggle("hidden")
});

inventoryCloseBtn.addEventListener("click", function() {
    inventoryDiv.classList.toggle("hidden")
});





const gameIcon = document.getElementById("gameIcon");
console.log(gameIcon);