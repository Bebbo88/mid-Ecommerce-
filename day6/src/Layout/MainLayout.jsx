import React from "react";
import SharedLayout from "../Layout/SharedLayout";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "../Pages/Home";
import ProductDetails from "../Pages/ProductDetails";
import ProductList from "../Pages/ProductList";
import NotFound from "../Pages/NotFound";

export default function MainLayout() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<SharedLayout />}>
            <Route index element={<Home />} />

            <Route path="products" element={<ProductList />} />

            <Route path="products/:id" element={<ProductDetails />} />

            <Route path="products/:id/edit" element={<Home />} />

            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}
