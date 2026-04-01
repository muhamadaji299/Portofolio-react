import { useState } from "react";

export default function Contact() {
  const [comments, setComments] = useState([]);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = () => {
    if (!name.trim() || !message.trim()) return;
    const entry = {
      id: Date.now(),
      name: name.trim(),
      message: message.trim(),
      date: new Date().toLocaleDateString("id-ID", {
        year: "numeric", month: "long", day: "numeric",
        hour: "2-digit", minute: "2-digit",
      }),
    };
    setComments(prev => [entry, ...prev]);
    setName("");
    setMessage("");
  };

  const socials = [
    { name: "GitHub", handle: "GitHub", link: "https://github.com/muhamadaji299", icon: "fa-brands fa-github", cls: "github" },
    { name: "LinkedIn", handle: "LinkedIn", link: "https://www.linkedin.com/in/muhamad-azi-saputra-suryadi-43b096307/", icon: "fa-brands fa-linkedin-in", cls: "linkedin" },
    { name: "Instagram", handle: "Instagram", link: "https://www.instagram.com/jii_sptr4/", icon: "fa-brands fa-instagram", cls: "instagram" },
    { name: "Email", handle: "Email", link: "mailto:majis1802@gmail.com", icon: "fa-solid fa-envelope", cls: "email" },
  ];

  return (
    <>
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css"
      />

      <section className="contact-page" id="contact">
        <div className="contact-container">

          {/* ── HEADER ── */}
          <div className="contact-header" data-aos="fade-up">
            <div className="contact-eyebrow">Get in touch</div>
            <h1 className="contact-title">Let's <em>Connect.</em></h1>
            <p className="contact-subtitle">
              Open for collaborations, freelance projects, and interesting conversations.
            </p>
          </div>

          <div className="contact-divider" />

          {/* ── SOCIAL MEDIA — 3D CARDS ── */}
          <p className="contact-section-label" data-aos="fade-right">// Social Media</p>

          <div className="contact-social-scene">
            <ul className="contact-social-list">
              {socials.map((s, i) => (
                <li key={i} className={`contact-social-item contact-social-item--${s.cls}`} data-aos="zoom-in" data-aos-delay={i * 100}>
                  <a
                    href={s.link}
                    target="_blank"
                    rel="noreferrer"
                    className="contact-social-3d"
                  >
                    <i className={`${s.icon} contact-social-3d-icon`} />
                    <span className="contact-social-3d-label">{s.handle}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* ── DIRECT CONTACT ── */}
          <p className="contact-section-label">// Direct Contact</p>
          <div className="contact-direct-row" >
            <a href="tel:+6281234567890" className="contact-direct-card">
              <div className="contact-direct-icon">
                <i className="fa-solid fa-phone" />
              </div>
              <div className="contact-direct-info">
                <div className="contact-direct-label">Phone</div>
                <div className="contact-direct-value">+62 857-1645-1180</div>
              </div>
              <i className="fa-solid fa-arrow-up-right contact-direct-arrow" />
            </a>

            <a href="https://wa.me/6285716451180" target="_blank" rel="noreferrer"
              className="contact-direct-card">
              <div className="contact-direct-icon">
                <i className="fa-brands fa-whatsapp" />
              </div>
              <div className="contact-direct-info">
                <div className="contact-direct-label">WhatsApp</div>
                <div className="contact-direct-value">Chat me directly</div>
              </div>
              <i className="fa-solid fa-arrow-up-right contact-direct-arrow" />
            </a>
          </div>

          {/* ── GUESTBOOK ── */}
          <p className="contact-section-label" data-aos="fade-right">// Guestbook</p>
          <div className="contact-guestbook-wrap">

            {/* LEFT — Form */}
            <div className="contact-guestbook-form" data-aos="fade-right" data-aos-delay="100">
              <p className="contact-form-title">Leave a message ✦</p>
              <input
                className="contact-form-input"
                type="text"
                placeholder="Your name"
                value={name}
                onChange={e => setName(e.target.value)}
              />
              <textarea
                className="contact-form-textarea"
                placeholder="Say something nice..."
                value={message}
                onChange={e => setMessage(e.target.value)}
                rows={5}
              />
              <button className="contact-form-submit" onClick={handleSubmit}>
                Submit <i className="fa-solid fa-arrow-right" />
              </button>
            </div>

            {/* RIGHT — Messages */}
            <div className="contact-guestbook-messages" data-aos="fade-left" data-aos-delay="200">
              {comments.length === 0 ? (
                <p className="contact-guestbook-empty">
                  No messages yet — be the first to say hi!
                </p>
              ) : (
                comments.map(c => (
                  <div key={c.id} className="contact-message-card">
                    <div className="contact-message-header">
                      <strong className="contact-message-author">{c.name}</strong>
                      <span className="contact-message-date">{c.date}</span>
                    </div>
                    <p className="contact-message-text">{c.message}</p>
                  </div>
                ))
              )}
            </div>

          </div>

          {/* ── FOOTER ── */}
          <div className="contact-footer" data-aos="fade-up" data-aos-anchor-placement="bottom-bottom">
            <div className="contact-footer-left">
              Crafted with <span>♥</span> · Indonesia
            </div>
            <div className="contact-footer-icons">
              <a href="#" className="contact-footer-icon"><i className="fa-brands fa-github" /></a>
              <a href="#" className="contact-footer-icon"><i className="fa-brands fa-linkedin-in" /></a>
              <a href="#" className="contact-footer-icon"><i className="fa-brands fa-x-twitter" /></a>
            </div>
          </div>

        </div>
      </section >
    </>
  );
}
