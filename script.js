/* ===============================
   USER STATS SYSTEM
================================*/

let totalPoints = Number(localStorage.getItem("totalPoints")) || 0;
let streak = Number(localStorage.getItem("streak")) || 0;
let lastPlayed = localStorage.getItem("lastPlayed") || "";

/* ===============================
   FIX HTML TAG DISPLAY
================================*/

function escapeHTML(text){
    return text
        .replace(/&/g,"&amp;")
        .replace(/</g,"&lt;")
        .replace(/>/g,"&gt;");
}

/* =====================================
   QUIZ GAME SCRIPT (FINAL STABLE)
=====================================*/

/* ---------- QUESTIONS ---------- */

let questions = {

html:{
easy:[
{q:"HTML stands for?",options:["Hyper Tool Marketing Language","Hyper Text Markup Language","Home Text Manual Language","Hyperlinks ManagingTool"],answer:1},
{q:"Paragraph tag?",options:["<para>","<p>","<text>","<pg>"],answer:1},
{q:"HTML file extension?",options:[".doc",".html",".ht",".web"],answer:1},
{q:"Link tag?",options:["<a>","<link>","<href>","<url>"],answer:0},
{q:"Heading tag?",options:["<h1>","<head>","<heading>","<title>"],answer:0}
],
moderate:[
{q:"Image tag?",options:["<image>","<img>","<pic>","<src>"],answer:1},
{q:"Line break tag?",options:["<br>","<lb>","<break>","<newline>"],answer:0},
{q:"Table row tag?",options:["<td>","<tr>","<th>","<row>"],answer:1},
{q:"Unordered list?",options:["<ul>","<ol>","<li>","<list>"],answer:0},
{q:"Image attribute?",options:["src","href","link","path"],answer:0}
],
difficult:[
{q:"Semantic tag?",options:["<div>","<span>","<article>","<font>"],answer:2},
{q:"Form input tag?",options:["<input>","<textbox>","<field>","<forminput>"],answer:0},
{q:"Audio tag?",options:["<audio>","<music>","<sound>","<media>"],answer:0},
{q:"Metadata tag?",options:["<meta>","<data>","<info>","<headdata>"],answer:0},
{q:"HTML root tag?",options:["<html>","<body>","<head>","<main>"],answer:0}
]
},

css:{
easy:[
{q:"CSS stands for?",options:["Creative Style","Cascading Style Sheets","Color Sheet","Computer Style"],answer:1},
{q:"Text color property?",options:["color","font-color","text-style","bgcolor"],answer:0},
{q:"Background property?",options:["bg","background","color-bg","back"],answer:1},
{q:"CSS file extension?",options:[".css",".style",".design",".cs"],answer:0},
{q:"CSS used for?",options:["Styling","Programming","Database","Structure"],answer:0}
],
moderate:[
{q:"Center text?",options:["align:center","text-align:center","center-text","position:center"],answer:1},
{q:"Flexbox property?",options:["flex-direction","direction","align","flex-style"],answer:0},
{q:"Margin controls?",options:["Outer space","Font size","Color","Border"],answer:0},
{q:"Padding controls?",options:["Inner space","Height","Width","Font"],answer:0},
{q:"Display flex?",options:["display:flex","flex:on","layout:flex","display:block"],answer:0}
],
difficult:[
{q:"Z-index controls?",options:["Stack order","Font","Margin","Opacity"],answer:0},
{q:"Grid layout property?",options:["grid-template-columns","grid-align","flex-grid","layout-grid"],answer:0},
{q:"Animation property?",options:["animation","animate","motion","transition-run"],answer:0},
{q:"Absolute position relates to?",options:["Parent element","Viewport","Screen","Body"],answer:0},
{q:"Transition means?",options:["Smooth change","Instant change","Delete","Hide"],answer:0}
]
},

cpp:{
easy:[
{q:"C++ developer?",options:["Dennis Ritchie","Bjarne Stroustrup","James Gosling","Guido"],answer:1},
{q:"Input object?",options:["cin","cout","scan","input"],answer:0},
{q:"Output object?",options:["cout","print","echo","display"],answer:0},
{q:"File extension?",options:[".cpp",".cplus",".java",".cp"],answer:0},
{q:"Main function?",options:["main()","start()","run()","init()"],answer:0}
],
moderate:[
{q:"Scope operator?",options:["::",".","->",":"],answer:0},
{q:"Header file?",options:["<iostream>","<stdio.h>","<stream>","<conio>"],answer:0},
{q:"Loop keyword?",options:["for","repeat","iterate","loop"],answer:0},
{q:"Comment symbol?",options:["//","#","--","**"],answer:0},
{q:"OOP stands for?",options:["Object Oriented Programming","Object Order Program","Only Operator Program","None"],answer:0}
],
difficult:[
{q:"Constructor is?",options:["Special function","Loop","Variable","Class object"],answer:0},
{q:"Inheritance means?",options:["Reuse code","Delete class","Compile faster","Looping"],answer:0},
{q:"Pointer stores?",options:["Address","Value","Loop","Object"],answer:0},
{q:"Encapsulation?",options:["Data hiding","Printing","Looping","Linking"],answer:0},
{q:"Polymorphism?",options:["Many forms","Memory","Loop","Compile"],answer:0}
]
},

java:{
easy:[
{q:"Java is?",options:["Programming Language","Browser","OS","Database"],answer:0},
{q:"Java extension?",options:[".java",".js",".class",".jav"],answer:0},
{q:"Java runs on?",options:["JVM","CPU","Browser","Compiler"],answer:0},
{q:"Print statement?",options:["System.out.println()","print()","echo","cout"],answer:0},
{q:"Developed by?",options:["Sun Microsystems","Google","Microsoft","IBM"],answer:0}
],
moderate:[
{q:"Main method?",options:["public static void main(String[] args)","main()","run()","start()"],answer:0},
{q:"Inheritance keyword?",options:["extends","extend","inherit","superclass"],answer:0},
{q:"Object created using?",options:["new","create","object","init"],answer:0},
{q:"Java supports OOP?",options:["Yes","No","Partial","Unknown"],answer:0},
{q:"Package keyword?",options:["package","pkg","include","import"],answer:0}
],
difficult:[
{q:"JVM stands for?",options:["Java Virtual Machine","Java Variable Machine","Joint VM","None"],answer:0},
{q:"Exception block?",options:["try","error","handle","catchall"],answer:0},
{q:"Interface keyword?",options:["interface","implements","abstract","class"],answer:0},
{q:"Garbage collection?",options:["Deletes unused memory","Compile code","Run program","Print output"],answer:0},
{q:"Method overriding occurs in?",options:["Inheritance","Loop","Array","Variable"],answer:0}
]
},

javascript:{
easy:[
{q:"JavaScript used for?",options:["Programming Web","Styling","Database","OS"],answer:0},
{q:"JS runs in?",options:["Browser","Compiler","Database","Server only"],answer:0},
{q:"Variable keyword?",options:["var","int","define","dim"],answer:0},
{q:"Alert function?",options:["alert()","msg()","popup()","show()"],answer:0},
{q:"JS extension?",options:[".js",".java",".jsx",".script"],answer:0}
],
moderate:[
{q:"Function keyword?",options:["function","method","define","func"],answer:0},
{q:"DOM means?",options:["Document Object Model","Data Object Model","Design Model","None"],answer:0},
{q:"Click event?",options:["onclick","onpress","onhit","onmouse"],answer:0},
{q:"Array brackets?",options:["[]","{}","()","<>"],answer:0},
{q:"Console output?",options:["console.log()","print()","log()","console.print()"],answer:0}
],
difficult:[
{q:"=== operator?",options:["Strict comparison","Assignment","Addition","Reference"],answer:0},
{q:"Promise used for?",options:["Async operations","Loop","Variable","Styling"],answer:0},
{q:"JSON stands for?",options:["JavaScript Object Notation","Java Source Object","Joint Syntax","None"],answer:0},
{q:"Arrow function?",options:["=>","->","==>","<>"],answer:0},
{q:"LocalStorage stores?",options:["Browser data","Server files","Images","Temporary RAM"],answer:0}
]
}

};


/* ---------- GAME VARIABLES ---------- */

let currentQuestions = [];
let index = 0;
let score = 0;


/* ---------- SHUFFLE FUNCTION ---------- */

function shuffleArray(arr){
    for(let i = arr.length-1;i>0;i--){
        let j = Math.floor(Math.random()*(i+1));
        [arr[i],arr[j]]=[arr[j],arr[i]];
    }
}


/* ---------- START GAME ---------- */

function startGame(){

    let subject=document.getElementById("subject").value;
    let difficulty=document.getElementById("difficulty").value;

    currentQuestions = JSON.parse(
        JSON.stringify(questions[subject][difficulty])
    );

    shuffleArray(currentQuestions);

    index=0;
    score=0;

    document.getElementById("menu").classList.add("hidden");
    document.getElementById("quiz").classList.remove("hidden");

    showQuestion();
}


/* ---------- SHOW QUESTION ---------- */

function showQuestion(){

    let q = currentQuestions[index];

    // shuffle options safely
    let options = q.options.map((opt,i)=>({
        text:opt,
        correct:i===q.answer
    }));

    shuffleArray(options);

    q.options = options.map(o=>o.text);
    q.answer = options.findIndex(o=>o.correct);

    document.getElementById("question").innerText=q.q;

    let html="";

    q.options.forEach((opt,i)=>{
        html += `
        <div class="option" onclick="checkAnswer(${i},this)">
            ${escapeHTML(opt)}
        </div>`;
    });

    document.getElementById("options").innerHTML=html;
    document.getElementById("result").innerText="";
}

/* ---------- CHECK ANSWER ---------- */

function checkAnswer(selected,element){

    let correct=currentQuestions[index].answer;
    let options=document.querySelectorAll(".option");

    options.forEach(o=>o.onclick=null);

    if(selected===correct){
        element.classList.add("correct");
        document.getElementById("result").innerText="✅ Correct!";
        score++;
        totalPoints += 1;
        localStorage.setItem("totalPoints", totalPoints);;
    }
    else{
        element.classList.add("wrong");
        options[correct].classList.add("correct");
        document.getElementById("result").innerText="❌ Wrong!";
    }
}


/* ---------- NEXT ---------- */

function nextQuestion(){

    index++;

    if(index<currentQuestions.length){
        showQuestion();
    }else{
        endGame();
    }
}


/* ---------- END GAME ---------- */

function endGame(){

    document.getElementById("quiz").classList.add("hidden");
    document.getElementById("scoreBox").classList.remove("hidden");

    document.getElementById("finalScore").innerText =
        "Your Score: " + score + "/" + currentQuestions.length;

    updateDailyStreak();

    document.getElementById("totalPoints").innerText =
        localStorage.getItem("totalPoints") || 0;

    document.getElementById("dailyRewards").innerText =
        (localStorage.getItem("streak") || 1) + " Days";
}

function updateDailyStreak(){

    let today = new Date().toDateString();

    if(lastPlayed !== today){

        let yesterday = new Date();
        yesterday.setDate(yesterday.getDate()-1);

        if(lastPlayed === yesterday.toDateString()){
            streak++; // continue streak
        }else{
            streak = 1; // reset streak
        }

        lastPlayed = today;

        localStorage.setItem("streak",streak);
        localStorage.setItem("lastPlayed",today);
    }
}


/* ---------- RESTART ---------- */

function restartGame(){
    location.reload();
}

function loadStats(){
    let p=document.getElementById("pointsDisplay");
    let s=document.getElementById("streakDisplay");

    if(p) p.innerText = totalPoints;
    if(s) s.innerText = streak;
}

window.onload = loadStats;

/* ===== DAILY REWARD + STREAK SYSTEM (FINAL) ===== */

function checkDailyReward(){

    let lastClaim = localStorage.getItem("lastClaim");
    let streak = parseInt(localStorage.getItem("streak")) || 0;

    let today = new Date().toDateString();

    // show popup only if reward not claimed today
    if(lastClaim !== today){

        document.getElementById("dailyPopup").classList.remove("hidden");

        document.getElementById("streakText").innerText =
            "🔥 Streak: " + streak + " Days";

        document.getElementById("rewardText").innerText =
            "You earned +5 Points!";
    }
}


/* ---------- CLAIM REWARD ---------- */

function claimReward(){

    let today = new Date().toDateString();
    let lastClaim = localStorage.getItem("lastClaim");

    let streak = parseInt(localStorage.getItem("streak")) || 0;
    let totalPoints = parseInt(localStorage.getItem("totalPoints")) || 0;

    // check yesterday for streak continuity
    let yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);

    if(lastClaim === yesterday.toDateString()){
        streak++; // continue streak
    } else {
        streak = 1; // reset streak
    }

    // add reward points
    totalPoints += 5;

    // save data
    localStorage.setItem("streak", streak);
    localStorage.setItem("totalPoints", totalPoints);
    localStorage.setItem("lastClaim", today);

    alert("✅ Reward Claimed! +5 Points");

    document.getElementById("dailyPopup").classList.add("hidden");
}


/* ---------- PAGE LOAD ---------- */

window.onload = function(){
    loadStats();        // stats show karega
    checkDailyReward(); // popup check karega
};
