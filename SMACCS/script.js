// cambiar tema 

const themeToggle = document.getElementById("themeToggle")

themeToggle.addEventListener("click", () =>{ 
    document.body.classList.toggle("theme--dark");
    document.body.classList.toggle("theme--light");


     // cambiar icono
  if (document.body.classList.contains("theme--dark")) {
    themeToggle.textContent = "☀️";
  } else {
    themeToggle.textContent = "🌙";
  }

});


// estado completar tarea
const btn = document.getElementById("completeToggle");
const firstTask = document.querySelector(".task");

btn.addEventListener("click",() =>{
    firstTask.classList.toggle("is-completed");
});