import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer style={styles.footer}>

      <div style={styles.container}>

        {/* BRAND */}
        <div style={styles.column}>
          <h2 style={styles.logo}>H.I.M Bike Store</h2>
          <p style={styles.text}>
            Your trusted bicycle marketplace 🚴
          </p>
        </div>

        {/* QUICK LINKS */}
        <div style={styles.column}>
          <h3 style={styles.title}>Quick Links</h3>

          <Link style={styles.link} to="/products">Products</Link>
          <Link style={styles.link} to="/addproduct">Add Product</Link>
          <Link style={styles.link} to="/about">About Us</Link>
          <Link style={styles.link} to="/signin">Sign In</Link>
          <Link style={styles.link} to="/signup">Sign Up</Link>

        </div>

        {/* BIKES */}
        <div style={styles.column}>
          <h3 style={styles.title}>Bikes</h3>

          <p style={styles.text}>Mountain Bikes</p>
          <p style={styles.text}>Road Bikes</p>
          <p style={styles.text}>Electric Bikes</p>
          <p style={styles.text}>Hybrid Bikes</p>
        </div>

        {/* CONTACT */}
        <div style={styles.column}>
          <h3 style={styles.title}>Contact Us</h3>

          <p style={styles.text}>support@himstore.com</p>
          <p style={styles.text}>+254 756 499 828</p>
          <p style={styles.text}>Nairobi, Kenya</p>

          <div style={styles.socials}>
            <a href="https://facebook.com" target="_blank" rel="noreferrer">📘</a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer">📸</a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer">🐦</a>
          </div>
        </div>

      </div>

      {/* BOTTOM BAR */}
      <div style={styles.bottom}>
        © 2026 H.I.M Bike Store. All rights reserved.
      </div>

    </footer>
  );
};

const styles = {
  footer: {
    background: "#0a0a0a",
    color: "#fff",
    padding: "50px 20px 20px",
    marginTop: "40px",
  },

  container: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: "30px",
  },

  column: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },

  logo: {
    color: "#00ffcc",
    marginBottom: "10px",
  },

  title: {
    color: "#ffffff",
    marginBottom: "10px",
  },

  text: {
    color: "#bbb",
    margin: 0,
  },

  link: {
    color: "#fff",
    textDecoration: "none",
    marginBottom: "6px",
  },

  socials: {
    display: "flex",
    gap: "15px",
    fontSize: "20px",
    marginTop: "10px",
  },

  bottom: {
    textAlign: "center",
    marginTop: "30px",
    paddingTop: "15px",
    borderTop: "1px solid #222",
    color: "#777",
    fontSize: "13px",
  },
};

export default Footer;