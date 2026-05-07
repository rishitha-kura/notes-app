const express = require("express");

const router = express.Router();

const Note = require("../models/Note");


// CREATE NOTE
router.post("/", async (req, res) => {

  const note = new Note(req.body);

  const savedNote = await note.save();

  res.json(savedNote);
});


// GET NOTES
router.get("/", async (req, res) => {

  const notes = await Note.find();

  res.json(notes);
});


// DELETE NOTE
router.delete("/:id", async (req, res) => {

  await Note.findByIdAndDelete(req.params.id);

  res.json({
    message: "Deleted",
  });
});

module.exports = router;