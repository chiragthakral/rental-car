import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
  {
    carId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Car",
      required: true
    },

    customerName: {
      type: String,
      required: true,
      trim: true
    },

    email: {
      type: String,
      required: true,
      lowercase: true
    },

    phone: {
      type: String,
      required: true
    },
    address: {
      type: String,
      required: true
    },
    
    
    bookingDate: {
        type: Date,
        required: true
    },

    pickupLocation: {
      type: String,
      required: true
    },

    dropLocation: {
      type: String,
      required: true
    },
  },
  {
    timestamps: true
  }
);

export default mongoose.model("Order", orderSchema);
