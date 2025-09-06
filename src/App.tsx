import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import BookService from "./pages/BookService";
import Home from "./pages/Home";
import VendorOnboardingBook from "./pages/VendorOnboarding";
import BookingSuccess from "./pages/BookingSuccess";
import CheckoutPage from "./pages/Checkout";
import SignInPage from "./pages/SignInPage";
import SignUpPage from "./pages/SignUpPage";
import NotFoundPage from "./pages/NotFound";
import Admin from "./pages/Admin";
import ProfilePage from "./pages/Profile";

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/book-service" element={<BookService />} />
        <Route path="/vendor-onboarding" element={<VendorOnboardingBook />} />
        <Route path="/booking-success" element={<BookingSuccess />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/signin" element={<SignInPage />} />
        <Route path="/signup" element={<SignUpPage />} />
        <Route path="/admin-panel" element={<Admin />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="*" element={<NotFoundPage />} />



      </Routes>
    </BrowserRouter>
  );
};

export default App;
