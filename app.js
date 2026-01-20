"use strict"



function showWords() {
    fetch("https://icanhazdadjoke.com/", {
        headers: {"Accept": "application/json"}
    })
      .then(res => res.json())
      .then(data => {
          document.querySelector('#display').textContent = data.joke
      })
      .catch(err => console.log("errror client", err))
}

showWords()

document.querySelector("#btn").addEventListener("click", showWords)