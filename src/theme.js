// Palette distincte du portfolio perso de Tobie (bleu) — PENTALIGHTCODE a
// sa propre identité, teal/cyan, cohérente avec "tech/sécurité pour
// l'Afrique" sans copier l'académie. Fond sombre permanent, même langage
// visuel minimaliste (cartes fines, couleur avec parcimonie).
export const COULEURS = {
  fond: "#0a0a0b",
  fondPanneau: "#131417",
  fondSurvol: "#1b1d21",
  bordure: "#ffffff17",
  bordureForte: "#ffffff2e",
  texte: "#f2f2f2",
  texteSecondaire: "#9a9aa2",
  texteTertiaire: "#6b6b74",
  accent: "#3DD9C7",
  accentSombre: "#0b1f1d",
};

export const carte = {
  background: COULEURS.fondPanneau,
  border: `1px solid ${COULEURS.bordure}`,
  borderRadius: 12,
  padding: 24,
};

export const bouton = {
  display: "inline-block",
  background: COULEURS.accent,
  color: "#06201c",
  border: "none",
  borderRadius: 8,
  padding: "12px 24px",
  fontWeight: 700,
  fontSize: "0.95em",
  cursor: "pointer",
  textDecoration: "none",
};

export const boutonSecondaire = {
  ...bouton,
  background: "transparent",
  color: COULEURS.texte,
  border: `1px solid ${COULEURS.bordureForte}`,
};
