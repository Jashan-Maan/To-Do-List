import React from "react";

const ShowTodos = ({ handleDoneTask, handleRemove, searchedTodos }) => {
  return (
    <div id="scroll-bar" className="h-full w-full overflow-auto">
      {searchedTodos.map((todo) => {
        return (
          <div
            className="w-full px-6 py-4 bg-white  rounded-xl outline-none shadow-2xs shadow-gray-400 cursor-pointer flex justify-between items-center text-gray-500 text-base mb-1.5 hover:opacity-75 capitalize"
            key={todo.id}
          >
            <span
              className={todo.markAsDone ? `line-through opacity-75` : ``}
              onClick={() => handleDoneTask(todo.id)}
            >
              {todo.task}
            </span>
            <button
              onClick={() => handleRemove(todo.id)}
              className="text-lg font-semibold cursor-pointer hover:scale-125 transition duration-300"
            >
              <i className="fa-regular fa-trash-can"></i>
            </button>
          </div>
        );
      })}
    </div>
  );
};

export default ShowTodos;
