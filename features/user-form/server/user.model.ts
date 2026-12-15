import { model, models, Schema } from "mongoose";
import { FormData } from "../types/userForm.types";

const UserSchema = new Schema<FormData>(
  {
    firstName: {
      type: String,
      required: true,
      trim: true,
    },

    lastName: {
      type: String,
      required: true,
      trim: true,
    },
    phone: {
      type: String,
      required: true,
      trim: true,
      unique: true,
    },
    gender: {
      type: String,
      enum: ["male", "female"],
      required: true,
    },
    agree: {
      type: Boolean,
      required: true,
    },
  },
  { timestamps: true },
);

export const User = models.User || model("User", UserSchema);
