import mongoose from "mongoose";

const houseSchema = new mongoose.Schema({
    houseNumber: { type: Number, required: true },
    areaName: { type: String, required: true },
    city: { type: String, required: true },
    rentPerMonth: { type: Number, required: true },
    imageUrl: { type: String, required: true } // new field for image link
}, { timestamps: true });

export default mongoose.model("House", houseSchema);
