import p1 from "../assets/images/PT/image1.png";
import p2 from "../assets/images/PT/image2.png";
import p3 from "../assets/images/PT/image3.png";
import p4 from "../assets/images/PT/image4.png";
import p5 from "../assets/images/PT/image5.png";
import p6 from "../assets/images/PT/image6.png";
import p7 from "../assets/images/PT/image7.png";
import p8 from "../assets/images/PT/image8.png";

const clientLogos = [p1, p2, p3, p4, p5, p6, p7, p8];

export default function Footer() {
  return (
    <>
      {/* CLIENTS */}
      <section className="clients">
        <div className="container">
          <p className="tag">Clients &amp; Partners</p>
          <h2>Brands that trust our execution</h2>
          <p className="sub">
            Delivering precision across residential, commercial and
            hospitality projects.
          </p>

          <div className="clients-grid">
            {clientLogos.map((logo, i) => (
              <div className="client" key={i}>
                <img src={logo} alt={`Client logo ${i + 1}`} loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="contact-cta">
        <div className="container">
          <p className="tag">Let's build together</p>
          <h1>Start your next project</h1>
          <p className="sub">
            Whether it's a turnkey interior or a structural execution —
            we deliver with precision.
          </p>

          <div className="contact-grid">
            <div className="contact-card">
              <h4>Office</h4>
              <p>South Delhi, India</p>
            </div>

            <div className="contact-card">
              <h4>Call</h4>
              <p>+91 99844 51305</p>
              <p>+91 88749 75050</p>
            </div>

            <div className="contact-card">
              <h4>Email</h4>
              <p>abengineers4@gmail.com</p>
            </div>
          </div>

          <div className="cta-action">
            <a href="#contact" className="cta-btn">Request a Quote</a>
          </div>
        </div>
      </section>

      {/* FINAL FOOTER */}
      <footer className="footer">
        <div className="container footer-grid">
          <div>
            <h3>AB Engineers</h3>
            <p className="muted">
              Interior fit-out &amp; construction contracting firm delivering
              quality-driven execution.
            </p>
          </div>

          <div>
            <h4>Services</h4>
            <ul>
              <li>Interior Fitouts</li>
              <li>Civil Construction</li>
              <li>Renovation</li>
              <li>False Ceiling</li>
            </ul>
          </div>

          <div>
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#projects">Projects</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4>Follow</h4>
            <p className="muted">Instagram / LinkedIn</p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} AB Engineers — Built for precision execution</p>
        </div>
      </footer>
    </>
  );
}
