let badWords = {};
fetch('words.json')
  .then(response => response.json())
  .then(data => { badWords = data; });

function censor() {
  let text = document.getElementById("inputText").value;
  for (let word in badWords) {
    let regex = new RegExp(word, "gi");
    text = text.replace(regex, badWords[word]);
  }
  document.getElementById("outputText").innerText = text;
}
