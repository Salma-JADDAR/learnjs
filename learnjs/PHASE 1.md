==============================
Fiche Méthode 1 : filter
==============================
-Ma définition personnelle:
La méthode filter permet de parcourir un tableau et de créer un nouveau tableau contenant uniquement les éléments qui respectent une condition donnée. Elle sert à sélectionner, trier ou éliminer des éléments selon un critère précis.

-Paramètres acceptés:
La méthode filter prend en paramètre une fonction de rappel (callback).
Cette fonction reçoit généralement :
     *l’élément courant du tableau
     *l’index de cet élément
     *le tableau complet
Dans la majorité des cas, on utilise seulement l’élément.

-Ce qu’elle retourne:
Elle retourne un nouveau tableau.
Ce tableau peut être plus petit, égal ou même vide, selon la condition appliquée.
Le tableau original n’est jamais modifié.

_Quand l’utiliser
On utilise filter lorsque :
    *on veut garder seulement certains éléments
    *on veut supprimer des valeurs inutiles
    *on veut travailler sur des données filtrées comme des utilisateurs actifs, des notes supérieures à une moyenne, des produits disponibles, etc.

-Ce qu’elle ne fait pas
  *Filter ne modifie pas les valeurs des éléments.
  *Filter ne retourne jamais un seul élément, toujours un tableau.
   *Filter ne change pas le tableau d’origine.

==============================
Fiche Méthode 2 : map
==============================
-Ma définition personnelle
La méthode map permet de transformer chaque élément d’un tableau en une nouvelle valeur. Elle applique une opération à tous les éléments sans exception.

-Paramètres acceptés
Map prend une fonction de rappel qui reçoit :
 *l’élément courant
  *l’index
  *le tableau
La fonction doit retourner une nouvelle valeur pour chaque élément.

-Ce qu’elle retourne
Elle retourne un nouveau tableau de même taille que le tableau d’origine.
Chaque élément du nouveau tableau correspond au résultat de la transformation.

-Quand l’utiliser
On utilise map lorsque :
  *on veut modifier la structure des données
   *on veut calculer une nouvelle valeur à partir de chaque élément
   *on veut extraire une propriété d’un objet
on veut formater des données avant affichage

-Ce qu’elle ne fait pas
  *Map ne supprime aucun élément.
  *Map ne change pas la taille du tableau.
  *Map ne modifie pas le tableau original.

==============================
Fiche Méthode 3 : reduce
==============================

-Ma définition personnelle
La méthode reduce permet de réduire tout un tableau en une seule valeur. Cette valeur peut être un nombre, un objet, un tableau ou tout autre type.

-Paramètres acceptés
Reduce prend :
 *une fonction de rappel avec un accumulateur et la valeur courante
 *une valeur initiale pour l’accumulateur
 *L’accumulateur garde le résultat intermédiaire à chaque étape.

-Ce qu’elle retourne
Elle retourne une seule valeur finale, calculée à partir de tous les éléments du tableau.

-Quand l’utiliser
On utilise reduce lorsque :
  *on veut calculer une somme ou un total
   *on veut compter des éléments
   *on veut regrouper des données
   *on veut transformer un tableau en objet

-Ce qu’elle ne fait pas
Reduce n’est pas faite pour filtrer directement.
Reduce peut devenir difficile à lire si elle est mal écrite.
Elle ne modifie pas le tableau original.

==============================
Fiche Méthode 4 : forEach
==============================

-Ma définition personnelle
La méthode forEach permet de parcourir un tableau pour exécuter une action sur chaque élément, sans créer un nouveau tableau.

-Paramètres acceptés
ForEach prend une fonction de rappel avec :
    *l’élément
    *l’index
     *le tableau

-Ce qu’elle retourne
ForEach ne retourne rien.
Elle renvoie toujours undefined.

-Quand l’utiliser
On utilise forEach lorsque :
   *on veut afficher des données
    *on veut modifier une variable externe
    *on veut envoyer des données
    *on veut exécuter une action sans transformation

-Ce qu’elle ne fait pas
ForEach ne permet pas de faire un return utile.
ForEach ne crée pas de nouveau tableau.
Elle n’est pas adaptée aux transformations de données.

==============================
Fiche Méthode 5 : indexOf
==============================

-Ma définition personnelle
La méthode indexOf permet de trouver la position de la première occurrence d’une valeur dans un tableau.

-Paramètres acceptés
Elle prend :
la valeur recherchée,éventuellement un index de départ

-Ce qu’elle retourne
Elle retourne l’index de l’élément trouvé ,et Si l’élément n’existe pas, elle retourne -1.

-Quand l’utiliser
On utilise indexOf lorsque :
  *on veut vérifier si un élément existe
   *on veut connaître sa position
   *on travaille avec des valeurs simples comme des nombres ou des chaînes

-Ce qu’elle ne fait pas
IndexOf ne fonctionne pas bien avec les objets.
Elle ne retourne qu’une seule position.

==============================
Fiche Méthode 6 : lastIndexOf
==============================

-Ma définition personnelle
La méthode lastIndexOf fonctionne comme indexOf mais cherche à partir de la fin du tableau.

-Paramètres acceptés
Elle prend :
la valeur recherchée
éventuellement un index de départ

-Ce qu’elle retourne
Elle retourne l’index de la dernière occurrence trouvée ou -1.

-Quand l’utiliser
On l’utilise lorsque :
   *un élément apparaît plusieurs fois
    *on veut connaître sa dernière position

-Ce qu’elle ne fait pas
Elle ne retourne pas toutes les positions.
Elle ne fonctionne pas avec des conditions complexes.

==============================
Fiche Méthode 7 : find
==============================

-Ma définition personnelle
La méthode find permet de retrouver le premier élément qui respecte une condition.

-Paramètres acceptés
Elle prend une fonction de rappel avec :
   *l’élément
   *l’index
   *le tableau

-Ce qu’elle retourne
Elle retourne l’élément trouvé.
Si aucun élément ne correspond, elle retourne undefined.

-Quand l’utiliser
On utilise find lorsque :
   *on cherche un seul élément précis
   *on travaille avec des objets
    *on veut arrêter la recherche dès le premier résultat

-Ce qu’elle ne fait pas
Find ne retourne pas un tableau.
Elle ne continue pas après avoir trouvé un élément.

============================== 
Fiche Méthode 8 : findIndex
============================= 

-Ma définition personnelle
La méthode findIndex permet de trouver l’index du premier élément qui respecte une condition.

-Paramètres acceptés
Elle prend une fonction de rappel avec :
  *l’élément
   *l’index
   *le tableau

-Ce qu’elle retourne
Elle retourne l’index de l’élément trouvé ou -1.

-Quand l’utiliser
On l’utilise lorsque :
   *on veut modifier ou supprimer un élément précis
   *on veut connaître la position avant d’agir

-Ce qu’elle ne fait pas
FindIndex ne retourne pas l’élément lui-même.
Elle s’arrête dès qu’un élément est trouvé.


==============================
Fiche Méthode 9 : includes
==============================

-Ma définition personnelle
La méthode includes permet de vérifier si un tableau ou une chaîne de caractères contient une valeur précise. Elle sert simplement à répondre à une question très claire : est-ce que cet élément existe ou non.
C’est une méthode de vérification, pas de transformation ni de recherche avancée.

-Paramètres acceptés
Includes accepte :
  *la valeur recherchée
  *éventuellement un index de départ pour commencer la recherche

-Elle peut être utilisée sur :
    *les tableaux
    *les chaînes de caractères (string)

-Ce qu’elle retourne :Includes retourne une valeur booléenne : true si l’élément existe ,et false s’il n’existe pas.
Elle ne retourne jamais l’index ni l’élément lui-même.

-Quand l’utiliser
On utilise includes lorsque :
  *on veut vérifier rapidement la présence d’un élément
   *on veut tester une condition dans un if
   *on veut savoir si un mot existe dans une phrase
  *on veut vérifier si une valeur est autorisée ou non


-Ce qu’elle ne fait pas
Includes ne retourne pas la position de l’élément.
Includes ne fonctionne pas avec des conditions complexes.
Includes ne remplace pas filter, find ou findIndex.
Includes ne modifie jamais le tableau ou la chaîne d’origine.