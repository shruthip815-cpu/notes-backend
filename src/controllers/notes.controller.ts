import type {Request,Response} from "express"
import type { Note } from "../types/notes.type.js"
import NoteDao from "../dao/note.dao.js"
import sendResponse from "../utils/response.utils.js"


export async function createController(req:Request<{},{},Note>,res:Response){
     const {title,content}=req.body
     const newNote=await NoteDao.createNote({title,content})
     sendResponse(res,201,"Note is created Successfully",newNote)
}


export async function getNotesByIdController(req:Request<{id:string},{},{}>,res:Response){
        const {id}=req.params
        const note=await NoteDao.getNoteById(id)
        if(!note){
            sendResponse(res,404,"Note not Found")
            return
        }
        sendResponse(res,200,"Note retrived successfully",note)
}



export async function getAllNotesController(req:Request<{},{},{}>,res:Response){
    const allNotes=await NoteDao.listAllNotes()
    sendResponse(res,200,"All Notes are retrived successfully",allNotes)
}


export async function updateNoteController(req:Request<{id:string},{},Note>,res:Response){
    const {title,content}=req.body
    const {id}=req.params
    const updatedNote=await NoteDao.updateNoteById(id,{title,content})
    if(!updatedNote){
        sendResponse(res,404,"Note not Found")
        return
    }
    sendResponse(res,200,"Note Updated",updatedNote)
}

export async function deleteNoteController(req:Request<{id:string},{},{}>,res:Response){
    const {id}=req.params
    const deleteNote=await NoteDao.deleteNoteById(id);
    if(!deleteNote){
        sendResponse(res,404,"Note not Found")
        return
    }
    sendResponse(res,200,"Note Deleted",deleteNote)
}

export async function searchNoteController(req:Request<{},{},{title:string}>,res:Response){
    const title=req.query.title;
    if (typeof title !== "string") {
            throw new Error("Invalid title");
    }
    const note=await NoteDao.searchNote(title);
    if(!note){
        sendResponse(res,404,"Note not Found")
        return
    }
    sendResponse(res,200,"Note Found",note)

}

export async function getNotesCountController(req:Request<{},{},{}>,res:Response){
    const count=await NoteDao.notesCount();
    sendResponse(res,200,"Notes Counted",count)
}

export async function getRecentNotesController(req:Request<{},{},{}>,res:Response){
    const note=await NoteDao.getRecentNote();
    sendResponse(res,200,"Notes Counted",note)
}