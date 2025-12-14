
window.addEventListener('load', ()=>{

    const alertModal = document.getElementById('alertModal')
    const alertModalContent = alertModal.querySelector('.alert-modal-content')
    const alertModalError = alertModal.querySelector('.alert-modal-content-error')
    const alertModalSuccess = document.getElementById('alertModalSuccess')

    // Get the form parts
    const formParts = document.querySelectorAll('.form-part');

    // Get the next and previous buttons
    const nextButtons = document.querySelector('.next-button');
    const previousButtons = document.querySelector('.previous-button');
    const registerShowPassword = document.getElementById('registerShowPassword')
    const registerForm = document.getElementById('registerForm')

    const email = document.getElementById('email')
    const username = document.getElementById('username')
    const password = document.getElementById('password')
    const confirmPassword = document.getElementById('confirmPassword')
    const phoneNumber = document.getElementById('phoneNumber')

    const firstName = document.getElementById('firstName')
    const surName = document.getElementById('surName')
    const gender = document.getElementById('gender')
    const dateOfBirth = document.getElementById('dateOfBirth')

    const deliveryAddress = document.getElementById('deliveryAddressInput')
    const state = document.getElementById('state')
    const city = document.getElementById('city')

    const checkoutCodeWrapper = document.getElementById('checkoutCodeWrapper');
    const checkoutCodeText = checkoutCodeWrapper.querySelector('#checkoutCodeText')
    const proceedLoginButton = document.getElementById('proceedLoginButton')
    const overlay = document.getElementById('overlay')

    
    const accounts = JSON.parse(localStorage.getItem('accounts')) || [];
    const userLoggedIn = localStorage.getItem('userLoggedIn')

    if (localStorage.getItem('user') ===  null) {
        localStorage.setItem('userLoggedIn', false)
    }
    if (userLoggedIn === 'true') {
        window.location.href = 'index.html'
    }

    // Initialize the current form part index
    let currentFormPartIndex = 0;

    // Function to show the next form part
    function showNextFormPart() {
        alertModal.classList.remove('show')
        setTimeout(() => {
            alertModalSuccess.style.bottom = '1rem'
        }, 100);
        setTimeout(() => {
            alertModalSuccess.style.bottom = '-100%'
        }, 2000);

        if (currentFormPartIndex < formParts.length-1) {
            
            formParts[currentFormPartIndex].style.display = 'none';
            currentFormPartIndex++;
            formParts[currentFormPartIndex].style.display = 'block'; 
            console.log(currentFormPartIndex);
            previousButtons.style.display='inline-block'
        }
        if(currentFormPartIndex === formParts.length-1){
            nextButtons.innerHTML = 'Submit Form'
            // nextButtons.type = 'submit'
        }

    }

    // Function to show the previous form part
    function showPreviousFormPart() {
        if (currentFormPartIndex > 0) {
            formParts[currentFormPartIndex].style.display = 'none';
            currentFormPartIndex--;
            formParts[currentFormPartIndex].style.display = 'block'; 
            console.log(currentFormPartIndex);
            nextButtons.innerHTML = 'Save & continue'
            // nextButtons.type = 'button'
        }
        if(currentFormPartIndex === 0){
            previousButtons.style.display='none'
        }
    }

    nextButtons.addEventListener('click', (e)=>{
        e.preventDefault()
        FormProceed()
    });

    document.addEventListener('keyup', (e)=>{
        if (e.key ==='Enter') {
            if (currentFormPartIndex === 2) {
                validatePart3()
            }  
        }

    })

    function FormProceed() {
        if (currentFormPartIndex === 0) {
            validatePart1()
        }
        if (currentFormPartIndex === 1) {
            validatePart2()
        }
        if (currentFormPartIndex === 2) {
            submitFormProceeds()
        }
    }

    previousButtons.addEventListener('click', showPreviousFormPart);

    registerForm.addEventListener('submit', (e)=>{
        e.preventDefault()        
    })


    // Part 1 validation
    function validatePart1() {

        const accounts = JSON.parse(localStorage.getItem('accounts')) || [];
       
        setTimeout(() => {
            
            if (!validateEmail(email.value)) {
                email.previousElementSibling.innerHTML = 'Invalid email address'
                return false;
            }else{
                email.previousElementSibling.innerHTML = ''
            }            

        }, 10);

        setTimeout(() => {
            
            if (accounts) {
                accounts.forEach((accts)=>{
                    if (email.value === accts.email) {
                        email.previousElementSibling.innerHTML = 'This email is registered with us already.'
                        return false;
                    }else{
                        email.previousElementSibling.innerHTML = ''
                    }
                })
    
            }           

        }, 16);

        setTimeout(() => {
            
            if (!validatePassword(password.value)) {
                password.parentElement.previousElementSibling.innerHTML = 'Password must be a minimum of 8 characters, maximum of 12 characters, contain one lower case, one upper case, one number and one special of these special characters #?!,.@$ %^&*_()=+-'
                return false
            }else{
                password.parentElement.previousElementSibling.innerHTML = ''
            }
            
        }, 11);

        setTimeout(() => {
            
            if (!validateUsername(username.value)) {
                username.previousElementSibling.innerHTML = 'Username must be a minimum of 4 and maximum of 8 characters'
                return false
            }
        }, 12);

        setTimeout(() => {
            if (password.value !== confirmPassword.value) {
                confirmPassword.previousElementSibling.innerHTML = 'Passwords do not match'
                return false;
            }else{
                confirmPassword.previousElementSibling.innerHTML = ''
            }
        }, 13);

        setTimeout(() => {
            if (!validatePhoneNumber(phoneNumber.value)) {
                document.getElementById('phoneNumber').previousElementSibling.innerHTML = 'Invalid phone number'
            }else{
                document.getElementById('phoneNumber').previousElementSibling.innerHTML = ''
            }

        }, 14);
        setTimeout(() => {
            if (accounts) {
                accounts.forEach((accts)=>{
                    if (phoneNumber.value === accts.phoneNumber) {
                        document.getElementById('phoneNumber').previousElementSibling.innerHTML = 'This phone number is registered with us already'
                        return false;
                    }else{
                        document.getElementById('phoneNumber').previousElementSibling.innerHTML = ''
                    }
                })
    
            }

        }, 15);

        setTimeout(() => {
            if (accounts) {
           
                accounts.forEach(acct => {
                    if (username.value === acct.username) {
                        username.previousElementSibling.innerHTML = 'Username already exist!'
                        console.error('username already exist!');
                        return false
                    }else if (validateUsername(username.value) && username.value !== acct.username && validatePassword(password.value) && validateEmail(email.value) && validatePhoneNumber(phoneNumber.value) && password.value === confirmPassword.value) {
                        validatePart1Success()
                    }
    
                }) 
            }
        }, 8);

        setTimeout(() => {
            if (localStorage.getItem('accounts') === null) {
                console.log('Key does not exist');
                if (validateUsername(username.value) && validatePassword(password.value) && validateEmail(email.value) && validatePhoneNumber(phoneNumber.value) && password.value === confirmPassword.value) {
                    validatePart1Success()
                }
            }
        }, 7);

             

        function validatePart1Success() {
            email.previousElementSibling.innerHTML = ''
            password.parentElement.previousElementSibling.innerHTML = ''
            username.previousElementSibling.innerHTML = ''
            confirmPassword.previousElementSibling.innerHTML = ''
            phoneNumber.previousElementSibling.innerHTML = ''
            alertModal.classList.add('show')
            console.log('success!');
            FormProceeds()
            return true;
        }

    }

    function validateEmail(email) {
        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        return emailRegex.test(email);
    }

    function validatePassword(password) {
        const passwordRegex = /(?=^[!-~]{8,12}$)(?=.*[a-z])(?=.*[A-Z])(?=.*[^A-Za-z0-9])(?=^.*[^\s].*$)(?=.*[\d]).*$/
        return passwordRegex.test(password);
    }

    function validatePhoneNumber(phoneNumber) {
        const phoneRegex = /^\+?\d{1,4}?[-.\s]?\(?\d{1,3}?\)?[-.\s]?\d{1,4}[-.\s]?\d{1,4}[-.\s]?\d{1,9}$/;
        return phoneRegex.test(phoneNumber);
    }
    password.addEventListener('input', (e)=>{
        if (validatePassword(e.target.value)) {
            confirmPassword.disabled = false
            confirmPassword.parentElement.classList.remove('isDisabled')
        }else{
            confirmPassword.disabled = true
            confirmPassword.parentElement.classList.add('isDisabled')
        }
    })

    registerShowPassword.addEventListener('click', ()=>{
        if (registerShowPassword.innerText == 'visibility_off') {
            password.type = 'text'
            confirmPassword.type = 'text'
            setTimeout(() => {
                registerShowPassword.innerText = 'visibility'
            }, 100);
            
        }else{
            password.type = 'password'
            confirmPassword.type = 'password'
            registerShowPassword.innerText = 'visibility_off'
        }
    })
    
    function validateUsername(username) {
        const usernameRegex = /^[a-zA-Z0-9!@#$%^&*]{4,8}$/;
        return usernameRegex.test(username);
    }


    // Part 2 validation
    function validatePart2() {
        setTimeout(() => {
            if (firstName.value.length < 2) {
                firstName.previousElementSibling.innerHTML = 'Please provide your firstname'
                return false;
            }else{
                firstName.previousElementSibling.innerHTML = ''
            }
        }, 0);
        setTimeout(() => {
            if (surName.value.length < 2) {
                surName.previousElementSibling.innerHTML = 'Please provide your surname'
                return false;
            }else{
                surName.previousElementSibling.innerHTML = ''
            }
        }, 1);
        setTimeout(() => {
            if (gender.value === '') {
                gender.previousElementSibling.innerHTML = 'Please select your gender'
                return false;
            }else{
                gender.previousElementSibling.innerHTML = ''
            }
        }, 3);

        setTimeout(() => {
            if (dateOfBirth.value === '') {
                dateOfBirth.previousElementSibling.innerHTML = 'Please provide your date of birth'
                return false;
            }else{
                dateOfBirth.previousElementSibling.innerHTML = ''
            }
        }, 4);

        setTimeout(() => {
            if (firstName.value.length > 1 && surName.value.length > 1 && gender.value !== '' && dateOfBirth.value !== '') {
                FormProceeds()
                return true;   
            }
        }, 5);

    }
    
    // Part 3 validation
    function validatePart3() {
        const userLoggedIn = JSON.parse(localStorage.getItem('userLoggedIn'))

        setTimeout(() => {
            if (deliveryAddress.value.length < 6) {
                deliveryAddress.previousElementSibling.innerHTML = 'Provide a valid address'
                return false;
            }else{
                deliveryAddress.previousElementSibling.innerHTML = ''
            }
        }, 0);
        setTimeout(() => {
            if (state.value.length < 2) {
                state.previousElementSibling.innerHTML = 'Provide a valid state'
                return false;
            }else{
                state.previousElementSibling.innerHTML = ''
            }
        }, 1);
        setTimeout(() => {
            if (city.value.length < 2) {
                city.previousElementSibling.innerHTML = 'Provide a valid city';
                return false;
            }else{
                city.previousElementSibling.innerHTML = '';
            }
        }, 2);

        // function hashPassword(password) {
        //     const encoder = new TextEncoder();
        //     const data = encoder.encode(password);
        //     const hash = crypto.subtle.digest('SHA-256', data);
        //     return Array.from(new Uint8Array(hash)).map(b => b.toString(16).padStart(2, '0')).join('');
        // }
          
        if (deliveryAddress.value.length > 5 && state.value.length > 1 && city.value.length > 1) {
            let unqID = `${username.value}${Math.random().toString(30).slice(2, 8)}HCD`
            alertModal.classList.add('show')
            // const hashedConfirmPassword = hashPassword(confirmPassword.value);
            const user = {
                email: email.value.trim(),
                phoneNumber: phoneNumber.value.trim(),
                profilePic: null,
                username: username.value.trim(),
                password: confirmPassword.value,
                firstName: firstName.value.trim(),
                surName: surName.value.trim(),
                gender: gender.value,
                dateOfBirth: dateOfBirth.value,
                state: state.value.trim(),
                city: city.value.trim(),
                deliveryAddress: deliveryAddress.value,
                picUploaded : false,
                unqID,
                cart: [],
                wishlist: [],
                placedOrders: []
                
            }

            overlay.style.display = 'block'
            checkoutCodeWrapper.style.display = 'block'
            checkoutCodeText.innerHTML = unqID

            // Create a new notification
            // const notification = new Notification('Your Unique ID', {
            //     body: `Your checkout is: ${unqID}\nDo not share this code to any individual`,
            // });

            // if (Notification.permission === 'granted') {
            //     const notification = new Notification('Your Unique ID', {
            //       body: `Your unique ID is: ${unqID}`,
            //       icon: 'your-icon-url',
            //     });
            //   } else {
            //     console.log('Notification permission not granted');
            //   }

            proceedLoginButton.addEventListener('click', ()=>{
                
                setTimeout(() => {
                    registerForm.reset()
                }, 10);
                setTimeout(() => {
                    window.location.href = 'login.html'
                }, 100);
                accounts.push(user)
                localStorage.setItem('accounts', JSON.stringify(accounts))
            })
            return true;
        
        }

    }

    const FormProceeds = async () =>{
        setTimeout(() => {
            alertModal.classList.add('show')
        }, 100);
        
        try {
            const response = await fetch('https://dummyjson.com/products');
            if (response.ok === true) {
               showNextFormPart()
            }
        } catch (error) {
            // console.log(error);
            alertModalError.style.display = 'block'
            alertModalContent.style.display = 'none'
        }
    }

    const submitFormProceeds = async () =>{
        setTimeout(() => {
            alertModal.classList.add('show')
        }, 100);
        
        try {
            const response = await fetch('https://dummyjson.com/products');
            if (response.ok === true) {
                validatePart3()
                alertModal.classList.remove('show')
            }
        } catch (error) {
            // console.log(error);
            alertModalError.style.display = 'block'
            alertModalContent.style.display = 'none'
        }
    }

})