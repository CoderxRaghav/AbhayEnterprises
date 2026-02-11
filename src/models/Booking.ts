import mongoose, { Schema, models } from "mongoose";

const BookingSchema = new Schema(
  {
    email: {
      type: String,
      required: true,
    },
    mobile: {
      type: String,
      required: true,
    },
    query: {
      type: String,
      required: true,
    },
    serviceType: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true, // <-- THIS CREATES TIMESTAMP AUTOMATICALLY
  }
);

export const Booking =
  mongoose.models.Booking || mongoose.model("Booking", BookingSchema);
