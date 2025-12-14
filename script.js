// Set current year in footer
const yearSpan = document.getElementById('year');
if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
}

// Prevent default form submit for demo
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Thank you! Your message has been submitted (demo).');
        contactForm.reset();
    });
}
// Simple Add to Cart counter
// Simple Add to Cart counter
let cartCount = 0;

// element in navbar that shows the count
const cartCountSpan = document.getElementById('cart-count');

// get all buttons with class "add-to-cart"
const addToCartButtons = document.querySelectorAll('.add-to-cart');

// add click event to each button
addToCartButtons.forEach((button) => {
    button.addEventListener('click', () => {
        cartCount++;
        if (cartCountSpan) {
            cartCountSpan.textContent = cartCount;
        }
        alert('Item added to cart! Total items: ' + cartCount);
    });
});
