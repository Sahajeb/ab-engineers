export default function Services() {
  const services = [
    {
          title: "Red Stone, Marble & Diamond Polish",
          icon: "💎",
          points: [
            "Red stone & marble polishing",
            "Diamond polishing & surface finishing",
            "Grinding, honing & restoration",
            "Premium shine & detailed finishing"
          ]
        },
    {
      
      title: "Interior Fitout",
      icon: "🏢",
      points: [
        "Space planning & layout execution",
        "Interior finishing & detailing",
        "Furniture & fixture installation",
        "End-to-end project delivery"
      ]
    },
    {
      title: "Civil & Structural",
      icon: "🏗️",
      points: [
        "Structural construction & RCC work",
        "Renovation & redevelopment",
        "Site preparation & foundation work",
        "Quality & safety compliance"
      ]
    },
    {
      title: "MEP",
      icon: "⚡",
      points: [
        "Electrical system design & execution",
        "Plumbing & drainage systems",
        "HVAC installation & maintenance",
        "Integrated MEP coordination"
      ]
    },
    {
      title: "Turnkey Delivery",
      icon: "🔑",
      points: [
        "Single-point project responsibility",
        "Design to execution management",
        "Vendor & resource coordination",
        "Timely project handover"
      ]
    },
    {
      title: "Project & Cost Mgmt.",
      icon: "📊",
      points: [
        "Budget planning & cost control",
        "Project scheduling & tracking",
        "Risk & resource management",
        "Performance monitoring & reporting"
      ]
    }
  ];

  return (
    <section id="services">
      <div className="container">
        <p className="eyebrow">02 — What we do</p>
        <h2>Full-scope execution, one point of contact</h2>

      <div className="services">
        {services.map((s, i) => (
          <div className="card" key={i}>
            <div className="icon">{s.icon}</div>
            <h3>{s.title}</h3>

            <ul className="service-points">
              {s.points.map((point, index) => (
                <li key={index}>{point}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      </div>
    </section>
  );
}