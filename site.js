/* Shared English/French copy for the purchase-focused refresh. */
Object.assign(copy.en, {
  pageTitle: "Pinaura — Keep the screenshot. Keep your focus.",
  eyebrow: "A little more focus. A lot less switching.",
  heroTitle: "Keep the screenshot. Keep your focus.",
  heroCopy: "Capture the detail you need and keep it above your apps. Mark it up, copy its text, or record an explanation—all with Pinaura for Windows.",
  storeCta: "Get Pinaura for Windows",
  priceShort: "See local price in Microsoft Store", purchaseShort: "One-time purchase. No subscription.",
  regionNote: "Price and availability vary by region. Microsoft Store shows your final price.",
  pinTitle: "For the moments between windows.",
  pinCopy: "A number to check. Feedback to explain. A reference to keep close. Give the useful part of your screen a place beside your work.",
  pinCard1Title: "Keep the answer in sight.", pinCard1Copy: "Pin figures, instructions, or a reference beside your document. Read and work without switching back and forth.",
  pinCard2Title: "Show exactly what you mean.", pinCard2Copy: "Point to the problem, highlight the change, and add a short note. Copy your marked-up screenshot into the conversation.",
  pinCard3Title: "Skip the retyping.", pinCard3Copy: "Copy text or tables from a screenshot. Search recognized text in your local library when you need the capture again.",
  trustTitle: "A place for your everyday references.", trustCopy: "Keep the information you need beside the work you are doing.",
  trust1: "Writing and studying: keep source material, formulas, and instructions beside your notes.",
  trust2: "Spreadsheets and reports: keep figures and reference tables visible while you work.",
  trust3: "Support and feedback: point out the problem with a marked-up screenshot or a recording.",
  trust4: "Teaching and explaining: keep examples in view and show each step clearly.",
  privacyTitle: "Your captures stay yours.",
  privacyCopy1: "Screenshots, recordings, and recognized text stay on your computer. Pinaura keeps your library local.",
  faqDifferentQ: "Why use Pinaura for screenshots?",
  faqDifferentA: "Pinaura turns a capture into a floating reference above your other apps. Keep figures or instructions visible, annotate directly on the capture, copy text from it, and find it again in your local library.",
  faqPurchaseA: "Pinaura is a one-time purchase in Microsoft Store, with no subscription. The Store shows the price for your region. There is currently no free trial. For organizational licensing, contact info@pinaura.app.",
  finalTitle: "Keep your next good idea in view.", finalCopy: "Capture, pin, annotate, and record. One purchase.",
  individualTitle: "Pinaura for Windows", individualCopy: "Includes screenshot capture, pinning, annotations, text extraction, the local library, and screen recording.",
  enterpriseTitle: "Bringing Pinaura to your team?", enterpriseCopy: "Get in touch about volume licensing, managed deployment, or questions about using Pinaura at work.", enterpriseCta: "Talk to us"
});
Object.assign(copy.fr, {
  pageTitle: "Pinaura — Gardez la capture. Gardez le fil.",
  eyebrow: "Plus de concentration. Moins d’allers-retours.",
  heroTitle: "Gardez la capture. Gardez le fil.",
  heroCopy: "Capturez le détail utile et gardez-le au-dessus de vos applications. Annotez-le, copiez son texte ou enregistrez une explication avec Pinaura pour Windows.",
  storeCta: "Obtenir Pinaura pour Windows",
  priceShort: "Voir le prix dans le Microsoft Store", purchaseShort: "Achat unique. Sans abonnement.",
  regionNote: "Le prix et la disponibilité varient selon la région. Le Microsoft Store indique le prix final.",
  pinTitle: "Pour tout ce qui se passe entre deux fenêtres.",
  pinCopy: "Un chiffre à vérifier. Un retour à expliquer. Une référence à garder près de vous. Faites une place à l’information utile, juste à côté de votre travail.",
  pinCard1Title: "Gardez la réponse sous les yeux.", pinCard1Copy: "Épinglez des chiffres, des consignes ou une référence à côté de votre document. Lisez et travaillez sans changer de fenêtre sans arrêt.",
  pinCard2Title: "Montrez exactement ce que vous voulez dire.", pinCard2Copy: "Pointez le problème, surlignez le changement et ajoutez une note. Copiez la capture annotée dans la conversation.",
  pinCard3Title: "Évitez de tout retaper.", pinCard3Copy: "Copiez le texte ou les tableaux d’une capture. Retrouvez ensuite la capture grâce au texte reconnu dans votre bibliothèque locale.",
  trustTitle: "Une place pour vos références du quotidien.", trustCopy: "Gardez l’information utile à côté du travail en cours.",
  trust1: "Rédaction et études : gardez les sources, formules et consignes à côté de vos notes.",
  trust2: "Tableurs et rapports : gardez les chiffres et les tableaux de référence visibles.",
  trust3: "Soutien et commentaires : montrez le problème avec une capture annotée ou un enregistrement.",
  trust4: "Enseignement et explications : gardez les exemples visibles et montrez chaque étape.",
  privacyTitle: "Vos captures restent chez vous.", privacyCopy1: "Captures, enregistrements et texte reconnu restent sur votre ordinateur. Votre bibliothèque Pinaura est locale.",
  faqDifferentQ: "Pourquoi utiliser Pinaura pour mes captures ?",
  faqDifferentA: "Pinaura transforme une capture en référence flottante au-dessus de vos applications. Gardez les chiffres ou les consignes visibles, annotez la capture, copiez son texte et retrouvez-la dans votre bibliothèque locale.",
  faqPurchaseA: "Pinaura est vendu par le Microsoft Store en un seul achat, sans abonnement. Le Store indique le prix de votre région. Aucun essai gratuit n’est offert actuellement. Pour les licences d’organisation, écrivez à info@pinaura.app.",
  finalTitle: "Gardez votre prochaine bonne idée en vue.", finalCopy: "Capturez, épinglez, annotez et enregistrez. Un seul achat.",
  individualTitle: "Pinaura pour Windows", individualCopy: "Comprend les captures, l’épinglage, les annotations, l’extraction de texte, la bibliothèque locale et l’enregistrement d’écran.",
  enterpriseTitle: "Pinaura pour votre équipe ?", enterpriseCopy: "Contactez-nous pour les licences en volume, le déploiement géré ou vos questions sur l’utilisation au travail.", enterpriseCta: "Nous contacter"
});

// GitHub Pages cannot read a visitor's Store market. Use the browser's region
// only for prices confirmed in Partner Center; otherwise defer to the Store.
const confirmedMarketPrices = {
  CA: { en: "CAD $3.99", fr: "3,99 $ CA" }
};

function preferredBrowserMarket() {
  const locales = navigator.languages?.length ? navigator.languages : [navigator.language];
  for (const locale of locales) {
    try {
      const market = new Intl.Locale(locale).region;
      if (market) return market.toUpperCase();
    } catch (_) {}
  }
  return "";
}

const preferredMarket = preferredBrowserMarket();

function updateRegionalPrice(lang) {
  const price = confirmedMarketPrices[preferredMarket];
  const label = price ? price[lang] : copy[lang].priceShort;
  const note = price
    ? (lang === "fr"
      ? "Prix canadien. Le Microsoft Store indique le prix final selon votre compte et votre région."
      : "Canadian price. Microsoft Store shows the final price for your account and region.")
    : copy[lang].regionNote;
  document.querySelectorAll('[data-i18n="priceShort"]').forEach(node => { node.textContent = label; });
  document.querySelectorAll('[data-i18n="regionNote"]').forEach(node => { node.textContent = note; });
  document.querySelectorAll('.purchase-price').forEach(node => {
    node.classList.toggle('local-price-fallback', !price);
  });
}

// The Store chooses its own market from the customer's account and location.
const originalSetLang = setLang;
setLang = function(lang) {
  originalSetLang(lang);
  document.querySelectorAll('[data-store-link]').forEach(link => {
    link.href = 'https://apps.microsoft.com/detail/9mwc18hxhgcz';
    link.setAttribute('aria-label', lang === 'fr' ? 'Voir Pinaura dans le Microsoft Store' : 'View Pinaura in Microsoft Store');
  });
  document.querySelector('.skip-link').textContent = lang === 'fr' ? 'Aller au contenu' : 'Skip to content';
  document.querySelectorAll('.lang button').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.lang === lang)));
  updateRegionalPrice(lang);
};
setLang(currentLang);

document.querySelectorAll('img').forEach(image => {
  if (!image.closest('.nav')) { image.loading = 'lazy'; image.decoding = 'async'; }
});

// The clickable bounds come from the same Qt render as the pictured toolbar.
const annotationDescriptions = {
  normal: ["Move", "Move or resize the pinned screenshot.", "Déplacer", "Déplacez ou redimensionnez la capture épinglée."],
  lock: ["Lock", "Prevent the pinned screenshot from moving while you annotate.", "Verrouiller", "Immobilisez la capture épinglée pendant que vous l’annotez."],
  clear_annotations: ["Clear annotations", "Remove all markup from the screenshot.", "Effacer les annotations", "Supprimez toutes les annotations de la capture."],
  highlight: ["Highlighter", "Emphasize text or figures while keeping them readable.", "Surligneur", "Faites ressortir le texte ou les chiffres tout en les gardant lisibles."],
  draw: ["Pen", "Draw freehand on the screenshot.", "Crayon", "Dessinez à main levée sur la capture."],
  erase: ["Eraser", "Remove individual marks.", "Gomme", "Effacez des annotations une à une."],
  line: ["Line", "Draw a straight line between two points.", "Ligne", "Tracez une ligne droite entre deux points."],
  arrow: ["Arrow", "Point to a specific detail.", "Flèche", "Pointez un détail précis."],
  rectangle: ["Rectangle", "Draw a box around a detail.", "Rectangle", "Encadrez un détail."],
  ellipse: ["Ellipse", "Circle an area of the screenshot.", "Ellipse", "Entourez une zone de la capture."],
  text: ["Text", "Add a label directly to the screenshot.", "Texte", "Ajoutez un libellé directement sur la capture."],
  callout: ["Callout", "Attach a note to the detail it describes.", "Bulle", "Reliez une note au détail qu’elle décrit."],
  number: ["Numbered steps", "Mark the order of actions in a walkthrough.", "Étapes numérotées", "Indiquez l’ordre des actions dans un guide."],
  eyedropper: ["Eyedropper", "Use a color sampled from the screenshot.", "Pipette", "Prélevez une couleur dans la capture."],
  blur: ["Redact", "Pixelate a detail or cover it with a solid color.", "Masquer", "Pixellisez un détail ou recouvrez-le d’une couleur unie."],
  crop: ["Crop", "Trim the screenshot to the area you need.", "Recadrer", "Recadrez la capture sur la zone utile."],
  stitch: ["Stitch", "Extend the screenshot with another capture.", "Assembler", "Agrandissez la capture en y ajoutant une autre image."],
  retake_larger: ["Retake", "Capture a larger area around the existing screenshot.", "Reprendre", "Capturez une zone plus grande autour de la capture existante."],
  quick_ocr: ["Recognize text", "Select and copy text or review a table from the screenshot.", "Reconnaître le texte", "Sélectionnez et copiez du texte ou révisez un tableau extrait de la capture."],
  edit_screenshot_text: ["Edit screenshot text", "Replace text within the screenshot.", "Modifier le texte", "Remplacez du texte dans la capture."],
  simplify_screenshot: ["Simplify screenshot", "Cover distracting details with clean shapes.", "Simplifier la capture", "Recouvrez les détails superflus avec des formes simples."],
  drag_share: ["Drag to share", "Drag the finished screenshot into another app.", "Glisser pour partager", "Glissez la capture terminée dans une autre application."],
};

const annotationTarget = document.querySelector(".annotation-bar-target");
if (annotationTarget && typeof annotationToolbar !== "undefined") {
  const annotationName = document.getElementById("annotation-name");
  const annotationDescription = document.getElementById("annotation-description");
  let activeAnnotation = "arrow";
  const {width, height, bounds} = annotationToolbar;
  const {style} = annotationTarget;
  style.aspectRatio = `${width} / ${height}`;
  const annotationButtons = new Map();
  for (const [key, [x, y, w, h]] of Object.entries(bounds)) {
    if (!annotationDescriptions[key]) continue;
    const button = document.createElement("button");
    button.type = "button";
    button.className = "annotation-hotspot";
    Object.assign(button.style, {
      left: `${x / width * 100}%`, top: `${y / height * 100}%`,
      width: `${w / width * 100}%`, height: `${h / height * 100}%`,
    });
    const select = () => {
      if (activeAnnotation === key) return;
      activeAnnotation = key;
      syncAnnotationTools();
    };
    button.addEventListener("pointerenter", select);
    button.addEventListener("focus", select);
    button.addEventListener("click", select);
    annotationTarget.append(button);
    annotationButtons.set(key, button);
  }

  function syncAnnotationTools() {
    const offset = currentLang === "fr" ? 2 : 0;
    for (const [key, button] of annotationButtons) {
      button.setAttribute("aria-label", annotationDescriptions[key][offset]);
      button.setAttribute("aria-pressed", String(key === activeAnnotation));
    }
    const selected = annotationDescriptions[activeAnnotation];
    annotationName.textContent = selected[offset];
    annotationDescription.textContent = selected[offset + 1];
  }

  document.querySelectorAll(".lang button").forEach(button => button.addEventListener("click", syncAnnotationTools));
  syncAnnotationTools();
}
