const cart = [];

const cartBadge = document.getElementById("cartBadge");
const cartItemsList = document.getElementById("cartItemsList");
const cartTotal = document.getElementById("cartTotal");
const clearCartBtn = document.getElementById("clearCartBtn");
const toastEl = document.getElementById("cartToast");
const toastBody = document.getElementById("cartToastBody");
const cartToast = toastEl ? bootstrap.Toast.getOrCreateInstance(toastEl) : null;

function renderCart() {
    const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
    const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    if (cartBadge) {
        cartBadge.textContent = String(totalCount);
    }
    if (cartTotal) {
        cartTotal.textContent = `RM ${totalPrice.toFixed(2)}`;
    }
    if (!cartItemsList) {
        return;
    }

    if (cart.length === 0) {
        cartItemsList.innerHTML = '<li class="list-group-item text-secondary">Your cart is empty.</li>';
        return;
    }

    cartItemsList.innerHTML = cart
        .map(
            (item) => `
            <li class="list-group-item d-flex justify-content-between align-items-center">
                <div>
                    <strong>${item.name}</strong>
                    <div class="small text-secondary">Qty: ${item.qty} &times; RM ${item.price.toFixed(2)}</div>
                </div>
                <span class="fw-semibold">RM ${(item.qty * item.price).toFixed(2)}</span>
            </li>`
        )
        .join("");
}

document.querySelectorAll(".add-to-cart").forEach((button) => {
    button.addEventListener("click", () => {
        const name = button.dataset.name;
        const price = Number(button.dataset.price);
        const existing = cart.find((item) => item.name === name);

        if (existing) {
            existing.qty += 1;
        } else {
            cart.push({ name, price, qty: 1 });
        }

        renderCart();
        if (toastBody && cartToast) {
            toastBody.textContent = `Added "${name}" to your cart.`;
            cartToast.show();
        }
    });
});

if (clearCartBtn) {
    clearCartBtn.addEventListener("click", () => {
        cart.length = 0;
        renderCart();
    });
}

renderCart();

