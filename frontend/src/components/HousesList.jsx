import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function HousesList({ onSelectHouse }) {
  const [houses, setHouses] = useState([]);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`http://localhost:5000/api/houses${search ? "?query=" + search : ""}`)
      .then((res) => res.json())
      .then(setHouses)
      .catch(console.error);
  }, [search]);

  // Handler for button click
  function handleViewDetails(house) {
    onSelectHouse(house);
   navigate("/billing", { state: { house } }) 
  }

  return (
    <div className="bg-gray-200 min-h-screen p-8">
      <h1 className="text-indigo-500 text-3xl font-bold text-center mb-6">
        Available Houses for Rent
      </h1>

      <input
        type="text"
        placeholder="Search by house number, area, or city..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="
          block
          mx-auto
          mb-8
          w-full max-w-md
          rounded-lg
          border-2
          border-indigo-300
          px-4 py-3
          text-lg
          focus:outline-none focus:border-indigo-500
          transition-colors
        "
      />

      {houses.length === 0 ? (
        <p className="text-center text-gray-500 text-xl">No houses found.</p>
      ) : (
        <div className="flex flex-wrap justify-center gap-6 max-w-6xl mx-auto">
          {houses.map((house) => (
            <div
              key={house._id}
              className="
                bg-white
                rounded-xl
                shadow-md
                overflow-hidden
                w-72
                transform
                transition
                duration-300
                hover:scale-105
                hover:shadow-xl
                flex
                flex-col
                justify-between
              "
            >
              <img
                src={house.imageUrl}
                alt={`${house.areaName} house`}
                className="w-full h-44 object-cover"
                loading="lazy"
              />
              <div className="p-4 flex-grow">
                <h2 className="text-gray-900 font-semibold mb-1">
                  Area Name: <span className="text-gray-700 font-light px-1">{house.areaName}</span>
                </h2>
                <h2 className="text-gray-900 font-semibold mb-1">
                  City: <span className="text-gray-700 font-light px-1">{house.city}</span>
                </h2>
                <p className="text-gray-900 font-semibold mb-1">
                  House Number: <span className="text-gray-700 font-light px-1">{house.houseNumber}</span>
                </p>
                <p className="text-indigo-500 font-semibold mt-3 text-medium">
                  {house.rentPerMonth.toLocaleString()} <span className="text-gray-700">PKR/<small>month</small></span>
                </p>
              </div>
              <div className="p-4">
                <button
                  onClick={() => handleViewDetails(house)}
                  className="
                    w-full
                    bg-indigo-500
                    hover:bg-indigo-600
                    text-white
                    font-semibold
                    py-2
                    rounded-lg
                    transition
                    duration-300
                  "
                >
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
