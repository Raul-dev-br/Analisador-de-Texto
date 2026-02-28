import { updateCounter } from "./index.js";

const span = document.getElementById("reading-time");
const textArea = document.getElementById("input");

textArea.addEventListener("input", () => {
  wordsPerMinute();
})

function wordsPerMinute(){
  let wpm = 200;
  let wordsLength = textArea.value.trim().split(" ")[0] === '' ? 0 : textArea.value.trim().split(" ").length;
  let readingTime = (wordsLength / wpm) < 1 ? "<1" : (wordsLength / wpm).toFixed(1);
  if(wordsLength === 0) readingTime = 0;
  let wordMinute = readingTime >= 2 ? "minutes" : "minute";
  let content = `Approx. reading time: ${readingTime} ${wordMinute}`;
  updateCounter(span, content);
}