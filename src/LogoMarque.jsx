// Recréation vectorielle du logo (pentagone + étoile) fournie par Tobie.
// L'original est un rendu photoréaliste (plaque métal, fond opaque) —
// inutilisable tel quel dans un header/favicon. Cette version SVG à fond
// transparent reprend le même tracé et la même palette (teal/or).
export function LogoMarque({ taille = 32 }) {
  return (
    <svg width={taille} height={taille} viewBox="0 0 100 100" aria-label="PENTALIGHTCODE">
      <path
        d="M50,10 L74.70,85.98 L10.06,39.02 L89.94,39.02 L25.30,85.98 Z"
        fill="none"
        stroke="#FBBF24"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path
        d="M50,10 L89.94,39.02 L74.70,85.98 L25.30,85.98 L10.06,39.02 Z"
        fill="none"
        stroke="#3DD9C7"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path
        d="M50,38 L63.31,47.67 L58.23,63.33 L41.77,63.33 L36.69,47.67 Z"
        fill="none"
        stroke="#3DD9C7"
        strokeWidth="3"
        strokeLinejoin="round"
      />
    </svg>
  );
}
