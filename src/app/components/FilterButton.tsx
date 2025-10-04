"use client";

import { useState } from "react";

export default function FilterButton({
  buttonText,
  filterOptions,
}: {
  buttonText: string;
  filterOptions: string[];
}) {
  const [toggleDropdown, setToggleDropdown] = useState(false);
  return (
    <button
      onClick={() => setToggleDropdown(!toggleDropdown)}
      className="flex rounded-full bg-[#ea2a33]/10 p-3 items-center justify-center relative"
    >
      <p className="text-[#ea2a33]">{buttonText}</p>
      <svg
        className="ml-2 w-4 h-4 text-[#ea2a33]"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          d="M19 9l-7 7-7-7"
        />
      </svg>
      <div
        className={`${
          toggleDropdown ? "flex" : "hidden"
        } flex-col gap-1 absolute top-15 left-0"`}
      >
        {filterOptions.map((item) => (
          <a href="#" className="bg-white p-2 rounded-md w-32 inline-block ">
            {item}
          </a>
        ))}
      </div>
    </button>
  );
}
