import React from "react";
import LoginAuthentication from "./ComponentAuth/LoginAuth.jsx";
import CreateAuthentication from "./ComponentAuth/CreateAuth.jsx";
import LandingPage from "./LandingPage/Landing.jsx";
import ProductView from "./Product/Product.jsx";
import { BrowserRouter, Routes, Route } from "react-router-dom";

const App = () => {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginAuthentication />}></Route>
          <Route path="/create" element={<CreateAuthentication />}></Route>
          <Route path="/landing" element={<LandingPage />}></Route>
          <Route path="/product" element={<ProductView />}></Route>
        </Routes>
      </BrowserRouter>
    </>
  );
};

export default App;
