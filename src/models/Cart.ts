import mongoose, { Schema, models, model } from "mongoose";

const CartItemSchema = new Schema(
  {
    productId: {
      type: String,
      required: true,
    },
    name: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
    quantity: {
      type: Number,
      required: true,
      default: 1,
    },
  },
  { _id: false }
);

const CartSchema = new Schema(
  {
    userEmail: {
      type: String,
      required: true,
      unique: true,
    },
    items: {
      type: [CartItemSchema],
      default: [],
    },
  },
  { timestamps: true }
);

export const Cart = models.Cart || model("Cart", CartSchema);
