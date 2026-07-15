import React, { useState } from "react";
import AddIcon from '@mui/icons-material/Add';
import Fab from '@mui/material/Fab';
import Zoom from '@mui/material/Zoom';


function CreateArea(props) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [rows, setRows] = useState(1);
  const [flag, setFlag] = useState(false);
  function clickEvent(){
    setRows(3);
    setFlag(true);
  }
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
        {flag ? (
  <input
    onChange={changeTitle}
    name="title"
    placeholder="Title"
    value={title}
  />
) : null}
        
        <textarea
          onClick={clickEvent}
          onChange={changeContent}
          name="content"
          placeholder="Take a note..."
          rows={rows}
          value={content}
        />
        <Zoom in={flag}>
        <Fab
          aria-label="add note"
          type="button"
          onClick={(event) => {
            event.preventDefault();
            props.addNote(title, content);
            setContent("");
            setTitle("");
          }}
          sx={{
            position: "absolute",
            right: "18px",
            bottom: "-18px",
            backgroundColor: "#f5ba13",
            color: "#fff",
            boxShadow: "0 1px 3px rgba(0, 0, 0, 0.3)",
            zIndex: 1,
            "&:hover": {
              backgroundColor: "#f5ba13",
            },
          }}
        >
          <AddIcon />
        </Fab>
        </Zoom>
      </form>
    </div>
  );
}

export default CreateArea;
