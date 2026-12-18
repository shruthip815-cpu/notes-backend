import Router from 'express'
import { createController, deleteNoteController, getAllNotesController, getNotesByIdController, getNotesCountController, getRecentNotesController, searchNoteController, updateNoteController } from '../controllers/notes.controller.js'
import { asyncHandler } from '../utils/error.utils.js'

const router=Router()

router.post("/",asyncHandler(createController))
router.get("/allnotes",asyncHandler(getAllNotesController))
router.get("/search",asyncHandler(searchNoteController))
router.get("/count",asyncHandler(getNotesCountController))
router.get("/recent",asyncHandler(getRecentNotesController))
router.get("/:id",asyncHandler<{ id : string }>(getNotesByIdController))
router.put("/:id",asyncHandler<{ id : string }>(updateNoteController))
router.delete("/:id",asyncHandler<{ id : string }>(deleteNoteController))


export default router