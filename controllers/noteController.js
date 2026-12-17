
// in-memory array to store notes
let notes = [
  {
    id: 1,
    title: "Shopping list",
    content: "Buy milk, eggs and bread",
    category: "Personal"
  },
  {
  id: 2,
  title: "Morning walk",
  content: "Walk for 30 minutes",
  category: "Health"
  },
  {
  id: 3,
  title: "Learn React",
  content: "Understand components and props",
  category: "Learning"
  }
];

// GET /api/notes
const getAllNotes = (req, res) => {
  res.status(200).json(notes);
};

// GET /api/notes/:id
const getNoteById = (req, res) => {
  const id = Number(req.params.id);
  const note = notes.find((n) => n.id === id);

  if (!note) {
    return res.status(404).json({ message: "Note not found" });
  }

  res.status(200).json(note);
};

// POST /api/notes
const createNote = (req, res) => {
  const { title, content, category } = req.body;

  const newNote = {
    id: Date.now(),
    title: title,
    content: content,
    category: category
  };

  notes.push(newNote);
  res.status(201).json(newNote);
};

// PUT /api/notes/:id
const updateNote = (req, res) => {
  const id = Number(req.params.id);
  const note = notes.find((n) => n.id === id);

  if (!note) {
    return res.status(404).json({ message: "Note not found" });
  }

  const { title, content, category } = req.body;

  // update only the fields which are sent
  if (title) {
    note.title = title;
  }
  if (content) {
    note.content = content;
  }
  if (category) {
    note.category = category;
  }

  res.status(200).json(note);
};

// DELETE /api/notes/:id
const deleteNote = (req, res) => {
  const id = Number(req.params.id);
  const index = notes.findIndex((n) => n.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Note not found" });
  }

  notes.splice(index, 1);
  res.status(200).json({ message: "Note deleted successfully" });
};

module.exports = {
  getAllNotes,
  getNoteById,
  createNote,
  updateNote,
  deleteNote
};
