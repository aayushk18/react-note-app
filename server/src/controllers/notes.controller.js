import mongoose from "mongoose";
import { Notes } from "../models/notes.model.js";




export const getNotes = async (req, res) => {
    const userId = req.user.id; 
  try {
   

    const userNotes = await Notes.findOne({ userId });

    if (!userNotes) {
      return res.status(200).json([]);
    }

    res.status(200).json(userNotes.notes);
  } catch (error) {
    console.log("Error in note Controller", error.message)
    res.status(500).json({ message: "Internal Server error" });
  }

 
};

export const createNotes = async (req, res) => {
    const userId = req.user.id; // from JWT middleware
    const { title, content } = req.body;
  try {

    console.log(title, content);
    

    if (!title || !content) {
        return res.status(400).json({ message: "Title and content are required" });
      }
   
      let userNotes = await Notes.findOne({ userId });
  
    
      if (!userNotes) {
        userNotes = new Notes({
          userId,
          notes: [{ title, content }],
        });
      } else {
         
        userNotes.notes.push({ title, content });
      }
  
      await userNotes.save();
  
      res.status(201).json({
        message: "Note created successfully",
        note: userNotes.notes[userNotes.notes.length - 1],
      });


  } catch (error) {
    console.log("Error in note Controller", error.message)
    res.status(500).json({ message: "Internal Server error" });

  }
};

export const updateNotes = async (req, res) => {

    const userId = req.user.id;  
  const { noteId, title, content } = req.body;
  try {



    if (!title || !content) {
      return res.status(400).json({ message: "Title and content are required" });
    }

    const userNotes = await Notes.findOne({ userId });

    if (!userNotes) {
      return res.status(404).json({ message: "Notes not found" });
    }

    const note = userNotes.notes.id(noteId);

    if (!note) {
      return res.status(404).json({ message: "Note not found" });
    }

    note.title = title;
    note.content = content;

    await userNotes.save();


    res.status(200).json({
        message: "Note updated successfully",
        note,
      });
    
  } catch (error) {
    console.log("Error in note Controller", error.message)

  }
};



export const deleteNotes = async (req, res) => {
    const userId = req.user.id;   
  
    const { noteId } = req.params;
    console.log(noteId);
    

  try {



    const userNotes = await Notes.findOne({ userId });

   
    
    if (!userNotes) {
      return res.status(404).json({ message: "Notes not found" });
    }

    const note = userNotes.notes.id(noteId);



    if (!note) {
      return res.status(404).json({ message: "Note not found" });
    }

    note.deleteOne();

    await userNotes.save();

    res.status(200).json({ message: "Note deleted successfully" });


  } catch (error) {
    console.log("Error in note Controller", error.message)
    res.status(500).json({ message: "Internal Server error" });


  }
};
