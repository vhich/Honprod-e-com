import {displayItemsInSideNavCart, identityEmptyCart} from './cart.js'

export function removeSectionLoader(sectionLoader) {
    sectionLoader.style.display = 'none';
}

export function displaySectionLoader(sectionLoader){
    sectionLoader.style.display = 'grid';
    sectionLoader.innerHTML = `
    <div class="lds-ring">
        <div></div><div></div><div></div><div></div>
    </div>`
}

export function displayNoInternetError(sectionLoader) {
    sectionLoader.innerHTML = `
    <div class="no-internet-text">
    <span class="material-symbols-outlined">
        wifi_off
    </span>
    <p>No internet access.</p>
    <small>Check internet connection and <a href='index.html' class="reload-page">try again</a></small>
    </div>`
}


const userAccount = JSON.parse(localStorage.getItem('accounts')) || []
const userLoggedIn = localStorage.getItem('userLoggedIn')

export function displayProductCards(productArray, allProductWrapper){
    const  viewProductSummaryDetails = document.getElementById('viewProductSummaryDetails');
    const changeCustomerInfoLoader = document.getElementById('changeCustomerInfoLoader');

    const user = JSON.parse(localStorage.getItem('user'))

    allProductWrapper.innerHTML = ''
    productArray.forEach((product) => {
        product.orderQuantity = 1
        product.updatePrice = product.price

        const productCard = document.createElement('article');
        const productActionsWrapper = document.createElement('div')
        const addToCartBtn = document.createElement('button')
        const viewProductBtn = document.createElement('button')
        const saveProductBtn = document.createElement('button')
        const addedToCartText = document.createElement('small');
        const addCartLoader = document.createElement('div');

        productCard.className ='top-product';
        productCard.id =`${product.id}`;
        // productCard.setAttribute(`data-${productCard.className}`, `${product.id}`)

        productActionsWrapper.id = 'productActionsWrapper'
        productActionsWrapper.className = 'product-actions-wrapper'

        addToCartBtn.className = 'add-to-cart-btn'
        addToCartBtn.id = 'addToCartBtn'
        addToCartBtn.innerHTML = '<span class="material-symbols-outlined"> shopping_bag </span>'
        addToCartBtn.title = 'Add product to cart.'
        
        viewProductBtn.className = 'view-product-btn'
        viewProductBtn.id = 'viewProductBtn'
        viewProductBtn.innerHTML = '<span class="material-symbols-outlined"> visibility </span>'
        viewProductBtn.title = 'view product details.'

        saveProductBtn.className = 'save-product-btn'
        saveProductBtn.id = 'saveProductBtn'
        saveProductBtn.innerHTML = '<span class="material-symbols-outlined"> bookmark </span>'
        addToCartBtn.title = 'Add to cart'
        saveProductBtn.title = 'Save product for later.'

        addedToCartText.className = 'added-to-cart-text'
        addedToCartText.id='addedToCartText'
        addedToCartText.innerHTML='Added to cart'

        
        addCartLoader.className = 'add-to-cart-loader'
        addCartLoader.id = 'addCartLoader'
        addCartLoader.innerHTML = `
        <div class="lds-ring">
        <div></div><div></div><div></div><div></div>
        </div>
        <p style="color:white; margin-bottom:2rem;">Adding to cart...</p>`

        const orignalPrice = product.price + product.discountPercentage

        const formattedDiscountPrice = product.price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        const formattedOriginalPrice = orignalPrice.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

        const productDiscountPercentage = product.discountPercentage

        // round to the nearest whole number
        const totalPercentage = Math.round(productDiscountPercentage)

        productCard.innerHTML = `
        <div class="product-img">
            <img src="${product.thumbnail}" alt="product image">
        </div>

        <div class="product-info">
            <p id="productTitle" class="product-title">${product.title}
            </p>
            
            <div id="productPrices" class="product-prices">
                <h6 id="productPrice" class="product-price">$${formattedDiscountPrice}</h6>

                <small id="originalAmount" class="original-amount">
                $${formattedOriginalPrice}
                </small>

                <div id="productRating" class="product-rating">
                    <span class="material-symbols-outlined">
                        star
                    </span>
                    <span class="material-symbols-outlined">
                        star
                    </span>
                    <span class="material-symbols-outlined">
                        star
                    </span>
                    <span class="material-symbols-outlined">
                        star
                    </span>
                    <span class="material-symbols-outlined">
                        star_half
                    </span>
                </div>

            </div>

                            
            <small class="product-shipping-info">
            </small>

        </div>

        <div id="productDiscountPercentage" class="product-discount-percentage">
            <h6 id="discountPercentage" class="discount-percentage">
                -${totalPercentage}%
            </h6>
        </div>
        `

        if (product.stock < 5) {
            productCard.querySelector('.product-shipping-info').innerHTML = 'Almost sold out'
        }else{
            productCard.querySelector('.product-shipping-info').innerHTML = 'In stock'
        }

        allProductWrapper.appendChild(productCard)
        let titleText = productCard.firstElementChild.nextElementSibling.firstElementChild.innerText;
        productCard.title = `${titleText}`;

        productCard.appendChild(productActionsWrapper)

        productActionsWrapper.appendChild(addToCartBtn)
        productActionsWrapper.appendChild(viewProductBtn)
        productActionsWrapper.appendChild(saveProductBtn)

        productActionsWrapper.querySelectorAll('button').forEach((btn)=>{
            btn.classList.add('product-btn-action')
            btn.setAttribute(`data-${btn.classList[0]}`, `${product.id}`)
        })

        // add product to cart
        addToCartBtn.addEventListener('click', ()=>{
            viewProductSummaryDetails.style.display = 'none'
            if (userLoggedIn === 'false') {
                alert('Dear user, please sign up or login with Honprod to be able add items to your cart.')
                window.location.href = 'register.html'
            }
            if (productCard.id == product.id && userLoggedIn === 'true') {                                
                getCartItems(addToCartBtn, productCard, addedToCartText,addCartLoader, product)
                productCard.appendChild(addCartLoader)
                document.body.style.pointerEvents = 'none'
            }
        })
        if (userLoggedIn == 'true' && user.cart.length > 0) {
            user.cart.forEach((item)=>{
                if (item.id == productCard.id) {
                    addToCartBtn.style.display = 'none'
                    productCard.appendChild(addedToCartText)
                }
            })
        }

        productCard.addEventListener('click', (e)=>{
            
            if (productCard.id == product.id && !addToCartBtn.contains(e.target)) {

                viewProductSummaryDetails.style.display = 'flex'
                viewProductSummaryDetails.innerHTML =`
                <div id="changeCustomerInfoLoader" class="change-customer-info-loader">
                    <div class="lds-ring">
                        <div></div><div></div><div></div><div></div>
                    </div>
                 </div>`

                const checkNetworkAccessForPreloader = async () =>{
                    try {
                        const response = await fetch('https://dummyjson.com/products');
                        if (response.ok === true) {
                            setTimeout(() => {
                                changeCustomerInfoLoader.style.display = 'none'
                            }, 100);

                            viewProductSummaryDetails.innerHTML = `
                            <div class="vpsd-container">
                                <div class="vpsd-product-img" id="vpsdProductImg" style="position: relative;">
                                    <img src="${product.thumbnail}" alt="">
                                    <div id="productDiscountPercentage" class="product-discount-percentage" style="top: 1.2rem;">
                                        <h4 id="discountPercentage" class="discount-percentage">
                                        -${totalPercentage}%
                                        </h4>
                                    </div>
                                </div>
                                <div class="vpsd-product-info" id="vpsdProductInfo">
                                    <h2 style="margin-bottom: 1rem; text-transform: capitalize; display ="flex" align-items="center">${product.title}
                                    <span id="itemInCartText" class = "item-in-cart-text">Added to cart!</span>
                                    </h2>
                                    <p style="margin-bottom: 1rem;">${product.description}</p>

                                    <div id="vpsdProductPrices" class="vpsd-product-prices">
                                        <div class="vspdprices" style="display: flex; gap: 1rem; align-items: center;">
                                            <h4 id="productPrice" class="product-price">${formattedDiscountPrice}</h4>
                                            <p id="originalAmount" class="original-amount">
                                                $${formattedOriginalPrice}
                                            </p>
                                        </div>
                        
                                        <div id="productRating" class="product-rating">
                                            <span class="material-symbols-outlined">
                                                star
                                            </span>
                                            <span class="material-symbols-outlined">
                                                star
                                            </span>
                                            <span class="material-symbols-outlined">
                                                star
                                            </span>
                                            <span class="material-symbols-outlined">
                                                star
                                            </span>
                                            <span class="material-symbols-outlined">
                                                star_half
                                            </span>
                                        </div>
                        
                                    </div>

                                    <div class="vpsd-buttons">
                                        <button class="border-line-btn vpsd-close-btn" id="vpsdCloseBtn" style="margin: 0;">
                                            Close
                                        </button>
                                    </div>
                                </div>
                            </div>
                            `

                            const vpsdCloseBtn = document.getElementById('vpsdCloseBtn');

                            vpsdCloseBtn.addEventListener('click', ()=>{
                                viewProductSummaryDetails.style.display = 'none'
                                setTimeout(() => {
                                    viewProductSummaryDetails.innerHTML = `
                                    <div id="changeCustomerInfoLoader" class="change-customer-info-loader">
                                        <div class="lds-ring">
                                            <div></div><div></div><div></div><div></div>
                                        </div>
                                    </div>`
                                }, 10);
                                
                            })

                            const userCart = JSON.parse(localStorage.getItem('user'))

                            document.getElementById('itemInCartText').style.display = 'none'
                            const clonedAddtoCartBtn = addToCartBtn.cloneNode(true)
                            document.querySelector('.vpsd-buttons').prepend(clonedAddtoCartBtn)

                            clonedAddtoCartBtn.innerHTML = 'Add to cart'
                            clonedAddtoCartBtn.className = 'fill-btn'
                            clonedAddtoCartBtn.classList.add('vpsd-add-to-cart-btn')
                            clonedAddtoCartBtn.style.margin = '0'

                            if (userLoggedIn === 'true') {
                                const foundItem = userCart.cart.find(item => item.id === product.id);
                                if (foundItem) {
                                    clonedAddtoCartBtn.remove()
                                    document.getElementById('itemInCartText').style.display = 'inline-flex'
                                }
                                if(!foundItem){   
                                    clonedAddtoCartBtn.addEventListener('click', (e)=>{
                                        if (clonedAddtoCartBtn.contains(e.target)) {
                                            viewProductSummaryDetails.style.display = 'none'
                                            if (productCard.id == product.id && userLoggedIn === 'true') {                                
                                                getCartItems(addToCartBtn, productCard, addedToCartText,addCartLoader, product)
                                                productCard.appendChild(addCartLoader)
                                                document.body.style.pointerEvents = 'none'
                                            }
                                        }
                                        
                                    })
                                    
                                }
                                
                            }

                            if(userLoggedIn === 'false'){   
                                clonedAddtoCartBtn.addEventListener('click', (e)=>{
                                    if (clonedAddtoCartBtn.contains(e.target)) {
                                        viewProductSummaryDetails.style.display = 'none'
                                        alert('Dear user, please sign up or login with Honprod to be able add items to your cart.')
                                        window.location.href = 'register.html'
                                        // if (productCard.id == product.id && userLoggedIn === 'true') {                                
                                        //     getCartItems(addToCartBtn, productCard, addedToCartText,addCartLoader, product)
                                        //     productCard.appendChild(addCartLoader)
                                        //     document.body.style.pointerEvents = 'none'
                                        // }
                                    }
                                    
                                })
                                
                            }

                            
                        }
                
                    } catch (error) {
                        console.log(error);
                        alert('No internet access\nPlease check network connection.')
                        changeCustomerInfoLoader.style.display = 'none'
                    }
                }

                
                checkNetworkAccessForPreloader()
                
            }
        })

    });
}


export function disableAddToCartandIncreaseBtn(cart) {
            
    if (userAccount) {
        const limitNotificationBar = document.getElementById('limitNotificationBar')
        const changeOrderQuantityBtns = document.querySelectorAll('.increase-order-btn')
        const addToCartBtns = document.querySelectorAll('.add-to-cart-btn')
        
        const totalCartNumber = cart.reduce((acc, items) => acc + items.orderQuantity, 0);
    
        if (totalCartNumber === 10) {

            changeOrderQuantityBtns.forEach((btn)=>{
                btn.disabled = true
            })

            addToCartBtns.forEach((btn)=>{
                btn.disabled = true
                btn.style.opacity = '0.4'
                
            })

            limitNotificationBar.style.display = 'flex'
        }else{

            changeOrderQuantityBtns.forEach((btn)=>{
                btn.disabled = false
            })

            addToCartBtns.forEach((btn)=>{
                btn.disabled = false
                btn.style.opacity = '1';
            })

            limitNotificationBar.style.display = 'none'
        }
    }
}

export const getCartItems = async (addToCartBtn, productCard, addedToCartText, addCartLoader, product, cart) =>{
    const userAcct = JSON.parse(localStorage.getItem('user'))
    try {
        const addToCartResponse = await fetch('https://dummyjson.com/products');
        
        if (addToCartResponse.ok === true) {
            
            userAcct.cart.push(product)
            localStorage.setItem('user', JSON.stringify(userAcct))

            userAccount.forEach((accts)=>{
                if (accts.unqID === userAcct.unqID) {
                    accts.cart = userAcct.cart
                    localStorage.setItem('accounts', JSON.stringify(userAccount))
                }
            })

            addCartLoader.remove()
            document.body.style.pointerEvents = 'auto'
            userAcct.cart.forEach((item)=>{
                if (item.id == productCard.id) {
                    addToCartBtn.style.display = 'none'
                    productCard.appendChild(addedToCartText)
                }
            })
            
            disableAddToCartandIncreaseBtn(userAcct.cart) 
            identityEmptyCart() 
            displayItemsInSideNavCart()        
        }

    } catch (error) {
        console.log(error);
    }
}
