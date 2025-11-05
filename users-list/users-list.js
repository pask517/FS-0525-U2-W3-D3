//oggi, per la prima volta, creeremo una lista di utenti che NON
//abbiamo scritto noi!
//li recupereremo da JSON Placeholder facendo una HTTP REQUEST;otterremo indietro
//una HTTP RESPONSE contenente i dati richiesti

const jsonPlaceholderURL = "https://jsonplaceholder.typicode.com/users"

const getData = function () {
  //utilizzo il metodo FETCH per richiedere i dati alla API
  fetch(
    jsonPlaceholderURL //{
    //method: "GET", //<-- il metodo "GET" é sottinteso,se non lo scrivo,sará sempre "GET"
    //body:<-- il body nelle chiamate GET non si usa mai! Solo in "POST" e "PUT"
    //headers: {
    //"Content-Type":"application/json" // va a descrivere il tipo di payload allegato
    //ma abbiamo detto che nelle chiamate GET non c'é payload e quindi non c'é
    //authorization: //token per l'autenticazione,JSON placeholder non lo utilizza
    //},
    // quindi in soldoni ,se state contattando un'API libera,gratuita,senza
    //autorizzazione e state facendo una chiamata GET é sufficiente il primo
    //parametro di fetch,ovvero l'URL
    //}
  )
    .then((res) => {
      //qui dentro scriviamo il FINALE BUONO
      console.log("RESPONSE", res)
      //dentro la res peró NON troverete il JSON della response,perché
      //potrebbe essere enorme e hanno deciso di separarlo in un "ulteriore step"
      return res.json()
    })
    .then((data) => {
      //nel parametro di questo secondo then troveró il BODY della response
      //nel nostro caso(/users),l'array di utenti!
      console.log("DATA", data)
      //qui dentro avete data! tutto quello che volete farci dovete farlo qua!
      data.forEach((utente) => {
        const newLi = document.createElement("li")
        newLi.innerText = utente.name + " " + utente.phone
        newLi.classList.add("list-group-item")
        document.getElementById("list").appendChild(newLi)
      })
    })
    .catch((err) => {
      //qui dentro scriviamo il FINALE CATTIVO
      console.log("Errore nella request", err)
    })
}

getData()
