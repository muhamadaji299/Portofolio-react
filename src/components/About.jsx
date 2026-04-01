export default function About() {
  return (
    <section className="about" id="about">
      <div className="about-container">

        <div className="about-left" data-aos="fade-right" data-aos-duration="1000">
          <div>
            <div className="about-tag">About Me</div>
            <div className="about-line"></div>
          </div>

          <div className="photo-block">
            <div className="photo-frame">
              <img src="/me.jpeg" alt="AZI" />
            </div>

            <div className="photo-badge">
              <div className="photo-badge-num">1<span></span></div>
              <div className="photo-badge-label">Years<br />Exp.</div>
            </div>
          </div>
        </div>

        <div className="about-right">
          <p className="about-intro" data-aos="fade-up" data-aos-delay="100">
            I build <em>fast, elegant</em> web experiences.
          </p>

          <p className="about-text" data-aos="fade-up" data-aos-delay="200">
            Hi there! I'm Azi, a passionate web developer based in Indonesia.
            I specialize in crafting beautiful and performant websites with clean,
            maintainable code. I love bridging the gap between design and technology
            to create digital products that people actually enjoy using.
            <br /><br />
            When I'm not coding, you'll find me exploring design trends, learning
            new frameworks, or sketching out side-project ideas.
          </p>

          <div className="about-divider" data-aos="fade-in" data-aos-delay="300"></div>

          <div className="about-actions" data-aos="fade-up" data-aos-delay="400">
            <a href="/cv.pdf" target="_blank" rel="noopener noreferrer" className="about-cv"> Curriculum Vitae (CV)</a>

            <div className="about-social">
              <a href="#" title="Email">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <polyline points="2,4 12,13 22,4" />
                </svg>
              </a>
              <a href="#" title="LinkedIn">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
              <a href="#" title="X / Twitter">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.737-8.835L1.254 2.25H8.08l4.259 5.63L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}