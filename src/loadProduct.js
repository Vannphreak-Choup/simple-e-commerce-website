async function readJsonFile() {
    // fetch product.json in the current dir and wait until the fetch request finishes before continuing
    const response = await fetch('./product.json');
    // if the HTTP response is unsuccessful throw and error with the HTTP status
    if (!response.ok) {
        throw new Error(`Could not load product.json: ${response.status}`);
    }
    // return the response of the file as js object
    return response.json();
}

async function initializeProducts() {
    // store the return js object in allProducts
    const allProducts = await readJsonFile();
    
    const product = document.querySelector('#all-product');
    
    // load the products based on the category
    function loadAllProducts(page) {
        // if page === "all" result = allProducts, else result = allProducts.filter(({category}) => category === page)
        const result = page === "all" ? allProducts : allProducts.filter(({category}) => category === page);
        // map all the property and return it as html code
        return result.map(({name, price, image, alt, discount}) => {
            return `
            <div class="product">
                <div class="discount">
                    <p>-${discount}%</p>
                </div>
                <img src="${image}" alt="${alt}">
                <div class="product-info">
                    <p class="product-name">${name}</p>
                    <button class="heart" aria-label="Add to favorites">
                        <i class="fa-regular fa-heart"></i>
                    </button>
                    <p class="price">${String(price.toFixed(2))}$</p>
                </div>
            </div>
            `
        })
        .join("");  // add the so it doesn't show (" ") for the product container
    };
    
    // window.location.pathname target the current directory, 
    // use split() to turn it into an Array
    // pop() to target the last index of the array as a string so we would get the page path
    const currentPage = window.location.pathname.split("/").pop();

    // if currentPage === "women-page.html" then page = "women" and else if for the others
    const page = currentPage === "women-page.html" ? "women"
                : currentPage === "men-page.html" ? "men"
                : currentPage === "kid-page.html" ? "kids"
                : "all";
    // load the product based on the current page category
    product.innerHTML = loadAllProducts(page);

}

// catch error when found and display it in the browser console
initializeProducts().catch((error) => {
    console.error(`Error loading products: ${error}`);
});
