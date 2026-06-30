function refuserCookies() {
  // Liste des textes courants sur les boutons de refus (à compléter)
  const textesRefus = [
    // --- Français ---
    "refuser", 
    "tout refuser",
    "refuser tout",
    "continuer sans accepter", 
    "je n'accepte rien",
    "interdire",
    "bloquer tout",
    "interdire tout",
    "continuer sans s'abonner", // Courant sur les sites de presse
    "non merci",
    "pas maintenant",
    "uniquement les cookies nécessaires",
    "cookies nécessaires uniquement",
    "continuer le site sans accepter",

    // --- Anglais (très fréquents) ---
    "reject", 
    "reject all", 
    "deny",
    "deny all",
    "decline",
    "decline all",
    "block cookies",
    "essential cookies only",
    "necessary only",
    "continue without accepting",
    "no thanks",
    "not now"
  ];

  // On récupère tous les boutons de la page
  const boutons = document.querySelectorAll("button, a, span");

  for (let bouton of boutons) {
    const texteBouton = bouton.innerText.trim().toLowerCase();
    
    // Si le texte du bouton correspond à un de nos mots-clés
    if (textesRefus.includes(texteBouton)) {
      console.log("Cookie bloqué ! Bouton cliqué :", bouton.innerText);
      bouton.click();
      afficherNotification("🍪 Cookies refusés automatiquement");
      return true; // On signale qu'on a trouvé et cliqué un bouton de refus direct
    }
  }

  return false; // Aucun bouton de refus direct trouvé
}

// Liste des textes typiques des boutons qui ouvrent le panneau de paramétrage
const textesGerer = [
  // --- Français ---
  "gérer les choix",
  "gérer mes choix",
  "paramétrer",
  "paramètres",
  "paramètres des cookies",
  "personnaliser",
  "personnaliser les cookies",
  "configurer",
  "configurer les cookies",
  "plus d'options",
  "voir les finalités",

  // --- Anglais ---
  "manage",
  "manage choices",
  "manage preferences",
  "manage cookies",
  "settings",
  "cookie settings",
  "customize",
  "customise",
  "more options",
  "preferences",
  "options"
];

// Liste des textes typiques du bouton de confirmation à l'intérieur du panneau
const textesConfirmer = [
  "enregistrer",
  "enregistrer mes choix",
  "valider",
  "valider mes choix",
  "confirmer",
  "confirmer mes choix",
  "appliquer",
  "sauvegarder",
  "ok",
  "save",
  "save choices",
  "save preferences",
  "confirm",
  "confirm choices",
  "apply",
  "submit preferences"
];

// État global pour n'afficher la notification qu'une seule fois par page
let notificationDejaAffichee = false;

// État global pour éviter de rouvrir le panneau de gestion en boucle
let panneauDejaOuvert = false;

function afficherNotification(message) {
  if (notificationDejaAffichee) return;
  notificationDejaAffichee = true;

  const notif = document.createElement("div");
  notif.textContent = message;
  notif.style.cssText = `
    position: fixed;
    bottom: 16px;
    right: 16px;
    z-index: 2147483647;
    background: #1f2937;
    color: #ffffff;
    padding: 10px 14px;
    border-radius: 8px;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    font-size: 13px;
    line-height: 1.3;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.25);
    opacity: 0;
    transform: translateY(8px);
    transition: opacity 0.25s ease, transform 0.25s ease;
    pointer-events: none;
    max-width: 260px;
  `;

  document.documentElement.appendChild(notif);

  // Petite animation d'apparition
  requestAnimationFrame(() => {
    notif.style.opacity = "1";
    notif.style.transform = "translateY(0)";
  });

  // Disparition automatique après 3 secondes
  setTimeout(() => {
    notif.style.opacity = "0";
    notif.style.transform = "translateY(8px)";
    setTimeout(() => notif.remove(), 300);
  }, 3000);
}

function ouvrirPanneauGestion() {
  if (panneauDejaOuvert) return false;

  const boutons = document.querySelectorAll("button, a, span");

  for (const bouton of boutons) {
    const texte = bouton.innerText.trim().toLowerCase();
    if (textesGerer.includes(texte)) {
      console.log("Panneau de gestion des cookies ouvert via :", bouton.innerText);
      bouton.click();
      panneauDejaOuvert = true;

      // On laisse le temps au panneau de s'afficher avant de le traiter
      setTimeout(traiterPanneauCookies, 600);
      return true;
    }
  }

  return false;
}

function traiterPanneauCookies() {
  // Étape 1 : peut-être qu'un "tout refuser" est apparu maintenant qu'on est dans le panneau
  if (refuserCookies()) return;

  // Étape 2 : sinon, on désactive manuellement tous les interrupteurs non verrouillés
  const interrupteurs = document.querySelectorAll(
    'input[type="checkbox"], [role="switch"]'
  );

  let auMoinsUnDesactive = false;

  for (const interrupteur of interrupteurs) {
    const estVerrouille =
      interrupteur.disabled ||
      interrupteur.getAttribute("aria-disabled") === "true" ||
      interrupteur.hasAttribute("disabled");

    // Les cookies "nécessaires" sont presque toujours verrouillés/désactivés : on n'y touche pas
    if (estVerrouille) continue;

    const estCoche =
      interrupteur.checked === true ||
      interrupteur.getAttribute("aria-checked") === "true";

    if (estCoche) {
      console.log("Interrupteur de cookie désactivé :", interrupteur);
      interrupteur.click();
      auMoinsUnDesactive = true;
    }
  }

  // Étape 3 : on clique sur le bouton de confirmation pour valider nos choix
  const boutons = document.querySelectorAll("button, a, span");
  for (const bouton of boutons) {
    const texte = bouton.innerText.trim().toLowerCase();
    if (textesConfirmer.includes(texte)) {
      console.log("Choix de cookies confirmés via :", bouton.innerText);
      bouton.click();
      afficherNotification("🍪 Cookies non essentiels désactivés");
      break;
    }
  }

  if (!auMoinsUnDesactive) {
    console.log("Aucun interrupteur désactivable trouvé dans le panneau.");
  }
}

function nettoyageForce() {
  // Seuil : on ne considère que les éléments qui couvrent une bonne partie de l'écran
  const surfaceEcran = window.innerWidth * window.innerHeight;
  const seuilCouverture = 0.5; // 50% de l'écran

  const tousLesElements = document.querySelectorAll("body *");
  let muraSupprime = false;

  for (const el of tousLesElements) {
    const style = window.getComputedStyle(el);

    // On cible uniquement les éléments "flottants" au-dessus du contenu
    const estFlottant = style.position === "fixed" || style.position === "sticky" || style.position === "absolute";
    if (!estFlottant) continue;

    const zIndex = parseInt(style.zIndex, 10) || 0;
    if (zIndex < 100) continue; // les murs de cookies ont presque toujours un z-index élevé

    const rect = el.getBoundingClientRect();
    const surfaceElement = rect.width * rect.height;
    if (surfaceElement < surfaceEcran * seuilCouverture) continue;

    // On évite de toucher à des éléments invisibles ou déjà masqués
    if (style.display === "none" || style.visibility === "hidden" || parseFloat(style.opacity) === 0) continue;

    console.log("Mur de cookies détecté et supprimé :", el);
    el.remove();
    muraSupprime = true;
  }

  if (muraSupprime) {
    debloquerDefilement();
  }
}

function debloquerDefilement() {
  // Les sites bloquent souvent le scroll via overflow:hidden sur html et/ou body,
  // ou via une hauteur/position fixe. On force le retour à la normale.
  for (const cible of [document.documentElement, document.body]) {
    cible.style.setProperty("overflow", "auto", "important");
    cible.style.setProperty("position", "static", "important");
    cible.style.setProperty("height", "auto", "important");
    cible.style.removeProperty("max-height");
  }
}

function supprimerFlou() {
  // En plus du voile, certains sites appliquent un filter: blur() directement
  // sur le body ou sur le conteneur de l'article pour le rendre illisible.
  const tousLesElements = document.querySelectorAll("body, body *");

  for (const el of tousLesElements) {
    const style = window.getComputedStyle(el);

    const aDuFlou = style.filter && style.filter.includes("blur");
    const aDuFlouArriere = style.backdropFilter && style.backdropFilter.includes("blur");

    if (aDuFlou) {
      el.style.setProperty("filter", "none", "important");
      console.log("Flou supprimé sur :", el);
    }
    if (aDuFlouArriere) {
      el.style.setProperty("backdrop-filter", "none", "important");
    }
  }

  // Certains sites mettent le flou via une classe CSS (ex: "blurred", "blur-content")
  // plutôt qu'en inline. On neutralise aussi ce cas au niveau global.
  if (!document.getElementById("anti-flou-style")) {
    const style = document.createElement("style");
    style.id = "anti-flou-style";
    style.textContent = `
      * {
        filter: none !important;
        -webkit-filter: none !important;
        backdrop-filter: none !important;
      }
    `;
    document.head.appendChild(style);
  }
}

// On lance les fonctions après un court instant pour laisser la popup charger
setTimeout(() => {
  const refuseDirect = refuserCookies();
  if (!refuseDirect) {
    ouvrirPanneauGestion();
  }
  nettoyageForce();
  supprimerFlou();
}, 1500);

// On observe aussi si de nouveaux éléments apparaissent (pour les popups tardives)
const observer = new MutationObserver(() => {
  const refuseDirect = refuserCookies();
  if (!refuseDirect) {
    ouvrirPanneauGestion();
  }
  nettoyageForce();
  supprimerFlou();
});
observer.observe(document.body, { childList: true, subtree: true });