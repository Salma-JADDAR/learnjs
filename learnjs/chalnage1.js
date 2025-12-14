//===================================
//FILTER

//Tableau
//Sélectionner les nombres pairs supérieurs à 5.
const nombres = [1, 4, 6, 7, 8, 10, 3];

const resultat = nombres.filter(n => n % 2 === 0 && n > 5);

console.log(resultat);
//String
//Supprimer tous les caractères qui ne sont pas des lettres.
const texte = "Js 2025 !@#";

const lettres = texte
  .split("")
  .filter(c => /[a-zA-Z]/.test(c))
  .join("");

console.log(lettres);
//object
//Garder les étudiants majeurs et admis.
const employes = {
  e1: { nom: "Ali", age: 30, salaire: 4000 },
  e2: { nom: "Sara", age: 22, salaire: 5000 },
  e3: { nom: "Omar", age: 28, salaire: 2500 }
};


const selection = Object.values(employes).filter(
  e => e.age >= 25 && e.salaire >= 3000
)[0];

console.log(selection);



//===================================
//MAP

//Tableau
//Doubler les nombres pairs uniquement.
const num = [1, 2, 3, 4];

const rts= nombres.map(n =>
  n % 2 === 0 ? n * 2 : n
);

console.log(rts);
//String
//Masquer tous les caractères sauf le premier et le dernier
const word = "programmation";

const masque = word
  .split("")
  .map((c, i, arr) => {
    if (i < 2 || i >= arr.length - 2) {
      return c;
    }
    return "*";
  })
  .join("");

console.log(masque);
//object
//Ajouter une propriété « mention » selon la note.
const etuds = {
  e1: { nom: "Ali", note: 15 },
  e2: { nom: "Sara", note: 9 }
};
const avecMention = Object.fromEntries(
  Object.entries(etuds).map(([key, e]) => [
    key,
    {
      ...e,
      mention: e.note >= 10 ? "Admis" : "Ajourné"
    }
  ])
);

console.log(avecMention);



//====================================
//REDUCE

//Tableau
//Calculer la moyenne.
const notes = [12, 14, 10];

const moyenne =
  notes.reduce((s, n) => s + n, 0) / notes.length;

console.log(moyenne);
//string
//Compter la fréquence de chaque lettre.
const mots = "hello";

const frequence = mots
  .split("")
  .reduce((acc, c) => {
    acc[c] = (acc[c] || 0) + 1;
    return acc;
  }, {});

console.log(frequence);
//objets
//Totaliser les prix par catégorie
const produits = {
  p1: { nom: "PC", prix: 5000, cat: "tech" },
  p2: { nom: "Souris", prix: 200, cat: "tech" },
  p3: { nom: "Livre", prix: 100, cat: "edu" }
};
const totalParCat = Object.values(produits).reduce((acc, p) => {
  acc[p.cat] = (acc[p.cat] || 0) + p.prix;
  return acc;
}, {});

console.log(totalParCat);



//====================================
//FOREACH

//Tableau
//Calculer une somme externe.
const numbers= [1, 2, 3];
let somme = 0;

nombres.forEach(n => {
  somme += n;
});

console.log(somme);
//String
//Afficher chaque caractère avec son index.
const mot = "js";

mot.split("").forEach((c, i) => {
  console.log(i, c);
});
//objets
//Modifier une propriété existante.
const users = {
  u1: { nom: "Ali", actif: false },
  u2: { nom: "Sara", actif: false }
};
Object.values(users).forEach(u => {
  u.actif = true;
});

console.log(users);



//====================================
//indexOf
//Tableau
//Trouver la position d’un nombre précis.
const arr = [5, 8, 12, 8, 3];

const ind = arr.indexOf(8);

console.log(ind);
//String
//Trouver la position de la première occurrence d’un caractère.
const str = "programmation";

const index = str.indexOf("m");

console.log(index);
//objets
//Vérifier si un id existe (via extraction).
const userss = {
  u1: { id: 1, nom: "Ali" },
  u2: { id: 2, nom: "Sara" }
};
const idss = Object.values(userss).map(u => u.id);

const trouve = idss.indexOf(2) !== -1;

console.log(trouve);



//====================================

//lastIndexOf

//Tableau
//Trouver la dernière occurrence d’une valeur.
const tab = [1, 3, 5, 3, 7];

const lasin = tab.lastIndexOf(3);

console.log(lasin);
//String
//Trouver la dernière position d’un caractère.
const strr = "javascript";

const derind = mot.lastIndexOf("a");

console.log(derind );
//objets
//Savoir si une valeur apparaît plusieurs fois.
const products = {
  p1: { cat: "tech" },
  p2: { cat: "edu" },
  p3: { cat: "tech" }
};
const categories = Object.values(products).map(p => p.cat);

const premiere = categories.indexOf("tech");
const derniere = categories.lastIndexOf("tech");

console.log(premiere !== derniere);




//====================================
//find

//Tableau
//Trouver le premier nombre supérieur à 10.
const tableau= [3, 7, 12, 5, 20];

const output = tableau.find(n => n > 10);

console.log(output);
//String
//Trouver la première voyelle.
const motss = "javascript";
const voyelles = ["a", "e", "i", "o", "u"];

const lettre = motss
  .split("")
  .find(c => voyelles.includes(c));

console.log(lettre);
//objets
//Trouver le premier étudiant admis.
const array = {
  e1: { nom: "Ali", note: 8 },
  e2: { nom: "Sara", note: 14 },
  e3: { nom: "Omar", note: 12 }
};
const admis = Object.values(rray).find(e => e.note >= 10);

console.log(admis);





//====================================
//findIndex

//Tableau
//Trouver l’index du premier nombre pair.
const i = [3, 5, 8, 7];

const o = i.findIndex(n => n % 2 === 0);

console.log(o);
//String
//Trouver l’index de la première consonne.
const ph = "aeioujs";

const findin = mot
  .split("")
  .findIndex(c => !"aeiou".includes(c));

console.log(findin);

//objets
//Trouver l’index d’un utilisateur inactif.
const inp = {
  u1: { nom: "Ali", actif: true },
  u2: { nom: "Sara", actif: false },
  u3: { nom: "Omar", actif: true }
};
const out = Object.values(inp).findIndex(u => !u.actif);

console.log(out);




//====================================
//INCLUDES

//Tableau
//Vérifier la présence d’une valeur autorisée.
const roles = ["admin", "user"];

const estAutorise = roles.includes("admin");

console.log(estAutorise);
//String
//Vérifier la présence d’un mot interdit.
const message = "bonjour tout le monde";

const interdit = message.includes("spam");

console.log(interdit);
//’objets
//Vérifier si un identifiant existe.
const employees = {
  e1: { id: 1 },
  e2: { id: 2 }
};
const ids = Object.values(employees).map(u => u.id);

const existe = ids.includes(2);

console.log(existe);



