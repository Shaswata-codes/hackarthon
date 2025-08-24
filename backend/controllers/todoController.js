import todoModel from "../models/todoModel.js";

export const createTodo = async (req, res) => {
  try {
    const { title, description, dueDate } = req.body;
    const studentId = req.user._id;
    if (dueDate) {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const due = new Date(dueDate);

      if (due < today) {
        return res.status(400).json({
          success: false,
          message: "Due date cannot be in the past. Please select today or a future date.",
        });
      }
    }
    const newTodo = new todoModel({
      student: studentId,
      title,
      description,
      dueDate,
    });

    await newTodo.save();
    res.status(201).json({ success: true, todo: newTodo });
  } catch (error) {
    res.status(500).json({ success: false, message: "Error creating todo", error });
  }
};

export const getTodos = async (req, res) => {
  try {
    const studentId = req.user._id;
    const todos = await todoModel.find({ student: studentId });
    res.json({ success: true, todos });
  } catch (error) {
    res.status(500).json({ success: false, message: "Error fetching todos", error });
  }
};


export const deleteTodo = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedTodo = await todoModel.findByIdAndDelete(id);

    if (!deletedTodo) {
      return res.status(404).json({ success: false, message: "Todo not found" });
    }

    res.json({ success: true, message: "Todo deleted" });
  } catch (error) {
    res.status(500).json({ success: false, message: "Error deleting todo", error });
  }
};
