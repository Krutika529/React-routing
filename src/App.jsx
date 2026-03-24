import React from "react";
import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import Home from "./components/Home/Home";
import Product from "./components/Products/Products";
import Articles from "./components/Articles/Articles";
import Admin from "./components/Admin/Admin";
import NotFound from "./components/NotFound/NotFound";
import SingleProduct from "./components/Products/SingleProduct";
import Sales from "./components/Admin/Sales";
import Sellers from "./components/Admin/Sellers";
const App = () => {
  return (
    <div className="app">
      <Navbar />
      <main className="app_main">{/* Perform Routing Here */}</main>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Product />} />
        <Route path="/products/:id" element={<SingleProduct />} />
        <Route path="/articles" element={<Articles />} />
        <Route path="/admin" element={<Admin />}>
          <Route path="sales" element={<Sales />} />

          <Route path="sellers" element={<Sellers />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
};

export default App;
