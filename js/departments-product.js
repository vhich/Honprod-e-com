import {displayProductCards, disableAddToCartandIncreaseBtn} from './display-product-cards.js';

window.addEventListener('load', ()=>{
    const departmentProductWrapper = document.getElementById('departmentProductWrapper')
    const departmentProductHeaderText = document.getElementById('departmentProductHeaderText')

    // const userAccount = JSON.parse(localStorage.getItem('accounts'))
    const user = JSON.parse(localStorage.getItem('user'))
    const userLoggedIn = localStorage.getItem('userLoggedIn')
    let departProductArray = JSON.parse(localStorage.getItem('department'))
    let departmentTitle = localStorage.getItem('department-title')

    departmentProductHeaderText.innerText = departmentTitle
    
    displayProductCards(departProductArray, departmentProductWrapper)
    if (userLoggedIn === 'true') {
        disableAddToCartandIncreaseBtn(user.cart)
    }
})