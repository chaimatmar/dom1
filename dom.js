

function updateTotal() {
    let cartItems = document.querySelectorAll(".cart-item");
    let total = 0;
    cartItems.forEach(item => {
        let price = parseFloat(item.querySelector(".item-price").innerText);
        let qty = parseInt(item.querySelector(".item-quantity").value);
        total += price * qty;
    });
    document.querySelector("#total-price").innerText = total.toFixed(2) + " $";
}


function increaseQuantity(e) {
    let input = e.target.parentElement.querySelector(".item-quantity");
    input.value = parseInt(input.value) + 1;
    updateTotal();
}


function decreaseQuantity(e) {
    let input = e.target.parentElement.querySelector(".item-quantity");
    if (parseInt(input.value) > 1) {
        input.value = parseInt(input.value) - 1;
        updateTotal();
    }
}


function removeItem(e) {
    let item = e.target.closest(".cart-item");
    item.remove();
    updateTotal();
}


function toggleLike(e) {
    e.target.classList.toggle("liked");
}


document.addEventListener("DOMContentLoaded", () => {
    let plusButtons = document.querySelectorAll(".btn-plus");
    plusButtons.forEach(btn => btn.addEventListener("click", increaseQuantity));

    let minusButtons = document.querySelectorAll(".btn-minus");
    minusButtons.forEach(btn => btn.addEventListener("click", decreaseQuantity));

    let deleteButtons = document.querySelectorAll(".btn-delete");
    deleteButtons.forEach(btn => btn.addEventListener("click", removeItem));

    let hearts = document.querySelectorAll(".btn-like");
    hearts.forEach(heart => heart.addEventListener("click", toggleLike));

    updateTotal();
});
