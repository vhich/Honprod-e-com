
window.addEventListener('load', ()=>{
    displayItemsInCheckout()
})
const userLoggedIn = localStorage.getItem('userLoggedIn')
const user = JSON.parse(localStorage.getItem('user'))

if (userLoggedIn === 'false' || !user || user.cart.length < 1) {
    alert('You do not have any item to checkout, please add items to your cart.')
    window.location.href = 'all-products.html'
}

function displayItemsInCheckout(){

    const cartTotalAmount = document.getElementById('cartTotalAmount');
    const checkoutItemQuantity= document.getElementById('checkoutItemQuantity')
    const cartsItemTotal = document.getElementById('cartsItemTotal')
    const cartsItemDeliveryFee = document.getElementById('cartsItemDeliveryFee')
    const finalItemsTotal = document.getElementById('finalItemsTotal')
    const checkoutItemsWrapper = document.getElementById('checkoutItemsWrapper')
    const deliveryDate = document.getElementById('deliveryDate')
    const changeCustomerInfoWrapper = document.getElementById('changeCustomerInfoWrapper')
    const customerInfoContentWrap = document.getElementById('customerInfoContentWrap')
    const changeCustomerInfoLoader = document.getElementById('changeCustomerInfoLoader')
    const customerChangeInfoForm = document.getElementById('customerChangeInfoForm')

    customerInfoContentWrap.innerHTML = `
    <p style="margin-bottom: 0.4rem;">${user.surName} ${user.firstName}</p>
    <small id="customerDeliveryAddressInfo" style="display: block;">${user.deliveryAddress} , ${user.state} (${user.city.toUpperCase()}) | ${user.phoneNumber}</small>`

    function sumUpandDisplayTotalAmountAndOrderQuantity(){
        const totalCartNumber = user.cart.reduce((acc, cart) => acc + cart.orderQuantity, 0);
        const totalAmount = user.cart.reduce((acc, carts) => acc + carts.updatePrice, 0);
        
        cartTotalAmount.innerHTML = `$${parseFloat(totalAmount.toFixed(2)).toLocaleString()}`;
        cartsItemTotal.innerHTML = `$${parseFloat(totalAmount.toFixed(2)).toLocaleString()}`;
        checkoutItemQuantity.innerHTML ='Shipment ' + totalCartNumber

    }

    document.getElementById('changeInfoBtn').addEventListener('click', ()=>{
        checkNetworkAccessForPreloader()
        changeCustomerInfoWrapper.style.display = 'grid'
    })
    document.getElementById('closeCustomerInfoFormBtn').addEventListener('click', (e)=>{
        e.preventDefault()
        changeCustomerInfoWrapper.style.display = 'none'
    })

    const checkNetworkAccessForPreloader = async () =>{
        try {
            const response = await fetch('https://dummyjson.com/products');
            if (response.ok === true) {
                setTimeout(() => {
                    changeCustomerInfoLoader.style.display = 'none'
                }, 900);
                setTimeout(() => {
                    customerChangeInfoForm.style.display ='flex'
                }, 1000);
            }
    
        } catch (error) {
            console.log(error);
            alert('No internet access\nPlease check network connection and try again.')
            changeCustomerInfoLoader.style.display = 'none'
            window.location.reload()
        }
    }

    user.cart.forEach((item) => {
        const checkoutItemContents = document.createElement('article')

        checkoutItemContents.className = 'item-to-checkout-wrap'
        checkoutItemContents.id = item.id

        checkoutItemContents.innerHTML =`
        <div class="item-checkout-img">
            <img src="${item.thumbnail}" alt="product thumbnail">
        </div>
        <div class="item-checkout-content">
            <p><b>${item.title}</b></p>
            <small>Qty: ${item.orderQuantity}</small>
        </div>
        `
        checkoutItemsWrapper.prepend(checkoutItemContents)
           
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

    function getDeliveryDateRange() {
        const currentDate = new Date();
        const deliveryStartDate = new Date(currentDate.getTime() + 1 * 24 * 60 * 60 * 1000);
        const deliveryEndDate = new Date(currentDate.getTime() + 30 * 24 * 60 * 60 * 1000);
      
        const formatDate = (date) => {
          return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
        };
      
        const startDateString = formatDate(deliveryStartDate);
        const endDateString = formatDate(deliveryEndDate);

        return `Delivery between <b>${startDateString} and ${endDateString}.</b>`;
    }
      
    const deliveryDateRange = getDeliveryDateRange();
    deliveryDate.innerHTML = deliveryDateRange

    sumUpandDisplayTotalAmountAndOrderQuantity()

}