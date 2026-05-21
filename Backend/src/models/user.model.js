import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },

  username: {
    type: String,
    required: true,
    unique: true,
  },

  email: {
    type: String,
    required: true,
  },

  password: {
    type: String,
    required: true,
  },

  token: {
    type: String,
    default: "",
  },

  history: [
    {
      meetingCode: String,
      date: {
        type: Date,
        default: Date.now,
      },
    },
  ],
});

export const User = mongoose.model("User", userSchema);