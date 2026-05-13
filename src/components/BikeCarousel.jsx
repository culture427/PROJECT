import React, { useState, useEffect } from "react"
import cultone from "../images/cultone.avif"
import culttwo from "../images/culttwo.webp"
import cultthree from "../images/cultthree.webp"

const BikeCarousel = () => {
  const slides = [
    {
      title: "Speed Road Bikes",
      desc: "Built for performance and long distance rides",
      img: cultone
    },
    {
      title: "Mountain Bikes",
      desc: "Conquer rough terrains with ease and control",
      img: culttwo
    },
    {
      title: "Electric Bikes",
      desc: "Ride smarter with modern electric support",
      img: cultthree
    }
  ]

  const [index, setIndex] = useState(0)

  const nextSlide = () => {
    setIndex((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setIndex((prev) => (prev - 1 + slides.length) % slides.length)
  }

  useEffect(() => {
    const interval = setInterval(nextSlide, 4000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div style={styles.container}>

      <div style={styles.slide}>
        <img
          src={slides[index].img}
          alt="bike"
          style={styles.image}
        />

        <div style={styles.overlay}>
          <h2>{slides[index].title}</h2>
          <p>{slides[index].desc}</p>
        </div>
      </div>

      <button onClick={prevSlide} style={styles.left}>‹</button>
      <button onClick={nextSlide} style={styles.right}>›</button>

    </div>
  )
}

const styles = {
  container: {
    position: "relative",
    width: "100%",
    maxWidth: "900px",
    margin: "auto",
    overflow: "hidden",
    borderRadius: "12px"
  },

  slide: {
    position: "relative"
  },

  image: {
    width: "100%",
    height: "400px",
    objectFit: "cover",
    borderRadius: "12px"
  },

  overlay: {
    position: "absolute",
    bottom: "20px",
    left: "20px",
    background: "rgba(0,0,0,0.5)",
    color: "#fff",
    padding: "10px 15px",
    borderRadius: "8px"
  },

  left: {
    position: "absolute",
    top: "50%",
    left: "10px",
    transform: "translateY(-50%)",
    background: "rgba(0,0,0,0.5)",
    color: "#fff",
    border: "none",
    fontSize: "24px",
    cursor: "pointer",
    padding: "5px 10px",
    borderRadius: "6px"
  },

  right: {
    position: "absolute",
    top: "50%",
    right: "10px",
    transform: "translateY(-50%)",
    background: "rgba(0,0,0,0.5)",
    color: "#fff",
    border: "none",
    fontSize: "24px",
    cursor: "pointer",
    padding: "5px 10px",
    borderRadius: "6px"
  }
}

export default BikeCarousel