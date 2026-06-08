const produits = [
    { id: 1, nom: "Riz", categorie: "Alimentaire", prix: 15000, stock: 10, disponible: true },
    { id: 2, nom: "Huile", categorie: "Alimentaire", prix: 1200, stock: 0, disponible: false },
    { id: 3, nom: "Savon", categorie: "Hygiène", prix: 500, stock: 25, disponible: true },
    { id: 4, nom: "Lait", categorie: "Alimentaire", prix: 1000, stock: 8, disponible: true },
    { id: 5, nom: "Shampoing", categorie: "Hygiène", prix: 2500, stock: 5, disponible: true }
];
const ajou = document.querySelector('.btn-ajou');
const recup = document.querySelector('.btn-recup');
const pdis = document.querySelector('.btn-pdis');
const prup = document.querySelector('.btn-prup');
const cher = document.querySelector('.btn-cherId');

const p = document.querySelector('.mesproduits');

function ajouterelement(parent, enfant) {
    parent.append(enfant);
}

function styliser(element, maval){
    element.style.cssText = maval;
}

function afficherElement() {
    produits.forEach(produit => {
        const nouveauProduits = document.createElement('div');
        // const maspan =document.createElement('span')
        nouveauProduits.innerHTML = `${produit.id} - ${produit.nom} - ${produit.categorie}- ${produit.prix} - ${produit.stock} : ${produit.disponible}`;
        nouveauProduits.style.fontSize = '24px';
        nouveauProduits.style.flex = 1;
        nouveauProduits.style.border = "1px solid grey";

        ajouterelement(p, nouveauProduits);

    });
};


function retourname() {
    produits.forEach(produit => {
        let names = [];
        names.push(produit.nom + ' ');
        const name = document.createElement('div');
        name.textContent = names.join('');
        name.style.fontSize = '24px';
        name.style.flex = 1;
        name.style.border = '1px solid whitesmoke';
        p.append(name);
    });
};

function produitsdisponibles() {
    let produit = produits.filter(
        function (p) {
            return p.disponible === true;
        });
    produit.forEach(pa => {
        const pdisp = document.createElement('div');
        pdisp.textContent = `${pa.id} - ${pa.nom} - ${pa.categorie}- ${pa.prix} - ${pa.stock} : ${pa.disponible}`;
        // pdisp.style.fontSize = '24px';
        // pdisp.style.flex = 1;
        // pdisp.style.cssText = "display: flex; font-size: 30px"
        // pdisp.style.border = "1px solid grey";
        ajouterelement(p, pdisp);
        styliser(pdisp,"background-color:red; font-size:24px;");

    });
};

function produitsrupture() {
    let produite = produits.filter(
        function (p) {
            return p.stock == 0;
        });
    produite.forEach(pa => {
        const prup = document.createElement('div');
        prup.textContent = `${pa.id} - ${pa.nom} - ${pa.categorie}- ${pa.prix} - ${pa.stock} : ${pa.disponible}`;
        prup.style.fontSize = '24px';
        prup.style.flex = 1;
        prup.style.border = "1px solid grey";
        ajouterelement(p, prup);

    });
};


function rechercherparid() {
    const ecrire = document.createElement('input');
    ecrire.type='number';
    ecrire.style.fontSize = '20px';
    ecrire.style.margin = '10px';
    ecrire.style.padding = '10px';
    ecrire.style.height = '50px';
    ecrire.style.width = '90%';
    ecrire.style.justifySelf = 'center';
    ecrire.style.borderRadius = '16px';
    ecrire.placeholder = 'Recherche  par ID'
    ajouterelement(p, ecrire);

      ecrire.addEventListener('input', function() {
        const idRecherche = ecrire.value;
        const produitTrouve = produits.find(produit => produit.id == idRecherche);

        if (produitTrouve) {
            p.style.justifySelf='center'
            p.textContent=""
            ajouterelement(p, produitTrouve.nom);

        }
    });

};

ajou.addEventListener('click', function (btnajou) {
    p.textContent = "";
    afficherElement();

});
recup.addEventListener('click', function (btnrecup) {
    p.textContent = "";
    retourname();

});
pdis.addEventListener('click', function (btnpdis) {
    p.textContent = "";
    produitsdisponibles();

});
prup.addEventListener('click', function (btnprup) {
    p.textContent = "";
    produitsrupture();

});
cher.addEventListener('click', function (btncherId) {
    p.textContent = "";
    rechercherparid();

});

