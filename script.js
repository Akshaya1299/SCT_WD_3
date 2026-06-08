const questions = [

{
type:"single",
question:"Which language is used for web page structure?",
options:["HTML","CSS","Python","Java"],
answer:"HTML"
},

{
type:"single",
question:"Which language is used for styling websites?",
options:["Java","CSS","Python","C++"],
answer:"CSS"
},

{
type:"single",
question:"Which language adds interactivity to websites?",
options:["HTML","CSS","JavaScript","SQL"],
answer:"JavaScript"
},

{
type:"single",
question:"Which company developed JavaScript?",
options:["Google","Apple","Netscape","Microsoft"],
answer:"Netscape"
},

{
type:"multi",
question:"Select Front-End Technologies",
options:["HTML","CSS","JavaScript","SQL"],
answer:["HTML","CSS","JavaScript"]
},

{
type:"multi",
question:"Select Programming Languages",
options:["Python","Java","C++","HTML"],
answer:["Python","Java","C++"]
},

{
type:"fill",
question:"HTML stands for ________",
answer:"hypertext markup language"
},

{
type:"fill",
question:"CSS stands for ________",
answer:"cascading style sheets"
},

{
type:"fill",
question:"JavaScript file extension is ________",
answer:"js"
},

{
type:"fill",
question:"Responsive design adapts to different ________",
answer:"screen sizes"
}

];

let currentQuestion = 0;
let score = 0;

const welcomeScreen =
document.getElementById("welcome-screen");

const quizScreen =
document.getElementById("quiz-screen");

const resultScreen =
document.getElementById("result-screen");

const questionElement =
document.getElementById("question");

const answerContainer =
document.getElementById("answer-container");

const nextBtn =
document.getElementById("next-btn");

const questionCount =
document.getElementById("question-count");

const progressBar =
document.getElementById("progress-bar");

document
.getElementById("start-btn")
.addEventListener("click", startQuiz);

document
.getElementById("restart-btn")
.addEventListener("click", restartQuiz);

nextBtn.addEventListener("click", nextQuestion);

function startQuiz(){

welcomeScreen.classList.add("hidden");
quizScreen.classList.remove("hidden");

loadQuestion();

}

function loadQuestion(){

answerContainer.innerHTML="";

let q = questions[currentQuestion];

questionCount.innerText =
`Question ${currentQuestion+1} of ${questions.length}`;

progressBar.style.width =
`${((currentQuestion)/questions.length)*100}%`;

questionElement.innerText =
q.question;

if(q.type==="single"){

q.options.forEach(option=>{

const btn =
document.createElement("button");

btn.classList.add("option");

btn.innerText = option;

btn.onclick = ()=>{
document
.querySelectorAll(".option")
.forEach(b=>b.style.background="");

btn.style.background="#93c5fd";

btn.dataset.selected=option;
};

answerContainer.appendChild(btn);

});

}

else if(q.type==="multi"){

q.options.forEach(option=>{

const label =
document.createElement("label");

label.classList.add("checkbox-option");

label.innerHTML=
`<input type="checkbox" value="${option}"> ${option}`;

answerContainer.appendChild(label);

});

}

else{

const input =
document.createElement("input");

input.type="text";

input.id="fill-answer";

input.placeholder=
"Type your answer here";

answerContainer.appendChild(input);

}

}

function nextQuestion(){

checkAnswer();

currentQuestion++;

if(currentQuestion < questions.length){

loadQuestion();

}
else{

showResult();

}

}

function checkAnswer(){

let q = questions[currentQuestion];

if(q.type==="single"){

const selected =
document.querySelector(
'.option[style*="147"]'
);

if(selected &&
selected.innerText===q.answer){

score++;

}

}

else if(q.type==="multi"){

const checked =
[
...document.querySelectorAll(
'input[type="checkbox"]:checked'
)
].map(x=>x.value);

if(
JSON.stringify(
checked.sort()
)
===
JSON.stringify(
q.answer.sort()
)
){
score++;
}

}

else{

const userAnswer =
document
.getElementById("fill-answer")
.value
.trim()
.toLowerCase();

if(userAnswer===q.answer){

score++;

}

}

}

function showResult(){

quizScreen.classList.add("hidden");

resultScreen.classList.remove("hidden");

document.getElementById("score")
.innerText=
`Score: ${score}/${questions.length}`;

let percentage =
(score/questions.length)*100;

document.getElementById("percentage")
.innerText=
`Percentage: ${percentage}%`;

let message="";

if(percentage>=90)
message="Excellent Performance!";

else if(percentage>=70)
message="Good Job!";

else if(percentage>=50)
message="Keep Practicing!";

else
message="Needs Improvement.";

document.getElementById("performance")
.innerText=message;

}

function restartQuiz(){

currentQuestion=0;
score=0;

resultScreen.classList.add("hidden");

welcomeScreen.classList.remove("hidden");

}