const shopBtn = document.getElementById("shop");
const shop = document.getElementById("shop_div");
const closeBtnShop = document.getElementById("inventory_close_button_shop");

shopBtn.addEventListener("click", function() {
    shop.classList.toggle("hidden")
})

closeBtnShop.addEventListener("click", function() {
    shop.classList.toggle("hidden")
})

