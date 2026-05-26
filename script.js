const email = document.getElementById("email");
const emailMessage = document.getElementById("emailMessage");
const strengthBar = document.getElementById("strengthBar");
const lengthReq = document.getElementById("length");
const uppercaseReq = document.getElementById("uppercase");
const numberReq = document.getElementById("number");
const specialReq = document.getElementById("special");
const username = document.getElementById("username");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");
const showPassword = document.getElementById("showPassword");
const userMessage = document.getElementById("userMessage");
const strengthMessage = document.getElementById("strengthMessage");
const confirmMessage = document.getElementById("confirmMessage");
const successMessage = document.getElementById("successMessage");
const form = document.getElementById("registerForm");
const modal = document.getElementById("successModal");
const closeModal = document.getElementById("closeModal");
username.addEventListener("input", () => {
    if(username.value.length < 3){
        userMessage.textContent = "Username must be at least 3 characters";
        userMessage.style.color = "red";
    }
    else{
        userMessage.textContent = "Good username";
        userMessage.style.color = "green";
    }
});
 email.addEventListener("input", () => {
    const pattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if(email.value.match(pattern)){
        emailMessage.textContent = "Valid Email";
        emailMessage.style.color = "green";
    }
    else{
        emailMessage.textContent = "Invalid Email";
        emailMessage.style.color = "red";
    }
});
password.addEventListener("input", () => {
    const pass = password.value;
    if(pass.length < 6){
        strengthMessage.textContent = "Weak Password";
        strengthMessage.style.color = "red";
    }
    else if(pass.length < 10){
        strengthMessage.textContent = "Medium Password";
        strengthMessage.style.color = "orange";
    }
    else{
        strengthMessage.textContent = "Strong Password";
        strengthMessage.style.color = "green";
    }
});
confirmPassword.addEventListener("input", () => {
    if(confirmPassword.value !== password.value){
        confirmMessage.textContent = "Passwords do not match";
    }
    else{
        confirmMessage.textContent = "Passwords matched";
        confirmMessage.style.color = "green";
    }
});
password.addEventListener("input", () => {
    const pass = password.value;
    let strength = 0;

    if(pass.length >= 8){
        lengthReq.textContent = "Minimum 8 characters";
        lengthReq.style.color = "green";
        strength++;
    } else{
        lengthReq.textContent = "Minimum 8 characters";
        lengthReq.style.color = "red";
    }

    if(/[A-Z]/.test(pass)){
        uppercaseReq.textContent = "One uppercase letter";
        uppercaseReq.style.color = "green";
        strength++;
    } else{
        uppercaseReq.textContent = "One uppercase letter";
        uppercaseReq.style.color = "red";
    }

    if(/[0-9]/.test(pass)){
        numberReq.textContent = "One number";
        numberReq.style.color = "green";
        strength++;
    } else{
        numberReq.textContent = "One number";
        numberReq.style.color = "red";
    }

    if(/[!@#$%^&*]/.test(pass)){
        specialReq.textContent = "One special character";
        specialReq.style.color = "green";
        strength++;
    } else{
        specialReq.textContent = "One special character";
        specialReq.style.color = "red";
    }
    if(strength === 1){
        strengthBar.style.width = "25%";
        strengthBar.style.background = "red";
        strengthMessage.textContent = "Weak Password";
    }
    else if(strength === 2 || strength === 3){
        strengthBar.style.width = "60%";
        strengthBar.style.background = "orange";
        strengthMessage.textContent = "Medium Password";
    }
    else if(strength === 4){
        strengthBar.style.width = "100%";
        strengthBar.style.background = "green";
        strengthMessage.textContent = "Strong Password";
    }
});
   showPassword.addEventListener("change", () => {
    if(showPassword.checked){
        password.type = "text";
        confirmPassword.type = "text";
    }
    else{
        password.type = "password";
        confirmPassword.type = "password";
    }
});

form.addEventListener("submit", (event) => {
    event.preventDefault();
    if(password.value === confirmPassword.value &&
       password.value.length >= 6 &&
       username.value.length >= 3){
       modal.style.display = "flex";
    }
    else{
        successMessage.textContent = "Please fix the errors first!";
        successMessage.style.color = "red";
    }
});
closeModal.addEventListener("click", () => {
    modal.style.display = "none";
});