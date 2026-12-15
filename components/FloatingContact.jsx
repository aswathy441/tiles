
"use client";

export default function FloatingContact() {
  const phoneNumber = "917907808864"; // Replace with business number

  const buttonStyle = {
    width: "55px",
    height: "55px",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#fff",
    textDecoration: "none",
    boxShadow: "0 4px 12px rgba(0,0,0,0.25)",
    position: "relative",
    zIndex: 99999,
  };

  return (
    <div
      style={{
        position: "fixed",
        right: "25px",
        bottom: "25px",
        display: "flex",
        flexDirection: "column",
        gap: "15px",
        zIndex: 99999,
      }}
    >
      {/* WhatsApp */}
      <a
        href={`https://wa.me/${phoneNumber}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp"
        style={{ ...buttonStyle, backgroundColor: "#25D366" }}
      >
        <svg viewBox="0 0 24 24" width="30" height="30" fill="currentColor">
          <path d="M20.52 3.48A11.86 11.86 0 0 0 12.04 0C5.5 0 .18 5.32.18 11.86c0 2.09.55 4.13 1.59 5.92L0 24l6.39-1.68a11.8 11.8 0 0 0 5.65 1.44h.01c6.54 0 11.86-5.32 11.86-11.86 0-3.17-1.23-6.15-3.39-8.42Z" />
        </svg>
      </a>

      {/* Call */}
      <a
        href={`tel:+${phoneNumber}`}
        aria-label="Call us"
        style={{ ...buttonStyle, backgroundColor: "#0f3d38" }}
      >
        <svg viewBox="0 0 24 24" width="27" height="27" fill="currentColor">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.79 19.79 0 0 1 11.19 18a19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.09 3.18 2 2 0 0 1 4.08 1h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.72 2.8a2 2 0 0 1-.45 2.11L8.08 8.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.36 1.84.6 2.8.72A2 2 0 0 1 22 16.92Z" />
        </svg>
      </a>
    </div>
  );
}
