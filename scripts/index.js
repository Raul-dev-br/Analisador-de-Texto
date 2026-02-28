import {density} from "./density.js"

// Variáveis
const input = document.getElementById("input");
const inputExcludeSpaces = document.getElementById("exclude-spaces");
const charactersDiv = document.getElementById("characters-div");
const wordsDiv = document.getElementById("words-div");
const sentencesDiv = document.getElementById("sentences-div");
const tbody = document.querySelector(".date-density");

// Ação do botão
input.addEventListener("input", () => {
  characterCounter(inputExcludeSpaces.checked);
  wordCounter(inputExcludeSpaces.checked);
  senteceCounter();
  density(input, tbody);
})

// Micro Funções
function characterCounter(isExcludeSpaceTrue){
  let quantity = input.value.length;
  if(isExcludeSpaceTrue){
    quantity = input.value.replaceAll(" ", "").length;
  }
  const characterCount = hasZero(quantity);
  updateCounter(charactersDiv, characterCount);
}

function wordCounter(){
  let text = input.value.trim();

  if(!text){
    updateCounter(wordsDiv, "00");
    return
  }

  text = text.replace(/[.?!,;:]/g, " ").replace(/\s+/g, " ");
  const count = text.split(" ").length;

  updateCounter(wordsDiv, hasZero(count));
}

function senteceCounter(){
  const arrayOfDots = (input.value.split(".").length) - 1;
  const senteceCount = hasZero(arrayOfDots);
  updateCounter(sentencesDiv, senteceCount);
}

function hasZero(length){
  return length < 10 ? "0" + length : length;
}

export function updateCounter(div, content){
  div.textContent = content;
}