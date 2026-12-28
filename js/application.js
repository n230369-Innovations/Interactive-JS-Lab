const appbody = document.getElementById("appbody");
const cartBtn = document.getElementById("cartBtn");
const closeCart = document.getElementById("closeCart");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const po=document.getElementById('placeorder');
const a=document.getElementById('response');
const billbtn = document.getElementById("billbtn");
let cart = [];

// Open cart
cartBtn.addEventListener("click", function() {
    appbody.classList.add("cart-open");
});
billbtn.addEventListener("click", function() {
    appbody.classList.add("cart-open");
});
// Close cart
closeCart.addEventListener("click", function() {
    appbody.classList.remove("cart-open");
});
// Add items
document.querySelectorAll(".addBtn").forEach(function(button) {

    button.addEventListener("click", function() {

        const product = button.closest(".item");
        const name = product.querySelector("h4").textContent;
        const price = Number(product.querySelector(".itemdetails p").textContent.replace("₹", ""));
        const image = product.querySelector("img").src;

        const existing = cart.find(item => item.name === name);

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

        updateCart();
    });
});

// Update cart
function updateCart() {

    cartItems.innerHTML = "";

    let subtotal = 0;
    let count = 0;

    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="emptycart">Your cart is empty!</p>';
    }

    cart.forEach(function(item, index) {
        let amount = item.price * item.quantity;
        subtotal += amount;
        count += item.quantity;
        cartItems.innerHTML += `
            <div class="cartitem">
                <img src="${item.image}" alt="${item.name}">
                <div class="cartinfo">
                    <h4>${item.name}</h4>
                    <p>₹${item.price} × ${item.quantity} = ₹${amount}</p>

                    <div class="quantity">
                        <button onclick="changeQuantity(${index}, -1)">−</button>
                        <span>${item.quantity}</span>
                        <button onclick="changeQuantity(${index}, 1)">+</button>
                    </div>
                </div>
            </div>
        `;
    });

    const discount = subtotal >= 300 ? subtotal * 0.10 : 0;
    const gst = (subtotal - discount) * 0.05;
    const total = subtotal - discount + gst;

    cartCount.textContent = count;

    document.getElementById("subtotal").textContent = "₹" + subtotal.toFixed(2);
    document.getElementById("discount").textContent = "₹" + discount.toFixed(2);
    document.getElementById("gst").textContent = "₹" + gst.toFixed(2);
    document.getElementById("total").textContent = "₹" + total.toFixed(2);
    po.disabled = cart.length === 0;
}

// Change quantity
function changeQuantity(index, change) {
    cart[index].quantity += change;
    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }
    updateCart();
}

// place order button+ response + confirm popup
msg=`Do you sure to place your order?`
po.addEventListener('click',function(){
    confirmation=confirm(msg);
    if(confirmation){
        a.style.display="block"
    }
    else{
        a.style.display="block"
        a.innerText="Not placed yet!.."
    }
})
