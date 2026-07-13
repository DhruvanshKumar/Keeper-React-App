import React, { useState } from "react";
import Header from "./Header";
import Footer from "./Footer";
import Note from "./Note";
import CreateArea from "./CreateArea";

function App() {
  const [notes, updateNotes] = useState([]);
  function itemAdd(title, content) {
    updateNotes((prevItems) => [
      ...prevItems,
      {
        title: title,
        content: content,
      },
    ]);
  }
  function deleteNote(id) {
    updateNotes((prevItems) => {
      return prevItems.filter((item, index) => {
        return index !== id;
      });
    });
  }
  return (
    <div>
      <Header />
      <CreateArea addNote={itemAdd} />
      {notes.map((note, index) => {
        return (
          <Note
            key={index}
            id={index}
            title={note.title}
            content={note.content}
            killNote={deleteNote}
          />
        );
      })}
      <Footer />
    </div>
  );
}

export default App;
