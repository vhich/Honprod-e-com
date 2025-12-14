import {disableAddToCartandIncreaseBtn} from './display-product-cards.js'
import {setOriginalUserAccount} from './cart.js'

function emptyCartElement(cartItemContentWrapper, checkoutBtn){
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

function displayItemsInCartPage(){

    const cartTotalAmount = document.getElementById('cartTotalAmount');
    const cartOrderQuantity = document.getElementById('cartOrderQuantity');
    const cartItemsWrapper = document.getElementById('cartItemsWrapper')
    const cartLenght = document.getElementById('itemLength')
    const limitNotificationBar = document.getElementById('limitNotificationBar')
    const cartsItemTotal = document.getElementById('cartsItemTotal')
    const cartItemsLenght = document.getElementById('cartItemsLenght')
    const cartItemsNumber = document.getElementById('cartItemsNumber')
    const cartsItemDeliveryFee = document.getElementById('cartsItemDeliveryFee')
    const finalItemsTotal = document.getElementById('finalItemsTotal')

    const checkoutBtn = document.getElementById('checkoutCartBtn')

    const userAccount = JSON.parse(localStorage.getItem('accounts')) || []
    let user = JSON.parse(localStorage.getItem('user'))
    const userLoggedIn = localStorage.getItem('userLoggedIn')

    cartItemsWrapper.innerHTML = ''

    function sumUpandDisplayTotalAmountAndOrderQuantity(){
        const totalCartNumber = user.cart.reduce((acc, items) => acc + items.orderQuantity, 0);
        const totalAmount = user.cart.reduce((acc, carts) => acc + carts.updatePrice, 0);
        
        cartTotalAmount.innerHTML = `$${parseFloat(totalAmount.toFixed(2)).toLocaleString()}`;
        cartsItemTotal.innerHTML = `$${parseFloat(totalAmount.toFixed(2)).toLocaleString()}`;
        cartOrderQuantity.innerHTML = totalCartNumber
        cartLenght.innerHTML = totalCartNumber
        cartItemsLenght.innerHTML = totalCartNumber
        cartItemsNumber.innerHTML = totalCartNumber
    }

    if (userLoggedIn === 'false') {
        emptyCartElement(cartItemsWrapper, checkoutBtn)
    }
    if (userLoggedIn === 'true' && user.cart.length < 1) {
        emptyCartElement(cartItemsWrapper, checkoutBtn)
    }
    
    if(userLoggedIn == 'true' && user.cart.length > 0){
        checkoutBtn.disabled = false
        if (checkoutBtn.disabled === false) {
            checkoutBtn.style.opacity = '1'
            checkoutBtn.style.pointerEvents = 'auto'
        }
    }

    if (userLoggedIn === 'true' && user) {
        user.cart.forEach((item) => {
            const cartsItemContents = document.createElement('article')
            const changeItemOrderQuantityWrap = document.createElement('div')
            const increaseOrderBtn = document.createElement('button')
            const decreaseOrderBtn = document.createElement('button')
            const itemOrderQuantityText = document.createElement('p')
            const removeItem = document.createElement('button')
    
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
            <span class="material-symbols-outlined">
                delete
            </span>
            `
            // const cloneRemoveItem = removeItem.cloneNode(true)
    
            const itemOrignalPrice = item.price + item.discountPercentage
            const formatItemDiscountPrice = item.price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
            const formatItemOriginalPrice = itemOrignalPrice.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    
            cartsItemContents.innerHTML = `
            <div id="itemImg" class="item-img">
                <img src="${item.thumbnail}" alt="product image">
            </div>
            <div class="cart-item-detail-text">
                <header class="cart-item-header">
                    <p id="cartItemTitle" class="cart-item-title">${item.title}</p>
                </header>
                
                <small class="cart-item-description">${item.description}</small>
                <br>
                <small id="productShippingInfo" class="product-shipping-info" style="background-color: yellow; color: #010928; display: inline-block; margin-top: 0.6rem;">
                ${item.warrantyInformation}
                </small>
                <div class="cart-item-bottom-flex">
                    <p id="cart-itemPrice" class="item-price">
                        <b id="itemDiscountPrice" class="item-discount-price">$${formatItemDiscountPrice}</b>
                        
                        <span id="cartItemOriginalPrice" class="cart-item-original-price" style="text-decoration: line-through;">
                            $${formatItemOriginalPrice}
                        </span>
                    </p>
                </div>
            </div>
            `
    
            cartItemsWrapper.prepend(cartsItemContents)
            cartsItemContents.querySelector('.cart-item-bottom-flex').appendChild(changeItemOrderQuantityWrap)
            cartsItemContents.querySelector('.cart-item-header').appendChild(removeItem)
    
            
            changeItemOrderQuantityWrap.appendChild(decreaseOrderBtn)
            changeItemOrderQuantityWrap.appendChild(itemOrderQuantityText)
            changeItemOrderQuantityWrap.appendChild(increaseOrderBtn)
    
            if ( item.orderQuantity === 1) {
                decreaseOrderBtn.disabled = true
            }else{
                decreaseOrderBtn.disabled = false
            }
    
            removeItem.addEventListener('click', ()=>{
    
                if (removeItem.dataset.removeItem == item.id) {
                    const userCart = user.cart.filter(cart => cart !== item);
                    user.cart = userCart
                    localStorage.setItem('user', JSON.stringify(user))
    
                    sumUpandDisplayTotalAmountAndOrderQuantity()
                    displayItemsInCartPage()
    
                    function calculateDeliveryFee(cart, deliveryFeePerKg) {
                        const totalWeight = cart.reduce((acc, item) => acc + item.weight * item.orderQuantity, 0);
                        const deliveryFee = totalWeight * deliveryFeePerKg;
                        return deliveryFee;
                    }
                    
                    const deliveryFeePerKg = 2;
                    const deliveryFee = calculateDeliveryFee(user.cart, deliveryFeePerKg);
                    const subtotal = user.cart.reduce((acc, item) => acc + item.updatePrice, 0);
                    const totalCost = subtotal + deliveryFee;
                
                    finalItemsTotal.innerHTML = `$${parseFloat(totalCost.toFixed(2)).toLocaleString()}`;
                    cartsItemDeliveryFee.innerHTML  = `$${parseFloat(deliveryFee.toFixed(2)).toLocaleString()}`;
                    const totalCartNumber = user.cart.reduce((acc, cart) => acc + cart.orderQuantity, 0);
    
                    if (totalCartNumber < 10) {
                        const addToCartBtns = document.querySelectorAll('.add-to-cart-btn')
                        addToCartBtns.forEach((btn)=>{
                            btn.disabled = false
                            btn.style.opacity = '1';
                        })
                        limitNotificationBar.style.display = 'none'
                    }
                }
    
                disableAddToCartandIncreaseBtn(user.cart)
                setOriginalUserAccount(userAccount, user)
    
            })
    
            increaseOrderBtn.addEventListener('click', ()=>{
                if (increaseOrderBtn.dataset.increaseOrderBtn == item.id) {
                    item.orderQuantity++;
                    localStorage.setItem('user', JSON.stringify(user))
                    const itemPrice = item.price
                    const increasePrice = itemPrice + item.updatePrice
                    item.updatePrice = increasePrice
                    const increaseTotalCartNumber = user.cart.reduce((acc, carts) => acc + carts.orderQuantity, 0);
                    itemOrderQuantityText.innerHTML = item.orderQuantity;
    
                    sumUpandDisplayTotalAmountAndOrderQuantity()
    
                    function calculateDeliveryFee(cart, deliveryFeePerKg) {
                        const totalWeight = cart.reduce((acc, item) => acc + item.weight * item.orderQuantity, 0);
                        const deliveryFee = totalWeight * deliveryFeePerKg;
                        return deliveryFee;
                    }
                    
                    const deliveryFeePerKg = 0.80;
                    const deliveryFee = calculateDeliveryFee(user.cart, deliveryFeePerKg);
                    const subtotal = user.cart.reduce((acc, item) => acc + item.updatePrice, 0);
                    const totalCost = subtotal + deliveryFee;
                
                    finalItemsTotal.innerHTML = `$${parseFloat(totalCost.toFixed(2)).toLocaleString()}`;
                    cartsItemDeliveryFee.innerHTML  = `$${parseFloat(deliveryFee.toFixed(2)).toLocaleString()}`;
                    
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
                }
    
                disableAddToCartandIncreaseBtn(user.cart)
                setOriginalUserAccount(userAccount, user)
            })
    
            decreaseOrderBtn.addEventListener('click', ()=>{
                if (decreaseOrderBtn.dataset.decreaseOrderBtn == item.id) {
                    item.orderQuantity--;
                    localStorage.setItem('user', JSON.stringify(user))
                    const itemPrice = item.price
                    const decreasePrice = item.updatePrice - itemPrice
                    item.updatePrice = decreasePrice
    
                    const decreaseTotalCartNumber = user.cart.reduce((acc, carts) => acc + carts.orderQuantity, 0);
                    itemOrderQuantityText.innerHTML = item.orderQuantity;
                    sumUpandDisplayTotalAmountAndOrderQuantity()
    
                    function calculateDeliveryFee(cart, deliveryFeePerKg) {
                        const totalWeight = cart.reduce((acc, item) => acc + item.weight * item.orderQuantity, 0);
                        const deliveryFee = totalWeight * deliveryFeePerKg;
                        return deliveryFee;
                    }
                    
                    const deliveryFeePerKg = 0.80;
                    const deliveryFee = calculateDeliveryFee(user.cart, deliveryFeePerKg);
                    const subtotal = user.cart.reduce((acc, item) => acc + item.updatePrice, 0);
                    const totalCost = subtotal + deliveryFee;
                
                    finalItemsTotal.innerHTML = `$${parseFloat(totalCost.toFixed(2)).toLocaleString()}`;
                    cartsItemDeliveryFee.innerHTML  = `$${parseFloat(deliveryFee.toFixed(2)).toLocaleString()}`;
    
                    if (item.orderQuantity === 1) {
                        decreaseOrderBtn.disabled = true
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

        function calculateDeliveryFee(cart, deliveryFeePerKg) {
            const totalWeight = cart.reduce((acc, item) => acc + item.weight * item.orderQuantity, 0);
            const deliveryFee = totalWeight * deliveryFeePerKg;
            return deliveryFee;
        }
        
        const deliveryFeePerKg = 0.80;
        const deliveryFee = calculateDeliveryFee(user.cart, deliveryFeePerKg);
        const subtotal = user.cart.reduce((acc, item) => acc + item.updatePrice, 0);
        const totalCost = subtotal + deliveryFee;

        finalItemsTotal.innerHTML = `$${parseFloat(totalCost.toFixed(2)).toLocaleString()}`;
        cartsItemDeliveryFee.innerHTML  = `$${parseFloat(deliveryFee.toFixed(2)).toLocaleString()}`;
    
        sumUpandDisplayTotalAmountAndOrderQuantity()
    
    }

}
window.addEventListener('load', ()=>{
    displayItemsInCartPage()
})

