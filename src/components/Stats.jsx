export default function Stats() {
  const stats = [
    { value: "20+", label: "Projects Delivered" },
    { value: "2 Lakh", label: "Sq.ft of Fitout" },
    { value: "4", label: "Years in Business" },
    { value: "8", label: "On-roll Team" },
    { value: "5", label: "Sectors Served" },
    { value: "5", label: "Repeat Clients" }
  ];

  return (
    <section className="stats">
      <div className="container">

        <p className="tag">03 — By the numbers</p>
        <h2>Capabilities at a glance</h2>
        <p className="sub">
          Built over 4+ years of project delivery across India.
        </p>

        <div className="stats-grid">
          {stats.map((item, index) => (
            <div className="stat-box" key={index}>
              <h3>{item.value}</h3>
              <p>{item.label}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}