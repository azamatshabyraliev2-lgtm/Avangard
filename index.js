const input1 = document.getElementById("input")
const sendBtn = document.getElementById("send")
const output = document.getElementById("output")
output.innerHTML ="Azamat"


function show () {
    // alert (input.value)
    output.innerHTML = input1.value

    input1.value = ""

}

sendBtn.onclick = show

const block = document.getElementById("block")
const itemBtn = document.getElementById("item")
const result = document.getElementById("result")

function setNumber () {
 if (block.value == "0777") {
    result.innerHTML= "Beeline"
    result.style.width = "200px"
    result.style.height = "150px"
    result.style.backgroundColor = "yellow"
 } else if (block.value == "0707") {
    result.innerHTML= "O!"
    result.style.width = "200px"
    result.style.height = "150px"
    result.style.backgroundColor = "pink"
 }else if (block.value == "0555") {
    result.innerHTML= "MEGA"
    result.style.width = "200px"
    result.style.height = "150px"
    result.style.backgroundColor = "green"
 }
}
itemBtn.onclick = setNumber