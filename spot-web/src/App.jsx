import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Homes";
import About from "./pages/About";
import Deals from "./pages/Deals";
import Reservation from "./pages/Reservation";
import PartnerDetail from "./pages/PartnerDetail";
import BookingSuccess from "./pages/BookingSuccess";
import BookingHistory from "./pages/BookingHistory";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/deals" element={<Deals />} />
        <Route path="/reservation" element={<Reservation />} />
        <Route path="/partner/:id" element={<PartnerDetail />} />
        <Route path="/booking-success" element={<BookingSuccess />} />
        <Route path="/booking-history" element={<BookingHistory />} />
      </Routes>
    </BrowserRouter>
  );
}