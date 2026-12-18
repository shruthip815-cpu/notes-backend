import noteModel from "../models/notes.model.js";
import type NoteModel from "../models/notes.model.js"
import type { Note,NoteDocument } from "../types/notes.type.js";
import type { Types } from 'mongoose';

class NoteDao{
    private noteModel:typeof NoteModel
    constructor(noteModel:typeof NoteModel){
            this.noteModel=noteModel
    }
    async createNote(note:Omit<Note, 'createdAt' | 'updatedAt'>):Promise<NoteDocument>{
        const newNote=await this.noteModel.create(note)
        return newNote
    }
    async getNoteById(id:String):Promise<NoteDocument|null>{
        const note=await this.noteModel.findById(id)
        return note
    }
    async listAllNotes():Promise<NoteDocument[]>{
         const notes=await this.noteModel.find()
         return notes
    }
    async updateNoteById(id:string,note:Omit<Note, 'createdAt' | 'updatedAt'>):Promise<NoteDocument|null>{
        const updatedNote=await this.noteModel.findByIdAndUpdate(id,note,{ new: true ,runValidators:true})
        return updatedNote
    }
    async deleteNoteById(id:string):Promise<NoteDocument|null>{
        const deleteNote=await this.noteModel.findByIdAndDelete(id);
        return deleteNote
    }
    async searchNote(title:string):Promise<NoteDocument|null>{

         const note=await this.noteModel.findOne({title})
        
        return note
    }
    async notesCount():Promise<number|null>{
        const number=await this.noteModel.countDocuments();
        return number
    }
    async getRecentNote():Promise<NoteDocument|null>{
        const note=await this.noteModel.findOne().sort({createdAt:-1}).limit(1)
        return note
    }
}

const NoteDaoInstance=new NoteDao(noteModel)

export default NoteDaoInstance