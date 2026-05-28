import React from "react";

const Navbar = () => {
  return (
    <nav className="bg-slate-800 text-white">
      <div className="flex justify-between items-center h-14 mx-auto container px-4 py-5 max-w-5xl">
        <div className="logo font-bold text-lg md:text-2xl">
          <span className="text-green-500">&lt;</span>
          <span>Dark</span>
          <span className="text-green-500">PASS/&gt;</span>
        </div>
        {/* <ul>
          <li className="flex gap-4">
            <a className="hover:font-bold" href="/">
              Home
            </a>
            <a className="hover:font-bold" href="#">
              About
            </a>
            <a className="hover:font-bold" href="#">
              Contact
            </a>
          </li>
        </ul> */}
        <a href="https://github.com/Darkside1106" target="_blank">
          <div className="flex justify-center items-center gap-1 rounded-full bg-green-800 w-fit px-2 py-1 hover:bg-green-700">
            <img
              className="invert w-4"
              src="icons/github.svg"
              alt="Github"
            />
            <span>GitHub</span>
          </div>
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
