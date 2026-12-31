import { Router } from "express";
import mongoose from "mongoose";
import { NoteModel } from "./note.model.js";

export const notesRouter = Router();

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isValidNoteInput(
  value: unknown,
): value is { title: string; content: string } {
  if (!isRecord(value)) return false;

  return (
    typeof value.title === "string" &&
    value.title.trim().length > 0 &&
    typeof value.content === "string" &&
    value.content.trim().length > 0
  );
}

function isValidNoteUpdate(
  value: unknown,
): value is { title?: string; content?: string } {
  if (!isRecord(value)) return false;

  const keys = Object.keys(value);
  return (
    keys.length > 0 &&
    keys.every((key) => key === "title" || key === "content") &&
    keys.every(
      (key) =>
        typeof value[key] === "string" && value[key].trim().length > 0,
    )
  );
}

notesRouter.post("/", async (request, response) => {
  if (!isValidNoteInput(request.body)) {
    response
      .status(400)
      .json({ error: "title and content must be non-empty strings" });
    return;
  }

  const note = await NoteModel.create({
    title: request.body.title,
    content: request.body.content,
  });
  response.status(201).json(note);
});

notesRouter.get("/", async (_request, response) => {
  const notes = await NoteModel.find().sort({ createdAt: -1 });
  response.json(notes);
});

notesRouter.get("/:id", async (request, response) => {
  if (!mongoose.isValidObjectId(request.params.id)) {
    response.status(400).json({ error: "Invalid note ID" });
    return;
  }

  const note = await NoteModel.findById(request.params.id);
  if (!note) {
    response.status(404).json({ error: "Note not found" });
    return;
  }
  response.json(note);
});

notesRouter.patch("/:id", async (request, response) => {
  if (!mongoose.isValidObjectId(request.params.id)) {
    response.status(400).json({ error: "Invalid note ID" });
    return;
  }
  if (!isValidNoteUpdate(request.body)) {
    response.status(400).json({
      error: "Provide title and/or content as valid strings",
    });
    return;
  }

  const note = await NoteModel.findByIdAndUpdate(
    request.params.id,
    { $set: request.body },
    { returnDocument: "after", runValidators: true },
  );
  if (!note) {
    response.status(404).json({ error: "Note not found" });
    return;
  }
  response.json(note);
});

notesRouter.delete("/:id", async (request, response) => {
  if (!mongoose.isValidObjectId(request.params.id)) {
    response.status(400).json({ error: "Invalid note ID" });
    return;
  }

  const note = await NoteModel.findByIdAndDelete(request.params.id);
  if (!note) {
    response.status(404).json({ error: "Note not found" });
    return;
  }
  response.status(204).send();
});
