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