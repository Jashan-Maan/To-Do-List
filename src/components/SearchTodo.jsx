import React from "react";

const SearchTodo = ({ search, handleSearch }) => {
  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className=" w-full flex flex-col gap-1 justify-center items-start self-start"
    >
      <label
        className="text-gray-800 text-base font-semibold"
        htmlFor="add-new"
      >
        Search
      </label>
      <input
        value={search}
        onChange={handleSearch}
        className="px-6 py-4 bg-white w-full rounded-xl outline-none shadow-2xs shadow-gray-400 placeholder:text-gray-400 focus:border-2 focus:border-blue-400"
        type="text"
        id="add-new"
        placeholder="Enter your search term..."
      />
    </form>
  );
};

export default SearchTodo;
