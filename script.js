const API_URL = "https://6b0ede9f9c7de9cee407033b.mockapi.io/users";

const noteForm = document.getElementById("noteForm");
const noteTitleInput = document.getElementById("noteTitle");
const noteDescInput = document.getElementById("noteDesc");
const searchInput = document.getElementById("searchInput");
const notesList = document.getElementById("notesList");
const totalNotesEl = document.getElementById("totalNotes");
const showingNotesEl = document.getElementById("showingNotes");

let allNotes = [];

// Fetch all notes on page load
window.addEventListener("DOMContentLoaded", fetchNotes);

async function fetchNotes() {
  try {
    const res = await axios.get("https://6b0ede9f9c7de9cee407033b.mockapi.io/users");
    //console.log("Fetched notes:", res.data);
    allNotes = res.data;
    renderNotes();
  } catch (err) {
    console.error("Error fetching notes:", err);
  }
}

// Add a new note
noteForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const newNote = {
    title: noteTitleInput.value.trim(),
    description: noteDescInput.value.trim(),
  };

  if (!newNote.title || !newNote.description) return;

  try {
    const res = await axios.post("https://6b0ede9f9c7de9cee407033b.mockapi.io/users", newNote);
    allNotes.push(res.data);
    noteForm.reset();
    renderNotes();
  } catch (err) {
    console.error("Error adding note:", err);
  }
});

// Delete a note
async function deleteNote(id) {
  console.log("Deleting id:", id);
  try {
    await axios.delete(`https://6b0ede9f9c7de9cee407033b.mockapi.io/users/${id}`);
    allNotes = allNotes.filter((note) => String(note.ID) !== String(id));
    renderNotes();
  } catch (err) {
    console.error("Error deleting note:", err);
  }
}

// searching notes
searchInput.addEventListener("input", renderNotes);
function renderNotes() {
  const query = searchInput.value.trim().toLowerCase();

  const filteredNotes = allNotes.filter((note) =>
    note.title.toLowerCase().includes(query)
  );

  // Update counters
  totalNotesEl.textContent = allNotes.length;
  showingNotesEl.textContent = filteredNotes.length;

  // Render list
  notesList.innerHTML = "";
  filteredNotes.forEach((note) => {
    const noteId = note._ID || note.ID; 
    const div = document.createElement("div");
    div.className = "note-card";
    div.innerHTML = `
      <h2>${note.title}</h2>
      <p>${note.description}</p>
      <button onclick="deleteNote('${noteId}')">DELETE</button>
    `;
    notesList.appendChild(div);
  });
}