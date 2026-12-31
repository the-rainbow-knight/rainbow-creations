console.log("hello world !")

let listeMots = ["Cachalot","pétunia", "serviette"]

let score = 0
let motUser = prompt("entrez le premier mot : " + listeMots[0])

if (motUser===listeMots[0]) {
    score +=1
    console.log("bravo et un point de plus !")
}

motUser = prompt("entrez le second mot : " + listeMots[1])
if (motUser===listeMots[1]) {
    score +=1
    console.log("bravo et un point de plus !")
}
motUser = prompt("entrez le troisième mot : " + listeMots[2])
if (motUser===listeMots[2]) {
    score +=1
    console.log("bravo et un point de plus !")
}
console.log("Score final : " + score)