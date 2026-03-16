export default function Hero() {
  return (
    <section className="hero">
      <h1>HERO</h1>
      <h1>Bienvenue sur mon site</h1>
      <p>Découvrez notre sélection de produits cosmetique et accessoires tendance à prix accessibles.</p>
      <button
        className="hero-cta"
        onClick={() => document.getElementById('produits').scrollIntoView({ behavior: 'smooth' })}
      >
        Voir les produits →
      </button>
    </section>
  );
}