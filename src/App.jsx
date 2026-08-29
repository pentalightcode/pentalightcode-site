import { COULEURS, carte, bouton, boutonSecondaire } from "./theme.js";
import { IconePlateforme } from "./IconePlateforme.jsx";
import { LogoMarque } from "./LogoMarque.jsx";

const EMAIL_CONTACT = "contact@pentalightcode.com";
const LIEN_LINKEDIN = "https://www.linkedin.com/in/tobie-amadou-046a0a388/";

const AUDIENCES = [
  {
    id: "clients",
    titre: "Vous êtes un client",
    texte: "Vous cherchez une solution numérique sécurisée — web, mobile, ou sur mesure — pensée pour les réalités locales.",
    cta: "Voir nos services",
    cible: "produits",
  },
  {
    id: "investisseurs",
    titre: "Vous êtes un investisseur",
    texte: "Vous voulez comprendre la vision, la traction et où va PENTALIGHTCODE.",
    cta: "Voir la vision",
    cible: "vision",
  },
  {
    id: "partenaires",
    titre: "Vous êtes un partenaire technique",
    texte: "Vous voulez collaborer sur la cybersécurité, l'IA, les systèmes embarqués ou la data science.",
    cta: "Nous contacter",
    cible: "contact",
  },
];

// Produits logiciels réels de PENTALIGHTCODE.
const PRODUITS_LOGICIELS = [
  {
    nom: "SmartLearn",
    description: "Assistant académique intelligent : transforme un chapitre de cours en explication claire, quiz interactifs et planning de révision personnalisé. Né au hackathon HackByIFRI.",
    lien: "https://smartlearn05.netlify.app",
  },
  {
    nom: "Vigie",
    description: "Application confidentielle de suivi d'échéances et de rappels — ne jamais rater une deadline importante.",
    lien: "https://vigie.pentalightcode.com",
  },
];

// Réalisations créatives — autre nature que les produits logiciels
// (démonstration de savoir-faire IA générative, pas un produit).
const REALISATIONS_CREATIVES = [
  {
    nom: "« Le prix d'un cœur divisé »",
    description: "Court-métrage réalisé avec l'IA pour un club — une démonstration de ce que l'IA générative rend possible en création audiovisuelle.",
    lien: "https://youtu.be/uVDIi6jbBWI",
  },
];

const PILIERS = [
  { nom: "Cybersécurité", description: "Anticiper les vulnérabilités avant qu'elles ne soient exploitées — une discipline à part entière, pas une case à cocher." },
  { nom: "Intelligence artificielle", description: "Au service des défis locaux, pas de la technologie pour elle-même." },
  { nom: "Systèmes embarqués", description: "Innovations matérielles robustes et optimisées." },
  { nom: "Data science", description: "Des données pour décider, pas seulement pour collecter." },
];

function scrollVers(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: "instant", block: "start" });
}

function Section({ id, children, style }) {
  return (
    <section id={id} style={{ padding: "80px 24px", scrollMarginTop: 70, ...style }}>
      <div style={{ maxWidth: 960, margin: "0 auto" }}>{children}</div>
    </section>
  );
}

function Etiquette({ children }) {
  return (
    <p style={{ fontSize: "0.78em", fontWeight: 600, textTransform: "uppercase", letterSpacing: 1, color: COULEURS.texteTertiaire, marginBottom: 16 }}>
      {children}
    </p>
  );
}

function GrilleProjets({ items }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 16 }}>
      {items.map((p) => (
        <div key={p.nom} style={carte}>
          <h3 style={{ margin: "0 0 8px 0" }}>{p.nom}</h3>
          <p style={{ color: COULEURS.texteSecondaire, fontSize: "0.9em", lineHeight: 1.5, margin: 0 }}>{p.description}</p>
          {p.lien && (
            <a href={p.lien} target="_blank" rel="noreferrer" style={{ color: COULEURS.accent, fontSize: "0.85em", display: "inline-block", marginTop: 10 }}>
              En savoir plus →
            </a>
          )}
        </div>
      ))}
    </div>
  );
}

export default function App() {
  return (
    <div style={{ background: COULEURS.fond, color: COULEURS.texte, minHeight: "100vh", fontFamily: "system-ui, -apple-system, sans-serif" }}>
      <style>{`
        /* Sans ça, le logo+nom (~183px) et les 3 liens du menu (~202px)
           ne tiennent pas côte à côte sous ~430px de large — ça fait
           déborder TOUTE la page horizontalement (aucun @media n'existait
           avant dans ce site, trouvé le 29/08 en testant sur téléphone). */
        @media (max-width: 480px) {
          .marque-texte { display: none; }
        }
      `}</style>
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 10,
          background: `${COULEURS.fond}ee`,
          backdropFilter: "blur(6px)",
          borderBottom: `1px solid ${COULEURS.bordure}`,
          padding: "14px 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <strong style={{ display: "flex", alignItems: "center", gap: 10, letterSpacing: "0.02em" }}>
          <LogoMarque taille={28} />
          <span className="marque-texte">PENTALIGHTCODE</span>
        </strong>
        <nav style={{ display: "flex", gap: 16, fontSize: "0.85em" }}>
          <button type="button" onClick={() => scrollVers("vision")} style={{ background: "none", border: "none", color: COULEURS.texteSecondaire, cursor: "pointer" }}>Vision</button>
          <button type="button" onClick={() => scrollVers("produits")} style={{ background: "none", border: "none", color: COULEURS.texteSecondaire, cursor: "pointer" }}>Produits</button>
          <button type="button" onClick={() => scrollVers("contact")} style={{ background: "none", border: "none", color: COULEURS.texteSecondaire, cursor: "pointer" }}>Contact</button>
        </nav>
      </header>

      {/* Héro */}
      <Section style={{ paddingTop: 100, textAlign: "center" }}>
        <p style={{ color: COULEURS.accent, fontSize: "0.85em", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 12 }}>
          Startup polyvalente
        </p>
        <h1 style={{ fontSize: "2.4em", lineHeight: 1.2, margin: "0 0 20px 0" }}>
          Des solutions numériques sécurisées, pensées pour l'Afrique
        </h1>
        <p style={{ fontSize: "1.15em", color: COULEURS.texteSecondaire, maxWidth: 640, margin: "0 auto 32px auto", lineHeight: 1.6 }}>
          PENTALIGHTCODE fusionne cybersécurité, intelligence artificielle, systèmes embarqués et data science pour
          répondre aux défis locaux — des innovations matérielles et logicielles robustes, sécurisées et optimisées.
        </p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <button type="button" onClick={() => scrollVers("produits")} style={{ ...bouton, border: "none" }}>Voir nos produits</button>
          <button type="button" onClick={() => scrollVers("contact")} style={boutonSecondaire}>Nous contacter</button>
        </div>
      </Section>

      {/* Navigation douce par audience */}
      <Section style={{ paddingTop: 0 }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 16 }}>
          {AUDIENCES.map((a) => (
            <div key={a.id} style={carte}>
              <h3 style={{ margin: "0 0 8px 0", fontSize: "1.05em" }}>{a.titre}</h3>
              <p style={{ color: COULEURS.texteSecondaire, fontSize: "0.9em", lineHeight: 1.5, margin: "0 0 16px 0" }}>{a.texte}</p>
              <button
                type="button"
                onClick={() => scrollVers(a.cible)}
                style={{ background: "none", border: "none", color: COULEURS.accent, fontWeight: 600, cursor: "pointer", padding: 0, fontSize: "0.9em" }}
              >
                {a.cta} →
              </button>
            </div>
          ))}
        </div>
      </Section>

      {/* Produits */}
      <Section id="produits">
        <Etiquette>Nos produits</Etiquette>
        <GrilleProjets items={PRODUITS_LOGICIELS} />

        <div style={{ marginTop: 48 }}>
          <Etiquette>Réalisations créatives</Etiquette>
          <GrilleProjets items={REALISATIONS_CREATIVES} />
        </div>
      </Section>

      {/* Vision / piliers */}
      <Section id="vision">
        <Etiquette>Pourquoi PENTALIGHTCODE</Etiquette>
        <p style={{ color: COULEURS.texteSecondaire, fontSize: "1.05em", lineHeight: 1.7, maxWidth: 720, marginBottom: 48 }}>
          Trop de solutions numériques utilisées en Afrique sont pensées ailleurs, pour d'autres réalités.
          PENTALIGHTCODE part du terrain : l'intelligence artificielle, les systèmes embarqués et la data science
          mis au service de problèmes concrets, avec la sécurité comme exigence de départ — pas une option ajoutée
          après coup.
        </p>
        <Etiquette>Nos domaines</Etiquette>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16 }}>
          {PILIERS.map((p) => (
            <div key={p.nom} style={carte}>
              <h3 style={{ margin: "0 0 8px 0", color: COULEURS.accent, fontSize: "1em" }}>{p.nom}</h3>
              <p style={{ color: COULEURS.texteSecondaire, fontSize: "0.9em", lineHeight: 1.5, margin: 0 }}>{p.description}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Contact */}
      <Section id="contact" style={{ textAlign: "center" }}>
        <p style={{ fontSize: "0.78em", fontWeight: 600, textTransform: "uppercase", letterSpacing: 1, color: COULEURS.texteTertiaire, marginBottom: 16 }}>
          Parlons-en
        </p>
        <h2 style={{ margin: "0 0 24px 0" }}>Une idée, un projet, une mission ?</h2>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <a href={`mailto:${EMAIL_CONTACT}`} style={{ ...bouton, display: "inline-flex", alignItems: "center", gap: 8 }}>
            <IconePlateforme label="Email" taille={18} /> Nous écrire
          </a>
          <a href={LIEN_LINKEDIN} target="_blank" rel="noreferrer" style={{ ...boutonSecondaire, display: "inline-flex", alignItems: "center", gap: 8 }}>
            <IconePlateforme label="LinkedIn" taille={18} /> LinkedIn
          </a>
        </div>
      </Section>

      <footer style={{ borderTop: `1px solid ${COULEURS.bordure}`, padding: "24px", textAlign: "center", color: COULEURS.texteTertiaire, fontSize: "0.82em" }}>
        © {new Date().getFullYear()} PENTALIGHTCODE — Bénin 🇧🇯
      </footer>
    </div>
  );
}
