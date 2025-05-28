const mongoose = require("mongoose");

const ClasseSchema = new mongoose.Schema({
  name: { type: String, required: true },
  subject: { type: String, required: true },
  teacherId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  studentIds: [
    { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  ],
  courIds: [
    { type: mongoose.Schema.Types.ObjectId, ref: "Course", required: true },
  ],
  createdAt: { type: Date, default: Date.now },
});

const Classe = mongoose.model("Classe", ClasseSchema);

module.exports = Classe;
