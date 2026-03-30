const express = require("express");
const Note = require("../models/Note");
const auth = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", auth, async (req,res)=>{
  const note = await Note.create({ ...req.body, userId: req.user.id });
  res.json(note);
});

router.get("/", auth, async (req,res)=>{
  const notes = await Note.find({ userId: req.user.id });
  res.json(notes);
});

router.delete("/:id", auth, async (req,res)=>{
  await Note.findByIdAndDelete(req.params.id);
  res.json({ msg:"Deleted" });
});

module.exports = router;