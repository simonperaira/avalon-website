import React from "react";

function App() {
  return (
    <div style={{ fontFamily: "Arial, sans-serif" }}>
      
      {/* HEADER */}
      <header style={{
        background: "#0a6ebd",
        color: "white",
        padding: "20px",
        display: "flex",
        justifyContent: "space-between"
      }}>
        <h2>Avalon Home Health Services</h2>
        <div>
          <span style={{ marginRight: "15px" }}>Home</span>
          <span style={{ marginRight: "15px" }}>Services</span>
          <span>Contact</span>
        </div>
      </header>

      {/* HERO */}
      <section style={{
        padding: "80px",
        textAlign: "center",
        background: "#f4f8fb"
      }}>
        <h1 style={{ fontSize: "40px" }}>There is no place like home</h1>
        <p style={{ fontSize: "18px" }}>
          Providing compassionate and professional healthcare services in Vero Beach & nearby areas.
        </p>
      </section>

      {/* SERVICES */}
      <section style={{ padding: "50px", textAlign: "center" }}>
        <h2>Our Services</h2>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "20px",
          marginTop: "20px"
        }}>
          {[
            "Skilled Nursing",
            "Physical Therapy",
            "Occupational Therapy",
            "Speech Therapy",
            "Medical Social Worker",
            "Home Health Aide"
          ].map((service) => (
            <div key={service} style={{
              padding: "20px",
              background: "white",
              borderRadius: "10px",
              boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
            }}>
              {service}
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section style={{
        padding: "50px",
        background: "#f4f8fb",
        textAlign: "center"
      }}>
        <h2>Contact Us</h2>
        <p><strong>Jennifer Tauro:</strong> 407-748-4771</p>
        <p>Vero Beach, Florida, USA</p>
        <p>Serving Vero Beach, Port Saint Lucie & nearby areas</p>
      </section>

      {/* FOOTER */}
      <footer style={{
        background: "#222",
        color: "white",
        textAlign: "center",
        padding: "20px"
      }}>
        © 2026 Avalon Home Health Services
      </footer>

    </div>
  );
}

export default App;