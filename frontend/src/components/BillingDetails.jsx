import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

export default function BillingDetails() {
  const navigate = useNavigate();
  const location = useLocation();
  const house = location.state?.house;

  // Redirect if no house data
  if (!house) {
    navigate("/");
    return null;
  }

  const [months, setMonths] = useState(0);
  const totalBill = months * house.rentPerMonth;

  return (
    <div className="bg-gray-100 min-h-screen p-8 flex justify-center items-center">
      <div className="bg-white rounded-lg shadow-lg max-w-5xl w-full flex flex-col md:flex-row overflow-hidden">
        {/* Left: Image */}
        <div className="md:w-1/2 h-64 md:h-auto">
          <img
            src={house.imageUrl}
            alt={`${house.areaName} house`}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </div>

        {/* Right: Billing details */}
        <div className="md:w-1/2 p-8 flex flex-col justify-center">
          <h1 className="text-indigo-500 text-3xl font-bold mb-8 text-center md:text-left">
            Billing Details
          </h1>

          <div>
            <h2 className="text-gray-900 text-xl font-semibold mb-4 text-center md:text-left">
              House Information
            </h2>

            <p>
              <strong>Area Name:</strong> {house.areaName}
            </p>
            <p>
              <strong>City:</strong> {house.city}
            </p>
            <p>
              <strong>House Number:</strong> {house.houseNumber}
            </p>
            <p>
              <strong>Rent per Month:</strong> ₨ {house.rentPerMonth.toLocaleString()}
            </p>

            <hr className="my-6" />

            <label
              htmlFor="months"
              className="block text-gray-700 font-semibold mb-2"
            >
              Number of Months to Rent:
            </label>
            <input
              id="months"
              type="number"
              min="1"
              placeholder="0"
              value={months}
              onChange={(e) => {
                const val = parseInt(e.target.value);
                setMonths(val > 0 ? val : 0);
              }}
              className="w-full border border-gray-300 rounded-md p-2 mb-4"
            />

            <p className="text-indigo-600 font-semibold text-lg">
              Total Bill: ₨ {totalBill.toLocaleString()}
            </p>

            <button
              onClick={() => navigate(-1)}
              className="mt-6 w-full bg-indigo-500 hover:bg-indigo-600 text-white font-semibold py-2 rounded-md transition"
            >
              Back to Houses List
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
