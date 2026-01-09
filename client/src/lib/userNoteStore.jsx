import { create } from "zustand";
import { axiosInstance } from "./axios";
import toast from "react-hot-toast";

export const useNoteStore = create((set) => ({
    getAllNotes: async () => {
    try {
      const res = await axiosInstance.get("/notes/get-notes");
      const data = await res.data;
      console.log(data);
      
      return data;
    } catch (error) {
      toast.error("Failed to load Notes");
    }
  },

  createNewNotes: async (data) => {
    try {
      await axiosInstance.post("/notes/create", data);
      toast.success("Note created successfully");
      return;
    } catch (error) {
      toast.error("Failed to create Notes");
    }
  },

  deleteOneNote: async (noteId) => {
    try {
   
    
        await axiosInstance.delete(`/notes/delete/${noteId}`);
              toast.success("Note deleted successfully");
    } catch (error) {
      toast.error("Failed to delete note");
    }
  },

  updateOneNote: async (data) => {
    try {
      await axiosInstance.put("/notes/update", data);
      toast.success("Note updated successfully");
    } catch (error) {
      toast.error("Failed to update note");
    }
  },
}));
