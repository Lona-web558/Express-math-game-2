let score=0;
let streak=0;
let time=60;


async function loadQuestion(){


const response =
await fetch("/api/question");


const data =
await response.json();


document.getElementById("question")
.innerHTML=data.question;


}


loadQuestion();



async function submitAnswer(){


let answer =
document.getElementById("answer").value;



const response =
await fetch("/api/answer",{


method:"POST",

headers:{

"Content-Type":"application/json"

},


body:JSON.stringify({

answer

})


});



const result =
await response.json();


if(result.correct){

streak++;

score = result.points;


document.getElementById("btc")
.innerHTML =
result.satoshis + " sats";


document.getElementById("message")
.innerHTML="✅ Correct";


}

}else{


streak=0;


document.getElementById("message")
.innerHTML="❌ Wrong";


}



document.getElementById("score")
.innerHTML=score;


document.getElementById("streak")
.innerHTML=streak;



loadQuestion();


}