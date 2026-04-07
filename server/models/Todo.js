const mongoose = require("mongoose");

const TodoSchema = new mongoose.Schema({
  title: String,
  dueDate: String,
  priority: String,
  completed: { type: Boolean, default: false },
});

module.exports = mongoose.model("Todo", TodoSchema);
