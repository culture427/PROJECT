import { useState } from "react";

const Addproduct = () => {
  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);

  const handleImage = (e) => {
    const file = e.target.files[0];
    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log({
      name,
      desc,
      price,
      image,
    });

    alert("🚴 Product Added Successfully!");
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>➕ Add Product</h2>

        <form onSubmit={handleSubmit} style={styles.form}>

          {/* NAME */}
          <label style={styles.label}>Product Name</label>
          <input
            style={styles.input}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g Mountain Bike"
          />

          {/* DESCRIPTION */}
          <label style={styles.label}>Description</label>
          <textarea
            style={styles.textarea}
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            placeholder="Describe the bike..."
          />

          {/* PRICE */}
          <label style={styles.label}>Cost (Ksh)</label>
          <input
            type="number"
            style={styles.input}
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="e.g 15000"
          />

          {/* IMAGE */}
          <label style={styles.label}>Product Photo</label>
          <input type="file" onChange={handleImage} />

          {/* PREVIEW */}
          {preview && (
            <img
              src={preview}
              alt="preview"
              style={styles.image}
            />
          )}

          {/* BUTTON */}
          <button type="submit" style={styles.button}>
            🚴 Add Product
          </button>

        </form>
      </div>
    </div>
  );
};

const styles = {
  page: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "100vh",
    background: "linear-gradient(135deg, #0a0a0a 0%, #1a1f35 100%)",
    padding: "20px",
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif",
  },

  card: {
    width: "100%",
    maxWidth: "520px",
    background: "linear-gradient(135deg, rgba(30, 41, 59, 0.95), rgba(26, 31, 53, 0.95))",
    backdropFilter: "blur(15px)",
    padding: "40px",
    borderRadius: "18px",
    boxShadow: "0 25px 50px rgba(0,0,0,0.4)",
    color: "#fff",
    border: "1px solid rgba(0, 255, 76, 0.2)",
  },

  title: {
    textAlign: "center",
    marginBottom: "30px",
    color: "#00ff4c",
    fontSize: "24px",
    fontWeight: "700",
    textShadow: "0 0 10px rgba(0, 255, 76, 0.3)",
    letterSpacing: "1px",
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "18px",
  },

  label: {
    fontSize: "14px",
    color: "#cbd5e1",
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: "0.5px",
  },

  input: {
    padding: "12px 16px",
    borderRadius: "10px",
    border: "2px solid #334155",
    background: "rgba(15, 23, 42, 0.8)",
    color: "#fff",
    outline: "none",
    transition: "all 0.3s ease",
    fontSize: "15px",
  },

  textarea: {
    padding: "12px 16px",
    borderRadius: "10px",
    border: "2px solid #334155",
    background: "rgba(15, 23, 42, 0.8)",
    color: "#fff",
    height: "100px",
    resize: "none",
    outline: "none",
    transition: "all 0.3s ease",
    fontSize: "15px",
    fontFamily: "inherit",
  },

  image: {
    width: "100%",
    marginTop: "15px",
    borderRadius: "12px",
    border: "2px solid #334155",
    maxHeight: "300px",
    objectFit: "cover",
  },

  button: {
    marginTop: "20px",
    padding: "14px 20px",
    border: "none",
    borderRadius: "10px",
    background: "linear-gradient(135deg, #00ff4c 0%, #00d4aa 100%)",
    color: "#0a0a0a",
    cursor: "pointer",
    fontWeight: "700",
    fontSize: "15px",
    textTransform: "uppercase",
    letterSpacing: "1px",
    transition: "all 0.3s ease",
  },
};

export default Addproduct;