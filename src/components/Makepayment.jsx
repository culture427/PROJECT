import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./Makepayment.css";

const Makepayment = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const img_url =
    "http://gitongatruham.alwaysdata.net/static/images/";

  // FETCH PRODUCT BY ID
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios.get(
          "http://gitongatruham.alwaysdata.net/api/get_product_details"
        );

        const found = res.data.find(
          (p) => (p.id || p.product_id) == id
        );

        setProduct(found);
      } catch (err) {
        console.log(err);
      }
    };

    fetchProduct();
  }, [id]);

  if (!product) {
    return <div className="payment-container"><div className="loading">Loading product...</div></div>;
  }

  const submit = async (e) => {
    e.preventDefault();

    try {
      const data = new FormData();
      data.append("phone", phone);
      data.append("amount", product.product_cost);

      await axios.post(
        "http://gitongatruham.alwaysdata.net/api/mpesa_payment",
        data
      );

      setMessage("Check your phone for M-Pesa prompt");
    } catch (err) {
      setError("Payment failed");
    }
  };

  return (
    <div className="payment-container">
      <div className="payment-card">
        <h2 className="checkout-title">Checkout</h2>

        <img
          src={img_url + product.product_photo}
          alt={product.product_name}
          className="product-image"
        />

        <h3 className="product-name">{product.product_name}</h3>
        <p className="product-description">{product.product_description}</p>
        <h2 className="product-price">Ksh {product.product_cost}</h2>

        <form onSubmit={submit} className="payment-form">
          <input
            type="tel"
            placeholder="Enter your M-Pesa phone number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="phone-input"
            required
          />

          <button type="submit" className="pay-button">Pay Now</button>
        </form>

        {message && <div className="message success-message">{message}</div>}
        {error && <div className="message error-message">{error}</div>}
      </div>
    </div>
  );
};

export default Makepayment;