import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "./CartContext";
import BikeCarousel from "./BikeCarousel";

const Getproduct = () => {
  // STATE MANAGEMENT
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState("");
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const productsPerPage = 6;
  const navigate = useNavigate();

  // CART FUNCTION (from context)
  const { addToCart } = useCart();

  // IMAGE BASE URL
  const img_url = "http://gitongatruham.alwaysdata.net/static/images/";

  // FETCH PRODUCTS FROM API
  const getProducts = async () => {
    setLoading("Loading products...");

    try {
      const response = await axios.get(
        "http://gitongatruham.alwaysdata.net/api/get_product_details"
      );

      setProducts(response.data || []);
      setLoading("");
    } catch (err) {
      setError(err.message);
      setLoading("");
    }
  };

  // RUN ON PAGE LOAD
  useEffect(() => {
    getProducts();
  }, []);

  // SEARCH FILTER
  const filteredProducts = products.filter((p) =>
    p.product_name?.toLowerCase().includes(search.toLowerCase())
  );

  // PAGINATION LOGIC
  const indexOfLast = currentPage * productsPerPage;
  const indexOfFirst = indexOfLast - productsPerPage;
  const currentProducts = filteredProducts.slice(indexOfFirst, indexOfLast);

  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

  return (
    <div className="product-page">

      {/* TITLE */}
      <h2 className="page-title">
        Available Bicycle Products 🚴
      </h2>

      {/* CAROUSEL */}
      <BikeCarousel />

      {/* SEARCH INPUT */}
      <div className="search-wrapper">
        <input
          type="text"
          className="search-box"
          placeholder="Search bicycles..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setCurrentPage(1);
          }}
        />
      </div>

      {/* LOADING / ERROR */}
      {loading && <div className="alert alert-info">{loading}</div>}
      {error && <div className="alert alert-danger">{error}</div>}

      {/* PRODUCT GRID */}
      <div className="product-grid">

        {currentProducts.map((product) => {
          const productId = product.id || product.product_id;

          return (
            <div className="product-card" key={productId}>

              {/* PRODUCT IMAGE */}
              <img
                src={img_url + product.product_photo}
                alt={product.product_name}
                className="product-image"
                onError={(e) =>
                  (e.target.src = "https://via.placeholder.com/150")
                }
              />

              {/* PRODUCT INFO */}
              <div className="product-info">

                <h5>{product.product_name}</h5>

                <p>{product.product_description}</p>

                <p className="product-price">
                  Ksh {product.product_cost}
                </p>

                <span className="badge bg-info mb-2">
                  ORIGINAL
                </span>

                {/* BUTTONS */}
                <div className="button-row">

                  {/* ADD TO CART */}
                  <button
                    className="btn btn-warning"
                    onClick={() =>
                      addToCart({
                        id: productId,
                        name: product.product_name,
                        price: product.product_cost,
                        photo: product.product_photo,
                      })
                    }
                  >
                    Add to Cart
                  </button>

                  {/* BUY NOW */}
                  <button
                    className="btn btn-dark"
                    onClick={() =>
                      navigate(`/makepayment/${productId}`)
                    }
                  >
                    Buy Now
                  </button>

                </div>

              </div>

            </div>
          );
        })}
      </div>

      {/* PAGINATION */}
      <div className="pagination">

        <button
          onClick={() =>
            setCurrentPage((p) => Math.max(p - 1, 1))
          }
          disabled={currentPage === 1}
        >
          Prev
        </button>

        <span>
          Page {currentPage} of {totalPages}
        </span>

        <button
          onClick={() =>
            setCurrentPage((p) =>
              p < totalPages ? p + 1 : p
            )
          }
          disabled={currentPage === totalPages}
        >
          Next
        </button>

      </div>

    </div>
  );
};

export default Getproduct;