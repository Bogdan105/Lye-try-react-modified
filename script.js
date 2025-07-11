words = ["стабильности", "знаниям", "социализации", "труду"];
wordElement = document.querySelector(".changing-word");
currentIndex = 0;

function changeWord() {
  wordElement.classList.add("fade-out");
  
  setTimeout(() => {
    currentIndex = (currentIndex + 1) % words.length;
    wordElement.textContent = words[currentIndex];
    wordElement.classList.remove("fade-out");
  }, 300);
}

setInterval(changeWord, 4000);
