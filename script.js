

function canviNom() {

    let nom = prompt("Como quieres llamarte?")
    document.getElementById("nom").innerHTML = nom + " 21/12/1995";



}


function canviFoto() {

    let foto = prompt("Qué quieres ser?")
    document.getElementById("foto").src = foto

}

function harryPotter() {

    if (document.getElementById("foto").hidden == true) {
        document.getElementById("foto").hidden = false;
    } else {

        document.getElementById("foto").hidden = true;

    }

}

function canviaFons() {

    let body = document.getElementsByTagName("body")[0]
    let foto = prompt("Donde quieres viajar?")
    body.style = "background-image: url('" + foto + "'); background-size: cover;";


}

function tradueix() {

    let body = document.getElementsByTagName("body")[0]
    body.style = "font-family: 'Times New Roman', Times, serif"


}

function univers(){

let body = document.getElementsByTagName("body")[0]
let m = document.getElementById("mongo")
let foto = prompt("Vols viatjar a l'Univers?")
body.style = "background-image: url('https://agora.xtec.cat/ceip-eduard-marquina/wp-content/uploads/usu1232/2025/02/ad15bfd7b0_50164279_rotation-galaxie-spirale-univers.jpg'); background-size: cover;"
m.hidden = true



}

function sorpresa() {

let prompt



    
}











