import React, { useState } from 'react'
import { data, useSearchParams } from 'react-router-dom';
import { addToNotes, updataToNotes } from '../redux/notesSlice';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect } from 'react';
const Home = () => {
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [searchParams, setSearchParams] = useSearchParams();
  const notesId = searchParams.get('notesid');
  const dispathc = useDispatch();
  const allNotes = useSelector((state) => state.notes.notes)

  function createNotes() {
    const notes = {
      title: title,
      content: desc,
      _id: notesId || Date.now().toString(36),
      createdAt: new Date().toISOString().split('T')[0],

    }


    if (notesId) {
      dispathc(updataToNotes(notes));
    }
    else {
      dispathc(addToNotes(notes));
    }

    setTitle('');
    setDesc('');
    setSearchParams({});
  }
  useEffect(() => {
    if (notesId) {
      const notes = allNotes.find((n) => n._id === notesId);
      setTitle(notes.title)
      setDesc(notes.content)
    }
  }, [notesId])



  return (
<div className="min-h-screen bg-black flex flex-col items-center py-30 px-4 ">
  
  {/* Title Input + Button */}
  <div className="w-full max-w-3xl flex flex-col md:flex-row items-center gap-4">
    <input
      className="flex-1 bg-[#1C1C1E] text-white rounded-xl p-4 text-lg border border-zinc-700 shadow-md focus:outline-none focus:ring-2 focus:ring-yellow-400"
      type="text"
      placeholder="Enter title here"
      value={title}
      onChange={(e) => setTitle(e.target.value)}
    />
    <button
      className="bg-[#FED702] text-[#1C1C1E] font-bold text-base md:text-lg rounded-xl px-6 py-3 shadow-md hover:bg-yellow-500 transition"
      onClick={createNotes}
    >
      {notesId ? "Update My Notes" : "Create My Notes"}
    </button>
  </div>

  {/* Description */}
  <div className="w-full max-w-3xl mt-8">
    <textarea
      placeholder="Enter description here"
      onChange={(e) => setDesc(e.target.value)}
      value={desc}
      className="w-full bg-[#1C1C1E] text-zinc-200 text-lg leading-relaxed p-4 rounded-xl border border-zinc-700 shadow-md focus:outline-none focus:ring-2 focus:ring-yellow-400 resize-none"
      rows={16}
    ></textarea>
  </div>
</div>


  )
}

export default Home
