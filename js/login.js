// =====================================================
// FITTRACK LOGIN JAVASCRIPT
// =====================================================
//
// Handles:
// - Login
// - Registration
// - Password validation
// - UI interactions
// - Supabase authentication
//
// Requires:
// supabase.js loaded before this file
//
// =====================================================


document.addEventListener(
"DOMContentLoaded",
() => {


initializeTabs();

initializePasswordToggle();

initializePasswordStrength();

initializeForms();

checkExistingSession();


}
);



// =====================================================
// ELEMENT HELPERS
// =====================================================


const $ = (selector) =>
document.querySelector(selector);



// =====================================================
// TAB SWITCHING
// =====================================================


function initializeTabs(){


const loginTab =
$("#loginTab");


const signupTab =
$("#signupTab");


const loginForm =
$("#loginForm");


const signupForm =
$("#signupForm");



if(!loginTab || !signupTab)
return;



loginTab.addEventListener(
"click",
()=>{


loginTab.classList.add(
"active"
);


signupTab.classList.remove(
"active"
);


loginForm.hidden=false;

signupForm.hidden=true;


}
);



signupTab.addEventListener(
"click",
()=>{


signupTab.classList.add(
"active"
);


loginTab.classList.remove(
"active"
);


signupForm.hidden=false;

loginForm.hidden=true;


}
);

}


// =====================================================
// PASSWORD VISIBILITY
// =====================================================


function initializePasswordToggle(){


const buttons =
document.querySelectorAll(
".togglePassword"
);



buttons.forEach(button=>{


button.addEventListener(
"click",
()=>{


const input =
button
.previousElementSibling;



if(input.type==="password"){


input.type="text";


button.classList.add(
"active"
);


button.innerHTML =
`
<i class="fa-solid fa-eye-slash"></i>
`;


}

else{


input.type="password";


button.classList.remove(
"active"
);


button.innerHTML =
`
<i class="fa-solid fa-eye"></i>
`;


}


}
);


});


}



// =====================================================
// PASSWORD STRENGTH
// =====================================================


function initializePasswordStrength(){


const password =
$("#signupPassword");


const bar =
$("#strengthBar");


const text =
$("#strengthText");



if(!password)
return;



password.addEventListener(
"input",
()=>{


const value =
password.value;



const result =
calculateStrength(
value
);



bar.className="";


bar.classList.add(
result.class
);



text.textContent =
result.message;


}
);

}



// Password scoring system

function calculateStrength(password){


let score=0;



if(password.length>=8)
score++;


if(/[A-Z]/.test(password))
score++;


if(/[a-z]/.test(password))
score++;


if(/[0-9]/.test(password))
score++;


if(/[^A-Za-z0-9]/.test(password))
score++;



if(score<=2){


return {

class:"strength-weak",

message:
"Weak password"

};


}



if(score===3){


return {

class:"strength-medium",

message:
"Medium password"

};


}



if(score===4){


return {

class:"strength-good",

message:
"Good password"

};


}



return {

class:"strength-strong",

message:
"Strong password"

};


}



// =====================================================
// FORM HANDLERS
// =====================================================


function initializeForms(){


const loginForm =
$("#loginForm");


const signupForm =
$("#signupForm");



loginForm?.addEventListener(
"submit",
handleLogin
);


signupForm?.addEventListener(
"submit",
handleSignup
);


}



// =====================================================
// LOGIN
// =====================================================


async function handleLogin(event){


event.preventDefault();



const email =
$("#loginEmail").value.trim();



const password =
$("#loginPassword").value;



const button =
event.target.querySelector(
"button[type='submit'], .auth-btn"
);



try{


setLoading(
button,
true
);



await fittrackAPI.loginUser(
email,
password
);



showMessage(
"loginMessage",
"Login successful. Redirecting...",
"success"
);



setTimeout(
()=>{

window.location.href =
"progress.html";

},
1200
);


}


catch(error){


showMessage(
"loginMessage",
error.message,
"error"
);


shakeForm(
event.target
);


}


finally{


setLoading(
button,
false
);


}


}



// =====================================================
// SIGNUP
// =====================================================


async function handleSignup(event){


event.preventDefault();



const name =
$("#signupName").value.trim();



const email =
$("#signupEmail").value.trim();



const password =
$("#signupPassword").value;



const confirm =
$("#confirmPassword").value;



if(password!==confirm){


showMessage(
"signupMessage",
"Passwords do not match",
"error"
);


return;

}



if(password.length<8){


showMessage(
"signupMessage",
"Password must be at least 8 characters",
"error"
);


return;


}



const button =
event.target.querySelector(
".auth-btn"
);



try{


setLoading(
button,
true
);



await fittrackAPI.registerUser(
email,
password,
name
);



showMessage(
"signupMessage",
"Account created. Check your email.",
"success"
);


}


catch(error){


showMessage(
"signupMessage",
error.message,
"error"
);


}


finally{


setLoading(
button,
false
);


}


}



// =====================================================
// SESSION CHECK
// =====================================================


async function checkExistingSession(){


const session =
await fittrackAPI.checkSession();



if(session){


console.log(
"Existing session found"
);


}


}



// =====================================================
// UI HELPERS
// =====================================================


function setLoading(
button,
loading
){


if(!button)
return;



button.disabled =
loading;



button.classList.toggle(
"loading",
loading
);


}



function showMessage(
id,
message,
type
){


const box =
document.getElementById(id);



if(!box)
return;



box.textContent =
message;


box.className =
`message ${type}`;


}



function shakeForm(form){


form.classList.add(
"form-shake"
);


setTimeout(
()=>{
form.classList.remove(
"form-shake"
);
},
400
);


}

