const focusCards = [
  { number: "01", title: "MEDICAL KNOWLEDGE", text: "Building a strong foundation through the study of medicine, evidence and clinical concepts." },
  { number: "02", title: "CLINICAL LEARNING", text: "Growing through academic learning and clinical exposure as part of medical education." },
  { number: "03", title: "PATIENT-FIRST THINKING", text: "Keeping empathy, responsibility and clear communication at the centre of the medical journey." },
];

const values = ["Curiosity", "Discipline", "Empathy", "Responsibility"];

export default function Home() {
  return (
    <main>
      <div className="ambient" aria-hidden="true" />
      <nav className="nav">
        <a className="brand" href="#home"><span className="brand-mark">A</span><span>RAJVARDHAN<span className="gold">.</span></span></a>
        <div className="nav-links"><a href="#about">PROFILE</a><a href="#journey">JOURNEY</a><a href="#focus">FOCUS</a><a href="#contact">CONNECT</a></div>
        <span className="status"><i /> MEDICAL STUDENT</span>
      </nav>

      <section className="hero" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="line" /> THE NEXT GENERATION OF CARE</div>
          <p className="pretitle">FOURTH-YEAR MBBS STUDENT</p>
          <h1>RAJVARDHAN<br/><span>SUSHIL HUMBE</span></h1>
          <p className="hero-sub">A journey shaped by science, service and the responsibility to care.</p>
          <div className="hero-meta"><span className="meta-icon">✚</span><span>GOVERNMENT MEDICAL COLLEGE<br/><b>PARBHANI, MAHARASHTRA</b></span></div>
          <div className="hero-actions"><a className="btn btn-primary" href="#about">EXPLORE PROFILE <span>↗</span></a><a className="btn btn-ghost" href="#journey">MY JOURNEY</a></div>
        </div>
        <div className="hero-visual">
          <div className="orbit orbit-one" /><div className="orbit orbit-two" />
          <div className="photo-frame"><img src="/images/rajvardhan-profile.webp" alt="Portrait of Rajvardhan Sushil Humbe" /></div>
          <div className="photo-glow" />
          <div className="photo-tag"><span>IDENTITY</span><b>RSH // MBBS</b></div>
          <div className="side-label">COURAGE · KNOWLEDGE · SERVICE</div>
          <div className="arc-reactor"><span>✚</span></div>
        </div>
        <div className="hero-bottom"><span>01 / PROFILE INITIATED</span><span>SCIENCE × HUMANITY</span><a href="#about">SCROLL TO EXPLORE ↓</a></div>
      </section>

      <section className="intro section" id="about">
        <div className="section-kicker">01 — THE PERSON BEHIND THE PURPOSE</div>
        <div className="intro-grid">
          <h2>Medicine is<br/><em>knowledge</em><br/>put into service.</h2>
          <div className="intro-text"><p className="lead">I’m Rajvardhan Sushil Humbe, currently pursuing my fourth year of MBBS at Government Medical College, Parbhani.</p><p>This portfolio is a snapshot of my medical journey — the learning, discipline and sense of responsibility that continue to shape my path in medicine.</p><div className="signature">RAJVARDHAN S. HUMBE <span>— MEDICAL STUDENT</span></div></div>
        </div>
      </section>

      <section className="journey section" id="journey">
        <div className="section-kicker">02 — THE JOURNEY</div>
        <div className="journey-card">
          <div className="journey-symbol">✚</div>
          <div><p className="card-label">CURRENT ACADEMIC PURSUIT</p><h3>BACHELOR OF MEDICINE &<br/>BACHELOR OF SURGERY</h3><p className="college">Government Medical College, Parbhani</p><p className="muted">Fourth Year · MBBS</p></div>
          <div className="journey-stamp">MBBS<br/><b>04</b><br/>YEAR</div>
        </div>
      </section>

      <section className="focus section" id="focus">
        <div className="section-kicker">03 — AREAS OF FOCUS</div>
        <div className="section-heading"><h2>THE <em>MISSION</em></h2><p>A commitment to keep learning, think critically and put people first.</p></div>
        <div className="focus-grid">{focusCards.map((item) => <article className="focus-card" key={item.number}><span className="focus-number">{item.number}</span><div className="focus-cross">✚</div><h3>{item.title}</h3><p>{item.text}</p></article>)}</div>
      </section>

      <section className="values section">
        <div className="section-kicker">04 — THE CODE</div>
        <h2>POWERED BY <em>PURPOSE.</em></h2>
        <div className="values-row">{values.map((v, i) => <div className="value" key={v}><span>0{i+1}</span>{v}</div>)}</div>
      </section>

      <section className="contact section" id="contact">
        <div className="section-kicker">05 — END TRANSMISSION</div>
        <div className="contact-panel"><div><p className="card-label">THE JOURNEY CONTINUES</p><h2>CARE IS THE<br/><em>REAL SUPERPOWER.</em></h2><p className="muted">Rajvardhan Sushil Humbe · MBBS, Fourth Year</p></div><a className="btn btn-primary" href="https://www.google.com/maps/search/?api=1&query=Government+Medical+College+Parbhani" target="_blank" rel="noreferrer">COLLEGE LOCATION ↗</a></div>
      </section>
      <footer><a className="brand" href="#home"><span className="brand-mark">A</span><span>RAJVARDHAN<span className="gold">.</span></span></a><span>© {new Date().getFullYear()} RAJVARDHAN SUSHIL HUMBE</span><span>BUILT WITH PURPOSE · INSPIRED BY HEROISM</span></footer>
    </main>
  );
}
