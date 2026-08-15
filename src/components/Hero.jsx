export default function Hero() {
  return (
    <div className="hero" id="home">
      <div className="hero-grid" aria-hidden="true"></div>

      <div className="hero-inner">
        <p className="hero-eyebrow">Construction &amp; Interior Fit-out — India</p>

        <h1>
          Building trust,<br />
          through quality work.
        </h1>

        <p className="hero-sub">
          Residential, commercial and industrial spaces — executed on
          spec, on schedule, on budget.
        </p>

        <div className="hero-actions">
          <button
            onClick={() =>
              document.getElementById("contact").scrollIntoView({ behavior: "smooth" })
            }
          >
            Get a Quote
          </button>
          <a
            href="#projects"
            className="hero-link"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("projects").scrollIntoView({ behavior: "smooth" });
            }}
          >
            View our work ↓
          </a>
        </div>
      </div>

      <div className="hero-marquee" aria-hidden="true">
        <div className="hero-marquee-track">
          {Array(2).fill(0).map((_, i) => (
            <span key={i}>
              Interior Fitout&nbsp;&nbsp;•&nbsp;&nbsp;Civil &amp; Structural&nbsp;&nbsp;•&nbsp;&nbsp;MEP&nbsp;&nbsp;•&nbsp;&nbsp;Turnkey Delivery&nbsp;&nbsp;•&nbsp;&nbsp;Project Management&nbsp;&nbsp;•&nbsp;&nbsp;
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
