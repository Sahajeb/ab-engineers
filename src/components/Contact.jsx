export default function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();

    const data = new FormData(e.target);

    const text = `New Inquiry:
Name: ${data.get("name")}
Email: ${data.get("email")}
Phone: ${data.get("phone")}
Location: ${data.get("location")}
Message: ${data.get("message")}`;

    window.open(`https://wa.me/918874975050?text=${encodeURIComponent(text)}`);
  };

  return (
    <section id="contact">
      <div className="container">
        <p className="eyebrow">05 — Get in touch</p>
        <h2>Tell us about your project</h2>
        <p className="section-sub">
          Share a few details and we'll get back to you on WhatsApp within
          the day.
        </p>

        <form onSubmit={handleSubmit} className="contact-form">
          <input name="name" placeholder="Name" required />
          <input name="email" type="email" placeholder="Email" required />
          <input
            name="phone"
            type="tel"
            placeholder="Phone"
            required
            pattern="[0-9]{10}"
            maxLength={10}
          />
          <input name="location" placeholder="Location" required />
          <textarea name="message" placeholder="Message" rows={4}></textarea>
          <button type="submit">Send via WhatsApp</button>
        </form>
      </div>
    </section>
  );
}