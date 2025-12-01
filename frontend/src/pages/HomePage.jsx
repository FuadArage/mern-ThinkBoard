import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import Navbar from "../components/Navbar";
import RateLimiteedUi from "../components/RateLimiteedUi";
import NoteCard from "../components/NoteCard";
import api from "../lib/axios";
import NotesNotFound from "../components/NotesNotFound";
const HomePage = () => {
  const [isRteLimited, setisRteLimited] = useState(false);
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const fetchNotes = async () => {
      try {
        const res = await api.get("/notes");
        console.log(res.data);
        setNotes(res.data);
        setisRteLimited(false);
      } catch (error) {
        console.log("Error fetching notes");
        if (error.response.status === 429) {
          setisRteLimited(true);
        } else {
          toast.error("failed to load notes");
        }
      } finally {
        setLoading(false);
      }
    };
    fetchNotes();
  }, []);

  return (
    <div className="min-h-screen">
      <Navbar />
      {isRteLimited && <RateLimiteedUi />}
      <div className="max-w-7xl max-auto p-4 mt-6">
        {loading && (
          <div className="text-center text-primary py-10">
            Loading notes...{" "}
          </div>
        )}

        {notes.length === 0 && !isRteLimited && !loading && <NotesNotFound />}

        {notes.length > 0 && !isRteLimited && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {notes.map((note) => (
              <div key={note._id}>
                {/* {note.title} | {note.content} */}
                <NoteCard note={note} setNotes={setNotes} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default HomePage;
