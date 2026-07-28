

/* Gestion des quantités */
var ListeDesProduits = document.querySelectorAll(".card");
var PrixAffiche = document.querySelector(".total");
var TotalPrice = 0; // valeur initiale

function  MiseaJourPanier(){
    TotalPrice=0
    ListeDesProduits.forEach(p=>{
        var prixtext = p.querySelector(".unit-price");
        var Prix = Number(prixtext.textContent.replace("$", "").trim());
        var Qte = Number(p.querySelector(".quantity").textContent.trim());
        TotalPrice+=Prix*Qte
    })
    PrixAffiche.textContent = TotalPrice + " $";

    
}

ListeDesProduits.forEach((produit, index) => {
    var spanQte = produit.querySelector(".quantity");
    var qte = 0;

    // Bouton +
    produit.querySelector(".fas.fa-plus-circle").addEventListener("click", () => {
        qte++;
        spanQte.textContent = qte;
        MiseaJourPanier()
         
        
    });

    // Bouton -
    produit.querySelector(".fas.fa-minus-circle").addEventListener("click", () => {
        if (qte > 0) {
            qte--;
            spanQte.textContent = qte;
            MiseaJourPanier()
           
        }
    });

    // Bouton j'aime
    var Coeur= produit.querySelector(".fas.fa-heart")
        Coeur.addEventListener("click", () => {
        Coeur.classList.toggle("heart-red")
       
    });

     // Bouton supprimer du panier
    var Supprimer= produit.querySelector(".fas.fa-trash-alt")
        Supprimer.addEventListener("click", () => {
        qte=0;
        spanQte.textContent = qte;
        MiseaJourPanier()
       
    });
   
   
});
