import React from "react";

const TooltipButton = ({clr1, clr2, clr3}) => {
  return (
    <button className="relative p-4 bg-white/25 rounded-full border cursor-pointer">
      <div className="absolute bottom-full -translate-x-1/2 mb-3 bg-white/25 p-2 hidden group-hover:flex space-x-2">
        <div className={`size-6 ${clr1} border rounded-full`}></div>
        <div className={`size-6 ${clr2} border rounded-full`}></div>
        <div className={`size-6 ${clr3} border rounded-full`}></div>
        {/* tooltip arrow */}
        <div className="absolute left-1/2 -translate-x-1/2 -bottom-2 w-0 h-0 border-l-8 border-l-transparent border-r-8 border-r-transparent border-t-8 border-t-white/35"></div>
      </div>
    </button>
  );
};

export default TooltipButton;
