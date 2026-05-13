import { BrowserRouter, Routes, Route } from "react-router-dom";

import AboutUs from "./components/AboutUs";
import Addproduct from "./components/Addproduct";
import Getproduct from "./components/Getproduct";
import Makepayment from "./components/Makepayment";
import Signin from "./components/Signin";
import Signup from "./components/Signup";
import LandingPage from "./components/LandingPage";
import SplashScreen from "./components/SplashScreen";
import Cart from "./components/Cart";

import MainLayout from "./layout/MainLayout";

import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* LANDING PAGE */}
        <Route path="/" element={<LandingPage />} />

        {/* SPLASH SCREEN */}
        <Route path="/splash" element={<SplashScreen />} />

        {/* MAIN APP LAYOUT */}
        <Route element={<MainLayout />}>

          {/* PRODUCTS */}
          <Route path="/products" element={<Getproduct />} />

          {/* ADD PRODUCT */}
          <Route path="/addproduct" element={<Addproduct />} />

          {/* CART */}
          <Route path="/cart" element={<Cart />} />

          {/* PAYMENT */}
          <Route path="/makepayment/:id" element={<Makepayment />} />

          {/* BIKE CATEGORIES */}
          <Route path="/bikes" element={<Getproduct />} />
          <Route path="/bikes/mountain" element={<Getproduct />} />
          <Route path="/bikes/road" element={<Getproduct />} />
          <Route path="/bikes/electric" element={<Getproduct />} />
          <Route path="/bikes/hybrid" element={<Getproduct />} />

          {/* ABOUT US */}
          <Route path="/about" element={<AboutUs />} />

        </Route>

        {/* AUTH */}
        <Route path="/signup" element={<Signup />} />
        <Route path="/signin" element={<Signin />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;