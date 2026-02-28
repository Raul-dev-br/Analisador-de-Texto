
export function density(input, tbody){
  const alphabet = "abcdefghijklmnopqrstuvwxyz".split("");
  let arrayCharacters = [];
  let arrayPercentage = [];
  let arrayDensity = [];
  let amount = 0;

  alphabet.forEach(word => {
    let quantityOfWord = (input.value.toLowerCase().split(word).length) - 1;
    arrayCharacters.push(quantityOfWord);
  })
  
  arrayCharacters.forEach(quantity => {
    amount += Number(quantity); 
  })

  arrayCharacters.map(quantity => {
    arrayPercentage.push(`${((quantity / amount) * 100).toFixed(2)}%`);
  })

  for(let i = 0; i <= alphabet.length; i++){
    arrayDensity.push({
      letter: alphabet[i], 
      count: arrayCharacters[i],
      percentage: arrayPercentage[i], 
    })
  }
  
  updateDensity(tbody, arrayDensity);
}

function updateDensity(tbody, arrayDensity){
  const topFive = [...arrayDensity].sort((a, b) => b.count - a.count).slice(0, 5);
  tbody.innerHTML = "";

  topFive.forEach(word => {
    createNewLine(tbody, word.letter, word.count, word.percentage)
  })
}

function createNewLine(tbody, letter, count, percentage){
  let tr = document.createElement("tr");
  let tdLetter = document.createElement("td");
  tdLetter.textContent = letter.toUpperCase(); 
  let tdBarPercentage = document.createElement("td");
  tdBarPercentage.classList.add("density-bar");
  let span = document.createElement("span");
  span.classList.add("span");
  span.style.width = percentage;
  let tdPercentage = document.createElement("td");
  tdPercentage.textContent = `${count}(${percentage === "NaN%" ? "0.00%" : percentage})`

  tbody.append(tr);
  tr.append(tdLetter, tdBarPercentage, tdPercentage);
  tdBarPercentage.append(span)
}