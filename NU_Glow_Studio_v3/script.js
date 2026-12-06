// Simple cart counter for the Shop page
var count = 0;
var countBox = document.getElementById("cart-count");
var toast = document.getElementById("toast");
var buttons = document.querySelectorAll(".add-btn");

for (var i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener("click", function () {
        count = count + 1;
        countBox.textContent = count;
        toast.textContent = this.getAttribute("data-name") + " added to cart ✓";
        toast.classList.add("show");
        setTimeout(function () { toast.classList.remove("show"); }, 1800);
    });
}
