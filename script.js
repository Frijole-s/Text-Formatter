let input = document.getElementById('text')
let output = document.getElementById('output')
// let charCount = document.getElementById

function uppercase(){
    let newValue = input.value.toUpperCase();
    output.innerHTML += `<p>${newValue}</p>`
}
function lowercase(){
    let newValue = input.value.toLowerCase();
    output.innerHTML += `<p>${newValue}</p>`
}
function capitalize(){
    let newValue = input.value.split(" ").map(word => word.charAt(0).toUpperCase() + word.substring(1)).join(" ");
    
    console.log(newValue)
    ; // ['hello', 'pedro', 'how']


    output.innerHTML += `<p>${newValue}</p>`
}

function removeSpaces(){
    let newValue = input.value.trim();
    output.innerHTML += `<p>${newValue}</p>`
}
function count(){
    let newValue = input.value.length;
    output.innerHTML += `<p>${newValue}</p>`
}
function replace(){
    let newValue = input.value.replace(prompt("Enter the word to replace!!"), prompt("Enter your new word."));
    output.innerHTML += `<p>${newValue}</p>`
}