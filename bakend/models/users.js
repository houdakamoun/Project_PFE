const mongoose = require("mongoose");

const userSchema = mongoose.Schema(
  {
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    adresse: { type: String, required: true },
    tel: { type: String, required: true, unique: true },
    image: String,
    password: { type: String, required: true },
    sepecialite: { type: String },
    tlfnstudent: { type: String },
    cv: { type: String },
    role: { type: String },
    status: {
      type: String,
      enum: ["active", "inactive"],
      default: "inactive",
    },
    cours: [{ type: String, ref: "Course" }],
  },

  { timestamps: true }
);

const user = mongoose.model("User", userSchema);
module.exports = user;
