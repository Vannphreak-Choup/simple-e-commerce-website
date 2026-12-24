// click on heart to make it term red
const heartButtons = document.querySelectorAll('.heart');

heartButtons.forEach((button) => {
    button.addEventListener('click', () => {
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
});

const cartContainer = document.querySelector('.cart-container');
const cancelCartBtn = document.getElementById('cancelcart-btn');
const cartBtn = document.getElementById('cart-btn');

cartBtn.addEventListener('click', () => {
    // when click add to cart bring the sidebar into view
    cartContainer.style.transform = "translateX(0)";
});

cancelCartBtn.addEventListener('click', () => {
    // when click cancel add to cart push the sidebar out of view
    cartContainer.style.transform = "translateX(100%)";
});