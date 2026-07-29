// =====================================================
// FITTRACK WORKOUT LOGGER
// =====================================================
//
// Handles:
// - Workout form
// - Live calculations
// - Supabase saving
// - User authentication
//
// Requires:
// supabase.js loaded first
//
// =====================================================


document.addEventListener(
"DOMContentLoaded",
async ()=>{


await checkUser();


initializeDate();


initializeCalculations();


initializeWorkoutForm();


}
);



// =====================================================
// AUTH CHECK
// =====================================================


async function checkUser(){


const user =
await fittrackAPI.getCurrentUser();



if(!user){


window.location.href =
"login.html";


}


}



// =====================================================
// AUTO DATE
// =====================================================


function initializeDate(){


const dateInput =
document.getElementById(
"date"
);



if(!dateInput)
return;



const today =
new Date()
.toISOString()
.split("T")[0];



dateInput.value =
today;


}



// =====================================================
// LIVE CALCULATIONS
// =====================================================


function initializeCalculations(){


const inputs =
[

"sets",

"reps",

"weight",

"calories"

];



inputs.forEach(id=>{


document

.getElementById(id)

?.addEventListener(
"input",
updatePreview
);


});


}



// =====================================================
// UPDATE SUMMARY CARDS
// =====================================================


function updatePreview(){


const sets =
Number(
document.getElementById(
"sets"
).value
) || 0;



const reps =
Number(
document.getElementById(
"reps"
).value
) || 0;



const weight =
Number(
document.getElementById(
"weight"
).value
) || 0;



const calories =
Number(
document.getElementById(
"calories"
).value
) || 0;



const volume =
sets *
reps *
weight;



document.getElementById(
"volumePreview"
)
.textContent =

`${volume.toLocaleString()} lbs`;



document.getElementById(
"caloriePreview"
)
.textContent =

`${calories.toLocaleString()} kcal`;



}



// =====================================================
// FORM SUBMISSION
// =====================================================


function initializeWorkoutForm(){


const form =
document.getElementById(
"workoutForm"
);



if(!form)
return;



form.addEventListener(
"submit",
saveWorkout
);


}



// =====================================================
// SAVE WORKOUT
// =====================================================


async function saveWorkout(event){


event.preventDefault();



const button =
event.target.querySelector(
"button"
);



try{


setButtonLoading(
button,
true
);



const workout =
collectWorkoutData();



validateWorkout(
workout
);



await fittrackAPI.insertData(
"workouts",
workout
);



showWorkoutMessage(
"Workout saved successfully!",
"success"
);



event.target.reset();



initializeDate();


updatePreview();



}


catch(error){


console.error(error);



showWorkoutMessage(

error.message ||
"Unable to save workout",

"error"

);


}


finally{


setButtonLoading(
button,
false
);


}


}



// =====================================================
// COLLECT DATA
// =====================================================


function collectWorkoutData(){



return {


exercise:

document.getElementById(
"exercise"
).value.trim(),



category:

document.getElementById(
"category"
).value,



workout_date:

document.getElementById(
"date"
).value,



difficulty:

document.getElementById(
"difficulty"
).value,



sets:

Number(
document.getElementById(
"sets"
).value
),



reps:

Number(
document.getElementById(
"reps"
).value
),



weight:

Number(
document.getElementById(
"weight"
).value
),



duration:

Number(
document.getElementById(
"duration"
).value
),



calories:

Number(
document.getElementById(
"calories"
).value
),



body_weight:

Number(
document.getElementById(
"bodyWeight"
).value
),



notes:

document.getElementById(
"notes"
).value.trim()


};


}



// =====================================================
// VALIDATION
// =====================================================


function validateWorkout(workout){



if(!workout.exercise){


throw new Error(
"Please enter an exercise name"
);


}



if(workout.sets < 0){

throw new Error(
"Sets cannot be negative"
);

}



if(workout.reps < 0){

throw new Error(
"Reps cannot be negative"
);

}



}



// =====================================================
// BUTTON LOADING
// =====================================================


function setButtonLoading(
button,
loading
){


if(!button)
return;



button.disabled =
loading;



if(loading){


button.dataset.text =
button.innerHTML;


button.innerHTML =
`
<i class="fa-solid fa-spinner fa-spin"></i>
Saving...
`;


}

else{


button.innerHTML =
button.dataset.text;


}


}



// =====================================================
// MESSAGE
// =====================================================


function showWorkoutMessage(
message,
type
){


const box =
document.getElementById(
"workoutMessage"
);



if(!box)
return;



box.textContent =
message;



box.className =
`message ${type}`;


}

