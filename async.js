const x = 10
const arr = ["ciao", "sono", "stefano"]
const newArr = arr.map((s) => {
  return s.toUpperCase()
})
console.log(x)

setTimeout(() => {
  console.log("1")
}, 3000)
console.log("2")

const manipolaDom = function () {
  console.log("ORA MANIPOLO IL DOM CON I DATI OTTENUTI")
}

const chiamataAsincrona = function (f) {
  console.log("ORA COMINCIA L'OPERAZIONE ASINCRONA")
  setTimeout(() => {
    console.log("OPERAZIONE ASINCRONA COMPLETATA")
    f() //manipolaDom()
  }, 2000)
}

chiamataAsincrona(manipolaDom)
