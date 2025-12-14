import {displayProductCards, removeSectionLoader, displaySectionLoader, displayNoInternetError, disableAddToCartandIncreaseBtn} from './display-product-cards.js';

    const topProductWrap = document.getElementById('topProductWrap')
    const sectionLoader = document.getElementById('sectionLoader')
    const paginationContainer = document.getElementById('paginationContainer')
    

    window.addEventListener('load', ()=>{
        displayTopProducts(topProductWrap)
    })

    const displayTopProducts = async (allProductWrapper) =>{

        let productArrays = []
        let productsPerPage = 10;

        try {
            const networkResponse = await fetch('https://dummyjson.com/products?limit=0&skip=0');
            const data = await networkResponse.json()
            const dataProducts = data.products

            dataProducts.forEach(product => {
                if (product.rating > 4.30 && product.category !== "vehicle" && product.category !== "motorcycle") {
                    productArrays.push(product)
                }
            });


            const totalProducts = productArrays.length; // Total number of products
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
            const products = productArrays; // Use the actual products array
            let currentPage = 1; // Current page number
            const currentPageProducts = getProductsForPage(products, currentPage);
    
            if (networkResponse.ok === true) {

                // create pagination
                let maxVisiblePages = 4;
                let currentPagePart = 1;
                const pageButtons = [];

                pageNumbers.forEach((pageNumber) => {
                    const pageButton = document.createElement('button');
                    pageButton.id = `page-${pageNumber}`;
                    pageButton.className = 'pagination-buttons'
                    pageButton.innerHTML = `<a href="#topPicksProductsSection">${pageNumber}</a>`
                    pageButton.style.display = 'none';
                    pageButtons.push(pageButton);
                    paginationContainer.appendChild(pageButton);

                    pageButtons[0].style.backgroundColor = 'var(--brand-main-clr)'

                    pageButton.addEventListener('click', (e) => {
                       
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
                seeMoreButton.innerHTML = `<a href="#topPicksProductsSection">See more</a>`
                paginationContainer.appendChild(seeMoreButton);

                const seeLessButton = document.createElement('button');
                seeLessButton.className = 'decrease-pagination-btn'
                seeLessButton.innerHTML = `<a href="#topPicksProductsSection">See less</a>`
                seeLessButton.style.display = 'none';
                paginationContainer.appendChild(seeLessButton);

                seeMoreButton.addEventListener('click', () => {
                    
                    document.querySelectorAll('.pagination-buttons').forEach((btn)=>{
                        btn.style.backgroundColor = 'var(--main-dark-mode)'
                    })
                    seeLessButton.innerHTML = `<a href="#topPicksProductsSection">See less</a>`
                    seeMoreButton.innerHTML = `<a href="#topPicksProductsSection">See more</a>`
                    allProductWrapper.innerHTML = ''
                    setTimeout(() => {
                        displaySectionLoader(sectionLoader) 
                    }, 100);

                    checkNetworkConnectionForSeeMore()
                    
                    paginationContainer.style.display = 'none'

                    
                });
                
                seeLessButton.addEventListener('click', () => {
                   
                    seeLessButton.innerHTML = `<a href="#topPicksProductsSection">See less</a>`
                    seeMoreButton.innerHTML = `<a href="#topPicksProductsSection">See more</a>`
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
                displayProductCards(currentPageProducts, topProductWrap);
            }
            
        } catch (error) {
            displayNoInternetError(sectionLoader)
            console.log(error);
        }
        
    }