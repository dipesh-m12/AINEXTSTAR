import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import BookService from "./pages/BookService";
import Home from "./pages/Home";
import VendorOnboardingBook from "./pages/VendorOnboarding";
const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/book-service" element={<BookService />} />
        <Route path="/vendor-onboarding" element={<VendorOnboardingBook />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
