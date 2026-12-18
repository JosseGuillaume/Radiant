let darkModeEnabled = false

function dark(){
    let body = document.getElementById("body-style")
    let texte = document.getElementById("entete")
    let bouton = document.getElementById("bouton")
    let paragraphe = document.getElementById("Créateur")
    let gras = document.querySelectorAll(".gras")

    if(darkModeEnabled == false){

        body.style.backgroundColor = "black"
        paragraphe.style.color = "white"
        gras.forEach(gras => gras.style.color = "white")
        texte.style.color = "white"
        bouton.innerText = "White Mode"
        darkModeEnabled = true

    }
    else {

        body.style.backgroundColor = "white"
        texte.style.color = "black"
        gras.forEach(gras => gras.style.color = "black")
        paragraphe.style.color = "black"
        bouton.innerText = "Dark Mode"

    }
    darkModeEnabled = !darkModeEnabled

    if(darkModeEnabled == true){
        darkModeEnabled = false
    }
    if(darkModeEnabled == false){
        darkModeEnabled = true
    }
}

affiche("Fabio", 3)

function affiche(message, nbFois){
    for(let i=1; i <= nbFois; i = i+1){
        console.log(message)
    }

    let aleatoire = Math.random();
    while(aleatoire < 0.5){
        console.log(message)
        aleatoire = Math.random();
    }
}

function demandeChiffre(){
    let a = prompt ("Donnez moi un premier chiffre")
    let b = prompt ("Donnez moi un deuxièmie chiffre")
    return [a,b]
}

function modifPage(result){

}



let perso = {
    nom : "Seth",
    hp : 17,
    degat : 3,
    vitesse : 2
}

let perso2 = {
    nom : "Torque",
    hp : 18,
    degat : 5,
    vitesse : 20
}

class Perso{
    constructor(nom, hp, degat, vitesse, pouvoir){
        this.hp = hp
        this.degat = degat;
        this.vitesse = vitesse;
    
    }
}

let Seth = new Perso ("Seth", 100, 12, 10);
let Toque = new Perso ("Torque", 150, 15, 20);

function attaque(perso, perso2){
    perso2.hp = perso2.hp - perso.degat
}

function combat(){

    let perso1 = Seth
    let perso2 = Torque
    let tmp = perso1

    while(perso1.hp > perso2.degat && perso2.hp > perso1.degat){
        attque(perso1, perso2)
        tmp = perso1
        perso1 = perso2
        perso2 = tmp
        console.log(perso1.nom + " a " + perso1.hp)
        console.log(perso2.nom + " a " + perso2.hp)
    }

    console.log( perso2.nom + " a gagné")
}

