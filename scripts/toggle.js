const body = document.querySelector("body");
const button = document.getElementById("btn-toggle");
const iconToggle = document.querySelector("#btn-toggle img");
const iconLogo = document.getElementById("logo");


button.addEventListener("click", () => {
  logoChanger()
  colorsChanger()
})

function logoChanger(){
  if(iconToggle.src.includes("icon-sun.svg")){
    iconToggle.src = "./assets/icons/icon-moon.svg";
    iconLogo.src = "./assets/icons/icon-logo-active.svg";
  } else {
    iconToggle.src = "./assets/icons/icon-sun.svg";
    iconLogo.src = "./assets/icons/icon-logo.svg";
  }
}

function colorsChanger(){
  document.documentElement.classList.toggle("dark");
}

body.addEventListener("click", (event) => {
  let tag = event.target;
  
  if(isValid(tag)){
    toggleInput(tag);
  }
})

function isValid(tag){
  return tag.classList.contains("input-style");
}

function toggleInput(tag){
  tag.classList.toggle("active-input");
}