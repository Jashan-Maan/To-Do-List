import React from "react";

const AddTodo = ({ input, handleInput, handleSubmit }) => {
  return (
    <form
      onSubmit={handleSubmit}
      className=" w-full flex flex-col gap-1 justify-center items-start self-start"
    >
      <label className="text-gray-800 text-base font-semibold" htmlFor="search">
        Add New
      </label>
      <input
        value={input}
        onChange={handleInput}
        className="px-6 py-4 bg-white w-full rounded-xl outline-none shadow-2xs shadow-gray-400 placeholder:text-gray-400 focus:border-2 focus:border-blue-400"
        type="text"
        id="search"
        placeholder="Add new todo..."
      />
    </form>
  );
};

export default AddTodo;
