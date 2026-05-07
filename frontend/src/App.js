import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {

  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  // FETCH NOTES
  const fetchNotes = async () => {

    const res = await axios.get(
      "http://localhost:5000/api/notes"
    );

    setNotes(res.data);
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  // ADD NOTE
  const addNote = async () => {

    if (!title || !content) {
      return alert("Please fill all fields");
    }

    await axios.post(
      "http://localhost:5000/api/notes",
      {
        title,
        content,
      }
    );

    setTitle("");
    setContent("");

    fetchNotes();
  };

  // DELETE NOTE
  const deleteNote = async (id) => {

    await axios.delete(
      `http://localhost:5000/api/notes/${id}`
    );

    fetchNotes();
  };

  return (

    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(to right, #141e30, #243b55)",
        padding: "40px",
        fontFamily: "Arial",
      }}
    >

      <div
        style={{
          maxWidth: "700px",
          margin: "auto",
          background: "#ffffff",
          padding: "30px",
          borderRadius: "20px",
          boxShadow: "0px 0px 20px rgba(0,0,0,0.3)",
        }}
      >

        <h1
          style={{
            textAlign: "center",
            color: "#243b55",
            marginBottom: "30px",
          }}
        >
          📝 Notes App
        </h1>

        <input
          type="text"
          placeholder="Enter title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{
            width: "100%",
            padding: "15px",
            borderRadius: "10px",
            border: "1px solid #ccc",
            marginBottom: "15px",
            fontSize: "16px",
          }}
        />

        <textarea
          placeholder="Enter content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows="5"
          style={{
            width: "100%",
            padding: "15px",
            borderRadius: "10px",
            border: "1px solid #ccc",
            marginBottom: "20px",
            fontSize: "16px",
          }}
        />

        <button
          onClick={addNote}
          style={{
            width: "100%",
            padding: "15px",
            background: "#243b55",
            color: "white",
            border: "none",
            borderRadius: "10px",
            fontSize: "18px",
            cursor: "pointer",
            marginBottom: "30px",
          }}
        >
          Add Note
        </button>

        {

          notes.map((note) => (

            <div
              key={note._id}
              style={{
                background: "#f4f4f4",
                padding: "20px",
                borderRadius: "15px",
                marginBottom: "20px",
                boxShadow: "0px 3px 10px rgba(0,0,0,0.1)",
              }}
            >

              <h2
                style={{
                  color: "#243b55",
                  marginBottom: "10px",
                }}
              >
                {note.title}
              </h2>

              <p
                style={{
                  color: "#444",
                  marginBottom: "15px",
                }}
              >
                {note.content}
              </p>

              <button
                onClick={() => deleteNote(note._id)}
                style={{
                  padding: "10px 20px",
                  background: "#ff4d4d",
                  color: "white",
                  border: "none",
                  borderRadius: "8px",
                  cursor: "pointer",
                }}
              >
                Delete
              </button>

            </div>
          ))
        }

      </div>

    </div>
  );
}

export default App;