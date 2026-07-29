// =====================================================
// FITTRACK SUPABASE CONFIGURATION
// =====================================================
//
// This file manages:
// - Supabase connection
// - Authentication helpers
// - User session handling
// - Database communication helpers
//
// IMPORTANT:
// Replace the values below with your own
// Supabase project credentials.
//
// Dashboard:
// Supabase > Project Settings > API
//
// =====================================================


// =====================================================
// SUPABASE INITIALIZATION
// =====================================================


const SUPABASE_URL = "YOUR_SUPABASE_URL";

const SUPABASE_ANON_KEY = "YOUR_SUPABASE_ANON_KEY";


// Create Supabase client

const supabaseClient = supabase.createClient(
SUPABASE_URL,
SUPABASE_ANON_KEY
);



// =====================================================
// AUTH STATE
// =====================================================


async function getCurrentUser(){

const {
data,
error
} = await supabaseClient.auth.getUser();


if(error){

console.error(
"Unable to get user:",
error.message
);

return null;

}


return data.user;

}



// =====================================================
// CHECK SESSION
// =====================================================


async function checkSession(){


const {
data,
error
} = await supabaseClient.auth.getSession();



if(error){

console.error(error);

return null;

}


return data.session;

}



// =====================================================
// SIGN UP
// =====================================================


async function registerUser(
email,
password,
username
){


const {

data,

error

} = await supabaseClient.auth.signUp({

email,

password,


options:{


data:{


username:username


}


}

});



if(error){

throw error;

}


return data;

}



// =====================================================
// LOGIN
// =====================================================


async function loginUser(
email,
password
){


const {

data,

error

} = await supabaseClient.auth.signInWithPassword({


email,

password


});



if(error){

throw error;

}



return data;

}



// =====================================================
// LOGOUT
// =====================================================


async function logoutUser(){


const {

error

} = await supabaseClient.auth.signOut();



if(error){

throw error;

}


}



// =====================================================
// PASSWORD RESET
// =====================================================


async function resetPassword(email){


const {

error

} = await supabaseClient.auth.resetPasswordForEmail(

email,

{


redirectTo:

window.location.origin +
"/login.html"


}

);



if(error){

throw error;

}


}



// =====================================================
// DATABASE HELPERS
// =====================================================



async function saveUserProfile(profile){


const {

data,

error

} = await supabaseClient

.from("profiles")

.insert(profile);



if(error){

throw error;

}


return data;

}



// =====================================================
// GENERIC DATABASE FETCH
// =====================================================


async function fetchUserData(
table
){


const user =
await getCurrentUser();



if(!user){

return [];

}



const {

data,

error

} = await supabaseClient

.from(table)

.select("*")

.eq(
"user_id",
user.id
);



if(error){

throw error;

}



return data;

}



// =====================================================
// GENERIC DATABASE INSERT
// =====================================================


async function insertData(
table,
object
){


const user =
await getCurrentUser();



if(!user){

throw new Error(
"No authenticated user"
);

}



const {

data,

error

} = await supabaseClient

.from(table)

.insert({

...object,

user_id:user.id

})

.select();



if(error){

throw error;

}



return data;

}



// =====================================================
// GENERIC DATABASE UPDATE
// =====================================================


async function updateData(
table,
id,
updates
){


const {

data,

error

} = await supabaseClient

.from(table)

.update(updates)

.eq(
"id",
id
)

.select();



if(error){

throw error;

}



return data;

}



// =====================================================
// DELETE DATA
// =====================================================


async function deleteData(
table,
id
){


const {

error

} = await supabaseClient

.from(table)

.delete()

.eq(
"id",
id
);



if(error){

throw error;

}


}



// =====================================================
// EXPORT FOR OTHER FILES
// =====================================================


window.fittrackAPI = {


getCurrentUser,

checkSession,


registerUser,

loginUser,

logoutUser,

resetPassword,


saveUserProfile,

fetchUserData,

insertData,

updateData,

deleteData


};

