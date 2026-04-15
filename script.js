// Attraverso l'apposita API di Boolean
// "https://flynn.boolean.careers/exercises/api/random/mail"
// generare 10 indirizzi email e stamparli in pagina all'interno di una lista.

const apiRandomMail = "https://flynn.boolean.careers/exercises/api/random/mail";
let mailContainer = [];
let maiListHtml = document.querySelector("#mailist-html");
let mailGenerator = document.querySelector("#gen-btn");

function generaMail() {

    mailContainer = [];
    maiListHtml.innerHTML = "";

    for (let i = 0; i < 10; i++) {
        fetch(apiRandomMail)
            .then(function (datiApi) {
                return datiApi.json();
            })
            .then(function (jsonData) {
                // console.log(jsonData);
                const mail = jsonData.response;
                // console.log(mail);
                mailContainer.push(mail);
                maiListHtml.innerHTML += `<li class="col mail-item">${mailContainer[i]}</li>`;
            });
        // console.log(mailContainer);
    }
}

mailGenerator.addEventListener("click", generaMail);