import { createSlice } from '@reduxjs/toolkit'
import { toast } from 'react-toastify'
const initialState = {
  notes: localStorage.getItem("notes")
    ? JSON.parse(localStorage.getItem("notes"))
    : [],
};

export const notesSlice = createSlice({
  name: 'notes',
  initialState,
  reducers: {
    addToNotes: (state,action) => {
      const notes = action.payload
      state.notes.push(notes)
      localStorage.setItem('notes', JSON.stringify(state.notes))
      toast.success('Note Added Successfully');
      
    },
    updataToNotes: (state,action) => {
      const notes = action.payload
      const index = state.notes.findIndex(note => note.id === notes.id)
      state.notes[index] = notes

      localStorage.setItem('notes', JSON.stringify(state.notes))
      toast.success('Note Updated Successfully');
      
    },
    resetAllNotes: (state, action) => {
      state.notes = [];
      localStorage.removeItem('notes');
      toast.success('All Notes Deleted Successfully');
    },
    removeFromNotes: (state, action) => {
      const notesId  = action.payload;
      const index = state.notes.findIndex((item) => item._id === notesId);
      if(index >= 0){
        state.notes.splice(index, 1);
        localStorage.setItem('notes', JSON.stringify(state.notes));
        toast.success('Note Deleted Successfully');
      }
    },
  },
})

export const {addToNotes,updataToNotes,resetAllNotes,removeFromNotes} = notesSlice.actions

export default notesSlice.reducer