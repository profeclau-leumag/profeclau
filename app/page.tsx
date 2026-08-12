import Link from "next/link";

const lessons = [
  {
    number: "01",
    title: "¿Qué lado es cuál?",
    description: "Reconoce hipotenusa, cateto opuesto y cateto adyacente aunque cambie el ángulo de referencia.",
    href: "/lecciones/lados-triangulo",
    status: "available",
    time: "15–20 min",
  },
  {
    number: "02",
    title: "¿Qué permanece?",
    description: "Explora triángulos semejantes y descubre qué ocurre con las razones entre sus lados.",
    status: "soon",
    time: "Próximamente",
  },
  {
    number: "03",
    title: "Descubriendo la tangente",
    description: "Construye el significado de la tangente antes de usarla para calcular.",
    status: "soon",
    time: "Próximamente",
  },
];

export default function HomePage() {
  return (
    <main className="site-shell">
      <nav className="topbar">
        <Link className="brand" href="/" aria-label="Proyecto Trig, inicio">
          <span className="brand-mark">△</span>
          <span>Proyecto Trig</span>
        </Link>
        <span className="beta-pill">PILOTO</span>
      </nav>

      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">Trigonometría · 2° Medio</span>
          <h1>Aprende entendiendo<br />lo que estás haciendo.</h1>
          <p>
            Una ruta corta de actividades interactivas para construir las razones trigonométricas paso a paso,
            sin partir memorizando fórmulas.
          </p>
          <Link className="primary-button" href="/lecciones/lados-triangulo">
            Empezar primera lección <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="hero-visual" aria-hidden="true">
          <div className="hero-grid" />
          <svg viewBox="0 0 440 340" role="img">
            <path className="hero-triangle" d="M92 273 L351 273 L351 77 Z" />
            <path className="hero-angle" d="M123 273 A31 31 0 0 1 117 250" />
            <rect className="hero-right-angle" x="329" y="251" width="22" height="22" />
            <text x="205" y="306">adyacente</text>
            <text x="370" y="180">opuesto</text>
            <text x="195" y="160" transform="rotate(-37 195 160)">hipotenusa</text>
            <text className="hero-alpha" x="130" y="260">α</text>
          </svg>
        </div>
      </section>

      <section className="lesson-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Ruta inicial</span>
            <h2>Razones trigonométricas desde cero</h2>
          </div>
          <p>Primero reconocemos relaciones; después les ponemos nombre y las usamos para resolver problemas.</p>
        </div>

        <div className="lesson-grid">
          {lessons.map((lesson) => {
            const content = (
              <>
                <div className="lesson-card-top">
                  <span className="lesson-number">{lesson.number}</span>
                  <span className={`lesson-status ${lesson.status}`}>{lesson.time}</span>
                </div>
                <h3>{lesson.title}</h3>
                <p>{lesson.description}</p>
                <span className="lesson-action">
                  {lesson.status === "available" ? "Entrar a la lección →" : "En construcción"}
                </span>
              </>
            );

            return lesson.href ? (
              <Link className="lesson-card active-card" href={lesson.href} key={lesson.number}>
                {content}
              </Link>
            ) : (
              <article className="lesson-card disabled-card" key={lesson.number}>
                {content}
              </article>
            );
          })}
        </div>
      </section>

      <footer className="footer-note">
        <strong>Versión piloto.</strong> No solicita nombres ni cuentas. El progreso se guarda únicamente en este dispositivo.
      </footer>
    </main>
  );
}
