const cartContainer = document.getElementById("cart-container");
const total = document.getElementById("total");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function displayCart() {

    cartContainer.innerHTML = "";

    let grandTotal = 0;

    if (cart.length === 0) {

        cartContainer.innerHTML = `
            <h2 style="text-align:center;">
                🛒 Your cart is empty
            </h2>
        `;

        total.textContent = 0;
        return;
    }

    cart.forEach((item, index) => {

        grandTotal += item.price * item.quantity;

        cartContainer.innerHTML += `

        <div class="cart-item">

            <img src="${item.image}" alt="${item.name}">

            <div class="cart-details">

    <h3>${item.name}</h3>

    <p>₹${item.price} × ${item.quantity} = ₹${item.price * item.quantity}</p>

    <div class="cart-actions">

    <div class="quantity-box">

        <button onclick="decreaseQuantity(${index})">-</button>

        <span>${item.quantity}</span>

        <button onclick="increaseQuantity(${index})">+</button>

    </div>

    <button class="remove-btn" onclick="removeItem(${index})">
        🗑 Remove
    </button>

</div>
        </div>

        `;

    });

    total.textContent = grandTotal;

}

function removeItem(index) {

    cart.splice(index, 1);

    localStorage.setItem("cart", JSON.stringify(cart));

    displayCart();

}

displayCart();
function increaseQuantity(index){

    cart[index].quantity++;

    localStorage.setItem("cart", JSON.stringify(cart));

    displayCart();

}

function decreaseQuantity(index){

    if(cart[index].quantity > 1){

        cart[index].quantity--;

    }

    localStorage.setItem("cart", JSON.stringify(cart));

    displayCart();

}