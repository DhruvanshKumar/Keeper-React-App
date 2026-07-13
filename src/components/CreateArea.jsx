import React, { useState } from "react";

function CreateArea(props) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  function changeTitle(event) {
    const value = event.target.value;
    setTitle(value);
  }
  function changeContent(event) {
    const value = event.target.value;
    setContent(value);
  }
  return (
    <div>
      <form>
        <input
          onChange={changeTitle}
          name="title"
          placeholder="Title"
          value={title}
        />
        <textarea
          onChange={changeContent}
          name="content"
          placeholder="Take a note..."
          rows="3"
          value={content}
        />
        <button
          onClick={() => {
            props.addNote(title, content);
            setContent("");
            setTitle("");
            event.preventDefault();
          }}
        >
          Add
        </button>
      </form>
    </div>
  );
}

export default CreateArea;
