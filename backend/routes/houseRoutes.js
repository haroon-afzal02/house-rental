import express from "express";
import House from "../models/house.js";

const router = express.Router();

// ✅ Add new house
router.post("/", async (req, res) => {
    try {
        const house = new House(req.body);
        await house.save();
        res.status(201).json(house);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// ✅ Get all houses or search
router.get("/", async (req, res) => {
  const { query } = req.query;
  let filter = {};

  if (query) {
    filter = {
      $or: [
        { houseNumber: Number(query) || 0 },
        { areaName: { $regex: query, $options: "i" } },
        { city: { $regex: query, $options: "i" } },
      ],
    };
  }

  try {
    const houses = await House.find(filter);
    res.json(houses);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


export default router;
