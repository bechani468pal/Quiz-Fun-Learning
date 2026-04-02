document.getElementById("loginForm").addEventListener("submit",function(e){

e.preventDefault();

localStorage.setItem(
"name",
document.getElementById("name").value
);

window.location.href="quiz.html";

});