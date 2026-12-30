// Listen for clicks anywhere in the product grid.
const productGrid = document.querySelector('#all-product');

productGrid.addEventListener('click', (event) => {
    // Find the heart button that was clicked, including when its icon was clicked.
    const button = event.target.closest('.heart');
    // Stop if the click was not on a heart button.
    if (!button) return;

    // Find the heart icon inside the button.
    const icon = button.querySelector('i');
    // Toggle the liked state and save whether it is now liked.
    const isLiked = button.classList.toggle('active');

    // Show the outlined icon when unliked.
    icon.classList.toggle('fa-regular', !isLiked);
    // Show the filled icon when liked.
    icon.classList.toggle('fa-solid', isLiked);

    // Update the button's accessibility state.
    button.setAttribute('aria-pressed', isLiked);
    // Update the accessible label to match the current state.
    button.setAttribute(
        'aria-label',
        isLiked ? 'Remove from favorites' : 'Add to favorites'
    );
});

productGrid.addEventListener('click', (event) => {
    // Find the product card that was clicked.
    const product = event.target.closest('.product');
    // Do nothing if no product was clicked or the heart button was clicked.
    if (!product || event.target.closest('.heart')) return;
    // Open the product details page.
    window.location.href = "./product.html";
})

const cartContainer = document.querySelector('.cart-container');
const cancelCartBtn = document.getElementById('cancelcart-btn');
const cartBtn = document.getElementById('cart-btn');
const favoriteBtn = document.getElementById('favorite-btn');
const favorContainer = document.querySelector('.favorite-container');
const cancelFavorBtn = document.getElementById('cancelfav-btn');
const notificationsBtn = document.getElementById('notifications-btn');
const notifContainer = document.querySelector('.notif-container');
const cancelnotifBtn = document.getElementById('cancelnotif-btn');

cartBtn.addEventListener('click', () => {
    // when click add to cart bring the sidebar into view
    cartContainer.style.transform = "translateX(0)";
});

cancelCartBtn.addEventListener('click', () => {
    // when click cancel add to cart push the sidebar out of view
    cartContainer.style.transform = "translateX(100%)";
});

favoriteBtn.addEventListener('click', () => {
    favorContainer.style.transform = "translateX(0)";
});

cancelFavorBtn.addEventListener('click', () => {
    favorContainer.style.transform = "translateX(100%)";
});

notificationsBtn.addEventListener('click', () => {
    notifContainer.style.transform = "translateX(0)";
});

cancelnotifBtn.addEventListener('click', () => {
    notifContainer.style.transform = "translateX(100%)";
})