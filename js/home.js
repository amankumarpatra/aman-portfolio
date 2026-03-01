// typing effect

const text = [
"Software Developer",
"Cybersecurity Enthusiast",
"Tech Blogger"
]

let count = 0
let index = 0

function type(){

if(count === text.length) count = 0

let current = text[count]
let letter = current.slice(0, ++index)

document.getElementById("typing").textContent = letter

if(letter.length === current.length){
count++
index = 0
}

setTimeout(type,120)

}

type()