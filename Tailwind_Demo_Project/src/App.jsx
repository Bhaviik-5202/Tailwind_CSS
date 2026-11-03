import "./App.css";

const navigation = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

function App() {
  return (
    <>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Northstar home">
          <span className="brand-mark" aria-hidden="true">
            N
          </span>
          <span>northstar</span>
        </a>
        <nav aria-label="Main navigation">
          {navigation.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <a className="header-link" href="#contact">
          Let&apos;s talk <span aria-hidden="true">↗</span>
        </a>
      </header>

      <main>
        <section className="hero section-shell" id="home">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="eyebrow-dot" /> Independent creative studio
            </p>
            <h1>
              Good ideas deserve <span>a bright future.</span>
            </h1>
            <p className="hero-description">
              We help thoughtful people and ambitious teams turn big ideas into
              meaningful digital experiences.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#about">
                Discover our story <span aria-hidden="true">↗</span>
              </a>
              <a className="text-link" href="#contact">
                Start a conversation
              </a>
            </div>
          </div>
          <div
            className="hero-art"
            aria-label="Abstract sunrise illustration"
            role="img"
          >
            <div className="sun" />
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="art-caption">
              <span>EST. 2020</span>
              <span>CREATIVE BY NATURE</span>
            </div>
          </div>
          <div className="hero-note">
            <span>01 / 03</span>
            <span>
              Scroll to explore <span aria-hidden="true">↓</span>
            </span>
          </div>
        </section>

        <section className="about-section section-shell" id="about">
          <div className="section-heading">
            <p className="eyebrow">A little about us</p>
            <h2>
              Small team. <span>Big-picture thinking.</span>
            </h2>
          </div>
          <div className="about-content">
            <p className="about-lead">
              Northstar is an independent creative studio for people building
              what comes next.
            </p>
            <div className="about-details">
              <p>
                We bring strategy, design, and technology together to make
                brands and digital products feel clear, useful, and distinctly
                human. From the first sketch to the final details, we believe
                the best work comes from being curious and making it together.
              </p>
              <a className="text-link" href="#contact">
                A good place to start <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
          <div className="values">
            <article>
              <span className="value-number">01</span>
              <h3>Stay curious</h3>
              <p>Ask better questions. Find the interesting angle.</p>
            </article>
            <article>
              <span className="value-number">02</span>
              <h3>Make it matter</h3>
              <p>Thoughtful work should make a real difference.</p>
            </article>
            <article>
              <span className="value-number">03</span>
              <h3>Keep it human</h3>
              <p>Great partnerships make great things possible.</p>
            </article>
          </div>
        </section>

        <section className="contact-section section-shell" id="contact">
          <div>
            <p className="eyebrow">Have something in mind?</p>
            <h2>
              Let&apos;s make <span>it happen.</span>
            </h2>
          </div>
          <div className="contact-details">
            <p>
              Tell us what you&apos;re working on. We&apos;d love to hear about
              it.
            </p>
            <a
              className="button button-light"
              href="mailto:hello@northstar.studio"
            >
              hello@northstar.studio <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="brand" href="#home">
          <span className="brand-mark" aria-hidden="true">
            N
          </span>
          <span>northstar</span>
        </a>
        <span>Independent by design. Optimistic by nature.</span>
        <a href="#home">Back to top ↑</a>
      </footer>
    </>
  );
}

export default App;
