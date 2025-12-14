//phase1:

const produits = [
  { id: 1, nom: "Ordinateur", prix: 999, catégorie: "électronique", stock: 5 },
  { id: 2, nom: "T-shirt", prix: 25, catégorie: "vêtement", stock: 0 },
  { id: 3, nom: "Livre JS", prix: 35, catégorie: "livre", stock: 12 }
];

// 1. Trouve tous les produits en stock (stock > 0)
const enStock = produits.filter(p => p.stock > 0);
console.log("Produits en stock :", enStock);

// 2. Calcule le prix total de tous les produits
const totalPrix = produits.reduce((acc, p) => acc + p.prix, 0);
console.log("Prix total :", totalPrix);

// 3. Crée un tableau des noms de produits en majuscules
const nomsMaj = produits.map(p => p.nom.toUpperCase());
console.log("Noms en majuscules :", nomsMaj);

// 4. Vérifie si tous les produits coûtent plus de 20€
const tousPlus20 = produits.every(p => p.prix > 20);
console.log("Tous les produits > 20€ :", tousPlus20);

// 5. Trouve le produit avec l’id 2
const produitId2 = produits.find(p => p.id === 2);
console.log("Produit avec id 2 :", produitId2);

// 6. Ajoute un nouveau produit à la fin
produits.push({ id: 4, nom: "Casque", prix: 50, catégorie: "électronique", stock: 7 });
console.log("Après ajout :", produits);

// 7. Enlève le premier produit
produits.shift();
console.log("Après suppression du premier :", produits);

// 8. Trie les produits par prix (croissant)
produits.sort((a, b) => a.prix - b.prix);
console.log("Produits triés par prix :", produits);


//phase2

const panier = [];
const catalogue = [
  { id: "A1", nom: "Pomme", prix: 1.5, promo: false },
  { id: "A2", nom: "Banane", prix: 2, promo: true },
  { id: "B1", nom: "Lait", prix: 3.5, promo: false }
];

//  Ajouter un produit au panier
function ajouterAuPanier(idProduit, quantite) {
  // Trouver le produit dans le catalogue
  const produit = catalogue.find(p => p.id === idProduit);
  if (!produit) {
    console.log("Produit non trouvé !");
    return;
  }
  
  // Vérifier si le produit est déjà dans le panier
  const existant = panier.find(p => p.id === idProduit);
  if (existant) {
    existant.quantite += quantite; 
  } else {
    panier.push({ ...produit, quantite }); 
  }
}

// Calculer le total du panier
function calculerTotal() {
  return panier.reduce((total, p) => total + p.prix * p.quantite, 0);
}

// Appliquer une promotion de 10% sur les produits en promo
function appliquerPromotion() {
  panier.forEach(p => {
    if (p.promo) {
      p.prix = p.prix * 0.9; 
    }
  });
}

// Trouver les produits dont le prix est supérieur à un seuil
function produitsChers(seuil) {
  return panier.filter(p => p.prix > seuil);
}

// Vider le panier
function viderPanier() {
  panier.length = 0; // méthode simple pour vider un tableau
}

