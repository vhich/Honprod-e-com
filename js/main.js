import {displayItemsInSideNavCart, identityEmptyCart} from './cart.js';
import {disableAddToCartandIncreaseBtn} from './display-product-cards.js'
import {setOriginalUserAccount} from './cart.js'

const userAccount = JSON.parse(localStorage.getItem('accounts')) || []
const user = JSON.parse(localStorage.getItem('user'))
const userLoggedIn = localStorage.getItem('userLoggedIn')

const imgUploaded = localStorage.getItem('img-uploaded')

window.addEventListener('load', ()=>{

    const toggleSideNavBtn = document.getElementById('toggleBtn');
    const sideNav = document.getElementById('sideNav');
    const overlay = document.getElementById('overlay');
    const scrollToTopBtn = document.getElementById('scrollToTopBtn');
    const displayCartBtn = document.getElementById('displayCartBtn')
    const closeDisplayCartBtn = document.getElementById('closeDisplayCartBtn')
    const viewCart = document.getElementById('viewCart')
    const faqAccordionButtons = document.querySelectorAll('.faqAccordionButton');

    const sideNavDepartmentLinks = document.querySelectorAll('.product-category-list-wrap li')
    const chooseThemeLink = document.getElementById('chooseThemeLink')
    const preloader = document.querySelector('.preloader')
    const loaderContainer = document.getElementById('loaderContainer')
    const noConnectionWrap = document.getElementById('noConnectionWrap')
    const registerLoginWrap = document.getElementById('registerLoginWrap')
    const appThemeWrapper = document.getElementById('appThemeWrapper')
    
    const goToCartBtn = document.getElementById('goToCartBtn')

    const userIconImage = document.getElementById('userIconImage')
    const userProfilePic = document.getElementById('userProfilePic')
    const uploadPicNoft = document.getElementById('uploadPicNoft')

    const userLinks = document.getElementById('userLinks')
    const userBriefInfo = document.getElementById('userBriefInfo')
    const profilePicModal = document.getElementById('profilePicModal')
    const imgPreview = document.getElementById('imgPreview')
    const cancelUploadBtn = document.getElementById('cancelUploadBtn')
    const uploadProfilePicBtn = document.getElementById('uploadProfilePicBtn')

    const profilePicInput = document.getElementById('profilePicInput');
    const profilePicPreview = document.getElementById('profilePicPreview');

    const form = document.getElementById('newsletterForm');
    const emailInput = document.getElementById('newsletterEmail');
    const errorMessage = document.getElementById('newsLetterErrorMessage');

    const user = JSON.parse(localStorage.getItem('user'))
    const userLoggedIn = localStorage.getItem('userLoggedIn')


    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = emailInput.value.trim();
        if (!email || !email.includes('@')) {
            errorMessage.textContent = 'Invalid email address';
            emailInput.style.borderColor = 'red'
            return;
        }
    })

    if (!user || localStorage.getItem('user') ===  null) {
        localStorage.setItem('userLoggedIn', false)
    }else{
        displayItemsInSideNavCart()
        disableAddToCartandIncreaseBtn(user.cart)
        setOriginalUserAccount(userAccount, user)
    }

    if (user && userLoggedIn == 'true') {
        registerLoginWrap.style.display = 'none'
        userIconImage.style.display = 'flex'
        document.getElementById('OtherLinksLogin').style.display = 'none'
        document.getElementById('OtherLinksRegister').style.display = 'none'
        document.getElementById('userFullName').innerHTML = `${user.surName} ${user.firstName} 
        <span class="material-symbols-outlined">
        keyboard_arrow_up
        </span>`
        document.getElementById('userNameText').innerHTML = `${user.username}`

        userProfilePic.src = user.profilePic || "assets/images/uploaddp.png"
    }

    if (userLoggedIn === 'true' && user.picUploaded === 'false') {
        // checkNetworkAccess(uploadPicNoft)
        uploadPicNoft.style.opacity = '1'
        uploadPicNoft.style.display = 'block'
        uploadProfilePicBtn.innerHTML = 'upload'
        alert('pic not set')
    }else{
        uploadPicNoft.style.opacity = '0'
        uploadPicNoft.style.display = 'none'
        uploadProfilePicBtn.innerHTML = 'update'
    }
    // if(user && user.ProfilePic !== "/assets/images/uploaddp.png"){
    //     uploadProfilePicBtn.innerHTML = 'update'
    //     uploadPicNoft.style.opacity = '0'
    // }

    userIconImage.addEventListener('click', (e)=>{
        userLinks.style.display = 'block'
        uploadPicNoft.style.display = 'none'
    })

    userLinks.addEventListener('click', (e)=>{
        console.log(e.target);
        if (userLinks.contains(e.target)) {
            setTimeout(() => {
                userLinks.style.display = 'none'
            }, 10);
            
            uploadPicNoft.style.display = 'block'
        }

        if (e.target.innerText === 'Upload Profile Pic') {
            profilePicModal.style.display = 'flex'
            if (user.profilePic === null) {
                profilePicPreview.src = "/assets/images/uploaddp.png"
            }else{
                profilePicPreview.src = user.profilePic
            }

            disableUploadPicBtn()
        }

        if (e.target.innerText === 'Log Out') {
            localStorage.removeItem('user')
            localStorage.setItem('userLoggedIn', false)
            setTimeout(() => {
                window.location.href = 'index.html'
            }, 10);
        }
    })

    function disableUploadPicBtn() {
        uploadProfilePicBtn.disabled = true
        if (uploadProfilePicBtn.disabled = true) {
            uploadProfilePicBtn.style.pointerEvents = 'none'
            uploadProfilePicBtn.style.opacity = '0.5'
        }
    }
    

    // Profile picture preview
    profilePicInput.addEventListener('change', (e) => {
        let uploadProgress = 0
        const uploadProgressSuccess = 100
        let counter;

        const file = e.target.files[0];
        const reader = new FileReader();

        console.log(profilePicInput.value);

        reader.onload = () => {
            const imageDataURL = event.target.result;

            const divLoader = document.createElement('div')
            divLoader.id = 'imgPreviewLoader'
            divLoader.className = 'img-preview-loader'

            divLoader.innerHTML = `
            <div class="lds-ring" style="display: grid; place-items: center;">
                <div></div><div></div><div></div><div></div>
            </div>`
            imgPreview.appendChild(divLoader)

            checkNetworkAccessToPreviewPic(profilePicPreview, reader, imageDataURL, uploadProfilePicBtn, profilePicInput, uploadProgress, uploadProgressSuccess, counter)

            uploadProfilePicBtn.addEventListener('click', (e)=>{
                setTimeout(() => {
                    localStorage.removeItem('uploading-pic')
                  }, 100);

                uploadProfilePicBtn.disabled = true

                counter = setInterval(() => {
                    uploadProgress++
                    uploadProfilePicBtn.innerHTML = `Uploading ${uploadProgress}%`
                    if (uploadProgress === uploadProgressSuccess) {
                        clearInterval(counter, 100)
                        console.log('image uploaded!');
                    }
                }, 100);

                checkNetworkAccessForUploadingPic(uploadProgress, imageDataURL, uploadProgressSuccess, counter)
                
            })
        };
        reader.readAsDataURL(file);
    });

    cancelUploadBtn.addEventListener('click', (e)=>{
        profilePicModal.style.display = 'none'
    })

    toggleSideNavBtn.onclick=()=>{
        sideNav.style.left = '0'
        overlay.style.display = 'block'
        document.body.style.overflow = 'hidden'
    }

    displayCartBtn.addEventListener('click', ()=>{
        viewCart.style.right = '0'
        overlay.style.display = 'block';
        document.body.style.overflowY = 'hidden'
        if(userLoggedIn === 'true'){ 
            disableAddToCartandIncreaseBtn(user.cart)
        }
        identityEmptyCart()
    })
    closeDisplayCartBtn.addEventListener('click', ()=>{
        viewCart.style.right = '-100%'
        overlay.style.display = 'none';
        document.body.style.overflowY = 'visible'
    })

    scrollToTopBtn.addEventListener('click', ()=>{
        window.scrollTo({
            top: 0,
            left: 0,
            behavior: 'smooth'
        });
    });

    faqAccordionButtons.forEach(button => {
    button.addEventListener('click', () => {
        const content = button.nextElementSibling;
        content.classList.toggle('show');
    });
    });

    window.addEventListener('scroll', ()=>{
        let pageOffSet = pageYOffset;
        let scrollOffset = 500;

        if (pageOffSet > scrollOffset) {
            scrollToTopBtn.style.right = '1.2rem'
        }else{
            scrollToTopBtn.style.right = '-100%'
        }

        if (pageOffSet > 10) {
            limitNotificationBar.style.position = 'fixed'
        }else{
            limitNotificationBar.style.position = 'relative'
        }
    })


    document.addEventListener('click', (e)=>{
        if (!toggleSideNavBtn.contains(e.target) && !displayCartBtn.contains(e.target) && !viewCart.contains(e.target) && !userIconImage.contains(e.target) && !chooseThemeLink.contains(e.target) && e.target.id !== 'placeOrderBtn' && e.target.id !=='removeItem') {
            sideNav.style.left = '-100%';
            overlay.style.display = 'none';
            document.body.style.overflowY = 'visible'
            viewCart.style.right = '-100%'
            userLinks.style.display = 'none'
            appThemeWrapper.style.display = 'none'
        }
        
    })
    
    document.querySelectorAll('button').forEach((btns)=>{
        btns.addEventListener('click', ()=>{
            if (btns.innerText === 'Reload') {
                window.location.reload()
            }

            if (btns.classList.contains('checkout') || btns.classList.contains('checkout-cart-btn')) {
                window.location.href = 'checkout-page.html'
            }
        })

    })

    
    goToCartBtn.addEventListener('click', ()=>{
        
        setTimeout(() => {
            window.location.href = 'cart-page.html'
        }, 100);
    })

    sideNavDepartmentLinks.forEach((link)=>{
        link.addEventListener('click', ()=>{
            fetchDepartmentProductAPis(link)
            preloader.style.display = 'block'
        })
    })

    function relocateUserNames(x){
        if (x.matches) { // If media query matches
            userLinks.prepend(userBriefInfo)
            if (userLoggedIn === 'true') {
                document.getElementById('userFullName').innerHTML = `${user.surName} ${user.firstName}`
            }
            userBriefInfo.style.padding = '0.7rem'
            userBriefInfo.style.borderBottom = '1px solid #888'
        }else{
            userIconImage.appendChild(userBriefInfo)
            userBriefInfo.style.padding = '0'
            userBriefInfo.style.borderBottom = 'none'
            if (userLoggedIn === 'true') {
                document.getElementById('userFullName').innerHTML = `${user.surName} ${user.firstName}
                <span class="material-symbols-outlined">
                    keyboard_arrow_up
                </span>`
            }
            const timer = setTimeout(() => {
                window.location.reload()
            }, 10);
            clearTimeout(timer)
        }
    }

     // Create a MediaQueryList object
    let x = window.matchMedia("(max-width: 1000px)")

    // Call listener function at run time
    relocateUserNames(x);
    
    // Attach listener function on state changes
    x.addEventListener("change", function() {
        relocateUserNames(x);
    });

    chooseThemeLink.addEventListener('click', ()=>{
        appThemeWrapper.style.display = 'grid'

        appThemeWrapper.addEventListener('click', (e)=>{
            console.log(e.target);
            localStorage.setItem('HonprodThemeMode', `${e.target.id}`)
            setTimeout(() => {
                window.location.reload()
            }, 100);
        })
    })


    checkNetworkAccessForPreloader(preloader, loaderContainer, noConnectionWrap, userProfilePic)
})

const fetchDepartmentProductAPis = async (link) =>{
    try {
        const response = await fetch('https://dummyjson.com/products?limit=0&skip=0');
        const data = await response.json()

        const allProducts = data.products

        if (response.ok === true) {
            window.location.href = 'products-department-page.html'
            const departmentProducts = allProducts.filter((product) => {
                const classes = link.classList;
                return Array.from(classes).some((cls) => product.category.toLowerCase() === cls.toLowerCase());
            });
            localStorage.setItem('department', JSON.stringify(departmentProducts))
            localStorage.setItem('department-title', link.innerText)

        }

    } catch (error) {
        console.log(error);
        // displayNoInternetError(sectionLoader)
    }
}
const checkNetworkAccessForPreloader = async (preloader, loaderContainer, noConnectionWrap, userProfilePic) =>{
    try {
        const response = await fetch('https://dummyjson.com/products');
        if (response.ok === true) {
            preloader.style.display = 'none'
            if (imgUploaded) {
                console.log('image uploaded!');
                const UploadAlertDiv = document.createElement('div')
        
                UploadAlertDiv.id = 'alertModalUploadSuccess'
                UploadAlertDiv.className = 'alert-modal-upload-Success'
                UploadAlertDiv.innerHTML = `
                <span class="material-symbols-outlined">
                check
                </span>
                <span>Profile picture uploaded!</span>`
        
                document.body.appendChild(UploadAlertDiv)
                setTimeout(() => {
                    UploadAlertDiv.style.bottom = '2rem'
                    userProfilePic.src = user.profilePic
                }, 500);
                setTimeout(() => {
                    localStorage.removeItem('img-uploaded')
                    UploadAlertDiv.style.bottom = '-100%'
                }, 2000);
            }
        }
    } catch (error) {
        // console.log(error);
        loaderContainer.style.display = 'none'
        noConnectionWrap.style.display = 'block'
    }
}


// async function checkNetworkAccess(uploadPicNoft) {
//     try {
//         const response = await fetch('https://dummyjson.com/products');
//         if (response.ok === true) {
//             setTimeout(() => {
//                 uploadPicNoft.style.opacity = '1' 
//             }, 4000);
            
//         }
//     } catch (error) {
//         console.log(error);
//     }
// }

async function checkNetworkAccessToPreviewPic(profilePicPreview, reader, imageDataURL, uploadProfilePicBtn, profilePicInput, uploadProgress, uploadProgressSuccess, counter) {
    const uploadingPic = localStorage.getItem('uploading-pic')
    try {
        const response = await fetch('https://dummyjson.com/products');
        if (response.ok === true) {
            document.getElementById('imgPreviewLoader').remove()

            profilePicPreview.src = reader.result;
            uploadProfilePicBtn.disabled = false
            if (uploadProfilePicBtn.disabled === false && profilePicInput.value !== '') {
                uploadProfilePicBtn.style.pointerEvents = 'auto'
                uploadProfilePicBtn.style.opacity = '1'
            }

            localStorage.setItem('uploading-pic', true)

            window.addEventListener('keyup', (e)=>{
                if (e.key === 'Enter') {
                  const uploadingPic = localStorage.getItem('uploading-pic'); // Retrieve the value here
                  setTimeout(() => {
                    localStorage.removeItem('uploading-pic')
                  }, 100);
                  console.log(e.key);
                  if (uploadingPic && uploadingPic === 'true') {
                    // Trigger the code
                    counter = setInterval(() => {
                        uploadProgress++
                        uploadProfilePicBtn.innerHTML = `Uploading ${uploadProgress}%`
                        if (uploadProgress === uploadProgressSuccess) {
                            clearInterval(counter)
                            console.log('image uploaded!');
                        }
                    }, 110);
    
                    checkNetworkAccessForUploadingPic(uploadProgress, imageDataURL, uploadProgressSuccess, counter)
                  }
                }
            })            
            
        }
    } catch (error) {
        console.log(error);
        alert('Unable to upload profile picture.\nCheck your internet connection and try again.')
    }
}

async function checkNetworkAccessForUploadingPic(uploadProgress, imageDataURL, uploadProgressSuccess, counter) {
    try {
        const response = await fetch('https://dummyjson.com/products');
        if (response.ok === true) {
            user.profilePic = imageDataURL
            user.picUploaded = true

            clearInterval(counter)

            uploadProgress = uploadProgressSuccess
            uploadProfilePicBtn.innerHTML = `Uploading ${uploadProgressSuccess}%`
            localStorage.setItem('user', JSON.stringify(user))
        
            setTimeout(() => {
                localStorage.setItem('img-uploaded', true)
                window.location.reload()
            }, 100);
            
            userAccount.forEach((acct)=>{
                if (user.unqID === acct.unqID) {
                    acct.profilePic = user.profilePic
                    acct.picUploaded = user.picUploaded
                    localStorage.setItem('accounts', JSON.stringify(userAccount))
                }
            }) 

            window.addEventListener('keyup', (e)=>{
                if (e.key === 'Enter') {
                    console.log(e.key);
                    clearInterval(counter)
                    uploadProfilePicBtn.innerHTML = `Uploading ${uploadProgressSuccess}%`
                }
            })
            
        }
    } catch (error) {
        console.log(error);
        alert('Unable to upload profile picture.\nCheck your internet connection and try again.')
    }

    displayItemsInSideNavCart()
}

