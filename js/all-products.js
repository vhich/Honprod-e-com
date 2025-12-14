import {displayProductCards, removeSectionLoader, displaySectionLoader, displayNoInternetError, disableAddToCartandIncreaseBtn} from './display-product-cards.js';

const productsUrl  = 'https://dummyjson.com/products?limit=0&skip=0';

const fetchProductsApi = async () =>{
    const allProductWrapper = document.getElementById('allProductWrap')
    const filterProductsWrap = document.getElementById('filterProductsWrapper')
    const sectionLoader = document.getElementById('sectionLoader')
    const tagContainer = document.querySelector('.tag-container');
    const paginationContainer = document.getElementById('paginationContainer');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');

    const userAccount = JSON.parse(localStorage.getItem('accounts')) || []
    const user = JSON.parse(localStorage.getItem('user'))
    const userLoggedIn = localStorage.getItem('userLoggedIn')

    let mySelectedProduct = [];
    let productsPerPage = 20;
    
    try{
        const response = await fetch(productsUrl)
        const data = await response.json()
        const dataProducts = data.products

        dataProducts.forEach(product => {
            if (product.category !== "vehicle" && product.category !== "motorcycle") {
                mySelectedProduct.push(product)
            }
        });

        const totalProducts = mySelectedProduct.length; // Total number of products
        const totalPages = Math.ceil(totalProducts / productsPerPage); // Calculate total pages
    
        // Create an array of page numbers
        const pageNumbers = Array.from({ length: totalPages }, (_, index) => index + 1);
    
        // Function to get products for a specific page
        function getProductsForPage(products, pageNumber) {
            const start = (pageNumber - 1) * productsPerPage;
            const end = start + productsPerPage;
            return products.slice(start, end);
        }
    
        // Example usage:
        const products = mySelectedProduct; // Use the actual products array
        let currentPage = 1; // Current page number
        const currentPageProducts = getProductsForPage(products, currentPage);

        if (response.ok === true) {
            
            // display product tags
            const myArrayTags = [...new Set(mySelectedProduct.flatMap(mySelectedProduct => mySelectedProduct.tags))];   

            myArrayTags.forEach((tag)=>{
                const tagButton = document.createElement('button');
    
                tagButton.className = 'tagButton'
                tagButton.id = `${tag}`
                tagButton.innerHTML = `${tag}`
                
                filterProductsWrap.appendChild(tagButton)

                tagButton.addEventListener('click', () => {
                    const selectedTag = tagButton.innerHTML;
                    const filteredProducts = mySelectedProduct.filter((product) => product.tags.includes(selectedTag));
                    displayProductCards(filteredProducts, allProductWrapper);

                    const pageBtns = document.querySelectorAll('.pagination-buttons')
                    const seeMoreBtn = document.querySelector('.increase-pagination-btn')
                    const seeLessBtn = document.querySelector('.decrease-pagination-btn')
                    pageBtns.forEach((btn)=>{
                        btn.style.display = 'none'
                    })
                    seeMoreBtn.innerHTML = 'See all product'
                    seeLessBtn.innerHTML = 'See all product'

                });
            })

            let scrollPosition = 0;
            const scrollAmount = 200;

            prevBtn.addEventListener('click', () => {
            scrollPosition -= scrollAmount;
            if (scrollPosition <= 0) {
                scrollPosition = 0;
                prevBtn.style.display = 'none'
            }
            tagContainer.scrollLeft = scrollPosition;
            });

            nextBtn.addEventListener('click', () => {
                prevBtn.style.display = 'block'
                scrollPosition += scrollAmount;
                if (scrollPosition > tagContainer.scrollWidth - tagContainer.offsetWidth) {
                    scrollPosition = tagContainer.scrollWidth - tagContainer.offsetWidth;
                }
                tagContainer.scrollLeft = scrollPosition;
            });

            // create pagination
            let maxVisiblePages = 4;
            let currentPagePart = 1;
            const pageButtons = [];

            pageNumbers.forEach((pageNumber) => {
                const pageButton = document.createElement('button');
                pageButton.id = `page-${pageNumber}`;
                pageButton.className = 'pagination-buttons'
                pageButton.innerHTML = `${pageNumber}`
                pageButton.style.display = 'none';
                pageButtons.push(pageButton);
                paginationContainer.appendChild(pageButton);

                pageButtons[0].style.backgroundColor = 'var(--brand-main-clr)'

                pageButton.addEventListener('click', (e) => {
                    window.scrollTo({
                        top: 0,
                        left: 0,
                    });
                    allProductWrapper.innerHTML = ''
                    displaySectionLoader(sectionLoader) 
                    
                    const currentPageProducts = getProductsForPage(products, pageNumber);
                    checkNetworkConnectionPaginationButton(currentPageProducts, allProductWrapper)
                    paginationContainer.style.display = 'none'
                    
                    document.querySelectorAll('.pagination-buttons').forEach((btn)=>{
                        btn.style.backgroundColor = 'var(--main-dark-mode)'  
                    })

                    if (pageButton.contains(e.target)) {
                        pageButton.style.backgroundColor='var(--brand-main-clr)'
                    }
                    
                });
            });

            const seeMoreButton = document.createElement('button');
            seeMoreButton.className = 'increase-pagination-btn'
            seeMoreButton.innerHTML = 'See more'
            paginationContainer.appendChild(seeMoreButton);

            const seeLessButton = document.createElement('button');
            seeLessButton.className = 'decrease-pagination-btn'
            seeLessButton.innerHTML = 'See less'
            seeLessButton.style.display = 'none';
            paginationContainer.appendChild(seeLessButton);

            seeMoreButton.addEventListener('click', () => {
                window.scrollTo({
                    top: 0,
                    left: 0,
                });
                document.querySelectorAll('.pagination-buttons').forEach((btn)=>{
                    btn.style.backgroundColor = 'var(--main-dark-mode)'
                })
                seeLessButton.innerHTML = 'See less'
                seeMoreButton.innerHTML = 'See more'
                allProductWrapper.innerHTML = ''
                setTimeout(() => {
                    displaySectionLoader(sectionLoader) 
                }, 100);

                checkNetworkConnectionForSeeMore()
                
                paginationContainer.style.display = 'none'

                
            });
            
            seeLessButton.addEventListener('click', () => {
                window.scrollTo({
                    top: 0,
                    left: 0,
                });
                seeLessButton.innerHTML = 'See less'
                seeMoreButton.innerHTML = 'See more'
                document.querySelectorAll('.pagination-buttons').forEach((btn)=>{
                    btn.style.backgroundColor = 'var(--main-dark-mode)'
                })
                currentPagePart--;
                updatePageButtons();
                const currentPageProducts = getProductsForPage(products, (currentPagePart - 1) * maxVisiblePages + 1);
                displayProductCards(currentPageProducts, allProductWrapper);
            });

            function updatePageButtons() {
                for (let i = 0; i < pageButtons.length; i++) {
                    const pageNumber = parseInt(pageButtons[i].id.replace('page-', ''));
                    if (pageNumber >= (currentPagePart - 1) * maxVisiblePages + 1 && pageNumber <= currentPagePart * maxVisiblePages) {
                    pageButtons[i].style.display = 'block';
                    if (pageNumber === (currentPagePart - 1) * maxVisiblePages + 1) {
                        pageButtons[i].style.backgroundColor = 'var(--brand-main-clr)';
                    } else {
                        pageButtons[i].style.backgroundColor = 'var(--main-dark-mode)';
                    }
                    } else {
                    pageButtons[i].style.display = 'none';
                    }
                }

                if (currentPagePart === 1) {
                    seeLessButton.style.display = 'none';
                    seeMoreButton.style.display = 'block';
                } else if (currentPagePart === Math.ceil(pageNumbers.length / maxVisiblePages)) {
                    seeLessButton.style.display = 'block';
                    seeMoreButton.style.display = 'none';
                } else {
                    seeLessButton.style.display = 'block';
                    seeMoreButton.style.display = 'block';
                }
            }

            // Initialize the page buttons
            for (let i = 0; i < maxVisiblePages; i++) {
            pageButtons[i].style.display = 'block';
            }

            const checkNetworkConnectionForSeeMore = async () =>{
                try {
                    const seeMoreNetworkResponse = await fetch('https://dummyjson.com/products');
                    
                    if (seeMoreNetworkResponse.ok === true) {
                        removeSectionLoader(sectionLoader)
                        currentPagePart++;
                        
                        updatePageButtons();
                        const currentPageProducts = getProductsForPage(products, (currentPagePart - 1) * maxVisiblePages + 1);
                        displayProductCards(currentPageProducts, allProductWrapper);
                        paginationContainer.style.display = 'flex'                        
                        
                    }
            
                } catch (error) {
                    displayNoInternetError(sectionLoader)
                }
            }
            const checkNetworkConnectionPaginationButton = async (currentPageProducts, allProductWrapper) =>{
                try {
                    const networkResponse = await fetch('https://dummyjson.com/products');
                    if (networkResponse.ok === true) {
                        removeSectionLoader(sectionLoader)
                        displayProductCards(currentPageProducts, allProductWrapper);
                        paginationContainer.style.display = 'flex'
                        
                    }
                    
                } catch (error) {
                    displayNoInternetError(sectionLoader)
                }
            }

            
            removeSectionLoader(sectionLoader)
            displayProductCards(currentPageProducts, allProductWrapper);
            if (userLoggedIn === 'true' && user.cart.length > 0) {
                disableAddToCartandIncreaseBtn(user.cart)
            }
        }

    }catch(error) {
        console.log(error);
        displayNoInternetError(sectionLoader)
    }
}

window.addEventListener('load', ()=>{
    fetchProductsApi()
})
