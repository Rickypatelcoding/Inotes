import React from 'react'
import { useParams } from 'react-router-dom'
import { useSelector } from 'react-redux'

const ViewNotes = () => {
  const { id } = useParams()
  const allNotes = useSelector((state) => state.notes.notes)
  const notes = allNotes.filter((n) => n._id === id)[0]

  return (
    <div className="min-h-screen bg-[#121212] flex items-center justify-center py-12 px-4">
      <div className="bg-yellow-200 w-full max-w-2xl shadow-xl rounded-lg p-6 transform rotate-[-1deg] relative">
        
        {/* Pushpin effect */}
        <div className="absolute -top-3 left-6 w-4 h-4 bg-red-500 rounded-full shadow-md"></div>

        {/* Title */}
        <h1 className="text-2xl font-bold text-gray-800 mb-3">
          {notes.title}
        </h1>

        {/* Content */}
        <p className="text-gray-900 text-lg leading-relaxed whitespace-pre-wrap">
          {notes.content}
        </p>

        {/* Date */}
        <div className="text-sm text-gray-600 italic mt-4 text-right">
          Created on: {notes.createdAt}
        </div>
      </div>
    </div>
  )
}

export default ViewNotes
