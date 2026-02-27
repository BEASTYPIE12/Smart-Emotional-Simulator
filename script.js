
const MoodSystem={

score:50,

history:[],

events:[],

clicks:[],

lastKey:0,

lastMove:0

};



const UI={

score:document.getElementById("score"),

state:document.getElementById("state"),

log:document.getElementById("log"),

circle:document.getElementById("circle"),

ai:document.getElementById("ai")

};



function changeMood(value,name){

MoodSystem.score+=value;

if(MoodSystem.score>100)MoodSystem.score=100;
if(MoodSystem.score<0)MoodSystem.score=0;


logEvent(name);

updateUI();

}



function getState(){


let s=MoodSystem.score;


if(s<=20)return"Overstimulated";

if(s<=40)return"Frustrated";

if(s<=60)return"Neutral";

if(s<=80)return"Calm";

return"Deep Focus";

}



function updateUI(){


UI.score.innerHTML=MoodSystem.score;

UI.state.innerHTML=getState();


let c="blue";

if(MoodSystem.score<30)c="red";
else if(MoodSystem.score<60)c="orange";
else if(MoodSystem.score<80)c="green";
else c="purple";

UI.circle.style.background=c;


predictAI();

updateGraph();

}



function logEvent(name){


let time=new Date().toLocaleTimeString();


MoodSystem.events.unshift(time+" "+name);


MoodSystem.events=MoodSystem.events.slice(0,10);


UI.log.innerHTML="";


MoodSystem.events.forEach(e=>{

let li=document.createElement("li");

li.innerHTML=e;

UI.log.appendChild(li);

});

}



document.addEventListener("keydown",e=>{


let now=Date.now();


let diff=now-MoodSystem.lastKey;


MoodSystem.lastKey=now;


if(diff<80){

changeMood(-5,"Stress Typing");

}

else{

changeMood(3,"Calm Typing");

}


resetIdle();

});



document.addEventListener("mousemove",e=>{


let speed=Math.abs(e.movementX)+Math.abs(e.movementY);


let now=Date.now();


if(now-MoodSystem.lastMove<200){

if(speed>40){

changeMood(-10,"Mouse Aggression");

}

else{

changeMood(2,"Smooth Mouse");

}

}


MoodSystem.lastMove=now;


resetIdle();

});



document.addEventListener("click",e=>{


let now=Date.now();


MoodSystem.clicks.push(now);


MoodSystem.clicks=MoodSystem.clicks.filter(t=>now-t<5000);


if(MoodSystem.clicks.length>10){

changeMood(-15,"Click Rage");

}


resetIdle();

});



let idle;


function resetIdle(){


clearTimeout(idle);


idle=setTimeout(()=>{

changeMood(-5,"Idle Stress");

},60000);


}



function resetSim(){


MoodSystem.score=50;

MoodSystem.events=[];

MoodSystem.history=[];

updateUI();

}



function exportJSON(){


let data=JSON.stringify(MoodSystem);


let blob=new Blob([data]);


let a=document.createElement("a");


a.href=URL.createObjectURL(blob);


a.download="session.json";


a.click();


}



function toggleTheme(){


document.body.classList.toggle("dark");

}



function predictAI(){


let s=MoodSystem.score;


if(s<30){

UI.ai.innerHTML="Stress Increasing";

}

else if(s<60){

UI.ai.innerHTML="Stable";

}

else{

UI.ai.innerHTML="Focus Likely";

}

}



const ctx=document.getElementById("graph").getContext("2d");


const chart=new Chart(ctx,{

type:"line",

data:{

labels:[],

datasets:[{

label:"Mood",

data:[]

}]

}

});



function updateGraph(){


let time=new Date().toLocaleTimeString();


chart.data.labels.push(time);

chart.data.datasets[0].data.push(MoodSystem.score);


if(chart.data.labels.length>20){

chart.data.labels.shift();

chart.data.datasets[0].data.shift();

}


chart.update();

}



updateUI();