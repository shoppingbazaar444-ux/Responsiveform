const tiitle=document.querySelector("#title");
const nameField=document.querySelector("#nameField");
const signInBtn=document.querySelector("#signinBtn");
const SignupBtn=document.querySelector("#SignupBtn");
signupBtn.onClick=()=>{
    tiitle.innerHTML="sign up ";
    nameField.style.display="block";
}

signInBtn.onClick=()=>{
    tiitle.innerHTML="login";
    nameField.style.display="none";
}