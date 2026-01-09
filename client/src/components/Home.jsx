import React, { useEffect, useState } from "react";
import { NotebookPen, PlusCircle, StickyNote } from "lucide-react";
import NoteForm from "./notes/NoteForm.jsx";
import NoteList from "./notes/NoteList.jsx";
import { useNoteStore } from "../lib/userNoteStore.jsx";



const Home = () => {
    const [notes, setNotes] = useState([]);

    const {getAllNotes} = useNoteStore()

    
  
    const fetchNotes = async () => {
      try {
         
      const data = await getAllNotes()
   
      setNotes(data);
      } catch (error) {
        toast.error("Failed to load Notes")
      }
    
    };
  
    useEffect(() => {

     
        
      fetchNotes();
    }, []);
  
    return (
      <main className="min-h-screen bg-linear-to-br from-gray-50 via-gray-100 to-gray-200 px-4 sm:px-6 py-8">
        <div className="max-w-3xl mx-auto space-y-8">
    
     
    
          {/* Create Note */}
          <section className="bg-white rounded-2xl shadow-md hover:shadow-lg transition p-5 sm:p-6">
            <div className="flex items-center gap-2 mb-4">
              <PlusCircle className="w-5 h-5 text-gray-700" />
              <h2 className="text-lg font-semibold text-gray-700">
                Create a New Note
              </h2>
            </div>
    
            <NoteForm fetchNotes={fetchNotes} />
          </section>
  
        {/* Notes List */}
        <section className="bg-white rounded-2xl shadow-md hover:shadow-lg transition p-5 sm:p-6">
          <div className="flex items-center gap-2 mb-4">
            <StickyNote className="w-5 h-5 text-gray-700" />
            <h2 className="text-lg font-semibold text-gray-700">
              Your Notes
            </h2>
          </div>
  
          <NoteList notes={notes} fetchNotes={fetchNotes} />
        </section>
  
      </div>
    </main>
  );
    
  }

  export default Home
  