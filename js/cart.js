import {disableAddToCartandIncreaseBtn} from './display-product-cards.js'

export function setOriginalUserAccount(userAccount, user) {
    userAccount.forEach((acct)=>{
        if (acct.unqID === user.unqID) {
            acct.cart = user.cart;
            localStorage.setItem('accounts', JSON.stringify(userAccount))
        }
    })
}

export function emptyCartElement(cartItemContentWrapper, checkoutBtn){
    cartItemContentWrapper.innerHTML = `
    <span class="material-symbols-outlined" id="emptyCartIcon">
    shopping_cart
    </span>

    <p><b>Dear customer, Your cart is empty.</b></p>
    <small>Browse our available products and discover our best deals!</small>
    <button class="fill-btn"><a href="all-products.html" style="color:var(--main-dark-mode);">Start shopping</a></button>
    `
    cartItemContentWrapper.classList.add('empty-cart')
    checkoutBtn.disabled = true
    if (checkoutBtn.disabled === true) {
        checkoutBtn.style.opacity = '0.5'
        checkoutBtn.style.pointerEvents = 'none'
    }
}

export function identityEmptyCart(){

    const cartItemContentWrapper = document.getElementById('cartItemContentWrapper')
    const checkoutBtn = document.getElementById('checkout')

    const user = JSON.parse(localStorage.getItem('user')) || {}
    const userLoggedIn = localStorage.getItem('userLoggedIn')

    if (userLoggedIn === 'false') {
        emptyCartElement(cartItemContentWrapper, checkoutBtn)
    }
    if (userLoggedIn === 'true' && user.cart.length === 0) {
        emptyCartElement(cartItemContentWrapper, checkoutBtn)
    }
    if (userLoggedIn === 'true' && user.cart.length > 0) {
        cartItemContentWrapper.classList.remove('empty-cart')
        checkoutBtn.disabled = false
        if (checkoutBtn.disabled === false) {
            checkoutBtn.style.opacity = '1'
            checkoutBtn.style.pointerEvents = 'auto'
        }
    }
}

export function displayItemsInSideNavCart(){

    const cartTotalAmount = document.getElementById('cartTotalAmount');
    const cartOrderQuantity = document.getElementById('cartOrderQuantity');
    const cartItemContentWrapper = document.getElementById('cartItemContentWrapper')
    const cartLenght = document.getElementById('itemLength')
    const limitNotificationBar = document.getElementById('limitNotificationBar')

    const checkoutBtn = document.getElementById('checkout')

    let user = JSON.parse(localStorage.getItem('user')) || {}
    const userAccount = JSON.parse(localStorage.getItem('accounts')) || []
    
    cartItemContentWrapper.innerHTML = ''
            
    const totalCartNumber = user.cart.reduce((acc, cart) => acc + cart.orderQuantity, 0);
    const totalAmount = user.cart.reduce((acc, carts) => acc + carts.updatePrice, 0);
    
    function sumUpandDisplayTotalAmountAndOrderQuantity(){
        const totalCartNumber = user.cart.reduce((acc, cart) => acc + cart.orderQuantity, 0);
        const totalAmount = user.cart.reduce((acc, carts) => acc + carts.updatePrice, 0);

        cartTotalAmount.innerHTML = `$${parseFloat(totalAmount.toFixed(2)).toLocaleString()}`;
        cartOrderQuantity.innerHTML = totalCartNumber
        cartLenght.innerHTML = totalCartNumber
    }
    setTimeout(() => {
        user.cart.forEach((item) => {
            const itemContents = document.createElement('article')
            const cartsItemContents = document.createElement('article')
            const changeItemOrderQuantityWrap = document.createElement('div')
            const increaseOrderBtn = document.createElement('button')
            const decreaseOrderBtn = document.createElement('button')
            const itemOrderQuantityText = document.createElement('p')
            const removeItem = document.createElement('button')
    
            itemContents.className = 'cart-item-content-wrap'
            itemContents.id = item.id
    
            cartsItemContents.className = 'cart-item-content-wrap'
            cartsItemContents.id = item.id
    
            changeItemOrderQuantityWrap.className = 'change-item-order-quantity-wrap'
            changeItemOrderQuantityWrap.id = 'changeItemOrderQuantityWrap'
    
            increaseOrderBtn.className = 'increase-order-btn'
            increaseOrderBtn.id = 'increaseOrderBtn'
            increaseOrderBtn.setAttribute(`data-${increaseOrderBtn.className}`, `${item.id}`)
            increaseOrderBtn.innerHTML = `
            <span class="material-symbols-outlined">
            add
            </span>`
    
            decreaseOrderBtn.className = 'decrease-order-btn'
            decreaseOrderBtn.id = 'decreaseOrderBtn'
            decreaseOrderBtn.setAttribute(`data-${decreaseOrderBtn.className}`, `${item.id}`)
            decreaseOrderBtn.innerHTML = `
            <span class="material-symbols-outlined">
            remove
            </span>`
    
            itemOrderQuantityText.className = 'item-order-quantity-text'
            itemOrderQuantityText.id = 'itemOrderQuantityText'
            itemOrderQuantityText.innerHTML = item.orderQuantity
    
            removeItem.id = 'removeItem'
            removeItem.className = 'remove-item'
            removeItem.setAttribute(`data-${removeItem.className}`, `${item.id}`)
            removeItem.innerHTML = `
            <span class="material-symbols-outlined" id="removeItem">
                delete
            </span>
            `
            // const cloneRemoveItem = removeItem.cloneNode(true)
    
            const itemOrignalPrice = item.price + item.discountPercentage
            const formatItemDiscountPrice = item.price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
            const formatItemOriginalPrice = itemOrignalPrice.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
            const formatCartTotalAmount = parseFloat(totalAmount.toFixed(2)).toLocaleString()
    
            itemContents.innerHTML = `
            <div id="itemImg" class="item-img">
                <img src="${item.thumbnail}" alt="product image">
            </div>
            <div class="item-detail-text">
                <div class="cart-item-title-wrap">
                    <p id="cartItemTitle" class="cart-item-title">${item.title}</p>
                </div>
                <small id="productShippingInfo" class="product-shipping-info">
                ${item.warrantyInformation}
                </small>
                <p id="itemPrice" class="item-price">
                    <b id="itemDiscountPrice" class="item-discount-price">$${formatItemDiscountPrice}</b>
                    
                    <span id="itemOriginalPrice" class="item-original-price" style="text-decoration: line-through;">
                        $${formatItemOriginalPrice}
                    </span>
                </p>
            </div>
            `
    
            changeItemOrderQuantityWrap.appendChild(decreaseOrderBtn)
            changeItemOrderQuantityWrap.appendChild(itemOrderQuantityText)
            changeItemOrderQuantityWrap.appendChild(increaseOrderBtn)
    
            cartItemContentWrapper.prepend(itemContents)
            itemContents.querySelector('.item-detail-text').appendChild(changeItemOrderQuantityWrap)
    
            itemContents.appendChild(removeItem)
    
            cartTotalAmount.innerHTML = `$${formatCartTotalAmount}`;
            cartOrderQuantity.innerHTML = totalCartNumber
    
            if ( item.orderQuantity === 1) {
                decreaseOrderBtn.disabled = true
                decreaseOrderBtn.style.opacity = '0.5'
            }else{
                decreaseOrderBtn.disabled = false
                decreaseOrderBtn.style.opacity = '1'
            }
    
            removeItem.addEventListener('click', ()=>{
                const productWrap = document.querySelectorAll('.top-product')
    
                if (removeItem.dataset.removeItem == item.id) {
                    const userCart = user.cart.filter(cart => cart !== item);
                    user.cart = userCart
                    localStorage.setItem('user', JSON.stringify(user))
                    displayItemsInSideNavCart()
                    identityEmptyCart()
                    sumUpandDisplayTotalAmountAndOrderQuantity()
    
                    if (totalCartNumber < 10) {
                        const addToCartBtns = document.querySelectorAll('.add-to-cart-btn')
                        addToCartBtns.forEach((btn)=>{
                            btn.disabled = false
                            btn.style.opacity = '1';
                        })
                        limitNotificationBar.style.display = 'none'
                    }
    
                    productWrap.forEach((product)=>{
                        if (product.id == item.id) {
                            product.lastElementChild.remove()
                            product.querySelector('#addToCartBtn').style.display = 'grid'
                        }
                    })
                }
    
                disableAddToCartandIncreaseBtn(user.cart)
                setOriginalUserAccount(userAccount, user)
    
            })
    
            increaseOrderBtn.addEventListener('click', ()=>{
                if (increaseOrderBtn.dataset.increaseOrderBtn == item.id) {
                    item.orderQuantity++;
                    const itemPrice = item.price
                    const increasePrice = itemPrice + item.updatePrice
                    item.updatePrice = increasePrice
                    localStorage.setItem('user', JSON.stringify(user))
    
                    itemOrderQuantityText.innerHTML = item.orderQuantity;
                    sumUpandDisplayTotalAmountAndOrderQuantity()
                    const increaseTotalCartNumber = user.cart.reduce((acc, carts) => acc + carts.orderQuantity, 0);
                    
                    if (increaseTotalCartNumber === 10) {
                        const changeOrderQuantityBtns = document.querySelectorAll('.increase-order-btn')
                        const addToCartBtns = document.querySelectorAll('.add-to-cart-btn')
                        
                        addToCartBtns.forEach((btn)=>{
                            btn.disabled = true
                            btn.style.opacity = '0.4';
                        })
                        changeOrderQuantityBtns.forEach((btn)=>{
                            btn.disabled = true
                            btn.style.opacity = '0.4';
                        })
                        limitNotificationBar.style.display = 'flex'
                    }
    
                    decreaseOrderBtn.disabled = false
                    decreaseOrderBtn.style.opacity = '1'
                }
    
                disableAddToCartandIncreaseBtn(user.cart)
                setOriginalUserAccount(userAccount, user)
            })
    
            decreaseOrderBtn.addEventListener('click', ()=>{
                if (decreaseOrderBtn.dataset.decreaseOrderBtn == item.id) {
                    item.orderQuantity--;
                    const itemPrice = item.price
                    const decreasePrice = item.updatePrice - itemPrice
                    item.updatePrice = decreasePrice
    
                    localStorage.setItem('user', JSON.stringify(user))
                    const decreaseTotalCartNumber = user.cart.reduce((acc, carts) => acc + carts.orderQuantity, 0);
    
                    itemOrderQuantityText.innerHTML = item.orderQuantity;
                    sumUpandDisplayTotalAmountAndOrderQuantity()
                    if (item.orderQuantity === 1) {
                        decreaseOrderBtn.disabled = true
                        decreaseOrderBtn.style.opacity = '0.5'
                    }
    
                    const changeOrderQuantityBtns = document.querySelectorAll('.increase-order-btn')
                        changeOrderQuantityBtns.forEach((btn)=>{
                        btn.disabled = false
                        btn.style.opacity = '1';
                    })
                    if (decreaseTotalCartNumber < 10) {
                        limitNotificationBar.style.display = 'none'
                        const addToCartBtns = document.querySelectorAll('.add-to-cart-btn')
                        addToCartBtns.forEach((btn)=>{
                            btn.disabled = false
                            btn.style.opacity = '1';
                        })
                    }
                }
    
    
                disableAddToCartandIncreaseBtn(user.cart)
                setOriginalUserAccount(userAccount, user)
            })
    
            itemOrderQuantityText.innerHTML = item.orderQuantity                
        });
    
    }, 10);
    
    
    sumUpandDisplayTotalAmountAndOrderQuantity()
    setOriginalUserAccount(userAccount, user)

}
