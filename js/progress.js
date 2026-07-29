// =====================================================
// FITTRACK PROGRESS DASHBOARD
// =====================================================
//
// Handles:
// - Workout analytics
// - Streak calculation
// - Progress metrics
// - Chart generation
// - Workout history rendering
//
// Requires:
// supabase.js
// Chart.js
//
// =====================================================


document.addEventListener(
"DOMContentLoaded",
async ()=>{


await initializeDashboard();


}
);



// =====================================================
// GLOBAL DATA
// =====================================================


let workouts = [];




// =====================================================
// INITIALIZATION
// =====================================================


async function initializeDashboard(){


const user =
await fittrackAPI.getCurrentUser();



if(!user){


window.location.href =
"login.html";


return;

}



workouts =
await fittrackAPI.fetchUserData(
"workouts"
);



workouts.sort(
(a,b)=>
new Date(b.created_at)
-
new Date(a.created_at)
);



updateStatistics();


renderWorkoutHistory();


createCharts();


}



// =====================================================
// STATISTICS
// =====================================================


function updateStatistics(){


const totalWorkouts =
workouts.length;



document.getElementById(
"workoutCount"
)
.textContent =
totalWorkouts;



const calories =

workouts.reduce(
(total, workout)=>

total +
(workout.calories || 0),

0
);



document.getElementById(
"totalCalories"
)
.textContent =

`${calories.toLocaleString()} kcal`;



const streak =
calculateStreak();



document.getElementById(
"streakCount"
)
.textContent =

`${streak} Days`;



const weightChange =
calculateWeightChange();



const weightElement =
document.getElementById(
"weightChange"
);



weightElement.textContent =

`${weightChange > 0 ? "+" : ""}${weightChange} lbs`;



if(weightChange < 0){

weightElement.classList.add(
"metric-positive"
);

}


}




// =====================================================
// STREAK CALCULATION
// =====================================================


function calculateStreak(){


if(workouts.length===0)
return 0;



const dates =

workouts.map(
workout=>

new Date(
workout.workout_date
)
.toISOString()
.split("T")[0]

);



const uniqueDates =

[...new Set(dates)]
.sort()
.reverse();



let streak = 1;



for(
let i=0;
i < uniqueDates.length-1;
i++
){


const current =
new Date(
uniqueDates[i]
);



const previous =
new Date(
uniqueDates[i+1]
);



const difference =

(
current -
previous
)
/
(
1000 *
60 *
60 *
24
);



if(difference===1){


streak++;


}

else{


break;


}


}



return streak;


}





// =====================================================
// WEIGHT CHANGE
// =====================================================


function calculateWeightChange(){


const weights =

workouts

.filter(
workout=>
workout.body_weight
)

.sort(
(a,b)=>

new Date(
a.workout_date
)
-
new Date(
b.workout_date
)

);



if(weights.length < 2)
return 0;



const first =
Number(
weights[0].body_weight
);



const latest =
Number(
weights[
weights.length-1
]
.body_weight
);



return (

latest -
first

).toFixed(1);


}




// =====================================================
// HISTORY RENDERING
// =====================================================


function renderWorkoutHistory(){


const container =

document.getElementById(
"workoutHistory"
);



if(workouts.length===0)
return;



container.innerHTML="";



workouts
.slice(0,10)
.forEach(
workout=>{


const card =

document.createElement(
"div"
);



card.className =
"history-item";



card.innerHTML =

`

<div class="history-info">

<h3>
${workout.exercise}
</h3>


<p>

${workout.category}
•
${workout.difficulty}
•
${formatDate(
workout.workout_date
)}

</p>


</div>



<div class="history-stats">


<div class="history-stat">

<span>
${workout.sets || 0}
</span>

Sets

</div>



<div class="history-stat">

<span>
${workout.weight || 0}
</span>

lbs

</div>



<div class="history-stat">

<span>
${workout.calories || 0}
</span>

kcal

</div>


</div>

`;



container.appendChild(
card
);


}
);


}




// =====================================================
// CHARTS
// =====================================================


function createCharts(){


createWeightChart();


createVolumeChart();


}





function createWeightChart(){


const canvas =

document.getElementById(
"weightChart"
);



if(!canvas)
return;



const data =

workouts

.filter(
workout=>
workout.body_weight
)

.reverse();



new Chart(
canvas,
{

type:"line",


data:{

labels:

data.map(
item=>
formatDate(
item.workout_date
)
),


datasets:[{


label:
"Body Weight",


data:

data.map(
item=>
item.body_weight
),


borderColor:
"#2dffb2",


backgroundColor:
"rgba(45,255,178,.15)",


fill:true,


tension:.4


}]

},


options:chartOptions()

}

);


}





function createVolumeChart(){


const canvas =

document.getElementById(
"volumeChart"
);



if(!canvas)
return;



const volumeData =

workouts
.reverse()
.map(
workout=>

workout.sets *
workout.reps *
workout.weight

);



new Chart(

canvas,

{


type:"bar",


data:{


labels:

workouts.map(

workout=>

formatDate(
workout.workout_date
)

),



datasets:[{


label:
"Workout Volume",


data:
volumeData,


backgroundColor:
"#8f65ff"


}]


},


options:
chartOptions()


}


);


}




// =====================================================
// CHART OPTIONS
// =====================================================


function chartOptions(){


return {


responsive:true,


plugins:{


legend:{


labels:{


color:"#ffffff"


}


}


},


scales:{


x:{


ticks:{


color:"#aaa"


}


},


y:{


ticks:{


color:"#aaa"


}


}


}


};


}





// =====================================================
// HELPERS
// =====================================================


function formatDate(date){


return new Date(date)

.toLocaleDateString(
"en-US",
{

month:"short",

day:"numeric"

}

);


}
