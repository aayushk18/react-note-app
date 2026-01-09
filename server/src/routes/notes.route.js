import express from "express";
import { createNotes, deleteNotes, getNotes, updateNotes } from "../controllers/notes.controller.js"
import { protectRoute } from "../middleware/auth.middleware.js"


export const router = express.Router();


router.get("/get-notes", protectRoute, getNotes)

router.post("/create", protectRoute, createNotes)

router.put("/update", protectRoute, updateNotes)

router.delete("/delete/:noteId", protectRoute, deleteNotes)





export default router;
