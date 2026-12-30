// click on heart to make it term red
const productGrid = document.querySelector('#all-product');

productGrid.addEventListener('click', (event) => {
    const button = event.target.closest('.heart');
    if (!button) return;

    const icon = button.querySelector('i');
    const isLiked = button.classList.toggle('active');

    icon.classList.toggle('fa-regular', !isLiked);
    icon.classList.toggle('fa-solid', isLiked);

    button.setAttribute('aria-pressed', isLiked);
    button.setAttribute(
        'aria-label',
        isLiked ? 'Remove from favorites' : 'Add to favorites'
    );
});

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