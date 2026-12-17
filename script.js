
/* =========================================
   1. GESTION DES LANGUES
========================================= */

let currentLanguage = "fr";

const languageButton = document.getElementById("language-button");

function translatePage(language) {

    currentLanguage = language;

    // Traduction de tous les éléments bilingues
    document.querySelectorAll("[data-fr][data-en]").forEach(element => {

        const translatedText = element.getAttribute(
            language === "en" ? "data-en" : "data-fr"
        );

        element.textContent = translatedText;

    });

    // Mise à jour de la langue du document
    document.documentElement.lang = language;

    // Le bouton affiche la langue vers laquelle on peut basculer
    languageButton.textContent = language === "fr" ? "EN" : "FR";

    // Mise à jour du texte accessible du menu
    updateMenuAccessibility();

}


// Changement de langue au clic
languageButton.addEventListener("click", () => {

    const newLanguage = currentLanguage === "fr" ? "en" : "fr";

    translatePage(newLanguage);

});


/* =========================================
   2. MENU MOBILE
========================================= */

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

function updateMenuAccessibility() {

    const isOpen = navLinks.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.setAttribute(
        "aria-label",
        currentLanguage === "fr"
            ? (isOpen ? "Fermer le menu" : "Ouvrir le menu")
            : (isOpen ? "Close menu" : "Open menu")
    );

    menuToggle.textContent = isOpen ? "×" : "☰";

}


// Ouverture et fermeture du menu
menuToggle.addEventListener("click", () => {

    navLinks.classList.toggle("active");

    updateMenuAccessibility();

});


// Fermeture du menu après sélection d'un lien
navLinks.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

        updateMenuAccessibility();

    });

});


/* =========================================
   3. OUVERTURE DES GALERIES
========================================= */

function openGallery(id) {

    const gallery = document.getElementById(id);

    if (!gallery) {
        return;
    }

    gallery.classList.add("active");

    document.body.style.overflow = "hidden";

}


// Fermeture d'une galerie
function closeGallery(id) {

    const gallery = document.getElementById(id);

    if (!gallery) {
        return;
    }

    gallery.classList.remove("active");

    updateBodyScroll();

}


/* =========================================
   4. FERMETURE EN CLIQUANT À L'EXTÉRIEUR
========================================= */

document.querySelectorAll(".gallery-modal").forEach(modal => {

    modal.addEventListener("click", event => {

        if (event.target === modal) {

            modal.classList.remove("active");

            updateBodyScroll();

        }

    });

});


/* =========================================
   5. AGRANDISSEMENT DES IMAGES
========================================= */

const imageViewer = document.getElementById("image-viewer");
const viewerImage = document.getElementById("viewer-image");
const viewerClose = document.getElementById("viewer-close");


// Ouverture d'une image en grand
document.querySelectorAll(".gallery-images img").forEach(image => {

    image.addEventListener("click", () => {

        viewerImage.src = image.src;
        viewerImage.alt = image.alt;

        imageViewer.classList.add("active");

        document.body.style.overflow = "hidden";

    });

});


// Fermeture du visualiseur
function closeImageViewer() {

    imageViewer.classList.remove("active");

    viewerImage.src = "";

    updateBodyScroll();

}


viewerClose.addEventListener("click", closeImageViewer);


// Fermeture en cliquant à l'extérieur de l'image
imageViewer.addEventListener("click", event => {

    if (event.target === imageViewer) {

        closeImageViewer();

    }

});


/* =========================================
   6. GESTION DU DÉFILEMENT DE LA PAGE
========================================= */

function updateBodyScroll() {

    const galleryIsOpen =
        document.querySelector(".gallery-modal.active") !== null;

    const imageIsOpen =
        imageViewer.classList.contains("active");

    if (galleryIsOpen || imageIsOpen) {

        document.body.style.overflow = "hidden";

    } else {

        document.body.style.overflow = "";

    }

}


/* =========================================
   7. FERMETURE AVEC LA TOUCHE ÉCHAP
========================================= */

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        // Fermer le visualiseur d'image
        closeImageViewer();

        // Fermer toutes les galeries ouvertes
        document.querySelectorAll(".gallery-modal.active").forEach(modal => {

            modal.classList.remove("active");

        });

        updateBodyScroll();

    }

});


/* =========================================
   8. ANNÉE AUTOMATIQUE DANS LE FOOTER
========================================= */

// Mettre à jour l'année si elle change
const footerText = document.querySelector(".footer p");

if (footerText) {

    const currentYear = new Date().getFullYear();

    footerText.setAttribute(
        "data-fr",
        `© ${currentYear} Vigo Ogoudeyi. Tous droits réservés.`
    );

    footerText.setAttribute(
        "data-en",
        `© ${currentYear} Vigo Ogoudeyi. All rights reserved.`
    );

    translatePage(currentLanguage);

}


/* =========================================
   9. INITIALISATION
========================================= */

// Langue française au démarrage
translatePage("fr");

// État initial du menu
updateMenuAccessibility();
