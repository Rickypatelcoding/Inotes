import React from 'react'
import { NavLink } from "react-router-dom";

const Navbar = () => {
    return (
   <div className="fixed top-6 left-1/2 -translate-x-1/2 flex flex-row gap-10 px-10 py-4 
                bg-[#1C1C1E] rounded-full items-center shadow-lg">
  <NavLink to={"/"}>
    <span className="font-bold text-2xl hover:text-zinc-300 font-sans">Home</span>
  </NavLink>
  <NavLink to={"/notes"}>
    <span className="font-bold text-2xl hover:text-zinc-300 font-sans">Notes</span>
  </NavLink>
</div>


    )
}

export default Navbar