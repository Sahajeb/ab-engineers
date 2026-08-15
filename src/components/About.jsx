import founder1 from "../assets/images/founders/founder1.jpg";
import founder2 from "../assets/images/founders/founder2.jpg";

export default function About() {
  return (
    <section id="about">
      <div className="container">
        <p className="eyebrow">01 — About the firm</p>
        <h2>Precision, from drawing to handover</h2>

        <div className="about-wrapper">
          <div className="about-text">
            <p>
              AB Engineers is a design-driven construction and interior
              fit-out firm delivering refined, high-performance spaces
              across residential, commercial and hospitality projects.
            </p>

            <p>
              From concept to completion, we run every site on strict
              quality checks, transparent timelines and disciplined cost
              control — so nothing gets left to chance.
            </p>

            <p className="highlight">
              We don't just build structures — we deliver experiences.
            </p>
          </div>

          <div className="about-leaders">
            <h3>Leadership</h3>

            <div className="leader-card">
              <img src={founder1} alt="Qazi Belal Ahmad, Managing Director" />
              <h4>Qazi Belal Ahmad</h4>
              <p>Managing Director</p>
            </div>

            <div className="leader-card">
              <img src={founder2} alt="Qazi Amir, Director" />
              <h4>Qazi Amir</h4>
              <p>Director</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
