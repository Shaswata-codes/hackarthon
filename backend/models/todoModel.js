import mongoose from "mongoose";

const todoSchema = new mongoose.Schema({
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "users",
    required: true,
  },
  title: { type: String, required: true },
  description: { type: String },
  dueDate: { type: Date },
}, { timestamps: true });

const todoModel = mongoose.models.todos || mongoose.model("todos", todoSchema);
export default todoModel;
