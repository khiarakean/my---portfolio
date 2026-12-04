const services = [
  { number: "01", title: "Architecture & Visualization", detail: "Architectural concepts, drafting, 3D modeling, and visual presentations." },
  { number: "02", title: "Copywriting & Content", detail: "Clear, engaging words for brands, products, campaigns, and digital platforms." },
  { number: "03", title: "Visual Design", detail: "Thoughtful layouts, presentation design, and visual communication." },
];

const projects = [
  { category: "ARCHITECTURE", title: "Architectural Design Project", description: "A selected academic or personal project. Replace this with your project title and a short description.", tag: "01" },
  { category: "COPYWRITING", title: "Brand Campaign & Content", description: "A sample campaign showing your writing approach, audience, message, and final copy.", tag: "02" },
  { category: "VISUAL DESIGN", title: "Visual Communication", description: "A presentation, identity, publication, or graphic design project from your portfolio.", tag: "03" },
];

export default function Home() {
  return (
    <main>
      <nav className="nav wrap">
        <a className="wordmark" href="#">YOUR NAME<span>.</span></a>
        <div className="navlinks">
          <a href="#work">Work</a><a href="#services">Services</a><a href="#about">About</a><a className="nav-cta" href="#contact">Let&apos;s talk ↗</a>
        </div>
      </nav>

      <section className="hero wrap">
        <div className="hero-copy">
          <div className="availability"><i /> OPEN TO SELECT PROJECTS</div>
          <p className="eyebrow">MULTIDISCIPLINARY CREATIVE PORTFOLIO</p>
          <h1>Designing ideas.<br /><em>Building stories.</em></h1>
          <p className="intro">I&apos;m <strong>[Your Name]</strong> — a BS Architecture graduate with an interest in creative communication, visual design, and copywriting. I bring structure to ideas and clarity to the way they are experienced.</p>
          <div className="hero-actions"><a className="button button-dark" href="#work">Explore my work <span>↗</span></a><a className="text-link" href="#about">More about me ↓</a></div>
        </div>
        <div className="hero-art" aria-label="Abstract architectural-inspired composition">
          <div className="art-grid" />
          <div className="art-sun" />
          <div className="art-block block-one" />
          <div className="art-block block-two" />
          <div className="art-line" />
          <span className="art-caption">FORM / FUNCTION / STORY</span>
          <span className="art-index">PORTFOLIO — 2026</span>
        </div>
      </section>

      <section className="ticker"><div>ARCHITECTURE <b>✳</b> COPYWRITING <b>✳</b> VISUAL DESIGN <b>✳</b> CREATIVE THINKING <b>✳</b> ARCHITECTURE <b>✳</b> COPYWRITING <b>✳</b></div></section>

      <section className="section wrap" id="services">
        <div className="section-head"><p className="eyebrow">01 / WHAT I DO</p><h2>Different disciplines.<br /><em>One creative mindset.</em></h2><p className="section-note">A blend of technical thinking and creative expression, brought together to make ideas useful, clear, and memorable.</p></div>
        <div className="service-list">
          {services.map((service) => <article className="service" key={service.number}><span className="service-num">{service.number}</span><div><h3>{service.title}</h3><p>{service.detail}</p></div><span className="arrow">↗</span></article>)}
        </div>
      </section>

      <section className="work-section" id="work">
        <div className="wrap">
          <div className="work-heading"><div><p className="eyebrow">02 / SELECTED WORK</p><h2>Projects with<br /><em>purpose.</em></h2></div><p>Academic, personal, and practice projects can all have a place here. Each project should show the brief, your process, and the final outcome.</p></div>
          <div className="project-grid">
            {projects.map((project) => <article className="project" key={project.tag}>
              <div className={`project-visual visual-${project.tag}`}>
                <span className="visual-label">{project.category}</span>
                {project.tag === "01" ? <div className="mini-building"><div /><div /><div /></div> : project.tag === "02" ? <div className="type-art">WORDS<br /><i>that</i><br />MOVE.</div> : <div className="shape-art"><b /><i /><span /></div>}
                <span className="visual-number">{project.tag}</span>
              </div>
              <div className="project-meta"><div><h3>{project.title}</h3><p>{project.description}</p></div><span>↗</span></div>
            </article>)}
          </div>
          <p className="placeholder-note">Project cards are placeholders — replace them with your real work before publishing.</p>
        </div>
      </section>

      <section className="about wrap" id="about">
        <div><p className="eyebrow">03 / A LITTLE ABOUT ME</p><h2>Curiosity across<br /><em>disciplines.</em></h2></div>
        <div className="about-copy"><p className="about-lead">I see design as more than making things look good. It is about understanding people, solving problems, and communicating ideas with intention.</p><p>My background in architecture has shaped the way I approach space, structure, detail, and problem-solving. My creative interests extend into writing and visual communication, where I use language and design to help ideas connect with people.</p><a className="text-link" href="#contact">Get to know me ↗</a></div>
      </section>

      <section className="contact" id="contact"><div className="wrap contact-inner"><p className="eyebrow">04 / HAVE A PROJECT IN MIND?</p><h2>Let&apos;s make<br /><em>something meaningful.</em></h2><p>For collaborations, freelance projects, or professional opportunities.</p><a className="button button-light" href="mailto:hello@example.com">Get in touch ↗</a><div className="contact-foot"><span>YOUR NAME © 2026</span><span>EMAIL · LINKEDIN · BEHANCE</span></div></div></section>
    </main>
  );
}
