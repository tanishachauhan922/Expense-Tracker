import React from "react";

function Card({ title, des }) {
  return (
    <div
      className="relative w-72 h-[450px] rounded-3xl overflow-hidden bg-gradient-to-br from-amber-400 via-orange-400 to-amber-600
      shadow-xl p-8 transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl
      group">
      {/* Background Circle */}
      <div
        className="absolute -top-12 -right-12 w-40 h-40rounded-full bg-white/10
       group-hover:scale-125   transition-all  duration-500
        "
      ></div>
      {/* Icon */}
      <div
        className=" w-16 h-16 rounded-2xl bg-white/20 flex items-centerjustify-center
        text-3xl backdrop-blur-md">
        💰
      </div>

      {/* Heading */}
      <h2 className="text-3xl font-bold mt-8">
        {title}
      </h2>

      {/* Description */}
      <p className="mt-6 text-[17px] leading-7 text-white/90">
        {des}
      </p>

    </div>
  );
}

export default Card;