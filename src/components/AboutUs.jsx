const AboutUs = () => {
  return (
    <div style={styles.page}>

      <h1 style={styles.title}>About Us</h1>

      <p style={styles.subtitle}>
        Your trusted partner in cycling adventures 🚴‍♂️
      </p>

      <section style={styles.card}>
        <h2 style={styles.heading}>Who We Are</h2>
        <p style={styles.text}>
          We are passionate about bicycles and the freedom they bring.
          Our mission is to provide high-quality bikes and accessories
          for riders of all levels — from beginners to professionals.
        </p>
      </section>

      <section style={styles.card}>
        <h2 style={styles.heading}>Our Mission</h2>
        <p style={styles.text}>
          To inspire healthier lifestyles and eco-friendly transportation
          by making cycling accessible, affordable, and enjoyable for everyone.
        </p>
      </section>

      <section style={styles.card}>
        <h2 style={styles.heading}>Why Choose Us?</h2>
        <ul style={styles.list}>
          <li>🚲 Premium quality bicycles</li>
          <li>🔧 Expert servicing and support</li>
          <li>🌍 Eco-conscious products</li>
          <li>💰 Affordable pricing</li>
        </ul>
      </section>

      <section style={styles.card}>
        <h2 style={styles.heading}>Our Team</h2>
        <p style={styles.text}>
          Our team is made up of cycling enthusiasts, mechanics,
          and customer support specialists dedicated to helping you
          find the perfect ride.
        </p>
      </section>

      <section style={styles.highlight}>
        <h2 style={styles.highlightTitle}>Join the Ride</h2>

        <p style={styles.highlightText}>
          Whether you're commuting, training, or exploring,
          we have the perfect bike for you.
        </p>

        <button style={styles.button}>
          Shop Now
        </button>
      </section>

    </div>
  );
};

const styles = {

  page: {
    background: "linear-gradient(135deg, #0a0a0a 0%, #1a1f35 100%)",
    minHeight: "100vh",
    padding: "50px 30px",
    color: "#e2e8f0",
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif",
    maxWidth: "1200px",
    margin: "0 auto",
  },

  title: {
    textAlign: "center",
    fontSize: "48px",
    marginBottom: "15px",
    color: "#00ff4c",
    fontWeight: "700",
    textShadow: "0 0 20px rgba(0, 255, 76, 0.3)",
    letterSpacing: "-1px",
  },

  subtitle: {
    textAlign: "center",
    marginBottom: "50px",
    color: "#94a3b8",
    fontSize: "18px",
    fontWeight: "500",
  },

  card: {
    background: "linear-gradient(135deg, rgba(30, 41, 59, 0.9), rgba(26, 31, 53, 0.9))",
    backdropFilter: "blur(10px)",
    padding: "30px",
    marginBottom: "25px",
    borderRadius: "14px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
    border: "1px solid rgba(0, 255, 76, 0.1)",
    transition: "all 0.3s ease",
  },

  heading: {
    marginBottom: "15px",
    color: "#00ff4c",
    fontSize: "22px",
    fontWeight: "700",
    textShadow: "0 0 10px rgba(0, 255, 76, 0.2)",
  },

  text: {
    color: "#cbd5e1",
    lineHeight: "1.8",
    fontSize: "15px",
  },

  list: {
    color: "#cbd5e1",
    paddingLeft: "25px",
    lineHeight: "2",
    fontSize: "16px",
  },

  highlight: {
    background: "linear-gradient(135deg, rgba(0, 255, 76, 0.15), rgba(6, 182, 212, 0.15))",
    backdropFilter: "blur(10px)",
    padding: "40px 30px",
    borderRadius: "16px",
    textAlign: "center",
    marginTop: "40px",
    border: "2px solid rgba(0, 255, 76, 0.3)",
    transition: "all 0.3s ease",
  },

  highlightTitle: {
    color: "#00ff4c",
    marginBottom: "15px",
    fontSize: "32px",
    fontWeight: "700",
    textShadow: "0 0 15px rgba(0, 255, 76, 0.3)",
  },

  highlightText: {
    color: "#e2e8f0",
    marginBottom: "25px",
    fontSize: "16px",
    fontWeight: "500",
  },

  button: {
    padding: "14px 32px",
    background: "linear-gradient(135deg, #00ff4c 0%, #00d4aa 100%)",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: "700",
    fontSize: "15px",
    color: "#0a0a0a",
    transition: "all 0.3s ease",
    textTransform: "uppercase",
    letterSpacing: "1px",
  },
};

export default AboutUs;