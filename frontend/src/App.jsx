import React, { useState } from "react";
import HousesList from "./components/HousesList";
import BillingDetails from "./components/BillingDetails";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

export default function App() {
  const [selectedHouse, setSelectedHouse] = useState(null); // <-- here is the fix

  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={<HousesList onSelectHouse={house => setSelectedHouse(house)} />}
        />
        <Route
          path="/billing"
          element={<BillingDetails />}
        />
      </Routes>
    </Router>
  );
}
