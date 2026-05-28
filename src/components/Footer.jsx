import React from "react";

const Footer = () => {
  return (
    <div className="h-10 bg-slate-800 text-white text-center gap-5 flex justify-center items-center w-full">
      <div className="logo font-bold text-xs md:text-md">
        <span className="text-green-500">&lt;</span>
        <span>Dark</span>
        <span className="text-green-500">PASS/&gt;</span>
      </div>
     <div className=" text-center text-xs md:text-sm">
        AGM Solutions - 2025 &copy; All Rights reserved
     </div>
    </div>
  );
};

export default Footer;
