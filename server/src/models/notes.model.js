import mongoose from "mongoose";

const noteSchema = new mongoose.Schema(
    {
      title: {
        type: String,
        required: true,
        trim: true,
      },
      content: {
        type: String,
        required: true,
      },
    },
    { timestamps: true }
  );
  
const userNotesSchema = new mongoose.Schema({
      userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",  
        required: true,
      },
      notes: [noteSchema],
    });

    export const Notes = mongoose.model("Note", userNotesSchema)
  
  