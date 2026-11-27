import { useState } from "react";
import GothicButton from "./GothicButton";

function Notes({notes = [], onAddNote, onDeleteNote}) {
    const [showMessageBox, setShowMessageBox] = useState(false);
    const [note, setNote] = useState("")
    const [error, setError] = useState("")

    const handleNoteChange = (e) => {
        setNote(e.target.value);
    };
    
    const handleSubmit = () => {
        if (note.trim() === "") {
            setError("write any notes for today.");
            return;
        }
        onAddNote?.(note.trim())
        setNote("");
        setError("");
        setShowMessageBox(false)
    };

    return (
        <div className="card-box">
         <div className="note-box" onClick={() => setShowMessageBox(true)}>
         <strong>Click Here To Write Note</strong>
         </div>
        

          {showMessageBox && (
                <div className="massage-box">
                    <textarea  id="note"
                               value={note}
                               onChange={handleNoteChange}
                               placeholder="Write your texts here..."
                               rows={4}
                               cols={30}
                               />
                    {error && <p className="note-error" role="alert">{error}</p>}
                    <GothicButton onClick={handleSubmit}>Submit Your Rirutal.</GothicButton>
                </div>
          )}

          {notes.length > 0 && (
            <ul className="note-list">
            {[...notes].reverse().map((n) => (
                <li key={n.id} className="note-item">
                    <div className="inside-note">
                    <span className="note-date">{n.date}</span>
                    <p>{n.text}</p>
                    </div>
                  
                    <GothicButton  onClick={() => onDeleteNote?.(n.id)}>
                        Delete Note
                    </GothicButton>
                </li>
            ))}
            </ul>
          )}
        </div>
    );
}

export default Notes