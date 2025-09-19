import React, { useState } from 'react'
import { useSelector } from 'react-redux'
import { useDispatch } from 'react-redux'
import { removeFromNotes } from '../redux/notesSlice'; // Ensure the correct file extension
import { toast } from 'react-toastify';
import { NavLink } from 'react-router-dom';
import { AiOutlineEdit } from "react-icons/ai";
import { GrView } from "react-icons/gr";
import { FaRegCopy } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { IoMdShare } from "react-icons/io";
const Notes = () => {
  const notes = useSelector((state) => state.notes.notes);
  const dispatch = useDispatch();
  const [searchTerm, setSearchTerm] = useState('');
  const filteredData = notes.filter(
    (note) => note.title.toLowerCase().includes(searchTerm.toLowerCase())
  )

  function handleDelete(notesId) {
    dispatch(removeFromNotes(notesId));
  }

 
  return (
    <div>
      {/* Search Input */}
      <div className="flex items-center justify-center mt-40">
        <input
          className="bg-[#1C1C1E] text-[#BFBFBF] p-3 rounded-xl w-[320px] md:w-[400px] focus:outline-none focus:ring-2 focus:ring-yellow-400 placeholder:text-gray-500"
          type="search"
          placeholder="Search Notes"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Notes Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10 px-6">
        {filteredData.length > 0 &&
          filteredData.map((notes, index) => (
            <div
              key={notes.id || index}
              className="bg-[#1C1C1E] shadow-md rounded-2xl border border-zinc-700 p-5 hover:shadow-yellow-400/10 transition-all"
            >
              {/* Title */}
              <h2 className="text-xl font-bold text-white mb-2 tracking-wide">
                {notes.title}
              </h2>

              {/* Content */}
              <p className="text-zinc-300 mb-4 leading-relaxed">
                {notes.content}
              </p>

              {/* Buttons */}
              <div className="flex flex-wrap gap-2 mb-3">
                <NavLink
                  to={`/?notesid=${notes?._id}`}
                  className="px-3 py-1 bg-black text-black text-sm font-medium rounded-lg hover:bg-yellow-900 transition"
                >
                  <AiOutlineEdit className='text-2xl text-yellow-400' />
                </NavLink>

                <button className="px-3 py-1 bg-blue-500 text-white text-sm font-medium rounded-lg hover:bg-blue-600 transition">
                  <NavLink to={`/notes/${notes?._id}`}><GrView  className='text-2xl '/></NavLink>
                </button>
                <button className="px-3 py-1 bg-gray-200 text-gray-900 text-sm font-medium rounded-lg hover:bg-gray-300 transition" onClick={() => (
                  navigator.clipboard.writeText(notes?.content),
                  toast.success("Copied to clipboard")
                )}>
                  <FaRegCopy className='text-2xl text-gray-900' />
                </button>
                <button className="px-3 py-1 bg-red-500 text-white text-sm font-medium rounded-lg hover:bg-red-600 transition" onClick={() => handleDelete(notes?._id)}>
                <MdDelete className='text-2xl text-white' />
                </button>
                <button onClick={() => handleShare(notes)} className="px-3 py-1 bg-green-500 text-white text-sm font-medium rounded-lg hover:bg-green-600 transition">
                  <IoMdShare className='text-2xl text-white' />
                </button>
              </div>

              {/* Date */}
              <div className="text-md text-gray-400" >
                {notes.createdAt}
              </div>
            </div>
          ))}
      </div>
    </div>

  )
}

export default Notes