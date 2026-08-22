const buttons = document.querySelectorAll(".category");
const cards = document.querySelectorAll(".food-card");

// Category Filter
buttons.forEach(button => {

    button.addEventListener("click", () => {

        buttons.forEach(btn => btn.classList.remove("active"));

        button.classList.add("active");

        const filter = button.dataset.filter;

        cards.forEach(card => {

            if (filter === "all" || card.dataset.category === filter) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }

        });

    });

});

// Search
const search = document.getElementById("search");

search.addEventListener("keyup", () => {

    const value = search.value.toLowerCase();

    cards.forEach(card => {

        const title = card.querySelector("h3").textContent.toLowerCase();

        if (title.includes(value)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }

    });

});

// Update Cart Count
function updateCartCount() {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    document.getElementById("cart-count").textContent = cart.length;

}

updateCartCount();


// Add Item Function
function addItem(name, price, image) {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let existing = cart.find(item => item.name === name);

    if (existing) {

        existing.quantity++;

    } else {

        cart.push({

            name: name,
            price: price,
            image: image,
            quantity: 1

        });

    }

    localStorage.setItem("cart", JSON.stringify(cart));

    updateCartCount();

    alert(name + " added to cart 🛒");

}


// Buttons
document.getElementById("burger-cart").addEventListener("click", () => {

    addItem("Cheese Burger",199,"images/burger.jpeg");

});

document.getElementById("pizza-cart").addEventListener("click", () => {

    addItem("Pepperoni Pizza",299,"images/pizza.jpeg");

});

document.getElementById("biriyani-cart").addEventListener("click", () => {

    addItem("Chicken Biriyani",249,"images/biriyani.jpeg");

});

document.getElementById("noodles-cart").addEventListener("click", () => {

    addItem("Hakka Noodles",179,"images/noodles.jpeg");

});

document.getElementById("momos-cart").addEventListener("click", () => {

    addItem("Chicken Momos",159,"images/momos.jpeg");

});