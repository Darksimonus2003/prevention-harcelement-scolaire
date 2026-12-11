
// MENU DE NAVIGATION

const menuButton = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

menuButton.addEventListener("click", () => {
  const ouvert = menuButton.getAttribute("aria-expanded") === "true";

  menuButton.setAttribute("aria-expanded", String(!ouvert));
  navigation.classList.toggle("open", !ouvert);
});

// Fermer le menu après avoir choisi une rubrique

navigation.querySelectorAll("a").forEach(lien => {
  lien.addEventListener("click", () => {
    navigation.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});


// ONGLET : ELEVE, PARENT, TEMOIN

const boutons = document.querySelectorAll(".tab");
const contenus = document.querySelectorAll(".tab-content");

boutons.forEach(bouton => {
  bouton.addEventListener("click", () => {

    // Désactiver tous les boutons
    boutons.forEach(element => {
      element.classList.remove("active");
    });

    // Masquer tous les contenus
    contenus.forEach(contenu => {
      contenu.classList.remove("active");
      contenu.hidden = true;
    });

    // Activer le bouton sélectionné
    bouton.classList.add("active");

    // Afficher le bon contenu
    const identifiant = bouton.dataset.tab;
    const contenuActif = document.getElementById(identifiant);

    contenuActif.hidden = false;
    contenuActif.classList.add("active");
  });
});
