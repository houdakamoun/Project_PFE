const mongoose = require("mongoose");

const NoteSchema = new mongoose.Schema({
  note: { type: Number, required: true },
  commentaires: { type: String, required: false },

  mention: { type: String },
  createdAt: { type: Date, default: Date.now },
  teacherId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  studentIds: [
    { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  ],
  courseIds: [
    { type: mongoose.Schema.Types.ObjectId, ref: "Course", required: true },
  ],
});

const Note = mongoose.model("Note", NoteSchema);

module.exports = Note;
