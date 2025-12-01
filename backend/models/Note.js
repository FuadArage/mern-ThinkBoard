import mongoose, { Types } from "mongoose";

// create a shema
// model based off of that shema

const noteSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },

    content: {
      type: String,
      required: true,
    },
  },
  { timestamps: true } //createdAt , updatedAt
);

const Note = mongoose.model("Note", noteSchema);

export default Note;
